-- ============================================================
-- Biaya program SiapTKA, terpisah dari biaya bimbel (keputusan pemilik 26 Des 2026)
--
-- Laba rugi SiapTKA = `tka_pembayaran` dikurangi `tka_biaya`. Tabelnya sendiri, bukan kolom penanda di
-- `operational_expenses`, supaya laporan bimbel yang sudah berjalan tidak berubah dan tidak bisa tercampur.
-- Kategorinya sama dengan `operational_expenses` karena memakai form yang sama.
-- Murni penambahan. Pengembalian: drop table tka_biaya;
-- ============================================================
create table if not exists tka_biaya (
  id uuid primary key default gen_random_uuid(),
  incurred_on date not null,
  category text not null check (category in ('sewa','utilitas','internet','gaji_staf','atk','marketing','peralatan','transport','konsumsi','pajak','lainnya')),
  description text not null,
  amount numeric(12,2) not null check (amount > 0),
  notes text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists tka_biaya_incurred_on_idx on tka_biaya (incurred_on desc);
-- Hanya service role yang membaca dan menulis, sama seperti tka_pembayaran.
alter table tka_biaya enable row level security;
notify pgrst, 'reload schema';
