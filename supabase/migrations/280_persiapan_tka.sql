-- ============================================================
-- Persiapan TKA: rencana harian, sesi harian, jawaban, alasan salah
--
-- Rancangan: docs/rancangan-persiapan-tka.md. Audit cakupan: docs/audit-cakupan-tka-sd-mat.md.
-- BELUM DIJALANKAN. Dijalankan manual oleh pemilik; urutan aman karena murni penambahan
-- (tabel baru + fungsi baru), tidak ada tabel atau fungsi lama yang diubah.
--
-- Pemilihan butir sengaja TIDAK di database: ia fungsi murni TypeScript
-- (lib/persiapan-tka/pemilih.ts) yang diuji dengan simulasi. Database hanya menyimpan
-- hasilnya dan menjaga dua hal: siapa boleh menulis (practice_actor, migrasi 092) dan
-- idempotensi (sesi atau jawaban yang terkirim dua kali tidak menggandakan apa pun).
--
-- Tabel tanpa kebijakan RLS: akses hanya lewat fungsi di bawah (security definer) dan
-- lewat service role. Pola sama dengan tabel pengukuran (migrasi 140).
--
-- Pengembalian: drop function tka_*; drop table tka_jawaban, tka_sesi_harian, tka_rencana,
-- tka_peta_indikator_topik;
-- ============================================================

-- 1. Peta indikator TKA -> topik Misi -----------------------------------------
--
-- v1 memetakan di tingkat TOPIK (butir Misi belum ditandai per indikator). `kekuatan` jujur
-- tentang seberapa baik topik itu mewakili indikatornya; 'kosong' berarti belum ada butir
-- yang benar-benar menjawab indikator itu (7 diagram alir, 18 neraca).
create table if not exists tka_peta_indikator_topik (
  mapel text not null,
  jenjang text not null,
  indikator int not null,
  topik_id text not null references topik(id) on delete restrict,
  kekuatan text not null default 'langsung' check (kekuatan in ('langsung', 'sebagian', 'kosong')),
  primary key (mapel, jenjang, indikator, topik_id)
);
alter table tka_peta_indikator_topik enable row level security;

insert into tka_peta_indikator_topik (mapel, jenjang, indikator, topik_id, kekuatan) values
  ('Matematika', 'SD', 1, 'AC-19', 'langsung'),
  ('Matematika', 'SD', 2, 'AC-20', 'langsung'),
  ('Matematika', 'SD', 3, 'AC-18', 'langsung'),
  ('Matematika', 'SD', 3, 'AC-20', 'sebagian'),
  ('Matematika', 'SD', 4, 'AC-22', 'langsung'),
  ('Matematika', 'SD', 5, 'AC-22', 'sebagian'),
  ('Matematika', 'SD', 5, 'AC-24', 'sebagian'),
  ('Matematika', 'SD', 6, 'AC-23', 'langsung'),
  ('Matematika', 'SD', 7, 'AC-22', 'kosong'),
  ('Matematika', 'SD', 8, 'AC-24', 'langsung'),
  ('Matematika', 'SD', 9, 'AC-24', 'langsung'),
  ('Matematika', 'SD', 10, 'AC-24', 'langsung'),
  ('Matematika', 'SD', 11, 'AC-24', 'langsung'),
  ('Matematika', 'SD', 12, 'AC-21', 'langsung'),
  ('Matematika', 'SD', 12, 'AC-17', 'sebagian'),
  ('Matematika', 'SD', 13, 'AC-13', 'langsung'),
  ('Matematika', 'SD', 14, 'AC-13', 'sebagian'),
  ('Matematika', 'SD', 14, 'AC-26', 'sebagian'),
  ('Matematika', 'SD', 15, 'AC-14', 'langsung'),
  ('Matematika', 'SD', 16, 'AC-15', 'langsung'),
  ('Matematika', 'SD', 17, 'AC-15', 'sebagian'),
  ('Matematika', 'SD', 17, 'AC-28', 'sebagian'),
  ('Matematika', 'SD', 18, 'AC-15', 'kosong'),
  ('Matematika', 'SD', 19, 'AC-30', 'langsung'),
  ('Matematika', 'SD', 20, 'AC-26', 'langsung'),
  ('Matematika', 'SD', 21, 'AC-26', 'langsung'),
  ('Matematika', 'SD', 22, 'AC-26', 'langsung'),
  ('Matematika', 'SD', 22, 'AC-27', 'sebagian'),
  ('Matematika', 'SD', 23, 'AC-13', 'langsung'),
  ('Matematika', 'SD', 24, 'AC-15', 'sebagian'),
  ('Matematika', 'SD', 25, 'AC-29', 'langsung'),
  ('Matematika', 'SD', 26, 'AC-16', 'langsung'),
  ('Matematika', 'SD', 27, 'AC-31', 'sebagian'),
  ('Matematika', 'SD', 28, 'AC-31', 'sebagian'),
  ('Matematika', 'SD', 29, 'AC-31', 'sebagian'),
  ('Matematika', 'SD', 30, 'AC-31', 'sebagian'),
  ('Matematika', 'SD', 27, 'AC-16', 'sebagian'),
  ('Matematika', 'SD', 30, 'AC-16', 'sebagian')
on conflict do nothing;

-- 2. Rencana: satu per anak per mapel yang masih berjalan --------------------
--
-- `hari_ke` = hari BERIKUTNYA yang akan dikerjakan, dihitung dari sesi yang SELESAI, bukan dari
-- tanggal kalender: anak yang bolos tiga hari tidak kehilangan tiga hari rencananya.
create table if not exists tka_rencana (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references learners(id) on delete cascade,
  mapel text not null,
  jenjang text not null,
  mulai date not null default current_date,
  tanggal_tka date,
  hari_ke int not null default 1 check (hari_ke >= 1),
  status text not null default 'aktif' check (status in ('aktif', 'jeda', 'selesai')),
  dibuat_pada timestamptz not null default now()
);
create unique index if not exists tka_rencana_aktif_uniq
  on tka_rencana (learner_id, mapel) where status = 'aktif';
alter table tka_rencana enable row level security;

-- 3. Sesi harian: hasil pemilihan, satu baris per rencana per hari-ke ---------
create table if not exists tka_sesi_harian (
  id uuid primary key default gen_random_uuid(),
  rencana_id uuid not null references tka_rencana(id) on delete cascade,
  hari_ke int not null,
  jenis text not null check (jenis in ('biasa', 'campuran', 'istirahat')),
  butir_ids uuid[] not null default '{}',
  -- Mengapa butir ini dipilih (keluaran `alasan` dari pemilih) + versi aturan, untuk memeriksa belakangan.
  alasan jsonb not null default '[]'::jsonb,
  versi_pemilih int not null default 1,
  dibuat_pada timestamptz not null default now(),
  selesai_pada timestamptz,
  unique (rencana_id, hari_ke)
);
alter table tka_sesi_harian enable row level security;

-- 4. Jawaban dan alasan salah ---------------------------------------------------
create table if not exists tka_jawaban (
  sesi_id uuid not null references tka_sesi_harian(id) on delete cascade,
  butir_id uuid not null references question_bank_items(id) on delete restrict,
  bagian text not null check (bagian in ('pemanasan', 'inti', 'ulang', 'tantangan')),
  jawaban jsonb,
  benar boolean not null,
  -- Satu pilihan pendek setelah jawaban salah (paling banyak 1-2 kali per sesi, dijaga di aplikasi).
  -- Bukan sinyal keras: anak 11-12 tahun sering memilih asal.
  alasan_salah text check (alasan_salah in ('ceroboh', 'lupa_cara', 'tidak_paham_soal', 'menebak')),
  dijawab_pada timestamptz not null default now(),
  primary key (sesi_id, butir_id)
);
alter table tka_jawaban enable row level security;

-- 5. Fungsi ------------------------------------------------------------------
-- Semua lewat practice_actor(): `p_learner_id` boleh dipakai hanya bila keluarga anak itu yang
-- memanggil, atau kode akses cocok. `p_benar` dihitung server aplikasi (bukan browser).

create or replace function tka_mulai_rencana(
  p_access_code text, p_learner_id uuid, p_mapel text, p_jenjang text, p_tanggal_tka date default null
) returns uuid
language plpgsql volatile security definer set search_path = public set row_security = off
as $$
declare
  v_learner uuid := practice_actor(p_access_code, p_learner_id);
  v_id uuid;
begin
  if v_learner is null then raise exception 'tidak berhak' using errcode = '42501'; end if;
  select id into v_id from tka_rencana where learner_id = v_learner and mapel = p_mapel and status = 'aktif';
  if v_id is not null then return v_id; end if;
  insert into tka_rencana (learner_id, mapel, jenjang, tanggal_tka)
  values (v_learner, p_mapel, p_jenjang, p_tanggal_tka) returning id into v_id;
  return v_id;
end;
$$;

-- Menyimpan sesi hasil pemilih. Terkirim dua kali: baris yang ada dikembalikan, bukan digandakan.
create or replace function tka_simpan_sesi(
  p_access_code text, p_learner_id uuid, p_rencana uuid, p_hari_ke int, p_jenis text,
  p_butir uuid[], p_alasan jsonb, p_versi int default 1
) returns uuid
language plpgsql volatile security definer set search_path = public set row_security = off
as $$
declare
  v_learner uuid := practice_actor(p_access_code, p_learner_id);
  v_id uuid;
begin
  if v_learner is null
     or not exists (select 1 from tka_rencana where id = p_rencana and learner_id = v_learner) then
    raise exception 'tidak berhak' using errcode = '42501';
  end if;
  insert into tka_sesi_harian (rencana_id, hari_ke, jenis, butir_ids, alasan, versi_pemilih)
  values (p_rencana, p_hari_ke, p_jenis, p_butir, coalesce(p_alasan, '[]'::jsonb), p_versi)
  on conflict (rencana_id, hari_ke) do nothing;
  select id into v_id from tka_sesi_harian where rencana_id = p_rencana and hari_ke = p_hari_ke;
  return v_id;
end;
$$;

create or replace function tka_catat_jawaban(
  p_access_code text, p_learner_id uuid, p_sesi uuid, p_butir uuid, p_bagian text,
  p_jawaban jsonb, p_benar boolean
) returns void
language plpgsql volatile security definer set search_path = public set row_security = off
as $$
declare
  v_learner uuid := practice_actor(p_access_code, p_learner_id);
begin
  if v_learner is null or not exists (
    select 1 from tka_sesi_harian s join tka_rencana r on r.id = s.rencana_id
    where s.id = p_sesi and r.learner_id = v_learner and p_butir = any (s.butir_ids)
  ) then
    raise exception 'tidak berhak' using errcode = '42501';
  end if;
  insert into tka_jawaban (sesi_id, butir_id, bagian, jawaban, benar)
  values (p_sesi, p_butir, p_bagian, p_jawaban, p_benar)
  on conflict (sesi_id, butir_id) do nothing;
end;
$$;

create or replace function tka_catat_alasan_salah(
  p_access_code text, p_learner_id uuid, p_sesi uuid, p_butir uuid, p_alasan text
) returns void
language plpgsql volatile security definer set search_path = public set row_security = off
as $$
declare
  v_learner uuid := practice_actor(p_access_code, p_learner_id);
begin
  if v_learner is null or not exists (
    select 1 from tka_sesi_harian s join tka_rencana r on r.id = s.rencana_id
    where s.id = p_sesi and r.learner_id = v_learner
  ) then
    raise exception 'tidak berhak' using errcode = '42501';
  end if;
  update tka_jawaban set alasan_salah = p_alasan
  where sesi_id = p_sesi and butir_id = p_butir and benar = false and alasan_salah is null;
end;
$$;

-- Menyelesaikan sesi dan memajukan rencana. Hanya sesi hari yang sedang berjalan yang memajukan
-- `hari_ke`, jadi menekan "selesai" dua kali tidak melompatkan anak dua hari.
create or replace function tka_selesaikan_sesi(
  p_access_code text, p_learner_id uuid, p_sesi uuid
) returns int
language plpgsql volatile security definer set search_path = public set row_security = off
as $$
declare
  v_learner uuid := practice_actor(p_access_code, p_learner_id);
  v_sesi tka_sesi_harian%rowtype;
  v_hari int;
begin
  if v_learner is null then raise exception 'tidak berhak' using errcode = '42501'; end if;
  select s.* into v_sesi from tka_sesi_harian s join tka_rencana r on r.id = s.rencana_id
   where s.id = p_sesi and r.learner_id = v_learner;
  if v_sesi.id is null then raise exception 'tidak berhak' using errcode = '42501'; end if;
  update tka_sesi_harian set selesai_pada = coalesce(selesai_pada, now()) where id = p_sesi;
  update tka_rencana set hari_ke = v_sesi.hari_ke + 1
   where id = v_sesi.rencana_id and hari_ke = v_sesi.hari_ke;
  select hari_ke into v_hari from tka_rencana where id = v_sesi.rencana_id;
  return v_hari;
end;
$$;

notify pgrst, 'reload schema';
