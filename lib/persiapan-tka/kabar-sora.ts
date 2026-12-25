import { createAdminClient } from '@/lib/supabase/server-admin'
import { MAPEL, tanggalWibIso } from './dasar'

export interface KabarSiapTka {
  teks: string
  lencana?: string
}

/**
 * Satu baris kabar SiapTKA di beranda Sora: baru, menunggu, atau sudah selesai hari ini. Hanya MEMBACA sesi yang sudah
 * tersimpan (tidak menyusun sesi baru), dan kegagalannya tidak boleh mengganggu beranda.
 */
export async function kabarSiapTka(learnerId: string | null): Promise<KabarSiapTka> {
  const baru: KabarSiapTka = { teks: 'Latihan 15 menit sehari menuju TKA.', lencana: 'Baru' }
  if (!learnerId) return baru
  try {
    const { data } = await createAdminClient()
      .from('tka_rencana')
      .select('status,hari_ke,mulai,tka_sesi_harian(hari_ke,butir_ids,selesai_pada)')
      .eq('learner_id', learnerId)
      .eq('mapel', MAPEL)
      .eq('status', 'aktif')
      .maybeSingle()
    const r = data as unknown as { hari_ke: number; mulai: string; tka_sesi_harian: { hari_ke: number; butir_ids: string[]; selesai_pada: string | null }[] } | null
    if (!r) return baru
    const hariIni = tanggalWibIso(Date.now())
    if (r.mulai > hariIni) return { teks: 'Latihan pertamamu mulai besok.' }
    if (r.tka_sesi_harian.some((s) => s.selesai_pada && tanggalWibIso(s.selesai_pada) === hariIni)) return { teks: 'Latihan hari ini sudah selesai.' }
    const ini = r.tka_sesi_harian.find((s) => s.hari_ke === r.hari_ke && !s.selesai_pada)
    return { teks: 'Latihan hari ini sudah menunggu.', lencana: ini && ini.butir_ids.length > 0 ? `${ini.butir_ids.length} soal` : undefined }
  } catch {
    return { teks: baru.teks }
  }
}
