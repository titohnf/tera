/**
 * Trial 14 hari KALENDER dan pesan WhatsApp-nya — fungsi MURNI. Aturan (council 24 Des 2026):
 * - tanggal akhir dan harga disebut sejak pesan pertama;
 * - yang disampaikan hanya fakta latihan, TIDAK ada klaim "naik sekian poin" (angka per topik dari 1–3 soal
 *   hampir selalu tampak naik walaupun kemampuan tetap);
 * - contoh soal selalu berpasangan: yang terbaru benar dan yang terbaru belum tepat, bukan yang terbaik.
 */
import { selisihHari, TANGGAL_TKA_SD_2027 } from './jadwal.ts'
import { REKENING } from './pembayaran.ts'
import { NAMA_PRODUK } from './merek.ts'
import { namaTes } from './judul-tes.ts'

export const LAMA_TRIAL_HARI = 14
/** Trial tidak dibuka lagi bila TKA kurang dari sekian hari: masa gratisnya akan melewati ujiannya. */
export const HARI_MINIMAL_TRIAL = LAMA_TRIAL_HARI
/** Harga sekali bayar sampai TKA, dalam rupiah (keputusan pemilik 24 Des 2026: Rp49.000 per pelajaran, turun dari Rp99.000). null = pesan yang menyebut harga ditahan. */
export const HARGA_PAKET: number | null = 49000

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

export function tanggalPanjang(iso: string): string {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${BULAN[m - 1]}`
}

export function tambahHari(iso: string, n: number): string {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10)
}

/** Hari terakhir gratis: hari mulai dihitung sebagai hari pertama. */
export const akhirTrial = (mulai: string) => tambahHari(mulai, LAMA_TRIAL_HARI - 1)

export const trialHabis = (sampai: string | null, hariIni: string) => sampai !== null && hariIni > sampai

export interface ContohTopik {
  bisa: string | null
  belum: string | null
}

export interface MasukanTrial {
  nama: string
  namaWali: string | null
  kode: string
  alamatMasuk: string
  mulai: string
  sampai: string
  tanggalTka: string | null
  nilaiTryout: number | null
  topik: string[]
  sesi: number
  soal: number
  contoh: ContohTopik
}

export interface PesanTrial {
  /** Jarak hari dari tanggal mulai. */
  hari: number
  judul: string
  tanggal: string
  teks: string
  /** Teksnya menyebut harga: ditahan selama harga belum ditetapkan. */
  butuhHarga: boolean
}

export const rupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`

export function kalimatContoh(c: ContohTopik): string | null {
  const isi = [c.bisa ? `yang terakhir dijawab benar tentang ${c.bisa}` : null, c.belum ? `yang terakhir belum tepat tentang ${c.belum}` : null].filter(Boolean)
  return isi.length > 0 ? `Contoh soal: ${isi.join(', ')}. Soal lengkapnya ada di menu Profil, "Kemajuan untuk orang tua".` : null
}

export function susunPesanTrial(m: MasukanTrial, harga: number | null = HARGA_PAKET): PesanTrial[] {
  const salam = `Assalamu'alaikum Bapak/Ibu${m.namaWali ? ` ${m.namaWali}` : ''}.`
  const akhir = tanggalPanjang(m.sampai)
  const tka = m.tanggalTka ? `TKA ${tanggalPanjang(m.tanggalTka)}` : 'TKA'
  const biaya = `${harga === null ? '[HARGA BELUM DIISI]' : rupiah(harga)}, sekali bayar sampai ${tka}`
  const fakta = m.sesi > 0 ? `Sejak ${tanggalPanjang(m.mulai)}, ${m.nama} menyelesaikan ${m.sesi} sesi latihan dan mengerjakan ${m.soal} soal.` : `Sejak ${tanggalPanjang(m.mulai)}, ${m.nama} belum sempat menyelesaikan latihan.`
  const contoh = kalimatContoh(m.contoh)
  const caraBayar = `Pembayaran lewat transfer ${REKENING.bank} ${REKENING.nomor} a.n. ${REKENING.atasNama}, atau QRIS di aplikasi: Profil > Kemajuan untuk orang tua. Setelah itu kirim buktinya ke nomor ini. Pembayaran tidak dapat dikembalikan, jadi pastikan ${m.nama} memang cocok dengan latihannya.`
  const tulis = (...b: (string | null)[]) => b.filter(Boolean).join('\n\n')
  const pesan = (hari: number, judul: string, butuhHarga: boolean, teks: string): PesanTrial => ({ hari, judul, tanggal: tambahHari(m.mulai, hari), teks, butuhHarga })
  return [
    pesan(0, 'Mulai trial', true, tulis(
      `${salam} ${m.nama} bisa mencoba latihan ${NAMA_PRODUK} dari Bimbel Tera, gratis sampai ${akhir}. Khusus Matematika SD, sekitar 15 menit sehari.`,
      m.nilaiTryout !== null ? `Hasil Try Out 1: ${m.nilaiTryout} dari 100.${m.topik.length > 0 ? ` Yang dilatih lebih dulu: ${m.topik.join('; ')}. Ini petunjuk awal, karena tiap topik hanya diuji beberapa soal.` : ''}` : null,
      `Masuk di ${m.alamatMasuk} dengan kode ${m.kode}, lalu buka ${NAMA_PRODUK}.`,
      `Kalau cocok dan ingin lanjut, biayanya ${biaya}. Kalau tidak, latihannya berhenti sendiri dan tidak ada tagihan.`,
      `Dengan masuk memakai kode ini, Bapak/Ibu mengizinkan kami menyimpan data latihan ${m.nama}. Penjelasannya di ${new URL('/privasi', m.alamatMasuk).href}.`,
    )),
    pesan(3, 'Bantu mulai', false, tulis(
      `${salam} ${fakta}`,
      m.sesi > 0 ? 'Awal yang baik. Kalau ada kendala, balas pesan ini, kami bantu.' : `Apakah ada kendala masuk atau waktunya belum pas? Balas pesan ini, kami bantu. Masuknya di ${m.alamatMasuk} dengan kode ${m.kode}.`,
    )),
    pesan(7, 'Kabar pekan pertama', false, tulis(
      `${salam} Kabar pekan pertama. ${fakta}`,
      contoh,
      `Boleh kami tahu pendapat ${m.nama}: latihannya terlalu mudah, pas, atau terlalu sulit?`,
    )),
    pesan(10, 'Tawaran lanjut', true, tulis(
      `${salam} ${fakta}`,
      contoh,
      `Masa gratisnya sampai ${akhir}. Apakah ${m.nama} ingin lanjut sampai ${tka}? Biayanya ${biaya}, termasuk ${namaTes(1)} dan ${namaTes(2)}, masing-masing 30 soal baru. Hasilnya bisa naik atau turun, dan dipakai untuk mengatur latihan berikutnya.`,
      caraBayar,
    )),
    pesan(LAMA_TRIAL_HARI - 1, 'Hari terakhir', true, tulis(
      `${salam} Hari ini hari terakhir masa gratis ${NAMA_PRODUK} ${m.nama}. ${fakta}`,
      `Untuk lanjut, biayanya ${biaya}.`,
      caraBayar,
      'Kalau belum, tidak apa-apa. Latihannya berhenti, tidak ada tagihan, dan catatan kemajuannya tetap bisa dibuka.',
    )),
  ]
}

/** Pesan yang waktunya paling baru tiba (hari ini atau sebelumnya). */
export function pesanSekarang(daftar: readonly PesanTrial[], mulai: string, hariIni: string): PesanTrial {
  const n = selisihHari(mulai, hariIni)
  return [...daftar].reverse().find((p) => p.hari <= n) ?? daftar[0]
}

/** Apakah masa gratis penuh masih muat sebelum TKA, menurut kalender WIB. */
export function masihBisaTrial(kini: Date): boolean {
  const hariIni = new Date(kini.getTime() + 7 * 3600e3).toISOString().slice(0, 10)
  return selisihHari(hariIni, TANGGAL_TKA_SD_2027) >= HARI_MINIMAL_TRIAL
}
