-- ============================================================
-- Bersihkan baris tema kosong ganda di Kimia Kelas 10 Semester 1
--
-- Latar belakang: halaman Admin -> Kurikulum memotong hasil di 1000 baris
-- (PostgREST), sehingga Kimia tidak tampil sama sekali. Admin lalu mengira
-- kurikulumnya belum ada dan memasukkan ulang temanya (16 dan 20 Nov 2026):
--
--   * 5 tema yang SUDAH ADA dari migrasi 099 (Pendahuluan Ilmu Kimia,
--     Evaluasi & Persiapan ATS, Struktur Atom, Evaluasi & Pengayaan,
--     Persiapan AAS) ikut masuk lagi sebagai baris tema kosong (`topic` null,
--     tanpa `group_id`), masing-masing dua kali.
--   * "Ikatan Kimia" memang tema baru yang sengaja ditambah admin, tetapi
--     terbuat 7 kali sebagai baris tema kosong.
--
-- Yang dilakukan di sini, hanya pada Kimia / Kurikulum Merdeka / Kelas 10 /
-- Semester 1:
--
--  1. Hapus baris tema kosong yang temanya sudah punya baris bertopik.
--  2. Untuk tema yang hanya punya baris kosong (Ikatan Kimia), sisakan satu
--     (yang paling awal dibuat) dan hapus sisanya.
--
-- Baris bertopik (10 pertemuan dari migrasi 099) tidak disentuh. Baris kosong
-- yang dipakai sesi (`sessions.curriculum_topic_id`) atau tercatat sebagai
-- CP terpilih (`selected_cp_ids`) dilewati, jadi tidak ada sesi yang kehilangan
-- rujukan. Aman diulang: setelah sekali jalan tidak ada lagi yang cocok.
-- ============================================================

do $$
declare
  v_kimia uuid;
  v_hapus int;
begin
  select id into v_kimia from subjects where name = 'Kimia';
  if v_kimia is null then
    raise exception 'Mapel Kimia tidak ditemukan';
  end if;

  with kosong as (
    select
      t.id,
      t.theme,
      -- urutan dalam tema yang sama, paling awal dibuat = 1
      row_number() over (
        partition by coalesce(t.theme, '')
        order by t.created_at, t.id
      ) as nomor,
      exists (
        select 1 from curriculum_topics b
        where b.subject_id = t.subject_id
          and b.curriculum = t.curriculum
          and b.grade_level = t.grade_level
          and b.semester = t.semester
          and coalesce(b.theme, '') = coalesce(t.theme, '')
          and b.topic is not null
      ) as punya_topik
    from curriculum_topics t
    where t.subject_id = v_kimia
      and t.curriculum = 'Kurikulum Merdeka'
      and t.grade_level = 'Kelas 10'
      and t.semester = 1
      and t.topic is null
      and t.group_id is null
  ),
  dipakai as (
    select k.id
    from kosong k
    where exists (select 1 from sessions s where s.curriculum_topic_id = k.id)
       or exists (select 1 from sessions s where k.id = any (s.selected_cp_ids))
  ),
  hapus as (
    delete from curriculum_topics t
    using kosong k
    where t.id = k.id
      and (k.punya_topik or k.nomor > 1)
      and k.id not in (select id from dipakai)
    returning t.id
  )
  select count(*) into v_hapus from hapus;

  raise notice 'Baris tema kosong dihapus: %', v_hapus;
end $$;
