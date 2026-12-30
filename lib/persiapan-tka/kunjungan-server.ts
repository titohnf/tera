import type { SupabaseClient } from '@supabase/supabase-js'
import { headers } from 'next/headers'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { semuaBaris } from '@/lib/finance/laba-siaptka'
import { ALAMAT_PRODUK } from './merek'
import { rekapKunjungan, type BarisKunjungan, type Kejadian, type RekapKunjungan } from './kunjungan'

/** Hanya alamat yang disebar ke orang tua yang dihitung, bukan laptop pengembang atau alamat Vercel. */
export async function diAlamatProduk(): Promise<boolean> {
  const h = await headers()
  return (h.get('x-forwarded-host') ?? h.get('host')) === new URL(ALAMAT_PRODUK).host
}

/** Tidak pernah melempar galat: pencatatan yang gagal tidak boleh mengganggu pengunjung. */
export async function catatKunjunganTka(kejadian: Kejadian, saluran: string): Promise<void> {
  try {
    const { error } = await createAdminClient().rpc('catat_kunjungan_tka', { p_kejadian: kejadian, p_saluran: saluran })
    if (error) console.error('Kunjungan gagal dicatat:', error.message)
  } catch (e) {
    console.error('Kunjungan gagal dicatat:', e instanceof Error ? e.message : e)
  }
}

export const HARI_REKAP = 30

/** Rekap 30 hari terakhir, atau null bila belum bisa dibaca (termasuk sebelum migrasi 296). */
export async function muatKunjungan(admin: SupabaseClient): Promise<RekapKunjungan | null> {
  const awal = new Date(Date.now() + 7 * 3600e3 - (HARI_REKAP - 1) * 86400e3).toISOString().slice(0, 10)
  const [k, b] = await Promise.all([
    semuaBaris<BarisKunjungan>((x, y) =>
      admin.from('tka_kunjungan').select('kejadian, saluran, jumlah').gte('hari', awal).order('hari').order('kejadian').order('saluran').range(x, y)),
    semuaBaris<{ asal_saluran: string }>((x, y) =>
      admin.from('learners').select('asal_saluran, tka_pembayaran!inner(learner_id)').not('asal_saluran', 'is', null).not('penguji', 'is', true).gte('setuju_privasi_pada', `${awal}T00:00:00+07:00`).order('id').range(x, y)),
  ])
  const galat = k.galat ?? b.galat
  if (galat) {
    console.error('Rekap kunjungan gagal dibaca:', galat.message)
    return null
  }
  return rekapKunjungan(k.baris, b.baris.map((x) => x.asal_saluran))
}
