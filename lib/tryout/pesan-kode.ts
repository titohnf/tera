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
    `${p} boleh mengerjakannya di HP-nya sendiri, tablet, atau laptop. Tinggal teruskan pesan ini. Siapkan waktu sekitar 75 menit.`,
    'Kalau ada kendala, balas pesan ini. Kami bantu.',
  ].join('\n\n')
}

/** Pesan yang dikirim orang tua dari layar kode ke HP anaknya. Yang membacanya anak. */
export function pesanKeHpAnak(m: { nama: string; kode: string; alamat: string; produk: string }): string {
  return [
    `Halo ${panggilanAnak(m.nama)}, yuk mulai ${m.produk}!`,
    `1. Buka di HP yang mau kamu pakai:\n${m.alamat}`,
    `2. Kodemu *${m.kode}*. Kalau belum terisi, ketik dulu. Lalu tekan Masuk.`,
    '3. Kerjakan Try Out 1: 30 soal, paling lama 75 menit. Siapkan kertas dan pensil.',
    'Kode ini rahasia, jangan dibagikan ke grup.',
  ].join('\n\n')
}
