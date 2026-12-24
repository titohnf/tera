-- 289. Peminat pelajaran TKA yang belum tersedia (formulir "Kabari saya" di halaman depan tka.bimbeltera.com).
--
-- AMAN DIJALANKAN KAPAN SAJA: hanya menambah satu tabel. Sebelum dijalankan, formulirnya mengarahkan orang tua ke
-- WhatsApp admin. Hanya server (service_role) yang membaca dan menulis: RLS aktif tanpa kebijakan.
-- Pengembalian: drop table tka_peminat;
create table if not exists tka_peminat (
  id uuid primary key default gen_random_uuid(),
  jenjang text not null check (jenjang in ('SD', 'SMP', 'SMA')),
  wa text not null check (wa ~ '^628[0-9]{7,11}$'),
  dibuat_pada timestamptz not null default now(),
  unique (wa, jenjang)
);
alter table tka_peminat enable row level security;
revoke all on table tka_peminat from anon, authenticated;
notify pgrst, 'reload schema';
