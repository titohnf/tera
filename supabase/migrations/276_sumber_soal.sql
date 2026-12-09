-- ============================================================
-- Sumber tiap soal di bank
--
-- Setiap soal harus bisa ditelusuri asalnya, dengan nama yang baku:
--   Resmi (TKA Kemendikdasmen 2026)
--   Resmi (Simulasi TKA Pusmendik)
--   Resmi (Buku <judul>, <penerbit> <tahun>)
--   Resmi (Modul <judul>, <penerbit>)
--   Sora (Bank Soal)   soal massal dan contoh soal di materi
--   Sora (Misi)        soal paket Misi (paket_topik)
--   Sora (Asesmen)     soal yang diekstrak dari Drive tutor
--
-- `sumber_soal` HANYA nama sumber untuk dibaca orang. `sumber_pembuatan` (manual /
-- ai_generated_verified) tetap mencatat cara pembuatannya untuk admin, dan
-- `paket_kunci` tetap menentukan pengelompokan paket. Ketiganya tidak saling
-- menggantikan.
--
-- `kunci_ditinjau`: kunci jawaban sudah ditinjau manusia. Label "Resmi" menyatakan
-- asal SOAL, bukan asal kunci (kunci try out TKA banyak yang dihitung sendiri),
-- jadi status kunci dicatat terpisah. Hanya untuk admin.
--
-- Murni penambahan kolom yang boleh kosong: tidak ada fungsi, kebijakan akses,
-- atau logika paket yang berubah. Pengembalian: drop kedua kolom.
-- ============================================================

alter table question_bank_items
  add column if not exists sumber_soal text,
  add column if not exists kunci_ditinjau boolean not null default false;

comment on column question_bank_items.sumber_soal is
  'Nama sumber baku untuk dibaca orang, mis. "Sora (Misi)" atau "Resmi (TKA Kemendikdasmen 2026)". Null = belum dilabeli.';
comment on column question_bank_items.kunci_ditinjau is
  'Kunci jawaban sudah ditinjau manusia. Terpisah dari sumber_soal: soal resmi bisa saja berkunci hitungan sendiri.';

create index if not exists question_bank_items_sumber_soal_idx
  on question_bank_items (sumber_soal) where sumber_soal is not null;
