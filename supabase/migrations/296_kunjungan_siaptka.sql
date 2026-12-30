-- 296. Hitungan kunjungan halaman depan SiapTKA (tka.bimbeltera.com), per hari dan per saluran.
--
-- AMAN DIJALANKAN KAPAN SAJA: hanya menambah satu tabel, satu fungsi, dan satu kolom yang boleh kosong. Sebelum
-- dijalankan, halaman depan dan pendaftaran tetap jalan; kunjungannya saja yang tidak tercatat.
-- Yang disimpan hanya JUMLAH. Tidak ada baris per orang, alamat jaringan, atau penanda peramban.
-- Pengembalian: drop function catat_kunjungan_tka(text, text); drop table tka_kunjungan;
--               alter table learners drop column asal_saluran;
create table if not exists tka_kunjungan (
  hari date not null,
  kejadian text not null check (kejadian in ('depan', 'tombol', 'wa', 'formulir', 'daftar')),
  -- "sumber" atau "sumber/kampanye", mis. "instagram" atau "meta/promo-januari".
  saluran text not null check (saluran ~ '^[a-z0-9-]{1,30}(/[a-z0-9-]{1,30})?$'),
  jumlah integer not null default 0,
  primary key (hari, kejadian, saluran)
);
alter table tka_kunjungan enable row level security;
revoke all on table tka_kunjungan from anon, authenticated;

alter table learners add column if not exists asal_saluran text;
comment on column learners.asal_saluran is
  'Saluran tempat orang tuanya datang saat mendaftar sendiri di SiapTKA (lihat tka_kunjungan.saluran). Null = tidak diketahui.';

create or replace function catat_kunjungan_tka(p_kejadian text, p_saluran text) returns void
language plpgsql volatile security definer set search_path = public
as $$
declare
  v_hari date := (now() at time zone 'Asia/Jakarta')::date;
  v_saluran text := p_saluran;
begin
  -- Nama saluran datang dari alamat yang bisa ditulis siapa saja; sesudah 60 nama sehari, sisanya digabung.
  if not exists (select 1 from tka_kunjungan where hari = v_hari and saluran = v_saluran)
     and (select count(distinct saluran) from tka_kunjungan where hari = v_hari) >= 60 then
    v_saluran := 'lainnya';
  end if;
  insert into tka_kunjungan (hari, kejadian, saluran, jumlah) values (v_hari, p_kejadian, v_saluran, 1)
  on conflict (hari, kejadian, saluran) do update set jumlah = tka_kunjungan.jumlah + 1;
end $$;
revoke all on function catat_kunjungan_tka(text, text) from public, anon, authenticated;
grant execute on function catat_kunjungan_tka(text, text) to service_role;
notify pgrst, 'reload schema';
