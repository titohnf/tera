-- ============================================================
-- Tanda pesan WhatsApp ke orang tua peserta try out sudah dibuka admin (disetujui pemilik 26 Des 2026)
--
-- Satu baris per klik tombol. WhatsApp tidak memberi tahu apakah pesannya benar-benar terkirim, jadi yang dicatat
-- hanya "dibuka". Isi pesan tidak disimpan.
-- Murni penambahan. Pengembalian: drop table pesan_wa_dibuka;
-- ============================================================
create table if not exists pesan_wa_dibuka (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references learners(id) on delete cascade,
  kunci text not null check (kunci ~ '^[a-z0-9-]{1,30}$'),
  dibuka_pada timestamptz not null default now(),
  oleh uuid references profiles(id) on delete set null
);
create index if not exists pesan_wa_dibuka_learner_idx on pesan_wa_dibuka (learner_id, kunci, dibuka_pada desc);
-- Hanya service role yang membaca dan menulis, sama seperti tka_pembayaran.
alter table pesan_wa_dibuka enable row level security;
notify pgrst, 'reload schema';
