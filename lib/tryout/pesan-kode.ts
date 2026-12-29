import { panggilanAnak } from '../panggilan.ts'

/**
 * Pesan WhatsApp berisi kode — fungsi MURNI. Tautannya halaman masuk, bukan satu paket: anak lalu melihat try out sesuai
 * jenjang dan jadwalnya sendiri.
 */
export function pesanKode(m: { nama: string; namaWali: string | null; kode: string; alamatMasuk: string }): string {
  return `Assalamu'alaikum Bapak/Ibu${m.namaWali ? ` ${m.namaWali}` : ''}. Kode Try Out TKA Bimbel Tera untuk ${m.nama}: *${m.kode}*. Buka ${m.alamatMasuk}, pilih tab "Kode", lalu masukkan kode tersebut. Kode ini juga dipakai untuk try out berikutnya. Terima kasih.`
}

/** Orang tua sudah mendaftar sendiri di SiapTKA, tetapi Try Out 1 belum dikerjakan. */
export function pesanBelumTryOut(m: { nama: string; namaWali: string | null; kode: string; alamat: string; produk: string }): string {
  const p = panggilanAnak(m.nama)
  return [
    `Assalamu'alaikum Bapak/Ibu${m.namaWali ? ` ${m.namaWali}` : ''}. Terima kasih sudah mendaftarkan ${p} di ${m.produk}.`,
    `Langkah pertamanya Try Out 1. Dari hasilnya, kami susun latihan yang sesuai untuk ${p}.`,
    `Buka: ${m.alamat}\nKode: *${m.kode}*`,
    'Kalau ada kendala, balas pesan ini. Kami bantu.',
  ].join('\n\n')
}
