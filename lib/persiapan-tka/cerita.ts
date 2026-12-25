/**
 * Cerita orang tua di halaman depan.
 *
 * `contoh: true` = KARANGAN untuk melihat tata letak. Yang bertanda contoh hanya disimpan sebagai acuan dan
 * tidak pernah tampil. Selama belum ada cerita asli, segmennya berisi MANFAAT. Ganti contohnya dengan cerita asli yang
 * sudah diizinkan orangnya, lalu hapus tandanya: begitu ada minimal tiga, segmennya kembali menjadi cerita orang tua.
 */
export interface Cerita {
  judul: string
  isi: string
  nama: string
  asal: string
  gambar: string
  warna: string
  contoh?: true
}

const SEMUA: Cerita[] = [
  { judul: 'Belajar anak lebih teratur', isi: 'Dulu saya bingung harus mulai dari mana, bukunya banyak sekali. Sekarang tiap habis magrib anak saya buka latihannya sendiri. Soalnya sudah disiapkan, jadi saya tinggal menemani di sebelahnya.', nama: 'Ibu Rina', asal: 'SD di Depok', gambar: '/tka/ava1.svg', warna: '#cfe0fb', contoh: true },
  { judul: 'Tahu apa yang perlu dibantu', isi: 'Saya kira anak saya kurang di semua materi. Setelah try out, ternyata yang paling perlu dilatih itu pecahan. Sekarang belajarnya lebih terarah, saya juga tahu harus membantu di mana.', nama: 'Bapak Hendra', asal: 'SD di Bekasi', gambar: '/tka/ava2.svg', warna: '#cdebe4', contoh: true },
  { judul: 'Paham dari pembahasannya', isi: 'Yang paling saya suka itu pembahasannya. Begitu jawabannya salah, anak langsung bisa baca caranya, tidak perlu menunggu saya pulang kerja. Kadang malah dia yang menjelaskan ke saya.', nama: 'Ibu Dewi', asal: 'SD di Jakarta', gambar: '/tka/ava3.svg', warna: '#ffe6bf', contoh: true },
  { judul: 'Cukup 15 menit sehari', isi: 'Awalnya saya ragu, apa cukup 15 menit sehari. Ternyata justru karena sebentar, anak saya mau mengerjakannya setiap hari. Dia masih sempat main, dan saya bisa lihat latihannya sudah sampai mana.', nama: 'Ibu Maya', asal: 'SD di Bogor', gambar: '/tka/ava4.svg', warna: '#cfe0fb', contoh: true },
]

export const CERITA_MINIMAL = 3

/** Cerita asli yang boleh tampil; kosong bila jumlahnya belum cukup. */
export function ceritaTampil(semua: readonly Cerita[] = SEMUA): Cerita[] {
  const boleh = semua.filter((c) => !c.contoh)
  return boleh.length >= CERITA_MINIMAL ? boleh : []
}

export interface Manfaat {
  ikon: 'topik' | 'waktu' | 'pembahasan' | 'laporan'
  judul: string
  isi: string
  warna: string
}

/** Isi segmen selama belum ada cerita asli. Bukan kutipan siapa pun; tiap kalimat harus benar di aplikasi. */
export const MANFAAT: readonly Manfaat[] = [
  { ikon: 'topik', judul: 'Tahu apa yang perlu dibantu', isi: 'Hasil try out menunjukkan topik yang sudah benar dan yang perlu dilatih, jadi Anda tahu harus mulai dari mana.', warna: '#cfe0fb' },
  { ikon: 'waktu', judul: 'Tidak perlu menyusun latihan', isi: 'Soal setiap latihan sudah dipilihkan sesuai kemampuan anak. Anda cukup mengingatkan dan menemani.', warna: '#ffe6bf' },
  { ikon: 'pembahasan', judul: 'Anak bisa belajar sendiri', isi: 'Setelah menjawab, anak langsung bisa membaca pembahasannya, juga saat Anda belum pulang kerja.', warna: '#cdebe4' },
  { ikon: 'laporan', judul: 'Kemajuannya bisa dipantau', isi: 'Di halaman khusus orang tua, Anda bisa melihat hasil try out, topik yang sedang dilatih, dan contoh soalnya.', warna: '#cfe0fb' },
]
