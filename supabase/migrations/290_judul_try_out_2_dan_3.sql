-- 290. Judul tes lanjutan SiapTKA: "Tes Perkembangan 1/2" menjadi "Try Out 2/3".
--
-- JANGAN DIJALANKAN SEBELUM aplikasi Tera (Vercel DAN Netlify) dan aplikasi try out sudah terbit dengan versi yang mengenali
-- kedua judul (lib/persiapan-tka/judul-tes.ts). Versi lama mencari kuisnya dari judul lama: bila judulnya diganti lebih dulu,
-- tesnya hilang dari latihan anak dan malah muncul di daftar try out umum.
-- Pengembalian: jalankan kedua update di bawah dengan judulnya ditukar.
update quizzes set title = 'Try Out 2 Matematika SD' where title = 'Tes Perkembangan 1 Matematika SD';
update quizzes set title = 'Try Out 3 Matematika SD' where title = 'Tes Perkembangan 2 Matematika SD';
