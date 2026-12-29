import { namaTes, nomorTesDari } from '../persiapan-tka/judul-tes.ts'
import { JADWAL_PINTU_MASUK } from './pintu-masuk.ts'

/**
 * Sebutan satu try out bagi anak dan orang tua (keputusan pemilik, 29 Des 2026) — fungsi MURNI.
 * Nomor 1, 2, 3 hanya milik SiapTKA. Try out bersama disebut menurut bulannya, diambil dari nama jadwalnya
 * ("Try Out Bersama November 2026"), bukan dari tanggal pengerjaan: ada anak yang mengerjakannya menyusul.
 */
export interface UntukLabel {
  judul: string
  dikirim: string
  jadwalNama?: string | null
}

/** Sama dengan `JUDUL_TRYOUT_1` di `lib/persiapan-tka/dasar.ts` (berkas itu tidak bisa dimuat di peramban dan di tes). */
const TRY_OUT_1 = 'Try Out TKA Matematika SD Kelas 6'
export const adalahTryOut1 = (judul: string) => judul.trim() === TRY_OUT_1

export function labelTryOut({ judul, dikirim, jadwalNama }: UntukLabel): string {
  const tes = nomorTesDari(judul)
  if (tes) return namaTes(tes)
  if (adalahTryOut1(judul) && (!jadwalNama || jadwalNama === JADWAL_PINTU_MASUK)) return 'Try Out 1'
  if (jadwalNama) return jadwalNama.replace(/^(Try Out Bersama .+) \d{4}$/, '$1')
  return `Try Out ${new Date(dikirim).toLocaleDateString('id-ID', { month: 'long', timeZone: 'Asia/Jakarta' })}`
}

/**
 * Sebutan semua try out satu mapel. Begitu ada Try Out 2 atau 3 SiapTKA, paket Try Out 1 disebut "Try Out 1" walaupun
 * dikerjakan di try out bersama, supaya urutannya tidak meloncat.
 */
export function labelSemapel(titik: readonly UntukLabel[]): string[] {
  const lanjutan = titik.some((t) => nomorTesDari(t.judul))
  return titik.map((t) => (lanjutan && adalahTryOut1(t.judul) ? 'Try Out 1' : labelTryOut(t)))
}

/** Untuk kolom tabel dan grafik yang sempit: "Try Out Bersama November" → "Bersama Nov". */
export const labelSingkat = (label: string) => label.replace(/^Try Out Bersama (\p{L}{3})\p{L}*/u, 'Bersama $1')
