-- ============================================================
-- Pendaftaran mandiri peserta TKA (halaman /coba)
--
-- Terisi = peserta didaftarkan sendiri oleh orang tuanya lewat /coba, beserta waktu ia menyetujui halaman /privasi.
-- Null = dibuatkan admin. Murni penambahan.
-- Pengembalian: alter table learners drop column if exists setuju_privasi_pada;
-- ============================================================
alter table learners add column if not exists setuju_privasi_pada timestamptz;
notify pgrst, 'reload schema';
