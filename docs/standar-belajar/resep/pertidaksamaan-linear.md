# Resep topik: pertidaksamaan dan persamaan linear (aljabar SMP)

Lapis 3. Dibaca setelah inti (`docs/standar-materi-belajar.md`) dan rumpun hitungan (`docs/standar-belajar/rumpun-hitungan.md`). Berlaku untuk PtLSV (Matematika 9) dan menjadi contoh untuk topik aljabar langkah-berurutan lain (persamaan linear, sistem persamaan, bentuk aljabar).

Topik yang dikerjakan dengan resep ini: Matematika 9 · PtLSV (grup `efb753a8-bd41-4ff1-a196-5528b4de97ef`). Audit: `docs/materi-tera/audit/mat9_ptlsv.md`.

## R1. Rangka materi
Pembuka situasi (timbangan, belanja) → simbol < > ≤ ≥ dan cara membaca → garis bilangan (bulatan kosong/penuh, arah arsiran) → sifat operasi (tambah/kurang, kali/bagi positif, kali/bagi **negatif membalik tanda**) → menyelesaikan langkah demi langkah → kurung dan koefisien pecahan → bentuk ganda (a < x ≤ b) dan himpunan kosong → menggambar dan membaca garis bilangan → soal cerita enam langkah (model → selesaikan → tafsirkan: pembulatan ke atas/bawah, yang ditanya bukan x) → dua besaran berhubungan, satuan, rumus bangun → kesalahan umum → jalan pintas.

## R2. Soal cerita: enam langkah baku
Baca → tentukan yang dicari (variabel) → tulis model → selesaikan → tafsirkan (bulat? batas? satuan?) → periksa dengan satu nilai. Contoh dikerjakan dari model sampai jawaban.

## R3. Bentuk pembahasan (resep khusus topik)
- Mulai dari permisalan (satu per baris) bila ada variabel baru, lalu model, lalu langkah penyelesaian.
- Langkah penyelesaian = blok sejajar pada simbol relasi dengan nama operasi di baris panah (H3.5 di rumpun hitungan).
- **Setiap kali tanda membalik**, nama operasinya memuat "(negatif, tanda berbalik)"; bila positif "(positif, tanda tetap)". Ini sumber miskonsepsi terbesar topik ini.
- Soal garis bilangan: sebutkan titik batas, bulatan (penuh = termasuk), dan arah arsiran dalam satu kalimat.
- Soal cerita: akhiri dengan kalimat tafsir (satuan, bulat, "paling sedikit/banyak").
- Soal pilih-nilai ("yang merupakan selesaian"): uji tiap pilihan atau uji nilai batas.

## R4. Pengecoh yang bermakna (miskonsepsi topik ini)
Lupa membalik tanda saat dibagi negatif; salah buka kurung (tanda minus di depan kurung); memindah suku tanpa ganti tanda; menyamakan "kurang dari" dengan ≤; bulatan penuh/kosong tertukar; batas salah hitung (membagi dengan koefisien yang salah); arah arsiran tertukar; lupa batas tambahan (panjang harus positif).

## R5. Kata kunci → tanda (untuk kartu dan pembahasan)
"kurang dari" <; "tidak lebih dari / paling banyak / maksimal" ≤; "lebih dari" >; "tidak kurang dari / paling sedikit / minimal" ≥.

## R6. Jalan pintas (pelengkap)
Uji pilihan dengan nilai batas; tebak tanda dari kata kunci (R5); periksa dengan satu nilai uji (mis. 0); bulatan penuh/kosong menentukan sama dengan atau tidak; pada pilihan garis bilangan tentukan titik batas dulu, baru arah. Setiap trik ditulis dengan syarat berlakunya (rumpun hitungan H4).

## R7. Pemeriksa kunci
`scripts/periksa-kunci/kode-ptlsv.mjs` mencakup 35 dari 46 soal (uji grid terhadap pilihan, termasuk pilihan berbentuk pertidaksamaan, himpunan bulat, dan soal cerita yang dienumerasi). 11 sisanya (gambar bangun/timbangan/garis bilangan) lewat penyelesai buta ganda + penengah hitungan.

## R8. Cacat yang pernah ditemukan (periksa di topik serupa)
Dua pilihan ekuivalen (soal Alif; balok Coba 60 cm); soal cerita dengan bangun bergambar yang ukurannya hanya terbaca dari gambar; potongan PDF membawa serpihan teks buku (segitiga kebun); garis bilangan potongan PDF terlalu kecil di HP (digambar ulang); pembahasan menyebut "(a)/(b)/(c)" sebagai posisi pilihan; "x" dan "l" mirip simbol lain (KaTeX).
