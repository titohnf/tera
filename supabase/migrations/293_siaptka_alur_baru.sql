-- ============================================================
-- Alur baru SiapTKA (Des 2026)
--
-- 1. Masa gratis 14 hari dihitung sejak anak mengerjakan latihan harian PERTAMANYA, bukan sejak rencananya dibuat.
--    `menunggu_mulai` = rencana sudah diracik, belum ada satu soal pun yang dijawab.
-- 2. Siswa bimbel (profil 'student' yang aktif) memakai SiapTKA gratis tanpa masa coba. Begitu statusnya dicabut ia
--    menjadi peserta biasa: rencana, kode, dan riwayatnya tetap, dan ia mendapat 14 hari gratis sejak hari itu.
--    Yang sudah pernah membayar tetap aktif sampai TKA.
-- 3. `bukti_dikirim_pada`: orang tua sudah mengirim bukti bayar, admin belum mencatat uangnya.
-- 4. Menautkan peserta umum ke siswa bimbel yang sudah punya baris `learners` ikut memindahkan rencana, pembayaran, dan
--    kodenya, supaya anak tetap memakai satu kode dan tidak mengulang dari awal.
--
-- JALANKAN SEBELUM kodenya terbit: aplikasi membaca tiga kolom baru ini. Murni penambahan; rencana yang sudah ada tidak
-- berubah (menunggu_mulai = false, trial_sampai tetap). Aman dijalankan ulang.
--
-- Pengembalian: drop trigger tka_jawaban_pertama on tka_jawaban; drop trigger tka_status_bimbel on profiles;
--   drop trigger tka_tautan_siswa on learners; drop function tka_mulai_gratis, tka_ubah_status_bimbel,
--   tka_tautan_siswa, tka_siswa_bimbel; kolomnya boleh dibiarkan; jalankan lagi 228 untuk fungsi tautkan yang lama.
-- ============================================================

alter table tka_rencana add column if not exists menunggu_mulai boolean not null default false;
alter table tka_rencana add column if not exists bukti_dikirim_pada timestamptz;
alter table tka_rencana add column if not exists berhenti_bimbel_pada date;

create or replace function tka_siswa_bimbel(p_learner uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from learners l join profiles p on p.id = l.profile_id
    where l.id = p_learner and p.role::text = 'student' and p.is_active
  );
$$;

-- 1. Jawaban pertama menjalankan masa gratis -----------------------------------
create or replace function tka_mulai_gratis() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_hari date := (now() at time zone 'Asia/Jakarta')::date;
begin
  update tka_rencana r
     set menunggu_mulai = false,
         mulai = v_hari,
         trial_sampai = case
           when tka_siswa_bimbel(r.learner_id) then null
           when exists (select 1 from tka_pembayaran b where b.learner_id = r.learner_id) then null
           else v_hari + 13 -- 14 hari, hari ini dihitung (LAMA_TRIAL_HARI di lib/persiapan-tka/trial.ts)
         end
    from tka_sesi_harian s
   where s.id = new.sesi_id and r.id = s.rencana_id and r.menunggu_mulai;
  return new;
end $$;
drop trigger if exists tka_jawaban_pertama on tka_jawaban;
create trigger tka_jawaban_pertama after insert on tka_jawaban for each row execute function tka_mulai_gratis();

-- 2. Status siswa bimbel berubah --------------------------------------------------
create or replace function tka_ubah_status_bimbel() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_dulu boolean := old.role::text = 'student' and old.is_active;
  v_kini boolean := new.role::text = 'student' and new.is_active;
  v_hari date := (now() at time zone 'Asia/Jakarta')::date;
begin
  if v_dulu = v_kini then return new; end if;
  if v_kini then
    update tka_rencana r set trial_sampai = null, berhenti_bimbel_pada = null, bukti_dikirim_pada = null
      from learners l where l.id = r.learner_id and l.profile_id = new.id and r.status in ('aktif', 'jeda');
  else
    -- Yang belum memulai tidak disentuh: 14 harinya tetap dihitung dari latihan pertamanya.
    update tka_rencana r set trial_sampai = v_hari + 13, berhenti_bimbel_pada = v_hari
      from learners l
     where l.id = r.learner_id and l.profile_id = new.id and r.status in ('aktif', 'jeda')
       and not r.menunggu_mulai
       and not exists (select 1 from tka_pembayaran b where b.learner_id = r.learner_id);
  end if;
  return new;
end $$;
drop trigger if exists tka_status_bimbel on profiles;
create trigger tka_status_bimbel after update of role, is_active on profiles for each row execute function tka_ubah_status_bimbel();

-- Peserta umum ditautkan ke siswa bimbel: masa cobanya berhenti dihitung.
create or replace function tka_tautan_siswa() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.profile_id is not null and new.profile_id is distinct from old.profile_id and tka_siswa_bimbel(new.id) then
    update tka_rencana set trial_sampai = null, berhenti_bimbel_pada = null, bukti_dikirim_pada = null
     where learner_id = new.id and status in ('aktif', 'jeda');
  end if;
  return new;
end $$;
drop trigger if exists tka_tautan_siswa on learners;
create trigger tka_tautan_siswa after update of profile_id on learners for each row execute function tka_tautan_siswa();

-- 4. Menautkan peserta ke siswa -----------------------------------------------------
create or replace function tautkan_peserta_ke_siswa(p_learner uuid, p_profile uuid)
returns text
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  v_luar learners%rowtype;
  v_ada uuid;
  v_punya_rencana boolean;
begin
  select * into v_luar from learners where id = p_learner and profile_id is null for update;
  if not found then
    raise exception 'peserta_tidak_ditemukan' using errcode = 'P0002';
  end if;

  if not exists (select 1 from profiles where id = p_profile and role::text in ('student', 'mandiri')) then
    raise exception 'bukan_siswa' using errcode = 'P0001';
  end if;

  select id into v_ada from learners where profile_id = p_profile for update;

  if v_ada is null then
    update learners set profile_id = p_profile where id = p_learner;
    return 'tertaut';
  end if;

  update attempts set learner_id = v_ada where learner_id = p_learner;

  -- Dua rencana untuk mapel yang sama: yang latihannya lebih jauh dipakai, yang lain ditutup (riwayatnya tetap ada).
  select exists (select 1 from tka_rencana where learner_id = p_learner and status in ('aktif', 'jeda')) into v_punya_rencana;
  update tka_rencana r set status = 'selesai'
    from tka_rencana lain
   where r.status in ('aktif', 'jeda') and lain.status in ('aktif', 'jeda') and r.mapel = lain.mapel
     and ((r.learner_id = p_learner and lain.learner_id = v_ada and r.hari_ke <= lain.hari_ke)
       or (r.learner_id = v_ada and lain.learner_id = p_learner and r.hari_ke < lain.hari_ke));
  update tka_rencana set learner_id = v_ada where learner_id = p_learner;
  update tka_pembayaran set learner_id = v_ada where learner_id = p_learner;
  if tka_siswa_bimbel(v_ada) then
    update tka_rencana set trial_sampai = null, berhenti_bimbel_pada = null, bukti_dikirim_pada = null
     where learner_id = v_ada and status in ('aktif', 'jeda');
  end if;

  -- Satu anak satu kode. Kode yang dipakai berlatih tiap hari dipertahankan; selain itu kode siswanya.
  update learners set access_code = null where id = p_learner;
  update learners
     set sekolah = coalesce(sekolah, v_luar.sekolah),
         jenjang = coalesce(jenjang, v_luar.jenjang),
         nama_wali = coalesce(nama_wali, v_luar.nama_wali),
         wa = coalesce(wa, v_luar.wa),
         access_code = case when v_punya_rencana then coalesce(v_luar.access_code, access_code) else coalesce(access_code, v_luar.access_code) end
   where id = v_ada;
  return 'digabung';
end $$;

revoke all on function tautkan_peserta_ke_siswa(uuid, uuid) from public, anon, authenticated;
grant execute on function tautkan_peserta_ke_siswa(uuid, uuid) to service_role;
revoke all on function tka_siswa_bimbel(uuid) from public, anon, authenticated;
grant execute on function tka_siswa_bimbel(uuid) to service_role;
notify pgrst, 'reload schema';
