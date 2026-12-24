-- ============================================================
-- Catatan pembayaran paket Persiapan TKA (diterima manual: transfer atau QRIS)
--
-- Satu baris per uang masuk, supaya "sudah bayar" punya nominal, tanggal, dan pencatat. Dicatat admin setelah
-- uangnya terlihat di rekening. Murni penambahan; hanya service role yang membaca dan menulis (RLS tanpa policy).
-- Pengembalian: drop table tka_pembayaran;
-- ============================================================
create table if not exists tka_pembayaran (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references learners(id) on delete restrict,
  rencana_id uuid not null references tka_rencana(id) on delete restrict,
  nominal int not null check (nominal > 0),
  metode text not null check (metode in ('transfer', 'qris', 'tunai')),
  dibayar_pada date not null,
  dicatat_oleh uuid references profiles(id) on delete set null,
  dibuat_pada timestamptz not null default now()
);
create index if not exists tka_pembayaran_learner_idx on tka_pembayaran (learner_id);
alter table tka_pembayaran enable row level security;
notify pgrst, 'reload schema';
