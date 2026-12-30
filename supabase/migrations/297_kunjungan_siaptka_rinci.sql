-- 297. Rincian kunjungan SiapTKA: bagian halaman yang dilihat, mulai mengisi, isian yang salah, dan jenis perangkat.
--
-- Jalankan SESUDAH 296. Aman untuk aplikasi yang sudah terbit: pemanggil lama tanpa `p_perangkat` tetap jalan.
-- Tetap hanya jumlah; perangkat dicatat sebagai "hp" atau "laptop", bukan merek atau penanda perambannya.
alter table tka_kunjungan add column if not exists perangkat text not null default 'lain' check (perangkat in ('hp', 'laptop', 'lain'));
alter table tka_kunjungan drop constraint if exists tka_kunjungan_pkey;
alter table tka_kunjungan add constraint tka_kunjungan_pkey primary key (hari, kejadian, saluran, perangkat);
alter table tka_kunjungan drop constraint if exists tka_kunjungan_kejadian_check;
alter table tka_kunjungan add constraint tka_kunjungan_kejadian_check check (kejadian in (
  'depan', 'lihat-cara', 'lihat-biaya', 'lihat-tanya', 'tombol', 'wa', 'formulir', 'isi',
  'salah-nama', 'salah-sekolah', 'salah-wali', 'salah-wa', 'salah-setuju', 'sudah-ada', 'salah-lain', 'daftar'));

drop function if exists catat_kunjungan_tka(text, text);
create or replace function catat_kunjungan_tka(p_kejadian text, p_saluran text, p_perangkat text default 'lain') returns void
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
  insert into tka_kunjungan (hari, kejadian, saluran, perangkat, jumlah) values (v_hari, p_kejadian, v_saluran, p_perangkat, 1)
  on conflict (hari, kejadian, saluran, perangkat) do update set jumlah = tka_kunjungan.jumlah + 1;
end $$;
revoke all on function catat_kunjungan_tka(text, text, text) from public, anon, authenticated;
grant execute on function catat_kunjungan_tka(text, text, text) to service_role;
notify pgrst, 'reload schema';
