import { createAdminClient } from '@/lib/supabase/server-admin'
import { learnerAnak } from '@/lib/belajar/sesi'
import { ringkas, type HasilPesertaRpc } from '@/lib/tryout/ringkas-hasil'
import type { RingkasanPaket } from '@/components/tryout/hasil/HasilView'

/**
 * Hasil try out seorang anak bimbel untuk halaman orang tua: keluaran fungsi database yang sama dengan
 * halaman hasil peserta (`hasil_tryout_learner`), disusun oleh `ringkas` yang sama, supaya kedua
 * halaman satu bentuk dan satu kode. Pemanggil WAJIB sudah memastikan anak ini milik akun yang login
 * (`anakOrRedirect`); fungsinya dipanggil dengan kunci layanan.
 */
export async function muatHasilKeluarga(studentId: string, nama: string): Promise<RingkasanPaket[]> {
  const learner = await learnerAnak(studentId)
  if (!learner) return []
  const { data } = await createAdminClient().rpc('hasil_tryout_learner', { p_learner: learner, p_nama: nama })
  const hasil = (data as HasilPesertaRpc | null) ?? null
  if (!hasil) return []
  return hasil.paket.map((p) => ringkas(p, nama, ''))
}
