import { createAdminClient } from '@/lib/supabase/server-admin'
import { periksaKode } from '@/lib/tryout/batas-kode'
import type { HasilPesertaRpc } from '@/lib/tryout/ringkas-hasil'

/** Hasil try out untuk halaman yang kodenya ditulis di alamat. Kodenya diperiksa dengan batas tebakan yang sama dengan layar masuk. */
export async function hasilDariKode(kode: string): Promise<HasilPesertaRpc | null> {
  if (!(await periksaKode(kode, 'masuk')).nama) return null
  const { data, error } = await createAdminClient().rpc('hasil_peserta_tryout', { p_kode: kode })
  if (error) throw new Error(`Hasil try out gagal dibaca: ${error.message}`)
  return (data as HasilPesertaRpc | null) ?? null
}
