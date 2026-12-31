import type { SupabaseClient } from '@supabase/supabase-js'
import { semuaBaris } from '@/lib/finance/laba-siaptka'
import { TOPIK_CONTOH } from './contoh-soal'
import { corongAnak, tabelContoh, type BarisContoh, type Langkah } from './corong'
import { JUDUL_TRYOUT_1 } from './dasar'
import { DAFTAR_TOPIK } from './kunjungan'

export interface Corong { anak: Langkah[]; contoh: BarisContoh[] }

const namaTopik = (slug: string) => (slug === DAFTAR_TOPIK ? 'Daftar topik' : (TOPIK_CONTOH.find((t) => t.slug === slug)?.nama ?? slug))

/** Anak yang mendaftar sendiri dan halaman contoh soal, `hari` hari terakhir. Null = belum bisa dibaca (mis. sebelum migrasi 298). */
export async function muatCorong(admin: SupabaseClient, hari: number): Promise<Corong | null> {
  const kini = Date.now()
  const tanggal = (t: number) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10)
  const awal = tanggal(kini - (hari - 1) * 86400e3)
  const pekan = kini - 7 * 86400e3
  type Anak = {
    asal_contoh: string | null
    bayar_dilihat_pada: string | null
    tka_pembayaran: unknown[]
    attempts: { submitted_at: string | null; quizzes: { title: string; kind: string } | null }[]
    tka_rencana: { tka_sesi_harian: { tka_jawaban: { dijawab_pada: string }[] }[] }[]
  }
  const jawaban = 'tka_rencana.tka_sesi_harian.tka_jawaban'
  const [k, a] = await Promise.all([
    semuaBaris<{ kejadian: string; topik: string; jumlah: number }>((x, y) =>
      admin.from('tka_kunjungan').select('kejadian, topik, jumlah').like('kejadian', 'contoh%').gte('hari', awal).order('hari').order('kejadian').order('saluran').order('perangkat').order('topik').range(x, y)),
    semuaBaris<Anak>((x, y) =>
      admin
        .from('learners')
        .select('asal_contoh, bayar_dilihat_pada, tka_pembayaran(learner_id), attempts(submitted_at, quizzes(title, kind)), tka_rencana(tka_sesi_harian(tka_jawaban(dijawab_pada)))')
        .gte('setuju_privasi_pada', `${awal}T00:00:00+07:00`)
        .not('penguji', 'is', true)
        // Cukup jawaban terakhir tiap sesi.
        .order('dijawab_pada', { referencedTable: jawaban, ascending: false })
        .limit(1, { referencedTable: jawaban })
        .order('id')
        .range(x, y)),
  ])
  const galat = k.galat ?? a.galat
  if (galat) {
    console.error('Corong gagal dibaca:', galat.message)
    return null
  }
  return {
    anak: corongAnak(
      a.baris.map((l) => {
        const to1 = l.attempts.filter((x) => x.quizzes?.kind === 'tryout' && x.quizzes.title === JUDUL_TRYOUT_1)
        const dijawab = l.tka_rencana.flatMap((r) => r.tka_sesi_harian.flatMap((s) => s.tka_jawaban))
        return {
          mulaiTryOut: to1.length > 0,
          selesaiTryOut: to1.some((x) => x.submitted_at),
          latihan: dijawab.length > 0,
          latihanPekanIni: dijawab.some((j) => Date.parse(j.dijawab_pada) >= pekan),
          lihatBayar: !!l.bayar_dilihat_pada,
          bayar: l.tka_pembayaran.length > 0,
        }
      }),
    ),
    contoh: tabelContoh(k.baris, a.baris.map((l) => l.asal_contoh), namaTopik),
  }
}
