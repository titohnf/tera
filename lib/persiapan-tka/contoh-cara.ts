/**
 * Contoh cara langkah demi langkah, dua per topik. Tampil sesudah putaran yang belum lulus, dan sebelum soal pertama sebuah
 * topik untuk anak di jalur dasar. Topik yang belum punya contoh memakai ringkasannya (`ingat-dulu.ts`).
 * Ditulis 26 Des 2026; pemilik menyetujui menampilkannya sebelum diperiksa guru. Ubah isinya di sini saja.
 */
export interface DiagramBatang {
  alt: string
  batang: { nama: string; nilai: number }[]
  /** Jarak garis bantu, dan angka teratasnya. */
  jarak: number
  maks: number
}

export interface ContohCara {
  soal: string
  diagram?: DiagramBatang
  langkah: { judul: string; isi: string }[]
  simpulan: string
}

const c = (soal: string, langkah: [string, string][], simpulan: string, diagram?: DiagramBatang): ContohCara => ({ soal, diagram, langkah: langkah.map(([judul, isi]) => ({ judul, isi })), simpulan })

const CONTOH: Record<string, ContohCara[]> = {
  'AC-22': [
    c('Ibu membeli 4 dus air minum. Isi tiap dus 24 botol. Sudah diminum 15 botol. Berapa botol yang tersisa?', [
      ['Cari yang diketahui', 'Ada 4 dus, isinya masing-masing 24 botol. Diminum 15 botol.'],
      ['Hitung semua botol dulu', '4 × 24 = 96 botol.'],
      ['Kurangi yang diminum', '96 − 15 = 81 botol.'],
    ], 'Jadi, tersisa 81 botol.'),
    c('Sebanyak 175 siswa pergi naik bus. Satu bus paling banyak memuat 40 siswa. Paling sedikit berapa bus yang dibutuhkan?', [
      ['Bagi siswa ke dalam bus', '175 ÷ 40 = 4, sisa 15.'],
      ['Baca arti hasilnya', '4 bus penuh memuat 4 × 40 = 160 siswa. Masih ada 15 siswa.'],
      ['Tambah bus untuk sisanya', '15 siswa itu tetap butuh 1 bus. 4 + 1 = 5 bus.'],
    ], 'Jadi, dibutuhkan 5 bus.'),
  ],
  'AC-17': [
    c('Lampu merah berkedip tiap 6 detik. Lampu hijau berkedip tiap 8 detik. Baru saja keduanya berkedip bersamaan. Berapa detik lagi keduanya berkedip bersamaan?', [
      ['Tulis kelipatan 6', '6, 12, 18, 24, 30, ...'],
      ['Tulis kelipatan 8', '8, 16, 24, 32, ...'],
      ['Cari angka sama yang paling kecil', 'Angka yang ada di kedua daftar dan paling kecil adalah 24.'],
    ], 'Jadi, keduanya berkedip bersamaan 24 detik lagi.'),
    c('Ada 24 kue. Kue itu dimasukkan ke beberapa kotak dengan isi sama banyak, tanpa sisa. Isi tiap kotak lebih dari 4 dan kurang dari 10. Berapa isi tiap kotak yang mungkin?', [
      ['Pahami artinya', 'Dibagi sama banyak tanpa sisa berarti kita mencari faktor dari 24.'],
      ['Tulis semua faktor 24', '1, 2, 3, 4, 6, 8, 12, 24.'],
      ['Pilih yang sesuai syarat', 'Yang lebih dari 4 dan kurang dari 10 adalah 6 dan 8.'],
    ], 'Jadi, isi tiap kotak bisa 6 kue atau 8 kue.'),
  ],
  'AC-18': [
    c('Mana yang lebih besar, 2/3 atau 3/5?', [
      ['Cari penyebut yang sama', '15 bisa dibagi 3 dan bisa dibagi 5.'],
      ['Ubah kedua pecahan', '2/3 = 10/15 karena atas dan bawah dikali 5. 3/5 = 9/15 karena atas dan bawah dikali 3.'],
      ['Bandingkan pembilangnya', '10 lebih besar dari 9.'],
    ], 'Jadi, 2/3 lebih besar dari 3/5.'),
    c('Urutkan dari yang terkecil: 1/2, 3/8, 3/4.', [
      ['Samakan penyebutnya menjadi 8', '1/2 = 4/8. 3/8 tetap. 3/4 = 6/8.'],
      ['Urutkan pembilangnya', '3, lalu 4, lalu 6.'],
      ['Tulis lagi pecahan awalnya', '3/8, lalu 1/2, lalu 3/4.'],
    ], 'Jadi, urutannya 3/8, 1/2, 3/4.'),
  ],
  'AC-15': [
    c('Tali sepanjang 3,5 meter dipotong 80 cm. Berapa cm sisa tali itu?', [
      ['Lihat satuannya', 'Yang satu meter, yang lain cm. Samakan dulu menjadi cm.'],
      ['Ubah meter ke cm', '1 meter = 100 cm, jadi 3,5 × 100 = 350 cm.'],
      ['Kurangi', '350 − 80 = 270 cm.'],
    ], 'Jadi, sisa tali 270 cm.'),
    c('Sebuah teko berisi 2 liter sirup. Sirup dituang ke gelas. Tiap gelas berisi 250 mL. Berapa gelas yang terisi?', [
      ['Samakan satuannya', '1 liter = 1.000 mL, jadi 2 liter = 2.000 mL.'],
      ['Pilih operasinya', 'Sirup dibagi rata ke gelas, jadi dibagi.'],
      ['Hitung', '2.000 ÷ 250 = 8.'],
    ], 'Jadi, terisi 8 gelas.'),
  ],
  'AC-13': [
    c('Sebuah bangun datar punya 4 sisi yang sama panjang. Tidak ada sudutnya yang siku-siku. Bangun apakah itu?', [
      ['Pakai ciri pertama', 'Bangun dengan 4 sisi sama panjang adalah persegi dan belah ketupat.'],
      ['Pakai ciri kedua', 'Semua sudut persegi siku-siku, jadi bukan persegi.'],
      ['Lihat yang tersisa', 'Yang cocok dengan kedua ciri hanya belah ketupat.'],
    ], 'Jadi, bangun itu belah ketupat.'),
    c('Rafi membuat kerangka prisma segitiga dari lidi. Satu rusuk memakai satu lidi. Berapa lidi yang dibutuhkan?', [
      ['Hitung rusuk alas', 'Alasnya segitiga, jadi ada 3 rusuk.'],
      ['Hitung rusuk tutup', 'Tutupnya juga segitiga, jadi ada 3 rusuk.'],
      ['Hitung rusuk tegak, lalu jumlahkan', 'Ada 3 rusuk tegak. 3 + 3 + 3 = 9.'],
    ], 'Jadi, dibutuhkan 9 lidi.'),
  ],
  'AC-16': [
    c('Diagram ini menunjukkan banyak pengunjung perpustakaan. Berapa selisih pengunjung Senin dan Selasa?', [
      ['Baca batang Senin', 'Ujungnya tepat di garis 20, jadi 20 orang.'],
      ['Baca batang Selasa', 'Ujungnya tepat di tengah antara 30 dan 40, jadi 35 orang.'],
      ['Cari selisihnya', '35 − 20 = 15 orang.'],
    ], 'Jadi, selisihnya 15 orang.', { alt: 'Diagram batang pengunjung perpustakaan: batang Senin tepat di garis 20, batang Selasa di tengah antara garis 30 dan 40.', batang: [{ nama: 'Senin', nilai: 20 }, { nama: 'Selasa', nilai: 35 }], jarak: 10, maks: 40 }),
    c('Diagram ini menunjukkan banyak buku yang dibaca empat anak. Berapa rata-rata buku yang dibaca tiap anak?', [
      ['Baca nilai semua batang', '8, 12, 6, dan 14.'],
      ['Jumlahkan', '8 + 12 + 6 + 14 = 40 buku.'],
      ['Bagi dengan banyak anak', 'Ada 4 anak. 40 ÷ 4 = 10.'],
    ], 'Jadi, rata-ratanya 10 buku.', { alt: 'Diagram batang buku yang dibaca: Ani 8, Budi 12, Citra 6, dan Dedi 14.', batang: [{ nama: 'Ani', nilai: 8 }, { nama: 'Budi', nilai: 12 }, { nama: 'Citra', nilai: 6 }, { nama: 'Dedi', nilai: 14 }], jarak: 2, maks: 14 }),
  ],
}

/** Contoh untuk topik ini; bergantian menurut banyaknya putaran yang sudah selesai. Null bila belum ada. */
export function contohCara(topikId: string | null, ke: number): ContohCara | null {
  const isi = topikId ? CONTOH[topikId] : undefined
  return isi ? isi[ke % isi.length] : null
}

/** Semua contoh yang bisa ditulis tanpa gambar, dikelompokkan per topik. Untuk halaman publik /contoh-soal. */
export const contohTanpaGambar = (): [string, ContohCara[]][] =>
  Object.entries(CONTOH)
    .map(([topik, isi]): [string, ContohCara[]] => [topik, isi.filter((x) => !x.diagram)])
    .filter(([, isi]) => isi.length > 0)
