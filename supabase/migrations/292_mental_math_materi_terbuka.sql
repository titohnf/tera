-- 292. Kolom materi topik TKA Kelas 9 "Mental Math" dibuka untuk semua CP.
--
-- Permintaan pemilik 25 Des 2026: tutor ingin memasukkan materinya sendiri.
-- Keempat materi ditandai ke baris topik tanpa CP (b3a88bbc), yang tidak pernah
-- dicentang di sesi mana pun, sehingga tidak mengunci jurnal. Materinya tetap
-- ada di menu Belajar. Mengembalikan: jalankan ulang bagian update migrasi 291.
update curriculum_resources
set cp_ids = array['b3a88bbc-dff5-43a0-893a-019daebd6c39']::uuid[]
where group_id = 'd5add962-ec50-4572-aa2e-16a5ef3b47d7' and kind = 'materi';
