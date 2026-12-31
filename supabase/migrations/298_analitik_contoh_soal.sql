-- 298. Analitik SiapTKA: halaman contoh soal per topik, dan dua catatan pada peserta yang mendaftar sendiri.
--
-- Jalankan SESUDAH 297, sebelum kode pemakainya terbit. Aman untuk aplikasi yang sudah terbit: pemanggil lama tanpa
-- `p_topik` tetap jalan. Pengunjung tetap hanya dijumlah; tidak ada baris per orang.
-- Pengembalian: hapus baris berkejadian 'contoh%', kembalikan fungsi dan kunci utama dari 297, lalu
--               alter table tka_kunjungan drop column topik; alter table learners drop column asal_contoh, drop column bayar_dilihat_pada;
alter table tka_kunjungan add column if not exists topik text not null default '' check (topik ~ '^[a-z0-9-]{0,40}$');
alter table tka_kunjungan drop constraint if exists tka_kunjungan_pkey;
alter table tka_kunjungan add constraint tka_kunjungan_pkey primary key (hari, kejadian, saluran, perangkat, topik);
alter table tka_kunjungan drop constraint if exists tka_kunjungan_kejadian_check;
alter table tka_kunjungan add constraint tka_kunjungan_kejadian_check check (kejadian in (
  'depan', 'lihat-cara', 'lihat-biaya', 'lihat-tanya', 'tombol', 'wa', 'formulir', 'isi',
  'salah-nama', 'salah-sekolah', 'salah-wali', 'salah-wa', 'salah-setuju', 'sudah-ada', 'salah-lain', 'daftar',
  'contoh', 'contoh-cek', 'contoh-daftar'));

alter table learners add column if not exists asal_contoh text;
comment on column learners.asal_contoh is 'Halaman contoh soal terakhir yang dibuka sebelum mendaftar sendiri (alamat topik, atau "daftar-topik"). Null = tidak lewat contoh soal.';
alter table learners add column if not exists bayar_dilihat_pada timestamptz;
comment on column learners.bayar_dilihat_pada is 'Pertama kali halaman cara bayar SiapTKA dibuka untuk peserta ini.';

drop function if exists catat_kunjungan_tka(text, text, text);
create or replace function catat_kunjungan_tka(p_kejadian text, p_saluran text, p_perangkat text default 'lain', p_topik text default '') returns void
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
  insert into tka_kunjungan (hari, kejadian, saluran, perangkat, topik, jumlah) values (v_hari, p_kejadian, v_saluran, p_perangkat, p_topik, 1)
  on conflict (hari, kejadian, saluran, perangkat, topik) do update set jumlah = tka_kunjungan.jumlah + 1;
end $$;
revoke all on function catat_kunjungan_tka(text, text, text, text) from public, anon, authenticated;
grant execute on function catat_kunjungan_tka(text, text, text, text) to service_role;
notify pgrst, 'reload schema';
