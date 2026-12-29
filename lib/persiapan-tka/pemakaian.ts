import type { SupabaseClient } from '@supabase/supabase-js'
import { semuaBaris } from '../finance/laba-siaptka.ts'

/**
 * Berapa anak yang sudah memakai try out TKA dan SiapTKA, untuk ringkasan di halaman SiapTKA admin.
 * Yang dihitung ANAK, bukan percobaan atau sesi, dan akun penguji tidak ikut.
 */
export interface AnakPemakaian {
  id: string
  nama: string
  jenjang: string | null
  bimbel: boolean
  daftarSendiri: boolean
}

export interface SesiPemakaian {
  anak: string
  selesai: boolean
  /** Hari istirahat juga tercatat sebagai sesi selesai, tetapi tidak ada soalnya, jadi tidak dianggap latihan. */
  adaJawaban: boolean
}

export interface Pemakaian {
  tryOut: number
  tryOutPerJenjang: { jenjang: string; anak: number }[]
  tryOutBimbel: number
  daftarSendiri: number
  punyaRencana: number
  mulaiLatihan: number
  selesaiSesi: number
  membayar: number
  /** Orang tuanya mendaftar sendiri, tetapi belum ada try out yang terkirim. */
  belumTryOut: string[]
  /** Rencananya sudah ada, tetapi belum satu soal latihan pun dijawab. */
  belumLatihan: string[]
}

export function hitungPemakaian(d: { anak: AnakPemakaian[]; tryOut: string[]; rencana: string[]; sesi: SesiPemakaian[]; bayar: string[] }): Pemakaian {
  const dikenal = new Set(d.anak.map((a) => a.id))
  const unik = (ids: string[]) => new Set(ids.filter((id) => dikenal.has(id)))
  const tryOut = unik(d.tryOut)
  const rencana = unik(d.rencana)
  const latihan = d.sesi.filter((s) => s.adaJawaban)
  const mulai = unik(latihan.map((s) => s.anak))
  const ikut = d.anak.filter((a) => tryOut.has(a.id))
  const perJenjang = new Map<string, number>()
  for (const a of ikut) perJenjang.set(a.jenjang ?? 'jenjang belum diisi', (perJenjang.get(a.jenjang ?? 'jenjang belum diisi') ?? 0) + 1)
  const urutan = ['SD', 'SMP', 'SMA']
  const posisi = (j: string) => (urutan.includes(j) ? urutan.indexOf(j) : urutan.length)
  const nama = (saring: (a: AnakPemakaian) => boolean) => d.anak.filter(saring).map((a) => a.nama).sort((a, b) => a.localeCompare(b, 'id'))
  return {
    tryOut: tryOut.size,
    tryOutPerJenjang: [...perJenjang].map(([jenjang, anak]) => ({ jenjang, anak })).sort((a, b) => posisi(a.jenjang) - posisi(b.jenjang)),
    tryOutBimbel: ikut.filter((a) => a.bimbel).length,
    daftarSendiri: d.anak.filter((a) => a.daftarSendiri).length,
    punyaRencana: rencana.size,
    mulaiLatihan: mulai.size,
    selesaiSesi: unik(latihan.filter((s) => s.selesai).map((s) => s.anak)).size,
    membayar: unik(d.bayar).size,
    belumTryOut: nama((a) => a.daftarSendiri && !tryOut.has(a.id)),
    belumLatihan: nama((a) => rencana.has(a.id) && !mulai.has(a.id)),
  }
}

const jenjangKelas = (kelas: string | number | null | undefined) => {
  const n = Number(String(kelas ?? '').match(/\d+/)?.[0])
  return !n ? null : n <= 6 ? 'SD' : n <= 9 ? 'SMP' : 'SMA'
}

export async function muatPemakaian(admin: SupabaseClient): Promise<Pemakaian> {
  type Profil = { role: string; is_active: boolean; grade: string | number | null } | null
  const [anak, percobaan, rencana, sesi, bayar] = await Promise.all([
    semuaBaris<{ id: string; name: string; jenjang: string | null; setuju_privasi_pada: string | null; penguji: boolean | null; profiles: Profil }>((x, y) =>
      admin.from('learners').select('id, name, jenjang, setuju_privasi_pada, penguji, profiles!learners_profile_id_fkey(role, is_active, grade)').order('id').range(x, y)),
    semuaBaris<{ learner_id: string }>((x, y) =>
      admin.from('attempts').select('learner_id, quizzes!inner(kind)').eq('quizzes.kind', 'tryout').not('learner_id', 'is', null).not('submitted_at', 'is', null).order('id').range(x, y)),
    semuaBaris<{ learner_id: string }>((x, y) =>
      admin.from('tka_rencana').select('learner_id').in('status', ['aktif', 'jeda']).order('id').range(x, y)),
    semuaBaris<{ selesai_pada: string | null; tka_rencana: { learner_id: string }; tka_jawaban: unknown[] }>((x, y) =>
      admin.from('tka_sesi_harian').select('selesai_pada, tka_rencana!inner(learner_id), tka_jawaban(sesi_id)').limit(1, { referencedTable: 'tka_jawaban' }).order('id').range(x, y)),
    semuaBaris<{ learner_id: string }>((x, y) => admin.from('tka_pembayaran').select('learner_id').order('id').range(x, y)),
  ])
  for (const h of [anak, percobaan, rencana, sesi, bayar]) if (h.galat) throw new Error(`Ringkasan pemakaian gagal dibaca: ${h.galat.message}`)
  return hitungPemakaian({
    anak: anak.baris.filter((a) => !a.penguji).map((a) => ({
      id: a.id,
      nama: a.name,
      jenjang: a.jenjang ?? jenjangKelas(a.profiles?.grade),
      bimbel: a.profiles?.role === 'student' && a.profiles.is_active,
      daftarSendiri: a.setuju_privasi_pada !== null,
    })),
    tryOut: percobaan.baris.map((p) => p.learner_id),
    rencana: rencana.baris.map((r) => r.learner_id),
    sesi: sesi.baris.map((s) => ({ anak: s.tka_rencana.learner_id, selesai: s.selesai_pada !== null, adaJawaban: s.tka_jawaban.length > 0 })),
    bayar: bayar.baris.map((b) => b.learner_id),
  })
}
