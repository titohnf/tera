import type { SupabaseClient } from '@supabase/supabase-js'
import { headers } from 'next/headers'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { semuaBaris } from '@/lib/finance/laba-siaptka'
import { ALAMAT_PRODUK } from './merek'
import { perangkatDari, rekapKunjungan, type BarisKunjungan, type Kejadian, type RekapKunjungan } from './kunjungan'

/** Hanya alamat yang disebar ke orang tua yang dihitung, bukan laptop pengembang atau alamat Vercel. */
export async function diAlamatProduk(): Promise<boolean> {
  const h = await headers()
  return (h.get('x-forwarded-host') ?? h.get('host')) === new URL(ALAMAT_PRODUK).host
}

/** Tidak pernah melempar galat: pencatatan yang gagal tidak boleh mengganggu pengunjung. `ua` hanya dipilah jadi HP atau laptop. */
export async function catatKunjunganTka(kejadian: Kejadian, saluran: string, ua: string | null, topik = ''): Promise<void> {
  try {
    const { error } = await createAdminClient().rpc('catat_kunjungan_tka', { p_kejadian: kejadian, p_saluran: saluran, p_perangkat: perangkatDari(ua), ...(topik && { p_topik: topik }) })
    if (error) console.error('Kunjungan gagal dicatat:', error.message)
  } catch (e) {
    console.error('Kunjungan gagal dicatat:', e instanceof Error ? e.message : e)
  }
}

export const HARI_REKAP = 30

/** Rekap 30 hari terakhir, atau null bila belum bisa dibaca (termasuk sebelum migrasi 296 dan 297). */
export async function muatKunjungan(admin: SupabaseClient): Promise<RekapKunjungan | null> {
  const kini = Date.now() + 7 * 3600e3
  const hari = Array.from({ length: HARI_REKAP }, (_, i) => new Date(kini - (HARI_REKAP - 1 - i) * 86400e3).toISOString().slice(0, 10))
  type Pendaftar = {
    asal_saluran: string
    tka_pembayaran: unknown[]
    attempts: { quizzes: { kind: string } | null }[]
    tka_rencana: { tka_sesi_harian: { tka_jawaban: unknown[] }[] }[]
  }
  const [k, p] = await Promise.all([
    semuaBaris<BarisKunjungan>((x, y) =>
      admin.from('tka_kunjungan').select('hari, kejadian, saluran, perangkat, jumlah').not('kejadian', 'like', 'contoh%').gte('hari', hari[0]).order('hari').order('kejadian').order('saluran').order('perangkat').range(x, y)),
    semuaBaris<Pendaftar>((x, y) =>
      admin
        .from('learners')
        .select('asal_saluran, tka_pembayaran(learner_id), attempts(submitted_at, quizzes(kind)), tka_rencana(tka_sesi_harian(tka_jawaban(sesi_id)))')
        .not('asal_saluran', 'is', null)
        .not('penguji', 'is', true)
        .gte('setuju_privasi_pada', `${hari[0]}T00:00:00+07:00`)
        .not('attempts.submitted_at', 'is', null)
        .limit(1, { referencedTable: 'tka_rencana.tka_sesi_harian.tka_jawaban' })
        .order('id')
        .range(x, y)),
  ])
  const galat = k.galat ?? p.galat
  if (galat) {
    console.error('Rekap kunjungan gagal dibaca:', galat.message)
    return null
  }
  return rekapKunjungan(
    k.baris,
    p.baris.map((l) => ({
      saluran: l.asal_saluran,
      bayar: l.tka_pembayaran.length > 0,
      tryOut: l.attempts.some((a) => a.quizzes?.kind === 'tryout'),
      latihan: l.tka_rencana.some((r) => r.tka_sesi_harian.some((s) => s.tka_jawaban.length > 0)),
    })),
    hari,
  )
}
