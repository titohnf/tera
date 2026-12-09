-- ============================================================
-- Topik untuk 5 folder Drive 'Materi Kurikulum' yang belum punya topik (9 Des 2026)
-- Hanya MENAMBAH; aman diulang. Sesudah dijalankan, tambahkan baris ke lib/materi-pemetaan.json lalu sinkron materi.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'IPAS';
  if v_subj is null then raise exception 'Mapel IPAS tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Persiapan AAS', 'Review Komprehensif Semester 1', 'Siswa dapat meninjau dan merangkum seluruh materi IPAS kelas 4 semester 1 sebagai persiapan asesmen akhir semester.', 300,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Persiapan AAS', 'Review Komprehensif Semester 1')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Persiapan AAS' and t.topic = 'Review Komprehensif Semester 1');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Matematika';
  if v_subj is null then raise exception 'Mapel Matematika tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Persiapan AAS', 'Review Komprehensif Semester 1', 'Siswa dapat meninjau dan merangkum seluruh materi Matematika kelas 4 semester 1 sebagai persiapan asesmen akhir semester.', 310,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Persiapan AAS', 'Review Komprehensif Semester 1')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Persiapan AAS' and t.topic = 'Review Komprehensif Semester 1');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Relasi dan Fungsi', 'Relasi dan Fungsi', 'Siswa dapat menyajikan relasi dan fungsi dalam berbagai bentuk (diagram panah, pasangan berurutan, grafik), menentukan nilai fungsi, dan menyelesaikan masalah kontekstual yang melibatkan fungsi.', 311,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Relasi dan Fungsi', 'Relasi dan Fungsi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Relasi dan Fungsi' and t.topic = 'Relasi dan Fungsi');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Ekonomi';
  if v_subj is null then raise exception 'Mapel Ekonomi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Persiapan AAS', 'Simulasi Asesmen Akhir Semester (AAS)', 'Siswa dapat mengerjakan simulasi asesmen akhir semester Ekonomi kelas 10 untuk mengukur penguasaan materi semester 1.', 320,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Persiapan AAS', 'Simulasi Asesmen Akhir Semester (AAS)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Persiapan AAS' and t.topic = 'Simulasi Asesmen Akhir Semester (AAS)');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Fisika';
  if v_subj is null then raise exception 'Mapel Fisika tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Vektor', 'Vektor', 'Siswa dapat menjelaskan besaran skalar dan vektor, menguraikan dan menjumlahkan vektor secara grafis dan analitis, serta menggunakannya untuk menyelesaikan masalah fisika.', 330,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Vektor', 'Vektor')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Vektor' and t.topic = 'Vektor');
end $$;
