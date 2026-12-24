import { createHash } from 'node:crypto'
import { headers } from 'next/headers'
import { createAdminClient } from '@/lib/supabase/server-admin'

/**
 * Pemeriksaan kode peserta dengan batas tebakan, per alamat jaringan.
 *
 * Kode siswa bimbel membuka akun keluarganya, jadi menebak kode berarti menebak kata sandi. Hitungan salahnya disimpan di
 * database (migrasi 286), sehingga berlaku di semua server. Sesudah 40 kode salah dalam 10 menit, alamat itu ditolak
 * sampai jendelanya lewat. Angkanya 40, bukan 8, karena satu sekolah memakai satu alamat: sekelas anak yang salah ketik
 * tidak boleh mengunci kelas lain.
 *
 * `pintu` memisahkan hitungan layar masuk dari cookie: anak yang sudah masuk tidak ikut terkunci karena temannya
 * berkali-kali salah mengetik di layar masuk.
 */
const MAKS_SALAH = 40

export type HasilKode = { nama: string | null; terbatas: boolean }

/** Alamat jaringan pengunjung. Tiap penyedia punya header sendiri yang tidak bisa dipalsukan pengunjung. */
export async function alamatPengunjung(): Promise<string> {
  const h = await headers()
  const depan = (h.get('x-forwarded-for') ?? '').split(',')[0].trim()
  return (process.env.VERCEL ? depan : (h.get('x-nf-client-connection-ip') ?? depan)) || 'tak-dikenal'
}

/** Melempar galat bila database tidak menjawab: gangguan jaringan bukan "kode tidak dikenal". */
export async function periksaKode(kode: string, pintu: 'masuk' | 'cookie'): Promise<HasilKode> {
  const admin = createAdminClient()
  const kunci = `${pintu}:${createHash('sha256').update(await alamatPengunjung()).digest('hex').slice(0, 32)}`
  const { data, error } = await admin.rpc('periksa_kode_peserta', { p_kode: kode, p_kunci: kunci, p_batas: MAKS_SALAH })
  if (!error) return data as HasilKode
  // Migrasi 286 belum dijalankan: periksa tanpa batas seperti dulu, supaya urutan terbit tidak mengunci siapa pun.
  if (error.code !== 'PGRST202') throw new Error(`Kode peserta gagal diperiksa: ${error.message}`)
  const lama = await admin.rpc('masuk_peserta', { p_kode: kode })
  if (lama.error) throw new Error(`Kode peserta gagal diperiksa: ${lama.error.message}`)
  return { nama: (lama.data as string | null) ?? null, terbatas: false }
}
