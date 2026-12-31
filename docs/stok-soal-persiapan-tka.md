# Stok soal Persiapan TKA (Matematika SD), dihitung 24 Des 2026

Butir yang boleh dipilih untuk anak: `status_verifikasi = aktif`, `kunci_ditinjau = true`, peruntukan latihan/probe,
tipe mcq_single / true_false / mcq_multi / statement_grid (aturan `muatBank` di `lib/persiapan-tka/data.ts`).

## Aturan bentuk soal "format TKA" (31 Des 2026)
Ikuti Simulasi resmi jenjangnya. **SD:** pilihan ganda 4 pilihan; pilihan ganda kompleks **3 pilihan, 2 benar**; benar/salah **3 atau 4 pernyataan** (Simulasi Paket 1 dan 2 memakai 3; soal resmi di Try Out 2 ada yang 4).
SMP dan SMA berbeda (pilihan ganda kompleks 4 sampai 5 pilihan), jadi periksa paket Simulasi jenjang itu dulu.
Soal lama yang menyimpang sudah disamakan: `docs/materi-tera/soal/pangkas_pg_kompleks.mjs` (salinan asli di berkas JSON di sebelahnya).

**Total 802 butir** untuk 19 topik (AC-13..AC-31), rata-rata 42 per topik (39 sampai 48).

| Sumber | Butir |
|---|---|
| Sora (Misi), latihan keterampilan | 748 |
| Simulasi TKA Pusmendik (Paket 1) | 30 |
| Disusun Tim Tera, format TKA | 24 |

Bentuk: 590 pilihan ganda, 183 benar-salah, 19 kisi pernyataan, 10 pilih banyak.
Tingkat Bloom per topik kira-kira: B1 6, B2 12-13, B3 4-7, B4 4-6, B5 7-17, B6 2-4.

## Temuan
- **Soal dasar cukup.** Dua minggu fase 1 (±100 butir) dibagi tiga topik aktif memakai sekitar 30 butir per topik dari ±44.
- **Soal format TKA sangat tipis:** hanya sekitar 54 butir (30 Pusmendik + 24 Tim Tera; pilih banyak dan kisi hanya 29)
  untuk ±63 hari fase 3. Jatah per hari dibagi rata oleh `jatahTka` (kurang dari satu per hari), jadi sesi tidak kosong,
  tetapi anak hanya akan bertemu sedikit sekali soal berbentuk TKA. Ini kekurangan terbesar paket.
- **Soal Bloom 2 dan 5 melimpah, Bloom 3, 4, dan 6 tipis** (2-7 per topik): tanjakan kesulitan akan terasa melompat.
- Topik yang tidak terbuka karena prasyarat tidak memakai stoknya, jadi stok per topik aktif lebih longgar dari angka di atas.

## Yang perlu ditambah (urut prioritas)
1. Soal berformat TKA (pilih banyak, kisi pernyataan, soal cerita) di topik kunci: Ciri bangun datar, Bandingkan pecahan,
   Kelipatan, Keliling dan luas, Operasi hitung.
2. Soal Bloom 3 dan 4, terutama pecahan dan geometri.
3. Pemeriksa buta kedua untuk 24 butir Tim Tera.

## Pembaruan 24 Des 2026: +40 butir format TKA untuk lima topik kunci
Ditambahkan 40 butir (8 per topik: AC-13, AC-17, AC-18, AC-22, AC-26): 16 pilihan ganda, 11 pilih banyak, 13 kisi pernyataan,
Bloom 3 (19 butir) dan Bloom 4 (21 butir). Teks dan kunci dibangkitkan oleh `docs/tka-simulasi/gen-butir-tka-sd-mat-tambahan-20261224.py`
(kunci dihitung program dengan pemeriksa silang di dalam kode: pecahan dengan Fraction, rusuk dengan rumus Euler, dst.), lalu dibaca
ulang dari teks yang tampil tanpa melihat kunci (40 dari 40 cocok). Cek duplikat prompt terhadap 2.171 butir bank: tidak ada.
Data: `docs/tka-simulasi/butir-bergaya-tka-sd-mat-tambahan-20261224.json`. Status `aktif`, `kunci_ditinjau`, label sumber
"Disusun Tim Tera · format TKA".

Stok sesudahnya: 842 butir terpakai, 94 berformat TKA (53 pilih banyak atau kisi). Per topik berformat TKA:
AC-13 10, AC-17 9, AC-18 10, AC-22 11, AC-26 12; topik lain masih 1 sampai 6 (AC-16, 20, 21, 25, 27, 29 hanya 1).
Tanpa gambar: butir geometri yang memerlukan gambar belum ada. Pemeriksa buta kedua oleh orang lain belum dilakukan.

## Pembaruan 24 Des 2026 (kedua): +48 butir format TKA untuk enam topik fase 2 dan 3
Ditambahkan 48 butir (8 per topik: AC-16, AC-20, AC-21, AC-25, AC-27, AC-29): 24 pilihan ganda, 12 pilih banyak, 12 kisi pernyataan,
Bloom 3 (28 butir) dan Bloom 4 (20 butir). Pembangkit: `docs/tka-simulasi/gen-butir-tka-sd-mat-tambahan2-20261224.py`
(kunci dihitung program dengan pemeriksa silang di dalam kode); data: `butir-bergaya-tka-sd-mat-tambahan2-20261224.json`.
Dibaca ulang dari teks yang tampil tanpa melihat kunci: 48 dari 48 cocok. Cek duplikat prompt terhadap seluruh bank (13.762 prompt): tidak ada.
Soal AC-16 menyajikan data diagram batang sebagai angka dalam teks (belum bergambar). Status `aktif`, `kunci_ditinjau`, peruntukan latihan.
Id baris tersimpan di scratchpad sesi (ids2.json); ambil ulang lewat `sumber_soal = 'Disusun Tim Tera · format TKA'` bila perlu.
Stok sesudahnya: 890 butir terpakai, 142 berformat TKA. Topik yang masih tipis (1-6 butir format TKA): AC-14, 15, 19, 23, 24, 28, 30, 31.

## Pembaruan 24 Des 2026 (ketiga): +56 butir format TKA untuk tujuh topik lagi
Ditambahkan 56 butir (8 per topik: AC-14, AC-15, AC-19, AC-23, AC-24, AC-28, AC-30): 28 pilihan ganda, 14 pilih banyak, 14 kisi pernyataan,
Bloom 3 (30) dan Bloom 4 (26). Pembangkit: `docs/tka-simulasi/gen-butir-tka-sd-mat-tambahan3-20261224.py`; data: `butir-bergaya-tka-sd-mat-tambahan3-20261224.json`.
Dibaca ulang dari teks yang tampil tanpa melihat kunci: 56 dari 56 cocok (dua perbaikan tampilan: angka "3250" diseragamkan ke "3.250",
dan kalimat pita AC-23 yang ambigu ditulis ulang). Tanpa gambar (soal geometri berbentuk teks). Duplikat prompt terhadap seluruh bank (13.810): tidak ada.
Stok sesudahnya: 946 butir terpakai, 198 berformat TKA. Sisa yang tipis: AC-31 (data) dan soal bergambar; semua topik lain sudah ≥ 8 butir format TKA.

## Pembaruan 24 Des 2026 (keempat): +8 butir format TKA untuk AC-31 (data)
8 butir (4 pilihan ganda, 2 pilih banyak, 2 kisi pernyataan; Bloom 3-4): modus, rata-rata, median, jangkauan, tabel dan diagram lingkaran
(data disajikan sebagai teks, tanpa gambar). Pembangkit `gen-butir-tka-sd-mat-tambahan4-20261224.py`, data `butir-bergaya-tka-sd-mat-tambahan4-20261224.json`.
Dibaca ulang tanpa melihat kunci: 8 dari 8 cocok; tanpa duplikat. Sekarang semua 19 topik punya ≥ 8 butir format TKA (total 206).

## Pemeriksa buta kedua, 24 Des 2026
Seluruh 152 butir buatan Tim Tera hari ini (40 + 48 + 56 + 8) diberikan tanpa kunci kepada satu agen terpisah (tanpa akses ke berkas kunci).
Hasil: **152 dari 152 jawaban sama dengan kunci di bank**. Tiga catatan rumusan (bukan salah kunci): kalimat "diselesaikan dengan menjumlahkan 15.000 dan 8.500"
(AC-24, agak longgar), tafsir "dua per tiga bagian dipakai" (AC-23), dan hitungan 6 bidang jaring-jaring (AC-14). Butir 24 butir pertama
Tim Tera (sebelum 24 Des) belum melewati pemeriksa kedua ini.

## Simulasi anak lambat dan anak yang sering absen, 24 Des 2026
`simulasi-pemilih-20261224.mts` kini menerima `BELAJAR` (pengali kecepatan belajar; 0 = tidak belajar sama sekali) dan `LEWAT` (peluang tidak berlatih pada suatu hari).
Hasil (bank 946 butir, 84 hari kalender):
| Skenario | Hari berlatih | Rata-rata soal | Akurasi | Sesi < 6 soal | Hari > 2 soal sulit |
|---|---|---|---|---|---|
| Belajar normal | 72 | 8,0 | 68% | 0 | 0 |
| Tidak belajar (BELAJAR=0) | 72 | 8,0 | 49% | 0 | 0 |
| Belajar lambat, absen 60% (0,3; 0,6) | 30 | 8,0 | 53% | 0 | 0 |
| Tidak belajar, absen 70% (0; 0,7) | 23 | 8,0 | 49% | 0 | 0 |
Anak yang tidak belajar tidak macet di tiga topik yang sama: topik buntu bergeser dan seluruh 19 topik tetap tersentuh. Catatan: "hari berlatih" menghitung sesi,
sehingga anak yang sering absen hanya melewati sebagian rencana (hariKe tidak maju saat absen). Yang belum disimulasikan: anak yang berhenti lama lalu kembali (lonjakan jatuh tempo).

## Pemeriksa buta 24 butir lama (24 Des 2026)
24 butir Tim Tera format TKA yang dibuat sebelum 23 Des diselesaikan ulang oleh pemeriksa independen tanpa kunci: 23 dari 24 sama. Satu kunci SALAH dan sudah dibetulkan (pernyataan 1 soal lampu 6 dan 8 detik: KPK 24 → detik 0, 24, 48 = 3 kali, jadi Benar). Satu pernyataan ambigu ("dipakai seluruhnya adalah 13 gelas", soal tepung 2/3) diperjelas kalimatnya; kunci tetap Salah.

## Pilot simulasi dengan profil anak nyata (24 Des 2026)
Hasil Try Out 1 dari 8 anak nyata dibaca (tanpa menulis apa pun ke akun mereka), diubah jadi skor per topik, lalu dijalankan lewat `docs/tka-simulasi/simulasi-profil-20261224.mts` selama 84 hari (nilai awal rata-rata topik 0,30 sampai 0,78). Hasil di semua profil: 72 hari berlatih, 12 hari istirahat, tidak ada hari dengan lebih dari 2 butir sulit, 134-140 butir format TKA terpakai, 573-578 dari 954 butir terpakai (stok tidak habis), penguasaan akhir tiap topik 0,4-1,0. Dua profil menyisakan topik di 0,4 (ZDBDGB AC-26; 3RYEZK AC-22 dan AC-23): topik yang paling dasar bagi anak itu, wajar untuk dipantau pada pilot nyata.
Uji manual di lokal dengan akun uji UJIPT3: pemanasan 1-3 (benar-salah), umpan balik benar, lanjut ke inti memuat butir Simulasi Pusmendik berbingkai TKA dengan gambar. Penghitung sesi naik dari "8" menjadi "9" saat masuk latihan (sesi dapat bertambah, perilaku tambahTantangan); sesi belum diselesaikan sampai layar penutup.
Sesi penuh akun uji UJIPT3 (lokal, 24 Des 2026) selesai: 9 butir (pemanasan 3, inti 5, tantangan 1, ditambahkan otomatis karena pemanasan benar semua), 8 benar; satu butir Simulasi Pusmendik (kisi benar-salah) salah dan alasan "Kurang teliti" tersimpan; hari_ke naik 1 -> 2; ringkasan menampilkan 3 topik "Baru mulai" dengan angka try out. Temuan: layar penutup menghitung hanya butir sejak halaman dimuat ulang ("7 dari 8" padahal ringkasan "8 dari 9") bila sesi dilanjutkan sesudah muat ulang; teks penutup diperbaiki agar tidak menampilkan pecahan pada sesi lanjutan. Penghitung "8" menjadi "9" ternyata butir Tantangan, bukan galat.

## Tes Perkembangan 1 dan 2 jadi 30 soal (24 Des 2026)
Ditambah dua butir per tes untuk indikator 7 (program/diagram alir, ditulis sebagai langkah teks) dan 18 (hubungan berat dengan neraca, ditulis sebagai teks), sehingga 30 indikator sama dengan Try Out 1 dan jumlah soal TKA sebenarnya. Kunci dihitung dengan program; pemeriksa buta 4 dari 4 cocok. Urutan soal mengikuti nomor indikator (0-29), batas waktu 75 menit tetap, belum ada anak yang mengerjakan tes sehingga tidak ada hasil yang terpengaruh. Catatan: kedua indikator ini bertanda "kosong" di peta topik (bobot 0,25) karena latihan harian belum mengajarkannya, jadi skor pada dua butir ini diperkirakan tidak ikut naik.

## Tambahan 5: latihan indikator 7 dan 18 (24 Des 2026)
15 butir latihan (`docs/tka-simulasi/gen-butir-tka-sd-mat-tambahan5-20261224.py`, `butir5.json`): AC-22 (program/langkah kerja: 3 kisi, 4 pilihan tunggal, 1 pilih-banyak) dan AC-15 (hubungan berat dengan neraca: 3 kisi, 3 pilihan tunggal, 1 pilih-banyak), Bloom 3-4, bertanda format TKA, aktif, kunci dihitung dengan program. Tanpa duplikat di bank; pemeriksa buta 15 dari 15 cocok. Beberapa butir sengaja memakai nilai tepat di batas "lebih dari" (mis. 50 pada ambang 50) agar anak berlatih memaknai "lebih dari" dengan tegas; penjelasan menyebutnya. Ini mengisi indikator yang tadinya "kosong" di peta, tetapi peta (`tka_peta_indikator_topik`) belum diubah: topik AC-22/AC-15 tetap terhubung sebagai "kosong" untuk indikator 7 dan 18 (bobot 0,25), kecuali pemilik memutuskan ditingkatkan.

## Migrasi 281: peta indikator 7 dan 18 menjadi "langsung" (24 Des 2026)
`supabase/migrations/281_peta_indikator_7_18_langsung.sql` (DIJALANKAN 24 Des 2026 lewat SQL Editor, terverifikasi). Dampak dicek pada Try Out 1 delapan anak nyata (hanya dibaca): skor AC-22 dan AC-15 bergeser antara -0,03 dan +0,26 (anak lemah naik karena bobot soal indikator 7 dan 18 naik dari 0,25 ke 1), tidak ada topik yang melewati ambang kuat 70%.

## Beranda Persiapan mengikuti desain (24 Des 2026)
`app/umum/persiapan/page.tsx` + `components/persiapan/BerandaPersiapan.tsx`: kartu Menuju TKA (lencana, bilah tanggal), Perjalananmu (judul menurut keadaan, pil hari lalui, pekan Sen-Min dengan status), Latihan hari ini (topik per bagian, jumlah soal, format), Tahukah kamu, tautan Posisimu/Peta, tombol Mulai/Lanjutkan latihan (layar soal di `?mulai=1`). Data baru di ringkasan: `mulai`, `tanggalTka`, `pekan`, `hariTerlewat`. Diperiksa di lokal (akun uji) pada lebar desktop, keadaan "selesai hari ini" dan "latihan hari ini"; belum di lebar 390.
