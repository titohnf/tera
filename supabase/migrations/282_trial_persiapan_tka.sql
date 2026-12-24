-- ============================================================
-- Trial Persiapan TKA (keputusan council 24 Des 2026)
--
-- `trial_sampai` = hari terakhir masa gratis (kalender WIB). NULL = bukan trial (paket penuh/sudah bayar).
-- Murni penambahan; rencana yang sudah ada tetap NULL dan tidak berubah perilakunya.
-- Pengembalian: alter table tka_rencana drop column trial_sampai;
-- ============================================================
alter table tka_rencana add column if not exists trial_sampai date;
notify pgrst, 'reload schema';
