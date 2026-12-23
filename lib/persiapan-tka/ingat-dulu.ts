/**
 * Kartu "Ingat dulu": ringkasan SANGAT singkat (≤ 1 menit baca) per topik jalur Persiapan TKA, disusun dari
 * apa yang diminta soal TKA di topik itu. Angka contoh dihitung dengan kode saat penulisan. Bukan pengganti materi
 * Belajar; hanya penyegar sebelum latihan. Muncul hanya saat perlu (lihat `perluIngat`).
 */
export interface KartuIngat {
  topikId: string
  /** Satu kalimat inti. */
  inti: string
  /** 2–3 langkah/aturan pendek. */
  langkah: string[]
  contoh: { soal: string; jawab: string }
}

export const KARTU_INGAT: KartuIngat[] = [
  { topikId: 'AC-13', inti: 'Kenali bangun lewat sisi, sudut, dan rusuknya.', langkah: ['Persegi dan belah ketupat: keempat sisinya sama panjang. Hanya persegi yang sudutnya siku-siku semua.', 'Kubus dan balok: 6 sisi, 12 rusuk, 8 titik sudut. Prisma segitiga: 5 sisi, 9 rusuk, 6 titik sudut.', 'Soal "pilih semua": periksa tiap pilihan satu per satu.'], contoh: { soal: 'Bangun datar yang keempat sisinya sama panjang?', jawab: 'Persegi dan belah ketupat' } },
  { topikId: 'AC-14', inti: 'Banyak kubus satuan dalam balok = panjang × lebar × tinggi.', langkah: ['Hitung satu lapis dulu: panjang × lebar.', 'Kalikan dengan banyak lapis (tinggi).'], contoh: { soal: 'Balok dari kubus: 4 ke panjang, 3 ke lebar, 2 lapis.', jawab: '4 × 3 × 2 = 24 kubus' } },
  { topikId: 'AC-15', inti: 'Samakan satuan dulu sebelum menghitung.', langkah: ['1 km = 1.000 m, 1 m = 100 cm, 1 kg = 1.000 g, 1 liter = 1.000 mL.', 'Ubah semuanya ke satuan yang diminta, baru tambah atau kurangkan.'], contoh: { soal: '2,5 km ditambah 750 m, dalam meter?', jawab: '2.500 m + 750 m = 3.250 m' } },
  { topikId: 'AC-16', inti: 'Baca nilai setiap batang dan tulis dulu sebelum menjawab.', langkah: ['Selisih tertinggi dan terendah = batang tertinggi − batang terendah.', 'Jumlah seluruhnya = tambahkan nilai semua batang.'], contoh: { soal: 'Penjualan 24, 18, 30, 36, 12. Selisih tertinggi dan terendah?', jawab: '36 − 12 = 24' } },
  { topikId: 'AC-17', inti: '"Dibagi sama banyak tanpa sisa" berarti mencari faktor.', langkah: ['Faktor adalah bilangan yang membagi habis.', 'Kelipatan adalah hasil kali bilangan itu: 6, 12, 18, ...'], contoh: { soal: 'Faktor dari 36?', jawab: '1, 2, 3, 4, 6, 9, 12, 18, 36' } },
  { topikId: 'AC-18', inti: 'Pecahan senilai: kali atau bagi pembilang dan penyebut dengan bilangan yang sama.', langkah: ['3/5 = 6/10 = 9/15 = 12/20.', 'Membandingkan: samakan penyebutnya dulu, lalu lihat pembilangnya.'], contoh: { soal: 'Mana lebih besar, 3/4 atau 5/8?', jawab: '3/4 = 6/8, jadi 3/4 lebih besar' } },
  { topikId: 'AC-19', inti: 'Pecahan = bagian yang ditanya ÷ seluruhnya.', langkah: ['Baca yang ditanya: bagian yang terjual, atau yang tersisa?', 'Sederhanakan, dan cek pilihan lain yang senilai.'], contoh: { soal: '9 dari 12 kue terjual. Bagian terjual?', jawab: '9/12 = 3/4 (sisanya 3/12 = 1/4)' } },
  { topikId: 'AC-20', inti: 'Ubah semua bilangan ke bentuk yang sama sebelum mengurutkan.', langkah: ['Pecahan → desimal (bagi pembilang dengan penyebut). Persen → bagi 100.', 'Setelah sama bentuknya, bandingkan dari angka paling kiri.'], contoh: { soal: 'Urutkan dari terkecil: 3/4, 0,8, 70%, 7/8.', jawab: '0,70 → 0,75 → 0,8 → 0,875, yaitu 70%, 3/4, 0,8, 7/8' } },
  { topikId: 'AC-21', inti: 'Prima: tepat dua faktor. KPK: kapan bersamaan lagi. FPB: pembagi sama terbesar.', langkah: ['Prima: 2, 3, 5, 7, 11, 13, ... (1 bukan prima).', 'Dua hal berulang tiap a dan b: bersamaan lagi tiap KPK(a, b).', 'Membagi dua jumlah sama banyak terbesar: FPB.'], contoh: { soal: 'Lampu menyala tiap 6 dan 8 detik, bersamaan di detik 0. Bersamaan lagi?', jawab: 'KPK(6, 8) = 24, jadi detik ke-24' } },
  { topikId: 'AC-22', inti: 'Tulis dulu operasinya dari kalimat soal, hitung, lalu cek masuk akal.', langkah: ['Memperkirakan: bulatkan angka dulu, baru hitung.', 'Kembalian = uang yang dibayar − total harga.', 'Perhatikan kata "lebih dari" dan "paling sedikit": angka batasnya sendiri tidak ikut.'], contoh: { soal: '3 karung Rp298.000, bayar Rp1.000.000. Perkiraan kembalian?', jawab: '3 × 300.000 = 900.000, kembalian ± 100.000' } },
  { topikId: 'AC-23', inti: '"Sekian bagian dari" berarti dikali.', langkah: ['2/3 dari 12 = 12 ÷ 3 × 2.', 'Kerjakan "dari" dulu, baru tambah atau kurang.'], contoh: { soal: '2/3 dari 12 butir, lalu ditambah 5 butir.', jawab: '8 + 5 = 13 butir' } },
  { topikId: 'AC-24', inti: 'Cari yang belum diketahui dengan membalik operasinya.', langkah: ['Kalau "+" di soal, balik dengan "−". Kalau "×", balik dengan "÷".', 'Kerjakan dari operasi terakhir ke yang pertama.'], contoh: { soal: 'n + 275 = 1.040. Berapa n? Lalu 4 × p − 15 = 65, berapa p?', jawab: 'n = 1.040 − 275 = 765. p: 65 + 15 = 80, 80 ÷ 4 = 20' } },
  { topikId: 'AC-25', inti: 'Pangkat dua = dikali dirinya sendiri, bukan dikali 2.', langkah: ['Pangkat tiga = dikali dirinya tiga kali. Akar adalah kebalikannya.', 'Hitung tiap pangkat dulu, baru jumlahkan.'], contoh: { soal: '12² + 5³?', jawab: '144 + 125 = 269' } },
  { topikId: 'AC-26', inti: 'Pecah bangun menjadi bagian yang kamu kenal, atau kurangi dari persegi panjang besar.', langkah: ['Luas bangun L = luas persegi panjang besar − luas pojok yang diambil.', 'Keliling bangun L (pojok siku-siku) sama dengan keliling persegi panjang besarnya.'], contoh: { soal: 'Persegi panjang 10 m × 8 m, pojok 4 m × 3 m diambil. Luasnya?', jawab: '80 − 12 = 68 m² (kelilingnya tetap 36 m)' } },
  { topikId: 'AC-27', inti: 'Luas = panjang × lebar, jadi panjang = luas ÷ lebar.', langkah: ['Pastikan satuannya sama.', 'Cek kembali dengan mengalikan.'], contoh: { soal: 'Luas 144 m², lebar 8 m. Panjang?', jawab: '144 ÷ 8 = 18 m (cek: 18 × 8 = 144)' } },
  { topikId: 'AC-28', inti: 'Kubus: luas permukaan = 6 × sisi × sisi. Balok: volume = p × l × t.', langkah: ['Luas permukaan = jumlah semua sisi (luas kertas pembungkus).', 'Volume = isi (air dalam akuarium). 1.000 cm³ = 1 liter.'], contoh: { soal: 'Kubus rusuk 5 cm, luas kertas pembungkus? Akuarium 60 × 40 × 30 cm, isinya?', jawab: '6 × 25 = 150 cm². 72.000 cm³ = 72 liter' } },
  { topikId: 'AC-29', inti: 'Satu putaran jam 360°, jarak antarangka 30°.', langkah: ['Sudut dari angka 12 ke angka n = n × 30°.', 'Siku-siku (90°) terjadi pukul 3.00 dan 9.00.'], contoh: { soal: 'Sudut jarum pukul 04.00 tepat?', jawab: '4 × 30° = 120°' } },
  { topikId: 'AC-30', inti: 'Kurangkan jam dengan jam, menit dengan menit. Kalau menit kurang, pinjam 1 jam = 60 menit.', langkah: ['Ubah ke menit semua kalau bingung.', 'Durasi total = jumlahkan semua bagian.'], contoh: { soal: '13.20 sampai 15.55 berapa lama?', jawab: '2 jam 35 menit (155 menit)' } },
  { topikId: 'AC-31', inti: 'Baca tabel baris demi baris, jangan menebak dari bentuknya.', langkah: ['Rata-rata = jumlah semua data ÷ banyak data.', 'Tulis dulu angka yang kamu butuhkan dari tabel.'], contoh: { soal: 'Pengunjung 12, 18, 15, 21, 9. Rata-ratanya?', jawab: '75 ÷ 5 = 15' } },
]

export function kartuIngat(topikId: string | null | undefined): KartuIngat | null {
  return KARTU_INGAT.find((k) => k.topikId === topikId) ?? null
}

/**
 * Topik mana yang perlu kartu hari ini — fungsi MURNI. Kartu muncul bila topik itu BARU pertama kali dilatih,
 * atau pada sesi terakhirnya anak salah ≥ 2 soal di topik itu. Selain itu tidak muncul (tidak jadi beban).
 * `riwayat`: topik → daftar hasil per sesi lama (urut waktu), tiap sesi berupa jumlah soal dan jumlah salah.
 */
export function perluIngat(topikHariIni: readonly string[], riwayat: ReadonlyMap<string, readonly { soal: number; salah: number }[]>, maks = 2): string[] {
  const hasil: string[] = []
  for (const t of new Set(topikHariIni)) {
    if (!kartuIngat(t)) continue
    const r = riwayat.get(t) ?? []
    const baru = r.length === 0
    const kemarinSulit = r.length > 0 && r[r.length - 1].salah >= 2
    if (baru || kemarinSulit) hasil.push(t)
  }
  return hasil.slice(0, maks)
}
