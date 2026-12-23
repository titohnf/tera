-- ============================================================
-- Persiapan TKA: indikator 7 (program/langkah kerja) dan 18 (hubungan berat dengan neraca)
-- tidak lagi "kosong" di peta indikator -> topik.
--
-- Sejak 24 Des 2026 bank latihan memuat butir untuk keduanya (AC-22: 8 butir, AC-15: 7 butir,
-- format TKA, kunci dihitung dengan program dan diperiksa buta 15/15), dan Tes Perkembangan 1
-- dan 2 memuat satu butir tiap indikator. Maka bobot di skorPerTopik naik dari 0,25 (kosong)
-- ke 1 (langsung). Murni mengubah dua baris data; tidak ada tabel atau fungsi berubah.
-- Aman dijalankan ulang.
--
-- Pengembalian:
--   update tka_peta_indikator_topik set kekuatan = 'kosong'
--    where mapel = 'Matematika' and jenjang = 'SD' and (indikator, topik_id) in ((7,'AC-22'),(18,'AC-15'));
-- ============================================================

update tka_peta_indikator_topik
   set kekuatan = 'langsung'
 where mapel = 'Matematika' and jenjang = 'SD'
   and (indikator, topik_id) in ((7, 'AC-22'), (18, 'AC-15'));
