# Audit cakupan: Matematika 9 · Pertidaksamaan Linear Satu Variabel

Standar: v2.1 (bagian 1.5a). Tanggal: 10 Des 2026. Pembuat dan pemeriksa: Claude (pemilik meminta "lakukan yang terbaik").
Bahan: 39 kartu materi (versi sebelum audit) × 46 soal aktif di bank topik (grup `efb753a8-bd41-4ff1-a196-5528b4de97ef`).
Level Bloom: C2 memahami, C3 menerapkan, C4 menganalisis. Nomor soal = urutan `created_at` (sama dengan keluaran `scripts/periksa-kunci/kode-ptlsv.mjs`).

## 1. Temuan ringkas

| # | Temuan | Dampak | Soal terdampak | Tindakan |
|---|---|---|---|---|
| T1 | **Celah: menyederhanakan kurung dan tanda minus di depan kurung** tidak diajarkan | tinggi | 5, 6, 7, 28 | Kartu baru N1 |
| T2 | **Celah: koefisien pecahan dan hasil pecahan/pecahan campuran** (½x, −1 5/6) | tinggi | 8, 9 | Kartu baru N2 |
| T3 | **Celah: "tidak ada bilangan bulat yang memenuhi" (himpunan kosong)** | sedang | 11 | Kartu baru N3 |
| T4 | **Celah: rumus bangun** (luas jajar genjang/segitiga/belah ketupat, volume balok, rusuk kerangka balok) tidak dijelaskan | tinggi | 12, 17, 19, 26, 27, 30, 33, 34 | Kartu penyegar N4 |
| T5 | **Celah: yang ditanya bisa ekspresi (lebar), bukan x; "minimal/maksimal" pada biaya** | sedang | 17, 18, 19 | Kartu baru N5 |
| T6 | **Celah: membaca timbangan miring → dua syarat digabung** | tinggi (soal bergambar) | 29 | Kartu baru N6 |
| T7 | **Celah: dua besaran berhubungan (A = B + 100) dan model "sisa"** | tinggi | 13, 36 | Kartu baru N7 |
| T8 | **Celah: samakan satuan (ton → kg)** | sedang | 23 | Kartu baru N8 |
| T9 | **Celah: "paling sedikit berapa kali" = bagi lalu bulatkan ke atas** (Coba hanya satu contoh) | sedang | 22, 24 | Kartu baru N9 |
| T10 | **Celah: model keuntungan = pendapatan − biaya tetap** | sedang | 15 | Kartu baru N10 |
| T11 | **Celah: arah sebaliknya, pertidaksamaan → garis bilangan** (Coba hanya garis → pertidaksamaan) | sedang | 28, 37 | Kartu baru N11 |
| T12 | **Kebocoran Coba ↔ paket:** soal 40, 41, 46 identik dengan Coba jawab di kartu (soal dan pilihan sama), soal 10 hampir sama (angka soal sama, pilihan beda). Setelah membaca kartu, siswa menjawab soal paket dari hafalan | tinggi | 10, 40, 41, 46 (juga 39, 42–45 mirip kartu) | Ganti 8 soal Sora (no. 39–46) dengan varian angka baru; ubah Coba kartu "HP bulat" |
| T13 | **Sebaran kunci miring:** A 38%, B 36%, C 20%, D 7% (45 soal satu jawaban) | sedang | semua | Acak pilihan soal Sora (8 soal) dan soal resmi buatan-sendiri bukan resmi; urutan soal resmi tidak diubah (sumber) |
| T14 | **Coba jawab jarang di level C4** (hampir semua C2–C3) padahal soal paket 28–38 level C3–C4 | sedang | 20–38 | Coba di kartu baru N6, N7, N5 setingkat C4 |
| T15 | **Uji nilai dengan angka negatif dan koefisien negatif** (soal 1, 4) hanya ada contoh positif | rendah | 1, 4 | Coba tambahan di kartu N1/N11 |
| T16 | **Jalan pintas belum ada** | pelengkap | semua pilihan ganda | Kartu J1 (uji nilai batas di pilihan) |

## 2. Tabel soal → kebutuhan → kartu

Bloom: C2/C3/C4. "Kartu" = kartu yang mengajarkan (setelah audit: kartu lama/baru). ✔ = tercakup sebelum audit, ✚ = ditutup oleh kartu baru.

| No | Soal (ringkas) | Bloom | Kebutuhan | Kartu | Status |
|---|---|---|---|---|---|
| 1 | nilai yang memenuhi 3 − 2y < 7 | C3 | substitusi nilai negatif, koefisien negatif | Mengecek dengan mencoba nilai; Dari pertidaksamaan ke garis bilangan (N11) | ✔ + ✚ (T15) |
| 2 | 2x − 1 ≤ 11 | C3 | 2 langkah | Langkah menyelesaikan | ✔ |
| 3 | "dua kali x lebih besar dari x dikurangi 21" | C3 | terjemah kalimat dengan operasi | Dari cerita ke pertidaksamaan | ✔ (kurang variasi) |
| 4 | pertidaksamaan mana yang punya −5 sebagai selesaian | C3 | uji nilai negatif, pembagian desimal | Mengecek dengan mencoba nilai; N11 | ✔ + ✚ |
| 5 | (7x−3)+(−4x−6) < 12 | C3 | buka kurung, suku sejenis | Sederhanakan dulu (N1) | ✚ |
| 6 | −(3y−2) ≥ 4(y+4) | C4 | minus di depan kurung, dua ruas, balik tanda | N1; Awas: bilangan negatif; Variabel di kedua ruas | ✚ |
| 7 | 8x − (5x−4) > −5 | C3 | minus di depan kurung | N1 | ✚ |
| 8 | 2x−6 ≥ 8x+5 → x ≤ −1 5/6 | C4 | dua ruas, bagi negatif, hasil pecahan campuran | Variabel di kedua ruas; Pecahan (N2) | ✔ + ✚ |
| 9 | ½x + 5 > 15 | C3 | koefisien pecahan | Pecahan (N2) | ✚ |
| 10 | HP bulat 3 − 6x ≥ 13 − x | C4 | dua ruas, bagi negatif, daftar bulat | Variabel di kedua ruas; Bilangan bulat terkecil dan terbesar | ✔ (Coba bocor, T12) |
| 11 | HP bulat 6 < 2 − 4x < 10 → kosong | C4 | pertidaksamaan ganda negatif, himpunan kosong | Pertidaksamaan ganda; Himpunan kosong (N3) | ✔ + ✚ |
| 12 | keliling persegi panjang ≤ 48 | C3 | rumus keliling, lebar positif | Rumus bangun (N4); Soal bangun datar | ✚ |
| 13 | uang − pembelian ≥ tabungan | C3 | model "sisa" | Dua besaran dan "sisa" (N7); Enam langkah | ✚ |
| 14 | rata-rata gaji 6 bulan | C3 | rata-rata ≥ target | Soal rata-rata nilai | ✔ |
| 15 | untung = pendapatan − biaya ≥ 300.000 | C3 | model keuntungan | Model keuntungan (N10) | ✚ |
| 16 | uang 180.000, jeruk 15.000/kg | C3 | model + tafsir | Soal cerita: dari model sampai jawaban | ✔ |
| 17 | luas ≥ 100, lebar (6y−1) | C4 | luas, yang ditanya = ekspresi | Rumus bangun (N4); Yang ditanya (N5) | ✚ |
| 18 | luas minimal × harga = biaya minimal | C3 | tafsir "minimal" | Yang ditanya (N5) | ✚ |
| 19 | luas ≤ 150, lebar terbesar | C4 | idem | N4; N5 | ✚ |
| 20 | paus: timba paling sedikit | C3 | bulatkan ke atas | Enam langkah soal cerita (Coba kursi) | ✔ |
| 21 | mobil box: kotak maksimum | C3 | berat tetap + per kotak, bulatkan ke bawah | Soal cerita: dari model sampai jawaban | ✔ |
| 22 | 350 kotak / 37 → kali | C3 | bagi lalu bulatkan ke atas | Bulatkan ke atas (N9) | ✚ |
| 23 | 1 ton → kg | C3 | konversi satuan | Samakan satuan (N8) | ✚ |
| 24 | 1.994 kotak / 38 | C3 | idem 22 | N9 | ✚ |
| 25 | 2 orang + kotak ≤ 800 | C3 | model dua berat tetap | Soal cerita: dari model sampai jawaban | ✔ |
| 26 | diagonal belah ketupat | C3 | membandingkan dua ekspresi | Variabel di kedua ruas; Rumus bangun (N4) | ✔ + ✚ |
| 27 | luas jajar genjang (z+6)×5 ≤ 100 | C3 | rumus luas jajar genjang | N4 | ✚ |
| 28 | −7(x+3) ≤ 28 → garis bilangan | C4 | buka kurung, bagi negatif, baca grafik | N1; Awas; N11 | ✚ |
| 29 | timbangan: berat 1 batang besi | C4 | pertidaksamaan dari timbangan, gabung dua syarat | Timbangan (N6) | ✚ (T6) |
| 30 | segitiga siku-siku, luas ≥ 60 | C3 | luas segitiga | N4 | ✚ |
| 31 | garis bilangan (lingkaran kosong, kanan) → x>12 | C2 | baca grafik | Menggambar pada garis bilangan | ✔ |
| 32 | garis bilangan (lingkaran kosong, kiri) → x<−4 | C2 | idem | idem | ✔ |
| 33 | volume balok ≤ 36 | C4 | volume balok, sisi positif | N4; Soal bangun datar | ✚ |
| 34 | kerangka gazebo 196 dm | C4 | rusuk kerangka balok | N4 | ✚ |
| 35 | HP dari garis bilangan arsir (x ≤ −8) | C2 | baca grafik | Menggambar pada garis bilangan | ✔ |
| 36 | A = B + 100, A + B ≤ 400 → garis bilangan | C4 | dua besaran, satu variabel | N7 | ✚ |
| 37 | 3x+17 ≤ 7−2x → garis bilangan | C3 | selesaikan lalu gambar | N11 | ✚ |
| 38 | pilih semua (jasa pengantaran) | C4 | periksa tiap pernyataan | Enam langkah; J1 | ✔ + ✚ |
| 39 | −2x < 10 | C2 | balik tanda | Awas: bilangan negatif | ✔ (kemiripan Coba) |
| 40 | tanda saat dikali negatif | C2 | konsep | Awas | ✔ (identik Coba, T12) |
| 41 | umur Ali > 12 | C2 | kata kunci | Dari cerita ke pertidaksamaan | ✔ (identik Coba, T12) |
| 42 | bilangan bulat terbesar x < 7 | C2 | konsep batas | Bilangan bulat terkecil dan terbesar | ✔ |
| 43 | bilangan bulat terkecil x > 3 | C2 | idem | idem | ✔ |
| 44 | 3x − 4 ≥ 8 | C3 | 2 langkah | Langkah menyelesaikan | ✔ |
| 45 | 2x + 3 > 11 | C3 | idem | idem | ✔ |
| 46 | x − 5 ≤ 3 | C2 | tambah kedua ruas | Boleh menambah… | ✔ (identik Coba, T12) |

Sebaran Bloom soal: C2 ≈ 11, C3 ≈ 22, C4 ≈ 13. Cocok untuk persiapan TKA (C3–C4 dominan).

## 3. Jalan pintas (pelengkap) per jenis soal

| Jenis soal | Jalan pintas | Syarat / kapan gagal |
|---|---|---|
| Memilih bentuk x < a, x > a, x ≤ a, x ≥ a dari pertidaksamaan | uji nilai batas a (apakah "=" berlaku?) lalu satu nilai di sisi arsiran | gagal bila dua pilihan sama-sama memuat batas yang sama dan arah sama |
| Soal cerita "paling sedikit/paling banyak" | tebak tanda dari kata kunci, lalu cek dengan nilai batas | gagal bila ada dua syarat gabungan |
| Pilih semua yang benar | periksa tiap pernyataan satu per satu dengan memasukkan angka | — |

## 4. Tindak lanjut setelah audit

- Kartu baru N1–N11 dan J1 ditambahkan ke materi (lihat `docs/materi-tera/m_mat9_ptlsv.py`, bagian "Audit cakupan").
- 8 soal Sora (no. 39–46) diganti varian angka baru; kunci diacak; diperiksa ulang (kode).
- Sebaran kunci dicek ulang dengan `scripts/periksa-kunci/sebaran.mjs`.
## 5. Hasil akhir pemeriksaan (10 Des 2026)

- **Kunci:** lapis kode 38 SAMA / 0 BEDA / 8 tak tercakup; lapis buta (15 soal, dua penyelesai) 14 SAMA / 1 BEDA yang diputuskan penengah kode (no. 36). Semua 46 soal lulus; `kunci_ditinjau = true`.
- **Kunci "Coba jawab" kartu baru:** 20 butir diperiksa kode, 20 SAMA (satu cacat pengecoh ekuivalen di kartu rumus bangun ditemukan dan diperbaiki sebelum tayang).
- **Pembahasan (2.4):** dua peninjau independen membaca 46 pembahasan: keduanya hanya menolak no. 4 (memakai label (a)/(b)/(c) yang bergantung urutan pilihan). Sudah ditulis ulang tanpa label huruf.
- **Sebaran kunci:** A 31%, B 33%, C 18%, D 18% (45 soal satu jawaban). Sehat.
- **Cakupan:** setiap soal aktif kini terpeta ke satu kartu; 0 soal tanpa kartu.
- **Materi:** 63 slide (33 kartu konsep, 20 kartu baru/Coba hasil audit). Belum diuji dengan siswa nyata.
- **Belum:** uji tampilan di layar siswa (gambar, slide baru), label/banner TKA di tampilan, ukuran hasil belajar dari data siswa.

## 6. Uji layar HP 375 px (10 Des 2026, akun uji pemilik)

- Diuji: materi (kartu baru), Coba jawab, Paket 3 soal 7-10, Paket 4 soal 1-10, layar hasil, "Baca lagi", "Lihat Kunci Jawaban".
- **Diperbaiki:** gambar langkah aljabar meluber/terpotong/mengecil; strip garis bilangan (potongan PDF) terbaca ±30% (diganti 15 PNG buatan sendiri + strip tampil selebar kolom); `<button>` dalam `<button>` pada pilihan bergambar (galat hidrasi); penanda `[pertanyaan]` bocor ke siswa; galat server-vs-klien pada tinjauan; gambar segitiga soal 30 memuat serpihan teks buku di tepi kiri (dipotong ulang, `uk18_segitiga_b.png`).
- **Terbuka (keputusan pemilik):** huruf "x" dan "l" pada teks biasa (font tubuh) mirip "×" dan "1" ("36x" tampak "36×", "12l" tampak "12l/121"). Pilihan: rumus aljabar pendek di pembahasan/soal ditulis dengan KaTeX (`$36x+18$`), atau huruf variabel dalam teks biasa dirender miring.
- Label beban pada gambar timbangan (soal 29) kecil di HP, tetapi nilainya ada di teks soal dan gambar bisa diperbesar.
