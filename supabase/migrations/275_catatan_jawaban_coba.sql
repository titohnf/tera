-- ============================================================
-- Catatan jawaban "Coba jawab" di materi Tera
--
-- Tiap kartu materi Tera bisa memuat soal "Coba jawab": siswa memilih jawaban,
-- langsung diberi tahu benar atau salah beserta alasannya. Sampai sekarang
-- jawabannya hanya hidup di layar. Tabel ini menyimpannya supaya tutor dan
-- keluarga bisa melihat BAGIAN MATERI MANA yang sering membuat siswa salah —
-- lebih halus daripada nilai Paket Soal, yang cuma bilang soal mana yang salah.
--
-- Ini CATATAN BELAJAR, bukan nilai. Tidak masuk penguasaan topik, tidak
-- memengaruhi gerbang paket atau ambang apa pun (FR3), dan tidak dibaca oleh
-- logika kelulusan. Karena itu tidak ada kolom skor.
--
-- DESAINNYA MENGIKUTI MIGRASI 114/115: tidak ada policy tulis sama sekali.
-- Satu-satunya jalan masuk adalah `catat_jawaban_coba()` (security definer),
-- yang menimbang siapa pelakunya lewat `practice_actor()` — gerbang yang sama
-- dengan seluruh jalur latihan: pemilik akunnya, keluarganya, tutor yang
-- mengajarnya, atau admin. Tidak ada kunci jawaban di tabel ini; yang disimpan
-- hanya apa yang dilihat dan dipilih siswa.
--
-- URUTAN: migrasi ini aditif dan aman dijalankan kapan saja. Kode aplikasi yang
-- memanggil fungsinya ditulis SESUDAH migrasi ini dijalankan, dan kegagalan
-- pencatatan tidak boleh sampai ke layar siswa.
-- ============================================================

create table if not exists jawaban_coba (
  id            uuid primary key default gen_random_uuid(),
  learner_id    uuid not null references learners(id) on delete cascade,
  group_id      uuid not null references curriculum_topic_groups(id) on delete cascade,
  -- Judul kartu tempat soalnya berada ("Awas: bilangan negatif membalik tanda").
  kartu         text not null check (char_length(kartu) between 1 and 200),
  -- Teks soal dan pilihan yang diambil, apa adanya seperti tampil di layar.
  soal          text not null check (char_length(soal) between 1 and 500),
  pilihan       text not null check (char_length(pilihan) between 1 and 300),
  benar         boolean not null,
  dijawab_pada  timestamptz not null default now()
);

create index if not exists jawaban_coba_learner_idx
  on jawaban_coba (learner_id, group_id, dijawab_pada desc);
create index if not exists jawaban_coba_group_idx
  on jawaban_coba (group_id, kartu);

alter table jawaban_coba enable row level security;

-- Baca saja. Pemilik/keluarga lewat `practice_actor`, admin, dan tutor yang mengajar siswanya.
drop policy if exists "Pemilik dan staf membaca jawaban coba" on jawaban_coba;
create policy "Pemilik dan staf membaca jawaban coba" on jawaban_coba
  for select using (
    learner_id = practice_actor('', learner_id)
    or is_admin()
    or (is_tutor() and tutor_teaches_learner(learner_id))
  );

revoke all on jawaban_coba from anon, authenticated;
grant select on jawaban_coba to authenticated;

-- Menulis ---------------------------------------------------------------

create or replace function catat_jawaban_coba(
  p_learner_id uuid,
  p_group_id   uuid,
  p_kartu      text,
  p_soal       text,
  p_pilihan    text,
  p_benar      boolean
)
returns boolean
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  v_learner uuid;
begin
  v_learner := practice_actor('', p_learner_id);
  if v_learner is null then return false; end if;

  -- Topiknya harus ada; teks dipotong aman, bukan ditolak, supaya soal yang
  -- panjang tidak membuat pencatatan gagal diam-diam.
  if not exists (select 1 from curriculum_topic_groups g where g.id = p_group_id) then
    return false;
  end if;
  if coalesce(btrim(p_kartu), '') = '' or coalesce(btrim(p_soal), '') = '' or coalesce(btrim(p_pilihan), '') = '' then
    return false;
  end if;

  insert into jawaban_coba (learner_id, group_id, kartu, soal, pilihan, benar)
  values (
    v_learner, p_group_id,
    left(btrim(p_kartu), 200), left(btrim(p_soal), 500), left(btrim(p_pilihan), 300),
    coalesce(p_benar, false)
  );
  return true;
end;
$$;

revoke execute on function catat_jawaban_coba(uuid, uuid, text, text, text, boolean) from public;
grant execute on function catat_jawaban_coba(uuid, uuid, text, text, text, boolean) to authenticated;

-- Membaca ringkasan ------------------------------------------------------
-- Per kartu: berapa kali dicoba, berapa kali salah, dan kapan terakhir. Untuk
-- laporan tutor dan keluarga ("kartu mana yang paling sering salah").

create or replace function ringkasan_jawaban_coba(
  p_learner_id uuid,
  p_group_id   uuid default null
)
returns table (
  group_id      uuid,
  kartu         text,
  dicoba        bigint,
  salah         bigint,
  terakhir_pada timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select j.group_id, j.kartu,
         count(*)                           as dicoba,
         count(*) filter (where not j.benar) as salah,
         max(j.dijawab_pada)                as terakhir_pada
  from jawaban_coba j
  where j.learner_id = practice_actor('', p_learner_id)
    and (p_group_id is null or j.group_id = p_group_id)
  group by j.group_id, j.kartu
  order by max(j.dijawab_pada) desc;
$$;

revoke execute on function ringkasan_jawaban_coba(uuid, uuid) from public;
grant execute on function ringkasan_jawaban_coba(uuid, uuid) to authenticated;

notify pgrst, 'reload schema';
