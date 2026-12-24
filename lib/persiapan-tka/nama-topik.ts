/**
 * Nama topik versi anak untuk layar Persiapan TKA dan pesan ke orang tua. Nama di tabel `topik` ditulis untuk penyusun
 * soal ("Operasi +,−,×,÷ bilangan cacah (maks 4 angka) & estimasi") dan dipakai Misi, jadi tidak diubah di sana.
 */
const NAMA_ANAK: Record<string, string> = {
  'AC-13': 'Ciri-ciri bangun datar dan bangun ruang',
  'AC-14': 'Menyusun dan membayangkan bangun ruang',
  'AC-15': 'Satuan panjang, volume, dan berat',
  'AC-16': 'Membaca dan memeriksa diagram batang',
  'AC-17': 'Kelipatan dan faktor',
  'AC-18': 'Membandingkan dan mengurutkan pecahan',
  'AC-19': 'Pecahan sebagai bagian dari benda utuh',
  'AC-20': 'Mengurutkan pecahan, desimal, dan persen',
  'AC-21': 'Bilangan prima, KPK, dan FPB',
  'AC-22': 'Operasi hitung bilangan cacah',
  'AC-23': 'Operasi hitung campuran dengan pecahan',
  'AC-24': 'Mencari angka yang belum diketahui',
  'AC-25': 'Pangkat dan akar',
  'AC-26': 'Keliling dan luas bangun datar',
  'AC-27': 'Mencari panjang dari luas',
  'AC-28': 'Luas permukaan dan volume kubus atau balok',
  'AC-29': 'Menghitung besar sudut',
  'AC-30': 'Menghitung lama waktu',
  'AC-31': 'Membaca dan menyajikan data',
}

export const namaUntukAnak = (topikId: string, namaAsli: string): string => NAMA_ANAK[topikId] ?? namaAsli
