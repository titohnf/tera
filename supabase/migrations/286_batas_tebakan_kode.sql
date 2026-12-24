-- 286. Batas tebakan kode peserta, disimpan di database.
--
-- AMAN DIJALANKAN KAPAN SAJA: tanda tangan fungsi lama tidak berubah, dan aplikasi yang sudah terbit tetap jalan.
--
-- Dua lapis:
--   * Lewat Tera: server memanggil `periksa_kode_peserta` dengan sidik alamat jaringan orangnya (40 salah per 10 menit
--     pada layar masuk). Dulu hitungannya hanya di memori server, jadi hilang setiap server berganti.
--   * Langsung ke database dengan kunci publik (termasuk dari aplikasi Try Out): dibatasi 300 salah per 10 menit per
--     alamat pemanggil. Angkanya longgar karena semua peserta Try Out datang dari alamat server yang sama.
-- Hanya kode SALAH yang dicatat. Yang disimpan sidik (md5) alamatnya, bukan alamatnya, dan dihapus sesudah satu jam.

create table if not exists kode_salah (
  kunci text not null,
  pada timestamptz not null default now()
);
create index if not exists kode_salah_kunci_idx on kode_salah (kunci, pada);
alter table kode_salah enable row level security;
revoke all on table kode_salah from anon, authenticated;

-- Alamat pemanggil langsung. `cf-connecting-ip` diisi gerbang Supabase dan tidak bisa dipalsukan pemanggil.
-- Null untuk server kita sendiri (service_role) atau bila tidak diketahui: tidak dibatasi di lapis ini.
create or replace function kunci_pemanggil() returns text
language plpgsql stable set search_path = public
as $$
declare
  v_header jsonb := nullif(current_setting('request.headers', true), '')::jsonb;
  v_peran text := nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role';
begin
  if v_peran = 'service_role' or coalesce(v_header ->> 'cf-connecting-ip', '') = '' then
    return null;
  end if;
  return 'db:' || md5(v_header ->> 'cf-connecting-ip');
end $$;

create or replace function kode_terbatas(p_kunci text, p_batas int) returns boolean
language sql stable security definer set search_path = public
as $$
  select p_kunci is not null and
    (select count(*) from kode_salah where kunci = p_kunci and pada > now() - interval '10 minutes') >= p_batas;
$$;

create or replace function catat_kode_salah(p_kunci text) returns void
language plpgsql volatile security definer set search_path = public
as $$
begin
  if p_kunci is null then return; end if;
  insert into kode_salah (kunci) values (p_kunci);
  delete from kode_salah where pada < now() - interval '1 hour';
end $$;

-- Untuk server Tera. `terbatas`: sudah terlalu banyak salah, kodenya tidak diperiksa.
create or replace function periksa_kode_peserta(p_kode text, p_kunci text, p_batas int) returns jsonb
language plpgsql volatile security definer set search_path = public
as $$
declare
  v_bersih text := kode_peserta_bersih(p_kode);
  v_nama text;
begin
  if kode_terbatas(p_kunci, p_batas) then
    return jsonb_build_object('nama', null, 'terbatas', true);
  end if;
  select l.name into v_nama from learners l where v_bersih <> '' and upper(l.access_code) = v_bersih limit 1;
  if v_nama is null then
    perform catat_kode_salah(p_kunci);
  end if;
  return jsonb_build_object('nama', v_nama, 'terbatas', false);
end $$;

-- Dipakai aplikasi Try Out. Isi dan jawabannya sama dengan dulu; yang baru hanya batasnya.
create or replace function masuk_peserta(p_kode text) returns text
language plpgsql volatile security definer set search_path = public
as $$
begin
  return periksa_kode_peserta(p_kode, kunci_pemanggil(), 300) ->> 'nama';
end $$;

-- Hanya menjawab ya untuk kode penguji. Kode yang tidak dikenal ikut dihitung.
create or replace function peserta_penguji(p_kode text) returns boolean
language plpgsql volatile security definer set search_path = public
as $$
begin
  if masuk_peserta(p_kode) is null then return false; end if;
  return (select coalesce(bool_or(l.penguji), false) from learners l where upper(l.access_code) = kode_peserta_bersih(p_kode));
end $$;

-- Menjawab galat 400 tanpa membatalkan transaksi, supaya kode salahnya tetap tercatat.
create or replace function tolak_percobaan(p_pesan text) returns jsonb
language plpgsql volatile set search_path = public
as $$
begin
  perform set_config('response.status', '400', true);
  return jsonb_build_object('code', 'P0002', 'message', p_pesan, 'details', null, 'hint', null);
end $$;

-- Salinan migrasi 238; yang berubah hanya pembatas dan cara menolak kode yang tidak dikenal.
create or replace function mulai_percobaan_peserta(p_share_code text, p_kode text, p_jadwal_paket uuid default null)
returns jsonb
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  v_quiz record;
  v_learner record;
  v_attempt record;
  v_jp record;
  v_jpid uuid;
  v_buka timestamptz;
  v_tutup timestamptz;
  v_kunci text := kunci_pemanggil();
begin
  select id, status, settings into v_quiz from quizzes where share_code = p_share_code;
  if not found or v_quiz.status <> 'published' then
    raise exception 'paket_tidak_tersedia' using errcode = 'P0002';
  end if;

  if kode_terbatas(v_kunci, 300) then
    return tolak_percobaan('terlalu_banyak');
  end if;

  select id, name, penguji into v_learner
  from learners
  where kode_peserta_bersih(p_kode) <> '' and upper(access_code) = kode_peserta_bersih(p_kode)
  limit 1;
  if not found then
    -- Bukan `raise`: galat membatalkan transaksinya, termasuk catatan salahnya.
    perform catat_kode_salah(v_kunci);
    return tolak_percobaan('kode_tidak_dikenal');
  end if;

  if p_jadwal_paket is not null then
    select jp.id as jp_id, jp.opens_at, jp.closes_at into v_jp
    from jadwal_tryout_paket jp join jadwal_tryout j on j.id = jp.jadwal_id
    where jp.id = p_jadwal_paket and jp.quiz_id = v_quiz.id and j.status = 'aktif';
    if not found then
      raise exception 'paket_tidak_tersedia' using errcode = 'P0002';
    end if;
    v_jpid := v_jp.jp_id; v_buka := v_jp.opens_at; v_tutup := v_jp.closes_at;
  else
    select b.jadwal_paket_id as jp_id, b.opens_at, b.closes_at into v_jp from jadwal_paket_berlaku(v_quiz.id) b;
    if found then
      v_jpid := v_jp.jp_id; v_buka := v_jp.opens_at; v_tutup := v_jp.closes_at;
    else
      v_jpid := null;
      v_buka := nullif(v_quiz.settings ->> 'opens_at', '')::timestamptz;
      v_tutup := nullif(v_quiz.settings ->> 'closes_at', '')::timestamptz;
    end if;
  end if;

  if not v_learner.penguji then
    if v_buka is not null and now() < v_buka then
      raise exception 'belum_dibuka' using errcode = 'P0001';
    end if;
    if v_tutup is not null and now() > v_tutup then
      raise exception 'sudah_ditutup' using errcode = 'P0001';
    end if;
  end if;

  if exists (select 1 from attempts
             where quiz_id = v_quiz.id and learner_id = v_learner.id and submitted_at is not null
               and jadwal_paket_id is not distinct from v_jpid) then
    raise exception 'sudah_mengerjakan' using errcode = 'P0001';
  end if;

  select id, started_at into v_attempt
  from attempts
  where quiz_id = v_quiz.id and learner_id = v_learner.id and submitted_at is null
    and jadwal_paket_id is not distinct from v_jpid
  order by started_at limit 1;

  if not found then
    insert into attempts (quiz_id, learner_id, guest_name, jadwal_paket_id)
    values (v_quiz.id, v_learner.id, v_learner.name, v_jpid)
    returning id, started_at into v_attempt;
  end if;

  return jsonb_build_object(
    'attempt_id', v_attempt.id,
    'started_at', v_attempt.started_at,
    'server_now', now(),
    'nama', v_learner.name
  );
end $$;

revoke all on function kunci_pemanggil() from public, anon, authenticated;
revoke all on function kode_terbatas(text, int) from public, anon, authenticated;
revoke all on function catat_kode_salah(text) from public, anon, authenticated;
revoke all on function tolak_percobaan(text) from public, anon, authenticated;
revoke all on function periksa_kode_peserta(text, text, int) from public, anon, authenticated;
grant execute on function periksa_kode_peserta(text, text, int) to service_role;
grant execute on function masuk_peserta(text) to anon, authenticated, service_role;
grant execute on function peserta_penguji(text) to anon, authenticated, service_role;
grant execute on function mulai_percobaan_peserta(text, text, uuid) to anon, authenticated, service_role;

notify pgrst, 'reload schema';
