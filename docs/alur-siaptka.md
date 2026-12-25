# Alur SiapTKA (Des 2026)

Sumber desain: kanvas "SiapTKA: alur dan layar kunci". Nomor di kurung = nomor layar di kanvas.

## Dari mendaftar sampai berlatih
1. `/coba` daftar (A2–A3) → `/umum/mulai` kode masuk (A4) → `/umum/mulai/giliran` giliran anak (A5).
2. `/umum/persiapan/mulai-tryout?n=1|2|3` mencatat waktu berangkat (`siaptka_berangkat`) lalu membuka aplikasi try out.
   Sesudah dikirim, aplikasi try out mengantar kembali ke `/umum/persiapan`; bila anak mendarat di daftar try out umum,
   `pulangDariTryOut` yang mengantarnya.
3. `/umum/persiapan/hasil` hasil Try Out 1 hari ini (A12). Hasil dari dulu tampil di beranda (B2).
4. "Racik Latihanku" → `racikLatihan()` → `/umum/persiapan/rencana` (A14, B4, C5).
5. `/umum/persiapan` = beranda untuk semua keadaan (`susunKeadaan`). `/umum` mengalihkan peserta Matematika SD ke sini.

## Aturan
- **Mulai**: Try Out 1 dikerjakan hari ini → latihan pertama besok. Hasil lama → boleh hari ini.
- **Gratis 14 hari** dihitung sejak soal latihan PERTAMA dijawab, bukan sejak rencana dibuat. Dijalankan pemicu database
  (`tka_mulai_gratis`, migrasi 293). Selama `menunggu_mulai`, layar tidak menyebut tanggal akhir.
- **Belum mulai** 1–5 hari: sesi utuh. 6 hari ke atas: sesi pertama 5 soal.
- **Siswa bimbel** (profil `student` yang aktif): gratis, tanpa masa coba, tanpa halaman bayar. Masuk lewat kartu SiapTKA di
  Sora (`/siswa/<id>/siaptka`, kelas 6).
- **Berhenti bimbel** (siswa dinonaktifkan di admin): menjadi peserta biasa. Rencana, kode, dan nilainya sama; 14 hari gratis
  sejak hari itu. Yang pernah membayar tetap aktif sampai TKA.
- **Peserta umum masuk bimbel** (tombol Tautkan): satu kode, riwayat digabung, masa coba berhenti dihitung.
- **Tawaran bayar** tidak muncul bila masa gratis berakhir 3 hari atau kurang sebelum TKA.
- **Meracik** ditutup 14 hari sebelum TKA (siswa bimbel: 4 hari).
- **Bukti bayar**: "Kirim Bukti" menandai `bukti_dikirim_pada`; admin mencatat uangnya atau menekan "Uangnya belum masuk".

## Urutan terbit
1. Jalankan migrasi `293_siaptka_alur_baru.sql` (aplikasi membaca kolom barunya).
2. Terbitkan aplikasi ini.
3. Terbitkan aplikasi try out (repo `form`, cabang yang sama).

## Tampilan
Kartu, tombol, latar, dan hitung mundurnya mengikuti "Pengecualian SiapTKA" di `docs/desain-siswa.md`. Try out bimbel dan Sora
memakai aturan umum, termasuk di layar yang komponennya dipakai bersama.
