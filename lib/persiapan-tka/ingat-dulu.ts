/**
 * Kartu "Ingat dulu": ringkasan singkat (±2 menit baca; cakupannya diuji dengan pemeriksa buta terhadap seluruh soal topik) per topik jalur Persiapan TKA, disusun dari
 * apa yang diminta soal TKA di topik itu. Angka contoh dihitung dengan kode saat penulisan. Bukan pengganti materi
 * Belajar; hanya penyegar sebelum latihan. Muncul hanya saat perlu (lihat `perluIngat`).
 */
export interface KartuIngat {
  topikId: string
  /** Satu kalimat inti. */
  inti: string
  /** Aturan, istilah, dan cara yang diuji soal TKA di topik ini. */
  langkah: string[]
  /** Tiga langkah terpenting (indeks `langkah`) yang langsung terlihat; sisanya di balik "Lihat selengkapnya". */
  utama: [number, number, number]
  contoh: { soal: string; jawab: string }[]
}

export const KARTU_INGAT: KartuIngat[] = [
  {
    topikId: 'AC-13',
    inti: 'Kenali bangun lewat sisi, sudut, rusuk, dan sumbu simetrinya.',
    utama: [0, 3, 7],
    langkah: [
      'Persegi panjang: sisi berhadapan sama panjang, 4 sudut siku-siku. Persegi: keempat sisi sama dan 4 sudut siku-siku, jadi persegi adalah persegi panjang khusus.',
      'Belah ketupat: keempat sisi sama, tetapi sudutnya tidak siku-siku (bukan persegi). Jajar genjang: sisi berhadapan sejajar dan sama panjang, sudut berhadapan sama besar. Trapesium: tepat 1 pasang sisi sejajar.',
      'Segitiga: jumlah sudut 180°. Sama sisi (3 sisi sama), sama kaki (2 sisi sama), siku-siku (1 sudut 90°).',
      'Bangun ruang: kubus dan balok punya 6 sisi, 12 rusuk, 8 titik sudut. Prisma segi-n: n + 2 sisi, 3n rusuk, 2n titik sudut. Limas segi-n: n + 1 sisi, 2n rusuk, n + 1 titik sudut.',
      'Tabung: 3 sisi, 2 rusuk (tepi alas dan tutup), tanpa titik sudut. Kerucut: 2 sisi, 1 rusuk, 1 titik puncak. Bola: 1 sisi lengkung, tanpa rusuk dan titik sudut.',
      'Soal "pilih semua": periksa tiap pilihan satu per satu. Bangun tetap sama walau diputar.',
      'Pandangan benda: lingkaran + persegi panjang → tabung; persegi + persegi → kubus; persegi panjang + persegi → balok. Bola tampak lingkaran dari sudut mana pun.',
      'Sumbu simetri: persegi 4, persegi panjang 2, belah ketupat 2, segitiga sama sisi 3, layang-layang 1, jajar genjang 0.',
      'Jaring-jaring: kubus = 6 persegi; tabung = 2 lingkaran + 1 persegi panjang; limas segiempat = 1 persegi + 4 segitiga.',
      'Balok punya 4 rusuk panjang, 4 rusuk lebar, 4 rusuk tinggi. Titik pertemuan rusuk disebut titik sudut. Sudut berdekatan jajar genjang berjumlah 180°. Jangan terjebak: diagonal jajar genjang tidak harus sama panjang (hanya persegi panjang yang diagonalnya sama). Segitiga tumpul tetap bisa sama kaki, asal dua sisinya sama panjang.',
    ],
    contoh: [
      { soal: 'Bangun datar yang keempat sisinya sama panjang?', jawab: 'Persegi dan belah ketupat' },
      { soal: 'Rusuk limas segiempat (n = 4)?', jawab: '2 × 4 = 8 rusuk, 5 sisi, 5 titik sudut' },
    ],
  },
  {
    topikId: 'AC-14',
    inti: 'Hitung kubus satuan lapis demi lapis.',
    utama: [0, 1, 2],
    langkah: [
      'Balok penuh: kubus satu lapis (panjang × lebar) dikali banyak lapis (tinggi), jadi p × l × t.',
      'Kalau tiap lapis berbeda (tangga, menara), hitung tiap lapis lalu JUMLAHKAN, jangan dikalikan.',
      'Mencari ukuran yang hilang: volume ÷ (p × l).',
      'Pandangan atas atau depan tidak menunjukkan tinggi tumpukan; bayangkan bangun dari beberapa arah.',
      'Jaring-jaring: bayangkan dilipat. Kubus dari 6 persegi sama yang menutup semua sisi tanpa tumpang tindih.',
      'Kubus 3 × 3 × 3 dicat luarnya: 8 kubus kena 3 sisi (pojok), 12 kubus 2 sisi (rusuk), 6 kubus 1 sisi (tengah sisi), 1 kubus tidak kena.',
      'Bangun ruang gabungan: sisi yang saling menempel tertutup, tidak terhitung (kubus + limas = 5 + 4 = 9 sisi terlihat). Bangun yang diputar atau dimiringkan tetap bangun yang sama.',
      'Jaring-jaring tabung: 2 lingkaran + 1 persegi panjang. Limas segiempat: 1 persegi + 4 segitiga. Banyak bidang jaring-jaring = banyak sisi bangun.',
      'Pandangan depan dan atas sama-sama persegi panjang → balok. Memotong balok menghasilkan dua balok kecil; memotong tabung atau kerucut mendatar menghasilkan bangun serupa yang lebih kecil.',
      'Memuat kubus kecil ke dalam balok: bagi tiap ukuran balok dengan rusuk kubus, lalu kalikan. Susunan kubus bisa punya rongga di dalam yang tidak tampak dari luar, jadi tampak persegi panjang dari semua sisi belum tentu balok utuh: hitung dulu banyak kubusnya. Dadu: sisi yang berlawanan selalu berjumlah 7 (1–6, 2–5, 3–4).',
    ],
    contoh: [
      { soal: 'Balok dari kubus: 4 ke panjang, 3 ke lebar, 2 lapis.', jawab: '4 × 3 × 2 = 24 kubus' },
      { soal: 'Tangga tiga lapis: 5, 3, dan 1 kubus.', jawab: '5 + 3 + 1 = 9 kubus' },
    ],
  },
  {
    topikId: 'AC-15',
    inti: 'Samakan satuan dulu. Ke satuan lebih kecil dikali, ke lebih besar dibagi.',
    utama: [0, 1, 2],
    langkah: [
      'Panjang: 1 km = 1.000 m, 1 m = 100 cm = 1.000 mm, jadi 1 km = 1.000.000 mm.',
      'Berat: 1 ton = 1.000 kg, 1 kg = 10 hg = 1.000 g, 1 hg = 100 g.',
      'Volume: 1 liter = 1.000 mL = 1.000 cm³.',
      'Kesetaraan berantai: 1 A = 2 B dan 1 B = 3 C, maka 1 A = 2 × 3 = 6 C.',
      'Selalu tulis satuan di jawaban. Pilih satuan yang cocok: m untuk jalan, kg untuk beras, liter untuk isi botol.',
      'Patokan ukuran: pintu ± 2 m, pensil 15–20 cm, ayam 1–2 kg, botol minum ± 1 liter.',
      'Menggeser koma: ke satuan yang tiga tingkat lebih kecil (km → m, kg → g, liter → mL) kali 1.000; sebaliknya bagi 1.000.',
    ],
    contoh: [
      { soal: '2,5 km ditambah 750 m, dalam meter?', jawab: '2.500 m + 750 m = 3.250 m' },
      { soal: '1 kg = 2 bata dan 1 bata = 3 ons. 1 kg = … ons?', jawab: '2 × 3 = 6 ons' },
    ],
  },
  {
    topikId: 'AC-16',
    inti: 'Baca sumbu dulu, lalu nilai tiap batang.',
    utama: [0, 1, 4],
    langkah: [
      'Sumbu datar berisi kategori; sumbu tegak berisi nilai (skala). Angka di sumbu tegak menunjukkan nilai tiap batang.',
      'Selisih = batang tertinggi − batang terendah. Rata-rata = jumlah semua batang ÷ banyak batang.',
      'Diagram yang baik: sumbu tegak mulai dari 0, jarak antarlabel sama, cukup untuk nilai tertinggi, lebar batang sama.',
      'Sumbu boleh tidak mulai dari 0 bila datanya berdekatan, asalkan diberi tanda. Tanpa tanda, selisih tampak lebih besar dan bisa menyesatkan.',
      'Batang yang berhenti di antara dua garis label bernilai di antara kedua label itu.',
      'Urutan kategori di sumbu datar boleh disesuaikan (misalnya menurut waktu).',
    ],
    contoh: [
      { soal: 'Penjualan: 24, 18, 30, 36, 12. Selisih tertinggi dan terendah? Rata-rata?', jawab: '36 − 12 = 24. Jumlah 120 ÷ 5 = 24' },
    ],
  },
  {
    topikId: 'AC-17',
    inti: '"Dibagi sama banyak tanpa sisa" berarti faktor. "Berulang bersamaan" berarti kelipatan persekutuan.',
    utama: [0, 1, 5],
    langkah: [
      'Faktor 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. Faktor persekutuan adalah faktor yang dimiliki dua bilangan sekaligus.',
      'Kelipatan 4: 4, 8, 12, 16, ... Kelipatan persekutuan 4 dan 6: 12, 24, 36, ...; yang terkecil 12 (KPK).',
      'Jumlah atau selisih dua kelipatan 6 tetap kelipatan 6. Hasil kali dua bilangan belum tentu KPK-nya.',
      'Cek kelipatan 4: dua angka terakhir habis dibagi 4 (1.324: 24 ÷ 4 = 6, ya).',
      'Genap habis dibagi 2; bilangan ganjil tidak punya faktor genap. Prima: tepat dua faktor.',
      'Kelipatan adalah hasil kali dengan 1, 2, 3, ...; angka 0 tidak dihitung.',
    ],
    contoh: [
      { soal: 'Lonceng berbunyi tiap 4 dan 6 menit, bersamaan sekarang. Bersamaan lagi?', jawab: 'KPK(4, 6) = 12 menit lagi' },
    ],
  },
  {
    topikId: 'AC-18',
    inti: 'Pecahan senilai: kali atau bagi pembilang dan penyebut dengan bilangan yang sama.',
    utama: [1, 2, 3],
    langkah: [
      'Pembilang = bagian yang diambil. Penyebut = banyak bagian sama besar.',
      '3/5 = 6/10 = 9/15. Menyederhanakan: bagi dengan faktor persekutuan sampai tidak bisa lagi.',
      'Membandingkan: samakan penyebut, lalu bandingkan pembilang. Pembilang sama: penyebut LEBIH besar berarti pecahan LEBIH kecil.',
      'Sisa = 1 − bagian yang sudah dipakai (1 − 3/5 = 2/5).',
      'Ke desimal: bagi pembilang dengan penyebut (3/5 = 0,6; 1/8 = 0,125). Ke persen: kali 100% (2/5 = 40%; 1/8 = 12,5%).',
      'Perkalian silang: a/b dan c/d dibandingkan lewat a × d dan c × b (3/4 dan 4/5: 3 × 5 = 15 dan 4 × 4 = 16, jadi 4/5 lebih besar).',
    ],
    contoh: [
      { soal: 'Mana lebih besar, 3/4 atau 5/8?', jawab: '3/4 = 6/8, jadi 3/4 lebih besar' },
    ],
  },
  {
    topikId: 'AC-19',
    inti: 'Pecahan = bagian ÷ seluruh, dengan bagian yang SAMA besar.',
    utama: [0, 4, 5],
    langkah: [
      'Kalau bagiannya tidak sama besar, itu bukan pecahan.',
      'Garis bilangan dari 0 sampai N dibagi sama besar: hitung banyak bagian, nilai tiap bagian, lalu posisi titik.',
      'Sejati: pembilang < penyebut. Tidak murni: pembilang ≥ penyebut. Campuran: bilangan bulat + pecahan.',
      'Campuran ke biasa: bulat × penyebut + pembilang (2 1/3 = (2 × 3 + 1)/3 = 7/3). Sebaliknya: bagi pembilang dengan penyebut.',
      'Pecahan dari jumlah: 3/5 dari 40 = 40 ÷ 5 × 3 = 24.',
      'Penyebut sama dijumlah: pembilang ditambah, penyebut tetap (5/6 + 4/6 = 9/6 = 1 1/2).',
      'Pecahan senilai dan menyederhanakan: kali atau bagi pembilang dan penyebut dengan bilangan sama (4/6 = 2/3; 3/4 = 6/8).',
      'Pecahan ke desimal dan persen: 3/5 = 0,6 = 60%; 6/16 = 3/8 = 0,375 = 37,5%.',
      'Pada garis bilangan, makin ke kanan nilainya makin besar.',
    ],
    contoh: [
      { soal: '9 dari 12 kue terjual. Bagian terjual?', jawab: '9/12 = 3/4. Sisanya 3/12 = 1/4' },
    ],
  },
  {
    topikId: 'AC-20',
    inti: 'Ubah semua bilangan ke bentuk yang sama sebelum mengurutkan.',
    utama: [0, 1, 3],
    langkah: [
      'Pecahan ke desimal: pembilang ÷ penyebut. Persen ke desimal: ÷ 100 (65% = 0,65).',
      '"Persen" berarti per seratus. Desimal ke persen: kali 100 (0,8 = 80%). Persen ke pecahan: 65% = 65/100 = 13/20.',
      'Nilai tempat: 0,1 persepuluhan; 0,01 perseratusan; 0,001 perseribuan.',
      'Bandingkan dari angka paling kiri setelah koma; samakan banyak angka (0,8 = 0,80).',
    ],
    contoh: [
      { soal: 'Urutkan dari terkecil: 3/4, 0,8, 70%, 7/8.', jawab: '0,70 → 0,75 → 0,8 → 0,875, yaitu 70%, 3/4, 0,8, 7/8' },
    ],
  },
  {
    topikId: 'AC-21',
    inti: 'Prima: tepat dua faktor. KPK: kapan bersamaan lagi. FPB: dibagi sama banyak terbesar.',
    utama: [0, 4, 1],
    langkah: [
      'Prima: 2, 3, 5, 7, 11, 13, ... (1 bukan prima). Komposit: lebih dari dua faktor.',
      'Faktorisasi prima (pohon faktor): pecah terus sampai semuanya prima. 36 = 2 × 2 × 3 × 3.',
      'Mencari KPK dan FPB: daftar kelipatan atau faktor, atau faktorisasi prima.',
      'FPB ≤ bilangan terkecil; KPK ≥ bilangan terbesar. FPB × KPK = hasil kali kedua bilangan. Kalau satu bilangan kelipatan yang lain: KPK = yang besar, FPB = yang kecil.',
      'Berulang dan bersamaan lagi → KPK. Dibagi sama banyak, kelompok sebesar mungkin → FPB.',
      'Faktor = pembagi, selalu ≤ bilangan (faktor 12: 1, 2, 3, 4, 6, 12). Kelipatan = hasil kali, selalu ≥ bilangan. "3 faktor dari 12" benar; "24 kelipatan 12" benar; "20 faktor dari 5" salah.',
      'Faktor prima = faktor yang prima (12 → 2 dan 3). Banyak faktor: daftar semua (28: 1, 2, 4, 7, 14, 28 = 6 faktor).',
      'Tiga bilangan: faktorisasi prima masing-masing. FPB = prima yang ada di semuanya (pangkat terkecil); KPK = semua prima (pangkat terbesar).',
    ],
    contoh: [
      { soal: 'Lampu menyala tiap 6 dan 8 detik, bersamaan di detik 0. Bersamaan lagi?', jawab: 'KPK(6, 8) = 24, detik ke-24' },
      { soal: '12 apel dan 18 jeruk dibagi sama banyak, sebanyak mungkin bungkus?', jawab: 'FPB(12, 18) = 6 bungkus' },
    ],
  },
  {
    topikId: 'AC-22',
    inti: 'Tulis dulu operasinya dari kalimat soal, hitung, lalu cek masuk akal.',
    utama: [1, 3, 5],
    langkah: [
      'Pembulatan: lihat angka di kanan tempat yang dibulatkan; 5 ke atas naik, kurang dari 5 tetap. 298.000 ke ratusan ribu = 300.000.',
      'Memperkirakan: bulatkan dulu, baru hitung.',
      'Tambah dan kali boleh ditukar atau dikelompokkan; kurang dan bagi tidak.',
      'Pembagian bersusun: sisa lebih kecil dari pembagi (175 ÷ 4 = 43 sisa 3). Soal cerita (jumlah bus): bila ada sisa, tambah satu.',
      'Pengurangan bersusun: pinjam berantai bila ada angka nol (1.000 − 357 = 643). Perkalian bersusun: tiap baris bergeser satu tempat.',
      'Kembalian = uang yang dibayar − total harga. "Lebih dari" tidak termasuk angka batasnya.',
      'Urutan hitung campuran: kurung dulu, lalu kali dan bagi, baru tambah dan kurang. Pengurangan tidak asosiatif: (10 − 5) − 2 = 3, tetapi 10 − (5 − 2) = 7.',
    ],
    contoh: [
      { soal: '3 karung Rp298.000, bayar Rp1.000.000. Perkiraan kembalian?', jawab: '3 × 300.000 = 900.000, kembalian ± 100.000' },
    ],
  },
  {
    topikId: 'AC-23',
    inti: '"Dari" berarti kali. "Dipakai" atau "dijual" berarti dikurangi.',
    utama: [0, 3, 4],
    langkah: [
      '2/3 dari 12 = 12 ÷ 3 × 2 = 8.',
      'Bulat × pecahan: hanya pembilang dikali (4 × 3/5 = 12/5). Bulat ÷ pecahan: kali kebalikannya (6 ÷ 2/3 = 6 × 3/2 = 9). Dibagi pecahan kurang dari 1: hasil membesar. Dikali pecahan kurang dari 1: mengecil.',
      'Campuran ke biasa: bulat × penyebut + pembilang (1 3/4 = 7/4). Menjumlah dan mengurang campuran: ubah ke biasa dulu.',
      'Baca urutan kejadian: dipakai, dijual, diberikan berarti dikurangi dari semula; membeli lagi berarti ditambah.',
      'Kerjakan kali dan bagi dulu, baru tambah dan kurang.',
      'Biasa ke campuran: bagi pembilang dengan penyebut; hasil bagi jadi bilangan bulat, sisa jadi pembilang (9/4 = 2 1/4).',
      'Biasa: pembilang < penyebut. Tidak wajar: pembilang ≥ penyebut. Bilangan bulat = pecahan berpenyebut 1 (5 = 5/1).',
      'Persen dan desimal ke pecahan: 120% = 120/100 = 6/5; 0,75 = 75/100 = 3/4. Penyebut berbeda: samakan dulu sebelum menjumlah atau mengurang.',
      'Dibagi pecahan lebih dari 1: hasil mengecil (6 ÷ 3/2 = 4). Diskon 10% berarti bayar 90% dari harga. Bila ada beberapa barang, jumlahkan harga dulu, baru dikurangi diskon. Bandingkan ukuran dulu: bila botol kecil setengah botol besar, 15 botol kecil setara 7,5 botol besar.',
    ],
    contoh: [
      { soal: '12 telur, 2/3 bagian dipakai, lalu membeli 5 butir. Sekarang?', jawab: 'dipakai 8, sisa 4, tambah 5 = 9 butir' },
    ],
  },
  {
    topikId: 'AC-24',
    inti: 'Cari yang belum diketahui dengan membalik operasinya di kedua ruas.',
    utama: [1, 3, 4],
    langkah: [
      'Persamaan: kalimat dengan tanda = dan bilangan yang belum diketahui (huruf, kotak, atau gambar).',
      'Balik: tambah ↔ kurang, kali ↔ bagi.',
      'n + 275 = 1.040 → n = 1.040 − 275 = 765. n − 20 = 50 → n = 70. 6 × n = 48 → n = 8. n ÷ 4 = 7 → n = 28.',
      'Dua langkah: balik dari belakang. 4 × p − 15 = 65 → 4 × p = 80 → p = 20.',
      'Periksa dengan memasukkan jawaban ke persamaan (4 × 20 − 15 = 65, benar).',
    ],
    contoh: [
      { soal: 'Dina mendapat 275 kelereng, jadi 1.040. Mula-mula?', jawab: 'n + 275 = 1.040, n = 765' },
    ],
  },
  {
    topikId: 'AC-25',
    inti: 'Pangkat dua = dikali dirinya sendiri (bukan dikali 2).',
    utama: [0, 2, 4],
    langkah: [
      'n² = n × n. n³ = n × n × n. Akar adalah kebalikannya.',
      'Kuadrat 1–15: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225. Pangkat tiga 1–10: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1.000.',
      'Persegi: luas = sisi × sisi, jadi sisi = akar dari luas. Kubus: volume = rusuk³, jadi rusuk = akar pangkat tiga dari volume.',
      'Bilangan antara 0 dan 1 kalau dikuadratkan menjadi LEBIH kecil (0,5² = 0,25).',
      'Hitung tiap pangkat dulu, baru jumlahkan.',
      'Akar bilangan antara 0 dan 1 justru lebih besar (√0,25 = 0,5). Pangkat tiga bilangan itu lebih kecil lagi dari pangkat duanya (0,5³ = 0,125; 0,5² = 0,25).',
    ],
    contoh: [
      { soal: '12² + 5³?', jawab: '144 + 125 = 269' },
      { soal: 'Kebun persegi luas 169 m². Sisi dan kelilingnya?', jawab: 'Sisi 13 m, keliling 4 × 13 = 52 m' },
    ],
  },
  {
    topikId: 'AC-26',
    inti: 'Pecah bangun menjadi bagian yang kamu kenal, atau kurangi dari bangun besar.',
    utama: [0, 1, 2],
    langkah: [
      'Luas persegi panjang = p × l. Segitiga = ½ × alas × tinggi (tinggi tegak lurus alas). Jajar genjang = alas × tinggi. Trapesium = ½ × (jumlah sisi sejajar) × tinggi.',
      'Gabungan: luas bagian-bagiannya DIJUMLAHKAN, atau luas bangun besar dikurangi bagian yang diambil.',
      'Keliling gabungan: hanya sisi di tepi luar yang dihitung; sisi yang menempel tidak.',
      'Keliling persegi panjang = 2 × (p + l). Bangun L bersiku: kelilingnya sama dengan keliling persegi panjang yang melingkupinya.',
      'Perbandingan p = 2l: anggap l = 1 bagian, p = 2 bagian.',
      'Menempelkan segitiga pada sisi persegi panjang menambah keliling: dua sisi miringnya lebih panjang dari alas yang tertutup.',
    ],
    contoh: [
      { soal: 'Persegi panjang 10 × 8 m, pojok 4 × 3 m diambil. Luas?', jawab: '80 − 12 = 68 m² (keliling tetap 36 m)' },
      { soal: 'Rumah 6 × 4 m dengan atap segitiga alas 6, tinggi 2. Luas?', jawab: '24 + ½ × 6 × 2 = 30 m²' },
    ],
  },
  {
    topikId: 'AC-27',
    inti: 'Dari luas, cari ukuran dengan membagi.',
    utama: [0, 1, 2],
    langkah: [
      'Persegi panjang: panjang = luas ÷ lebar (lebar = luas ÷ panjang).',
      'Segitiga: alas atau tinggi = 2 × luas ÷ ukuran yang lain.',
      'Persegi: sisi = akar dari luas (bukan dibagi 4 atau 2). Jajar genjang: luas = alas × tinggi.',
      'Keliling persegi panjang = 2 × (p + l), jadi p + l = keliling ÷ 2.',
      'Satuan luas: 1 m² = 10.000 cm² (bukan 100). Samakan satuan dulu. Cek dengan mengalikan kembali.',
    ],
    contoh: [
      { soal: 'Luas 144 m², lebar 8 m. Panjang?', jawab: '144 ÷ 8 = 18 m (cek 18 × 8 = 144)' },
      { soal: 'Segitiga luas 30 cm², alas 10 cm. Tinggi?', jawab: '2 × 30 ÷ 10 = 6 cm' },
    ],
  },
  {
    topikId: 'AC-28',
    inti: 'Luas permukaan = bahan pembungkus. Volume = isi.',
    utama: [0, 3, 2],
    langkah: [
      'Kubus: luas permukaan = 6 × s × s; volume = s × s × s. Balok: luas permukaan = 2 × (pl + pt + lt); volume = p × l × t.',
      'Balok punya 6 sisi persegi panjang. Kubus adalah balok yang semua rusuknya sama.',
      'Satuan luas permukaan: cm² (pangkat dua). Volume: cm³ (pangkat tiga). 1.000 cm³ = 1 liter. 1 hl = 100 liter; 1 dl = 0,1 liter.',
      'Gabungan: volume tiap bangun dijumlahkan. Luas permukaan: bidang yang menempel TIDAK ikut dihitung.',
    ],
    contoh: [
      { soal: 'Kubus rusuk 5 cm, luas kertas pembungkus?', jawab: '6 × 25 = 150 cm²' },
      { soal: 'Akuarium 60 × 40 × 30 cm, isi penuh?', jawab: '72.000 cm³ = 72 liter' },
    ],
  },
  {
    topikId: 'AC-29',
    inti: 'Kenali jenis sudut dan hubungan antarsudut.',
    utama: [0, 1, 2],
    langkah: [
      'Lancip < 90°, siku-siku = 90°, tumpul antara 90° dan 180°, lurus = 180°, satu putaran = 360°. Besar sudut ditentukan bukaannya, bukan panjang kakinya.',
      'Bertolak belakang: sama besar. Berpelurus: jumlah 180°. Berpenyiku: jumlah 90°.',
      'Jumlah sudut segitiga 180°, segiempat 360°. Sudut ketiga = 180° − dua sudut lain.',
      'Busur derajat: titik pusat di titik sudut, garis nol di salah satu kaki, baca skala yang mulai dari 0 di kaki itu.',
      'Jam: tiap angka 30°. Pukul n.00 → n × 30°; ambil sudut yang lebih kecil (150°, bukan 210°). Siku-siku pukul 3.00 dan 9.00.',
    ],
    contoh: [
      { soal: 'Sudut jarum jam pukul 04.00?', jawab: '4 × 30° = 120°' },
      { soal: 'Segitiga dengan sudut 50° dan 60°. Sudut ketiga?', jawab: '180° − 110° = 70°' },
    ],
  },
  {
    topikId: 'AC-30',
    inti: 'Durasi = selesai − mulai. Menit kurang, pinjam 1 jam = 60 menit.',
    utama: [0, 1, 4],
    langkah: [
      'Selesai = mulai + durasi. Mulai = selesai − durasi. Menit 60 atau lebih diubah ke jam (75 menit = 1 jam 15 menit).',
      'Melewati tengah malam: pecah di pukul 24.00 (22.30 sampai 02.00 = 1 jam 30 menit + 2 jam = 3 jam 30 menit).',
      'Beberapa kegiatan: jumlahkan semua durasinya.',
      'Kecepatan: waktu = jarak ÷ kecepatan. 0,5 jam = 30 menit.',
      'Notasi 24 jam: 15.55 adalah pukul 3.55 sore.',
      'Jumlah hari: April 30, Mei 31. 7 hari = 1 minggu (45 hari = 6 minggu 3 hari). Pecahan jam ke menit: 1,75 jam = 1 jam 45 menit.',
      'Kejadian berulang yang bertemu lagi: pakai KPK dari selang waktunya (mis. tiap 6 dan tiap 8 menit bertemu lagi tiap 24 menit).',
      'Pecahan dari jumlah: a/b dari N = N ÷ b × a. Sisa = 1 dikurangi bagian yang sudah diambil.',
    ],
    contoh: [
      { soal: '13.20 sampai 15.55 berapa lama?', jawab: '2 jam 35 menit' },
      { soal: 'Mulai 14.40, durasi 85 menit. Selesai?', jawab: '14.40 + 1 jam 25 menit = 16.05' },
    ],
  },
  {
    topikId: 'AC-31',
    inti: 'Baca judul, sumbu, dan tiap baris tabel sebelum menjawab.',
    utama: [0, 3, 2],
    langkah: [
      'Rata-rata = jumlah ÷ banyak data. Modus = nilai yang paling sering muncul. Median = nilai tengah setelah diurutkan (data genap: rata-rata dua nilai tengah). Jangkauan = terbesar − terkecil.',
      'Pencilan (nilai yang jauh berbeda) sangat memengaruhi rata-rata, tetapi hampir tidak memengaruhi median.',
      'Diagram batang atau garis: jarak antarlabel sama dan cukup untuk data terbesar.',
      'Diagram lingkaran: banyak data = persen × jumlah seluruhnya.',
      'Sumbu tegak boleh tidak mulai dari 0 bila datanya berdekatan, asalkan diberi tanda; tanpa tanda, perbedaannya tampak lebih besar dari aslinya. Sumbu datar berisi kategori, sumbu tegak berisi nilai atau frekuensi.',
    ],
    contoh: [
      { soal: 'Data 12, 18, 15, 21, 9. Rata-rata, median, jangkauan?', jawab: '75 ÷ 5 = 15. Urut 9, 12, 15, 18, 21 → median 15. 21 − 9 = 12' },
    ],
  },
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
