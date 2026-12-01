-- ============================================================
-- Kimia Kelas 10 Semester 1: dua topik di tema "Ikatan Kimia"
--
-- Permohonan tutor (siswa Azzfa, 10 SMA, Kimia): topik berikut belum ada di
-- sistem. Tema "Ikatan Kimia" sudah dibuat admin (kosong, tanpa topik) dan
-- dirapikan migrasi 235.
--
--   1. Kestabilan Unsur dan Ikatan Ion
--   2. Ikatan Kovalen
--
-- Urutan: sort_order 4 dan 5. Tema diurutkan menurut sort_order terkecil
-- barisnya (lib/curriculum-numbering.ts), jadi Ikatan Kimia (4) jatuh tepat
-- sesudah Struktur Atom (juga mulai 4, lebih dulu dibuat) dan sebelum
-- Evaluasi & Pengayaan (8). Topik yang sudah ada tidak digeser.
--
-- Tiap topik langsung diberi satu CP (learning_outcomes), disusun dengan gaya
-- "Siswa dapat ..." seperti 10 pertemuan Kimia Kelas 10 dari migrasi 099.
-- Admin dapat menyuntingnya dari menu Kurikulum.
--
-- Baris tema kosong "Ikatan Kimia" yang tersisa dari migrasi 235 dihapus
-- sesudah topiknya masuk, karena temanya kini sudah ada lewat topik. Baris itu
-- dilewati bila ada sesi yang memakainya. Group_id diambil lewat
-- curriculum_group_id(), seperti admin action. Aman diulang.
-- ============================================================

do $$
declare
  v_kimia uuid;
begin
  select id into v_kimia from subjects where name = 'Kimia';
  if v_kimia is null then
    raise exception 'Mapel Kimia tidak ditemukan';
  end if;

  insert into curriculum_topics (
    curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id
  )
  select
    'Kurikulum Merdeka', v_kimia, 'Kelas 10', 1, 'Ikatan Kimia', b.topic, b.cp, b.sort_order,
    curriculum_group_id('Kurikulum Merdeka', v_kimia, 'Kelas 10', 1, 'Ikatan Kimia', b.topic)
  from (values
    (4, 'Kestabilan Unsur dan Ikatan Ion',
     'Siswa dapat menjelaskan kecenderungan atom mencapai kestabilan seperti gas mulia melalui aturan oktet dan duplet, menggambarkan serah terima elektron antara logam dan nonlogam dengan struktur Lewis, serta menalar sifat senyawa ion (titik leleh tinggi, rapuh, menghantarkan listrik saat lebur atau terlarut) dari susunan ion-ionnya.'),
    (5, 'Ikatan Kovalen',
     'Siswa dapat menggambarkan pemakaian pasangan elektron bersama antaratom nonlogam dengan struktur Lewis untuk ikatan tunggal, rangkap dua, dan rangkap tiga, serta membedakan ikatan kovalen nonpolar, polar, dan koordinasi beserta pengaruhnya pada sifat senyawa kovalen.')
  ) as b(sort_order, topic, cp)
  where not exists (
    select 1 from curriculum_topics t
    where t.subject_id = v_kimia
      and t.curriculum = 'Kurikulum Merdeka'
      and t.grade_level = 'Kelas 10'
      and t.semester = 1
      and t.theme = 'Ikatan Kimia'
      and t.topic = b.topic
  );

  delete from curriculum_topics t
  where t.subject_id = v_kimia
    and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10'
    and t.semester = 1
    and t.theme = 'Ikatan Kimia'
    and t.topic is null
    and t.group_id is null
    and exists (
      select 1 from curriculum_topics b
      where b.subject_id = t.subject_id
        and b.curriculum = t.curriculum
        and b.grade_level = t.grade_level
        and b.semester = t.semester
        and b.theme = 'Ikatan Kimia'
        and b.topic is not null
    )
    and not exists (select 1 from sessions s where s.curriculum_topic_id = t.id)
    and not exists (select 1 from sessions s where t.id = any (s.selected_cp_ids));
end $$;
