-- ============================================================
-- Jadwal Try Out: satu jadwal memuat beberapa paket mapel, paket bisa dipakai ulang
--
-- Sebelumnya jam buka/tutup menempel pada paketnya (`quizzes.settings.opens_at/closes_at`) dan
-- database hanya mengizinkan satu percobaan selesai per (paket, murid). Akibatnya satu paket
-- tidak bisa dipakai di try out berikutnya: jamnya tertimpa dan murid yang sudah mengerjakan
-- terkunci. Migrasi ini memisahkan keduanya:
--
--   jadwal_tryout        sebuah try out bersama ("Try Out TKA Desember 2026"), punya nama dan status
--   jadwal_tryout_paket  paket mapel yang tersedia di jadwal itu, dengan jam buka/tutup sendiri
--   attempts.jadwal_paket_id   percobaan mencatat ia dikerjakan di jadwal mana
--
-- Satu paket boleh masuk ke banyak jadwal. "Sudah mengerjakan" dihitung PER JADWAL, jadi murid
-- boleh mengerjakan paket yang sama lagi di jadwal baru dan skornya tersimpan terpisah.
--
-- Fungsi `mulai_percobaan_peserta` dan `mulai_percobaan_akun` (salinan dari migrasi 233) diberi
-- parameter ketiga opsional `p_jadwal_paket`. Pemanggilan lama dengan dua argumen tetap jalan:
--   * paket yang ada di jadwal aktif -> jam dan aturan satu-percobaan memakai jadwal itu
--     (yang sedang dibuka didahulukan, lalu yang terdekat akan dibuka, lalu yang terakhir);
--   * paket yang tidak ada di jadwal mana pun -> perilaku lama persis (settings.opens_at/closes_at).
-- Penguji (`learners.penguji`) tetap melewati pemeriksaan jam.
--
-- ADITIF: tabel dan kolom baru, kolom `attempts.jadwal_paket_id` boleh kosong, tidak ada data
-- yang berubah atau dihapus. Dua fungsi lama di-drop lalu dibuat ulang dengan tanda tangan baru
-- (dalam satu transaksi), grant diberikan ulang. Aman dijalankan kapan saja, sekali.
-- ============================================================

begin;

-- 1. Tabel ------------------------------------------------------------------------
create table if not exists jadwal_tryout (
  id uuid primary key default uuid_generate_v4(),
  nama text not null check (length(btrim(nama)) > 0),
  catatan text,
  status text not null default 'aktif' check (status in ('aktif', 'arsip')),
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists jadwal_tryout_paket (
  id uuid primary key default uuid_generate_v4(),
  jadwal_id uuid not null references jadwal_tryout(id) on delete cascade,
  quiz_id uuid not null references quizzes(id) on delete cascade,
  urutan integer not null default 0,
  opens_at timestamptz,
  closes_at timestamptz,
  created_at timestamptz not null default now(),
  unique (jadwal_id, quiz_id),
  check (opens_at is null or closes_at is null or closes_at > opens_at)
);
create index if not exists jadwal_tryout_paket_quiz_idx on jadwal_tryout_paket(quiz_id);

alter table attempts
  add column if not exists jadwal_paket_id uuid references jadwal_tryout_paket(id) on delete set null;
create index if not exists attempts_jadwal_paket_idx on attempts(jadwal_paket_id) where jadwal_paket_id is not null;

-- 2. Keamanan baris -----------------------------------------------------------------
-- Jadwal (nama dan jam) bukan rahasia dan dibaca halaman murid; yang boleh mengubah hanya admin.
alter table jadwal_tryout enable row level security;
alter table jadwal_tryout_paket enable row level security;

drop policy if exists "Jadwal try out dibaca semua" on jadwal_tryout;
create policy "Jadwal try out dibaca semua" on jadwal_tryout for select using (true);
drop policy if exists "Admin mengelola jadwal try out" on jadwal_tryout;
create policy "Admin mengelola jadwal try out" on jadwal_tryout for all using (is_admin()) with check (is_admin());

drop policy if exists "Paket jadwal try out dibaca semua" on jadwal_tryout_paket;
create policy "Paket jadwal try out dibaca semua" on jadwal_tryout_paket for select using (true);
drop policy if exists "Admin mengelola paket jadwal try out" on jadwal_tryout_paket;
create policy "Admin mengelola paket jadwal try out" on jadwal_tryout_paket for all using (is_admin()) with check (is_admin());

-- 3. Memilih baris jadwal yang berlaku untuk sebuah paket -----------------------------
-- Urutan: yang sedang dibuka sekarang, lalu yang terdekat akan dibuka, lalu yang paling akhir
-- ditutup. Hanya jadwal berstatus 'aktif'. Kosong bila paket tidak ada di jadwal mana pun.
create or replace function jadwal_paket_berlaku(p_quiz uuid)
returns table (jadwal_paket_id uuid, jadwal_id uuid, opens_at timestamptz, closes_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select jp.id, jp.jadwal_id, jp.opens_at, jp.closes_at
  from jadwal_tryout_paket jp
  join jadwal_tryout j on j.id = jp.jadwal_id
  where jp.quiz_id = p_quiz and j.status = 'aktif'
  order by
    case
      when (jp.opens_at is null or jp.opens_at <= now()) and (jp.closes_at is null or jp.closes_at >= now()) then 0
      when jp.opens_at > now() then 1
      else 2
    end,
    case when jp.opens_at > now() then jp.opens_at end asc nulls last,
    jp.closes_at desc nulls last
  limit 1;
$$;

-- 4. Mulai percobaan dengan kode ------------------------------------------------------
drop function if exists mulai_percobaan_peserta(text, text);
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
begin
  select id, status, settings into v_quiz from quizzes where share_code = p_share_code;
  if not found or v_quiz.status <> 'published' then
    raise exception 'paket_tidak_tersedia' using errcode = 'P0002';
  end if;

  select id, name, penguji into v_learner
  from learners
  where kode_peserta_bersih(p_kode) <> '' and upper(access_code) = kode_peserta_bersih(p_kode)
  limit 1;
  if not found then
    raise exception 'kode_tidak_dikenal' using errcode = 'P0002';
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

-- 5. Mulai percobaan dengan akun Tera ---------------------------------------------------
drop function if exists mulai_percobaan_akun(text);
create or replace function mulai_percobaan_akun(p_share_code text, p_jadwal_paket uuid default null)
returns jsonb
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  v_quiz record;
  v_learner uuid;
  v_nama text;
  v_penguji boolean;
  v_attempt record;
  v_jp record;
  v_jpid uuid;
  v_buka timestamptz;
  v_tutup timestamptz;
begin
  if auth.uid() is null then
    raise exception 'belum_masuk' using errcode = 'P0002';
  end if;

  if coalesce((select role::text from profiles where id = auth.uid()), '') not in ('student', 'mandiri') then
    raise exception 'bukan_siswa' using errcode = 'P0001';
  end if;

  select id, status, settings into v_quiz from quizzes where share_code = p_share_code;
  if not found or v_quiz.status <> 'published' then
    raise exception 'paket_tidak_tersedia' using errcode = 'P0002';
  end if;

  v_learner := learner_for_me();
  if v_learner is null then
    raise exception 'belum_masuk' using errcode = 'P0002';
  end if;
  select name, penguji into v_nama, v_penguji from learners where id = v_learner;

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

  if not coalesce(v_penguji, false) then
    if v_buka is not null and now() < v_buka then
      raise exception 'belum_dibuka' using errcode = 'P0001';
    end if;
    if v_tutup is not null and now() > v_tutup then
      raise exception 'sudah_ditutup' using errcode = 'P0001';
    end if;
  end if;

  if exists (select 1 from attempts
             where quiz_id = v_quiz.id and learner_id = v_learner and submitted_at is not null
               and jadwal_paket_id is not distinct from v_jpid) then
    raise exception 'sudah_mengerjakan' using errcode = 'P0001';
  end if;

  select id, started_at into v_attempt
  from attempts
  where quiz_id = v_quiz.id and learner_id = v_learner and submitted_at is null
    and jadwal_paket_id is not distinct from v_jpid
  order by started_at limit 1;

  if not found then
    insert into attempts (quiz_id, learner_id, guest_name, jadwal_paket_id)
    values (v_quiz.id, v_learner, coalesce(v_nama, 'Murid'), v_jpid)
    returning id, started_at into v_attempt;
  end if;

  return jsonb_build_object(
    'attempt_id', v_attempt.id,
    'started_at', v_attempt.started_at,
    'server_now', now(),
    'nama', coalesce(v_nama, 'Murid')
  );
end $$;

grant execute on function jadwal_paket_berlaku(uuid) to anon, authenticated;
grant execute on function mulai_percobaan_peserta(text, text, uuid) to anon, authenticated;
grant execute on function mulai_percobaan_akun(text, uuid) to authenticated;

commit;
