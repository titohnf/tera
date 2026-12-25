import { cache } from 'react'
import { ingatSebentar } from '@/lib/ingat-sebentar'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { JENJANG, JUDUL_TRYOUT_1, MAPEL, TOPIK_BANK, VERSI_PEMILIH, type Anak, type BarisJawab, type BarisSesi, type HasilTryout, type IsiSoal, type KuisTes, type Rencana, type Statik, type Sumber } from './dasar'
import { namaUntukAnak } from './nama-topik'
import { prasyaratEfektif, type Butir } from './pemilih'
import type { BarisPeta } from './skor-topik'
import { paketSumber } from './soal-simulasi'
import { judulTes, nomorTesDari } from './judul-tes'

/**
 * Semua bacaan dan tulisan database Persiapan TKA. Berjalan dengan klien admin SESUDAH pemanggil membuktikan kodenya
 * (`umumContext`), dan penulisan tetap lewat fungsi database `tka_*` (migrasi 280) yang memeriksa kode lagi.
 *
 * Pembacaan yang gagal (jaringan, batas layanan) TIDAK boleh dianggap "datanya kosong": anak bisa melihat "paketmu belum
 * aktif" atau sesinya tertutup sendiri. Galat dilempar, dan layar galat meminta mencoba lagi.
 */
export function wajib<T>(h: { data: T; error: { message: string } | null }, apa: string): T {
  if (h.error) throw new Error(`${apa} gagal dibaca: ${h.error.message}`)
  return h.data
}

const KOLOM_ANAK =
  'id,name,access_code,profiles!learners_profile_id_fkey(role,is_active),tka_rencana(id,status,hari_ke,mulai,tanggal_tka,trial_sampai,dibuat_pada,menunggu_mulai,bukti_dikirim_pada,berhenti_bimbel_pada,' +
  'tka_sesi_harian(id,hari_ke,jenis,butir_ids,alasan,selesai_pada,dibuat_pada,tka_jawaban(sesi_id,butir_id,benar,alasan_salah,dijawab_pada,bagian,question_bank_items(topik_id))))'

type BarisRencana = Omit<Rencana, 'sesi' | 'jawab'> & { tka_sesi_harian: (BarisSesi & { tka_jawaban: (Omit<BarisJawab, 'topik_id'> & { question_bank_items: { topik_id: string | null } | null })[] })[] }

const banding = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0)

/** Anak beserta rencana, sesi, dan jawabannya dalam SATU bacaan. Batas 1.000 baris berlaku per sesi, jadi tidak pernah terpotong. */
async function bacaAnak(kolom: 'access_code' | 'id', nilai: string): Promise<Anak | null> {
  const data = wajib(await createAdminClient()
    .from('learners')
    .select(KOLOM_ANAK)
    .eq(kolom, nilai)
    .eq('tka_rencana.mapel', MAPEL)
    .in('tka_rencana.status', ['aktif', 'jeda'])
    .maybeSingle(), 'Peserta')
  const l = data as unknown as { id: string; name: string; access_code: string | null; profiles: { role: string; is_active: boolean } | null; tka_rencana: BarisRencana[] } | null
  if (!l) return null
  return {
    learnerId: l.id,
    nama: l.name,
    kode: l.access_code,
    siswaBimbel: l.profiles?.role === 'student' && l.profiles.is_active,
    rencana: l.tka_rencana
      .map(({ tka_sesi_harian: sesi, ...r }) => ({
        ...r,
        sesi: sesi.map((s) => ({ id: s.id, hari_ke: s.hari_ke, jenis: s.jenis, butir_ids: s.butir_ids, alasan: s.alasan, selesai_pada: s.selesai_pada, dibuat_pada: s.dibuat_pada })).sort((a, b) => a.hari_ke - b.hari_ke),
        jawab: sesi
          .flatMap((s) => s.tka_jawaban.map(({ question_bank_items: soal, ...j }): BarisJawab => ({ ...j, topik_id: soal?.topik_id ?? null })))
          .sort((a, b) => banding(a.dijawab_pada, b.dijawab_pada) || banding(a.sesi_id, b.sesi_id) || banding(a.butir_id, b.butir_id)),
      }))
      .sort((a, b) => banding(b.dibuat_pada, a.dibuat_pada)),
  }
}

/** `cache`: satu render halaman membaca anak yang sama satu kali, walau dipakai beberapa bagian. */
export const anakDariKode = cache((kode: string) => bacaAnak('access_code', kode))
export const anakDariId = cache((id: string) => bacaAnak('id', id))

export const hasilTryout = cache(async (kode: string): Promise<HasilTryout> => {
  const data = wajib(await createAdminClient().rpc('hasil_peserta_tryout', { p_kode: kode }), 'Hasil try out')
  return (data as HasilTryout) ?? null
})

interface BarisBank {
  id: string
  type: string
  topik_id: string
  peruntukan: string
  bloom_level: number | null
  sumber_soal: string | null
}

const HALAMAN = 1000

async function bacaBank(): Promise<Butir[]> {
  const admin = createAdminClient()
  const halaman = async (n: number) =>
    (wajib(await admin
      .from('question_bank_items')
      .select('id,type,topik_id,peruntukan,bloom_level,sumber_soal')
      .in('topik_id', TOPIK_BANK)
      .eq('status_verifikasi', 'aktif')
      .in('peruntukan', ['latihan', 'probe'])
      // Keputusan 23 Des 2026: soal isian tidak dipakai (TKA tidak punya isian), dan hanya butir yang kuncinya
      // sudah lulus pemeriksaan tiga lapis (kunci_ditinjau) yang boleh dipilih untuk anak.
      .in('type', ['mcq_single', 'true_false', 'mcq_multi', 'statement_grid'])
      .eq('kunci_ditinjau', true)
      .order('id')
      .range(n * HALAMAN, (n + 1) * HALAMAN - 1), 'Bank soal') ?? []) as BarisBank[]
  // Dua halaman pertama sekaligus (bank ±1.500 butir); sisanya hanya bila penuh.
  const semua = await Promise.all([halaman(0), halaman(1)])
  while (semua[semua.length - 1].length === HALAMAN) semua.push(await halaman(semua.length))
  return semua.flat().map((b) => ({
    id: b.id,
    topikId: b.topik_id,
    peruntukan: b.peruntukan as Butir['peruntukan'],
    bloom: b.bloom_level ?? 1,
    isian: b.type === 'short_answer',
    benarSalah: b.type === 'true_false',
    tka: b.type === 'mcq_multi' || b.type === 'statement_grid' || /\bTKA\b/.test(b.sumber_soal ?? ''),
    simulasi: paketSumber(b.sumber_soal),
  }))
}

async function bacaPeta(): Promise<BarisPeta[]> {
  const data = wajib(await createAdminClient().from('tka_peta_indikator_topik').select('indikator,topik_id,kekuatan').eq('mapel', MAPEL).eq('jenjang', JENJANG), 'Peta indikator')
  return ((data ?? []) as { indikator: number; topik_id: string; kekuatan: BarisPeta['kekuatan'] }[]).map((b) => ({ indikator: b.indikator, topikId: b.topik_id, kekuatan: b.kekuatan }))
}

/** Rantai prasyarat antar 19 topik latihan, dari `topik_prasyarat` (topik kelas bawah dilompati). */
async function bacaPrasyarat(): Promise<Map<string, string[]>> {
  const data = wajib(await createAdminClient().from('topik_prasyarat').select('topik_id,prasyarat_id').limit(1000), 'Prasyarat')
  return prasyaratEfektif((data ?? []) as { topik_id: string; prasyarat_id: string }[], new Set(TOPIK_BANK))
}

async function bacaNama(): Promise<Map<string, string>> {
  const data = wajib(await createAdminClient().from('topik').select('id,nama').in('id', TOPIK_BANK), 'Nama topik')
  return new Map(((data ?? []) as { id: string; nama: string }[]).map((t) => [t.id, namaUntukAnak(t.id, t.nama)]))
}

/** Bank soal, peta, prasyarat, dan nama topik. Soal yang ditarik admin berhenti dipilih paling lama lima menit kemudian. */
export const statik = ingatSebentar(async (): Promise<Statik> => {
  const [bank, peta, prasyarat, nama] = await Promise.all([bacaBank(), bacaPeta(), bacaPrasyarat(), bacaNama()])
  return { bank, topikDari: new Map(bank.map((b) => [b.id, b.topikId])), peta, prasyarat, nama }
}, 5 * 60_000)

/** Kuis Try Out 1 dan Tes Perkembangan. Umurnya pendek supaya tes yang baru diterbitkan admin cepat muncul. */
export const kuisTes = ingatSebentar(async (): Promise<KuisTes> => {
  const data = wajib(await createAdminClient().from('quizzes').select('id,title,share_code,status,kind').in('title', [JUDUL_TRYOUT_1, ...judulTes(1), ...judulTes(2)]), 'Daftar tes')
  const semua = (data ?? []) as { id: string; title: string; share_code: string | null; status: string; kind: string }[]
  const tes: KuisTes['tes'] = new Map()
  for (const n of [1, 2]) {
    const k = semua.find((x) => nomorTesDari(x.title) === n && x.status === 'published')
    if (k?.share_code) tes.set(n, { id: k.id, kode: k.share_code })
  }
  const to1 = semua.filter((x) => x.title === JUDUL_TRYOUT_1 && x.kind === 'tryout')
  return { tes, tryout1: (to1.find((x) => x.status === 'published') ?? to1[0])?.id ?? null }
}, 60_000)

async function persenKuis(quizId: string, learnerId: string): Promise<number | null> {
  const admin = createAdminClient()
  const [percobaan, soal] = await Promise.all([
    admin
      .from('attempts')
      .select('id,answers(question_id,auto_score,manual_score)')
      .eq('quiz_id', quizId)
      .eq('learner_id', learnerId)
      .not('submitted_at', 'is', null)
      .order('submitted_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
    admin.from('questions').select('id,weight,order_index').eq('quiz_id', quizId).order('order_index'),
  ])
  const at = wajib(percobaan, 'Hasil tes') as { answers: { question_id: string; auto_score: number | null; manual_score: number | null }[] } | null
  if (!at) return null
  const skorPer = new Map(at.answers.map((a) => [a.question_id, a.manual_score ?? a.auto_score ?? 0]))
  let dapat = 0
  let maks = 0
  ;((wajib(soal, 'Soal tes') ?? []) as { id: string; weight: number | null }[]).forEach((q) => {
    maks += q.weight ?? 1
    dapat += skorPer.get(q.id) ?? 0
  })
  return maks > 0 ? Math.round((dapat / maks) * 100) : null
}

export async function isiSoal(ids: string[]): Promise<IsiSoal[]> {
  if (ids.length === 0) return []
  return (wajib(await createAdminClient().from('question_bank_items').select('id,type,prompt,options,sumber_soal,topik_id').in('id', ids), 'Soal') ?? []) as IsiSoal[]
}

async function topikSoal(ids: string[]): Promise<Map<string, string>> {
  const potongan: string[][] = []
  for (let i = 0; i < ids.length; i += 200) potongan.push(ids.slice(i, i + 200))
  const isi = await Promise.all(potongan.map(async (p) => (wajib(await createAdminClient().from('question_bank_items').select('id,topik_id').in('id', p), 'Topik soal') ?? []) as { id: string; topik_id: string | null }[]))
  return new Map(isi.flat().flatMap((x) => (x.topik_id ? [[x.id, x.topik_id] as const] : [])))
}

export async function tutupSesi(kode: string, id: string, pada?: string): Promise<void> {
  const admin = createAdminClient()
  const { error } = await admin.rpc('tka_selesaikan_sesi', { p_access_code: kode, p_learner_id: null, p_sesi: id })
  if (error) throw new Error(`Sesi gagal diselesaikan: ${error.message}`)
  if (pada) await admin.from('tka_sesi_harian').update({ selesai_pada: pada }).eq('id', id)
}

export const sumberSupabase: Sumber = {
  anak: anakDariKode,
  statik,
  hasil: hasilTryout,
  kuisTes,
  persenKuis,
  isiSoal,
  topikSoal,
  tutupSesi,
  async simpanSesi(kode, s) {
    const id = wajib(await createAdminClient().rpc('tka_simpan_sesi', {
      p_access_code: kode,
      p_learner_id: null,
      p_rencana: s.rencanaId,
      p_hari_ke: s.hariKe,
      p_jenis: s.jenis,
      p_butir: s.butirIds,
      p_alasan: s.alasan,
      p_versi: VERSI_PEMILIH,
    }), 'Sesi baru')
    if (!id) throw new Error('Sesi baru gagal disimpan')
    return id as string
  },
  async gantiSesi(id, lama, baru) {
    const { error } = await createAdminClient()
      .from('tka_sesi_harian')
      .update({ jenis: baru.jenis, butir_ids: baru.butirIds, alasan: baru.alasan, versi_pemilih: VERSI_PEMILIH, dibuat_pada: new Date().toISOString() })
      .eq('id', id)
      .is('selesai_pada', null)
      .eq('butir_ids', `{${lama.join(',')}}`)
    if (error) throw new Error(`Sesi gagal disusun ulang: ${error.message}`)
  },
  async ubahSesi(id, butirIds, alasan) {
    const { error } = await createAdminClient().from('tka_sesi_harian').update({ butir_ids: butirIds, alasan }).eq('id', id)
    if (error) throw new Error(`Sesi pertama gagal dipendekkan: ${error.message}`)
  },
  async bacaSesi(id) {
    return wajib(await createAdminClient().from('tka_sesi_harian').select('id,hari_ke,jenis,butir_ids,alasan,selesai_pada,dibuat_pada').eq('id', id).maybeSingle(), 'Sesi baru') as BarisSesi | null
  },
}
