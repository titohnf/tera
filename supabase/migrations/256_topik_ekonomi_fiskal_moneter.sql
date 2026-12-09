-- ============================================================
-- Melengkapi Ekonomi: moneter, fiskal, pajak, kurs (lingkup CP Fase F), 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Ekonomi';
  if v_subj is null then raise exception 'Mapel Ekonomi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Inflasi dan kebijakan moneter', 'Siswa dapat menjelaskan konsep uang dan peredaran uang, menganalisis penyebab dan dampak inflasi, serta menjelaskan kebijakan moneter dalam mengendalikannya.', 500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Inflasi dan kebijakan moneter')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Inflasi dan kebijakan moneter');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kebijakan fiskal dan anggaran negara', 'Siswa dapat menjelaskan konsep kebijakan fiskal, fungsi dan penyusunan anggaran pendapatan dan belanja negara dan daerah, serta dampaknya terhadap perekonomian.', 501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kebijakan fiskal dan anggaran negara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kebijakan fiskal dan anggaran negara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perpajakan', 'Siswa dapat menjelaskan fungsi, jenis, dan mekanisme perpajakan, serta peranannya dalam pembiayaan pembangunan negara dan daerah.', 502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perpajakan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perpajakan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kebijakan fiskal dan moneter dalam perekonomian', 'Siswa dapat menganalisis keterpaduan kebijakan fiskal dan moneter dalam menjaga stabilitas dan pertumbuhan ekonomi.', 503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kebijakan fiskal dan moneter dalam perekonomian')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kebijakan fiskal dan moneter dalam perekonomian');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Neraca pembayaran dan kurs', 'Siswa dapat menjelaskan konsep ekonomi internasional, neraca pembayaran, dan kurs, serta masalah yang timbul dalam hubungan ekonomi antarnegara.', 504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Neraca pembayaran dan kurs')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Neraca pembayaran dan kurs');
end $$;
