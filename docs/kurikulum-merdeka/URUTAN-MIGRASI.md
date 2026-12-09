# Urutan menjalankan migrasi 241-245 (ditulis 9 Des 2026)

Semua hanya MENAMBAH topik (guard `not exists`), aman diulang, tidak menyentuh topik/materi/soal yang ada.
Sudah diperiksa: tidak ada duplikat di dalam berkas dan tidak ada topik yang sudah ada di database; kutip SQL seimbang.
BELUM dijalankan oleh siapa pun (SQL tidak bisa diuji dari sini).

| Urut | Berkas | Isi | Topik |
|---|---|---|---|
| 1 | 245_topik_folder_drive_belum_bertopik.sql | 5 topik untuk 5 folder materi Drive yang belum bertopik (IPAS 4 Review, Mat 4 Review, Mat 8 Relasi & Fungsi, Ekonomi 10 Simulasi AAS, Fisika 10 Vektor) | 5 |
| 2 | 241_topik_ipas_fase_b.sql | IPAS kelas 3-4, sem 1-2 | 16 |
| 3 | 242_topik_ips_smp.sql | IPS kelas 7-9, sem 1-2 | 24 |
| 4 | 243_topik_bahasa_indonesia_atp.sql | B. Indonesia kelas 1,3,4,5,7,8,10,11 (CP templat) | 64 |
| 5 | 244_topik_bahasa_inggris_atp.sql | B. Inggris kelas 3,4,6,7,8,9,10,12 (CP templat) | 64 |

Sesudah 245: tambahkan 5 baris ke `lib/materi-pemetaan.json` (jalur Drive -> kode `t-` = 6 huruf pertama id grup topik baru),
lalu `scripts/sinkron-materi-drive.mjs --tulis` dan `scripts/pindai-materi-drive.mjs --tulis`.
Jalur folder: IPAS/Kelas 4 SD/Review Materi Semester 1; Matematika/Kelas 4/Review Materi Asesmen Akhir Semester 1;
Matematika/Kelas 8/Relasi dan Fungsi; Ekonomi/Kelas 10/Simulasi Asesmen Akhir Semester 1; Fisika/Kelas 10/Vektor.

Peringatan: 241-244 membuat 168 topik BARU yang masih kosong materi dan soal. Jalankan bila siap topik kosong terlihat siswa,
atau tunda sampai materi/soalnya ada (prioritas 3). 245 aman dijalankan lebih dulu karena materinya sudah ada di Drive.
Usulan topik asalnya dari Usulan ATP (bukan resmi); CP 243/244 masih templat umum.

## Pembaruan (9 Des 2026, sesudah 241-245 dijalankan)
Migrasi 241-245 sudah dijalankan pemilik; 5 folder Drive sudah dipetakan (tanpa kecocokan: 0; materi siap baca 277).
Baru ditulis, BELUM dijalankan (hanya menambah, CP templat umum, topik kosong materi/soal):
- 246 Pancasila 96, Sejarah 24, Geografi 24, Sosiologi 24, Ekonomi 16 (= 184 topik)
- 247 IPA 16 (kelas 9 + semester 2), Fisika 20, Kimia 20, Biologi 16, Informatika 48 (= 120)
- 248 PJOK 96, Seni Budaya 96 (= 192)
Sel mapel/kelas/semester yang sudah punya topik di Tera dilewati. Matematika Lanjut belum ada sebagai mapel di DB (dilewati).
