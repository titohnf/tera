-- ============================================================
-- Cambridge Math dan Science kelas 1-6 (usulan Tera), 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari kerangka Cambridge Primary, bukan dokumen resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Math';
  if v_subj is null then raise exception 'Mapel Math tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Numbers to 20', 'Memahami dan menerapkan topik "Numbers to 20" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 700,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Numbers to 20')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = 'Numbers to 20');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Counting and comparing', 'Memahami dan menerapkan topik "Counting and comparing" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 701,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Counting and comparing')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = 'Counting and comparing');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Addition and subtraction within 10', 'Memahami dan menerapkan topik "Addition and subtraction within 10" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 702,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Addition and subtraction within 10')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = 'Addition and subtraction within 10');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', '2D shapes', 'Memahami dan menerapkan topik "2D shapes" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 703,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', '2D shapes')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = '2D shapes');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Length and comparing', 'Memahami dan menerapkan topik "Length and comparing" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 704,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Length and comparing')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = 'Length and comparing');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Numbers to 100', 'Memahami dan menerapkan topik "Numbers to 100" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 705,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Numbers to 100')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = 'Numbers to 100');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Addition and subtraction within 20', 'Memahami dan menerapkan topik "Addition and subtraction within 20" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 706,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Addition and subtraction within 20')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = 'Addition and subtraction within 20');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Money and time', 'Memahami dan menerapkan topik "Money and time" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 707,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Money and time')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = 'Money and time');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', '3D shapes', 'Memahami dan menerapkan topik "3D shapes" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 708,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', '3D shapes')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = '3D shapes');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Sorting and pictograms', 'Memahami dan menerapkan topik "Sorting and pictograms" pada Mathematics Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 709,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Sorting and pictograms')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = 'Sorting and pictograms');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Place value to 100', 'Memahami dan menerapkan topik "Place value to 100" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 710,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Place value to 100')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Place value to 100');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Addition and subtraction', 'Memahami dan menerapkan topik "Addition and subtraction" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 711,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Addition and subtraction')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Addition and subtraction');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Multiplication and division (2, 5, 10)', 'Memahami dan menerapkan topik "Multiplication and division (2, 5, 10)" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 712,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Multiplication and division (2, 5, 10)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Multiplication and division (2, 5, 10)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Fractions: halves and quarters', 'Memahami dan menerapkan topik "Fractions: halves and quarters" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 713,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Fractions: halves and quarters')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Fractions: halves and quarters');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Time and measurement', 'Memahami dan menerapkan topik "Time and measurement" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 714,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Time and measurement')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Time and measurement');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Numbers to 1000', 'Memahami dan menerapkan topik "Numbers to 1000" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 715,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Numbers to 1000')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Numbers to 1000');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Multiplication tables', 'Memahami dan menerapkan topik "Multiplication tables" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 716,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Multiplication tables')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Multiplication tables');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Shapes and symmetry', 'Memahami dan menerapkan topik "Shapes and symmetry" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 717,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Shapes and symmetry')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Shapes and symmetry');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Money and length', 'Memahami dan menerapkan topik "Money and length" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 718,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Money and length')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Money and length');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Data and tally charts', 'Memahami dan menerapkan topik "Data and tally charts" pada Mathematics Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 719,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Data and tally charts')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Data and tally charts');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Place value to 1000', 'Memahami dan menerapkan topik "Place value to 1000" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 720,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Place value to 1000')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Place value to 1000');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Addition and subtraction', 'Memahami dan menerapkan topik "Addition and subtraction" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 721,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Addition and subtraction')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Addition and subtraction');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Multiplication and division', 'Memahami dan menerapkan topik "Multiplication and division" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 722,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Multiplication and division')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Multiplication and division');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Fractions', 'Memahami dan menerapkan topik "Fractions" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 723,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Fractions')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Fractions');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Angles and lines', 'Memahami dan menerapkan topik "Angles and lines" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 724,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Angles and lines')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Angles and lines');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Numbers to 10 000', 'Memahami dan menerapkan topik "Numbers to 10 000" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 725,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Numbers to 10 000')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Numbers to 10 000');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Fractions and decimals', 'Memahami dan menerapkan topik "Fractions and decimals" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 726,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Fractions and decimals')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Fractions and decimals');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Perimeter and area', 'Memahami dan menerapkan topik "Perimeter and area" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 727,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Perimeter and area')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Perimeter and area');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Time and calendars', 'Memahami dan menerapkan topik "Time and calendars" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 728,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Time and calendars')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Time and calendars');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Data and graphs', 'Memahami dan menerapkan topik "Data and graphs" pada Mathematics Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 729,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Data and graphs')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Data and graphs');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Fractions and decimals', 'Memahami dan menerapkan topik "Fractions and decimals" pada Mathematics Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 730,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Fractions and decimals')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Fractions and decimals');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Multiplication and division of larger numbers', 'Memahami dan menerapkan topik "Multiplication and division of larger numbers" pada Mathematics Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 731,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Multiplication and division of larger numbers')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Multiplication and division of larger numbers');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Area and perimeter', 'Memahami dan menerapkan topik "Area and perimeter" pada Mathematics Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 732,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Area and perimeter')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Area and perimeter');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Angles and shapes', 'Memahami dan menerapkan topik "Angles and shapes" pada Mathematics Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 733,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Angles and shapes')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Angles and shapes');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Data and graphs', 'Memahami dan menerapkan topik "Data and graphs" pada Mathematics Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 734,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Data and graphs')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Data and graphs');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Probability', 'Memahami dan menerapkan topik "Probability" pada Mathematics Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 735,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Probability')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Probability');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Place value and decimals', 'Memahami dan menerapkan topik "Place value and decimals" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 736,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Place value and decimals')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Place value and decimals');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Fractions, decimals and percentages', 'Memahami dan menerapkan topik "Fractions, decimals and percentages" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 737,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Fractions, decimals and percentages')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Fractions, decimals and percentages');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Multiplication and division', 'Memahami dan menerapkan topik "Multiplication and division" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 738,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Multiplication and division')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Multiplication and division');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Angles and 2D shapes', 'Memahami dan menerapkan topik "Angles and 2D shapes" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 739,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Angles and 2D shapes')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Angles and 2D shapes');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Averages and data', 'Memahami dan menerapkan topik "Averages and data" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 740,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Averages and data')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Averages and data');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Fractions operations', 'Memahami dan menerapkan topik "Fractions operations" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 741,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Fractions operations')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Fractions operations');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Negative numbers and sequences', 'Memahami dan menerapkan topik "Negative numbers and sequences" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 742,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Negative numbers and sequences')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Negative numbers and sequences');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Area, volume and capacity', 'Memahami dan menerapkan topik "Area, volume and capacity" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 743,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Area, volume and capacity')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Area, volume and capacity');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Transformations and coordinates', 'Memahami dan menerapkan topik "Transformations and coordinates" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 744,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Transformations and coordinates')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Transformations and coordinates');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Probability and line graphs', 'Memahami dan menerapkan topik "Probability and line graphs" pada Mathematics Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 745,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Probability and line graphs')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Probability and line graphs');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Large numbers and rounding', 'Memahami dan menerapkan topik "Large numbers and rounding" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 746,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Large numbers and rounding')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Large numbers and rounding');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Fractions, decimals and percentages', 'Memahami dan menerapkan topik "Fractions, decimals and percentages" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 747,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Fractions, decimals and percentages')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Fractions, decimals and percentages');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Ratio and proportion', 'Memahami dan menerapkan topik "Ratio and proportion" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 748,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Ratio and proportion')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Ratio and proportion');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Algebra and sequences', 'Memahami dan menerapkan topik "Algebra and sequences" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 749,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Algebra and sequences')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Algebra and sequences');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Angles in shapes', 'Memahami dan menerapkan topik "Angles in shapes" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 750,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Angles in shapes')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Angles in shapes');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Four operations with decimals', 'Memahami dan menerapkan topik "Four operations with decimals" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 751,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Four operations with decimals')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Four operations with decimals');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Area, volume and nets', 'Memahami dan menerapkan topik "Area, volume and nets" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 752,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Area, volume and nets')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Area, volume and nets');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Coordinates and transformations', 'Memahami dan menerapkan topik "Coordinates and transformations" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 753,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Coordinates and transformations')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Coordinates and transformations');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Statistics: mean and pie charts', 'Memahami dan menerapkan topik "Statistics: mean and pie charts" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 754,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Statistics: mean and pie charts')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Statistics: mean and pie charts');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Probability and review for Checkpoint', 'Memahami dan menerapkan topik "Probability and review for Checkpoint" pada Mathematics Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 755,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Probability and review for Checkpoint')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Probability and review for Checkpoint');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Science';
  if v_subj is null then raise exception 'Mapel Science tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Plants and animals', 'Memahami dan menerapkan topik "Plants and animals" pada Science Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 800,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Plants and animals')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = 'Plants and animals');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Our five senses', 'Memahami dan menerapkan topik "Our five senses" pada Science Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 801,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Our five senses')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = 'Our five senses');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Materials around us', 'Memahami dan menerapkan topik "Materials around us" pada Science Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 802,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Materials around us')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = 'Materials around us');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Light and dark', 'Memahami dan menerapkan topik "Light and dark" pada Science Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 803,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 1, 'Stage 1 - Semester 1', 'Light and dark')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Stage 1 - Semester 1' and t.topic = 'Light and dark');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Living things and their habitats', 'Memahami dan menerapkan topik "Living things and their habitats" pada Science Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 804,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Living things and their habitats')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = 'Living things and their habitats');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Weather and seasons', 'Memahami dan menerapkan topik "Weather and seasons" pada Science Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 805,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Weather and seasons')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = 'Weather and seasons');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Pushes and pulls', 'Memahami dan menerapkan topik "Pushes and pulls" pada Science Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 806,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Pushes and pulls')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = 'Pushes and pulls');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Sound around us', 'Memahami dan menerapkan topik "Sound around us" pada Science Cambridge Primary (Kelas 1); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 807,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 1', 2, 'Stage 1 - Semester 2', 'Sound around us')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Stage 1 - Semester 2' and t.topic = 'Sound around us');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Parts of plants', 'Memahami dan menerapkan topik "Parts of plants" pada Science Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 808,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Parts of plants')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Parts of plants');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Animals and their young', 'Memahami dan menerapkan topik "Animals and their young" pada Science Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 809,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Animals and their young')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Animals and their young');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Properties of materials', 'Memahami dan menerapkan topik "Properties of materials" pada Science Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 810,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Properties of materials')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Properties of materials');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Forces and movement', 'Memahami dan menerapkan topik "Forces and movement" pada Science Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 811,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 1, 'Stage 2 - Semester 1', 'Forces and movement')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Stage 2 - Semester 1' and t.topic = 'Forces and movement');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Food chains and habitats', 'Memahami dan menerapkan topik "Food chains and habitats" pada Science Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 812,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Food chains and habitats')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Food chains and habitats');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Water and weather', 'Memahami dan menerapkan topik "Water and weather" pada Science Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 813,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Water and weather')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Water and weather');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Light and shadows', 'Memahami dan menerapkan topik "Light and shadows" pada Science Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 814,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Light and shadows')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Light and shadows');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Electricity in everyday life', 'Memahami dan menerapkan topik "Electricity in everyday life" pada Science Cambridge Primary (Kelas 2); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 815,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 2', 2, 'Stage 2 - Semester 2', 'Electricity in everyday life')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Stage 2 - Semester 2' and t.topic = 'Electricity in everyday life');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Plant growth and life cycles', 'Memahami dan menerapkan topik "Plant growth and life cycles" pada Science Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 816,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Plant growth and life cycles')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Plant growth and life cycles');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Rocks and soils', 'Memahami dan menerapkan topik "Rocks and soils" pada Science Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 817,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Rocks and soils')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Rocks and soils');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Forces and magnets', 'Memahami dan menerapkan topik "Forces and magnets" pada Science Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 818,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Forces and magnets')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Forces and magnets');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Light and reflection', 'Memahami dan menerapkan topik "Light and reflection" pada Science Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 819,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 1, 'Stage 3 - Semester 1', 'Light and reflection')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Stage 3 - Semester 1' and t.topic = 'Light and reflection');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Animals and their diets', 'Memahami dan menerapkan topik "Animals and their diets" pada Science Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 820,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Animals and their diets')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Animals and their diets');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Healthy bodies', 'Memahami dan menerapkan topik "Healthy bodies" pada Science Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 821,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Healthy bodies')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Healthy bodies');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Sound and vibration', 'Memahami dan menerapkan topik "Sound and vibration" pada Science Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 822,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Sound and vibration')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Sound and vibration');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Earth and the Sun', 'Memahami dan menerapkan topik "Earth and the Sun" pada Science Cambridge Primary (Kelas 3); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 823,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 3', 2, 'Stage 3 - Semester 2', 'Earth and the Sun')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Stage 3 - Semester 2' and t.topic = 'Earth and the Sun');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Living things and their environment', 'Memahami dan menerapkan topik "Living things and their environment" pada Science Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 824,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Living things and their environment')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Living things and their environment');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'States of matter', 'Memahami dan menerapkan topik "States of matter" pada Science Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 825,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'States of matter')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'States of matter');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Electrical circuits', 'Memahami dan menerapkan topik "Electrical circuits" pada Science Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 826,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Electrical circuits')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Electrical circuits');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Sound', 'Memahami dan menerapkan topik "Sound" pada Science Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 827,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Sound')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Sound');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Earth and space', 'Memahami dan menerapkan topik "Earth and space" pada Science Cambridge Primary (Kelas 4); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 828,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 4', 2, 'Stage 4 - Semester 2', 'Earth and space')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Stage 4 - Semester 2' and t.topic = 'Earth and space');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Life cycles', 'Memahami dan menerapkan topik "Life cycles" pada Science Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 829,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Life cycles')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Life cycles');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Humans: growth and health', 'Memahami dan menerapkan topik "Humans: growth and health" pada Science Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 830,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Humans: growth and health')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Humans: growth and health');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Properties of materials', 'Memahami dan menerapkan topik "Properties of materials" pada Science Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 831,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Properties of materials')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Properties of materials');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Changing materials', 'Memahami dan menerapkan topik "Changing materials" pada Science Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 832,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 1, 'Stage 5 - Semester 1', 'Changing materials')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Stage 5 - Semester 1' and t.topic = 'Changing materials');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Forces and gravity', 'Memahami dan menerapkan topik "Forces and gravity" pada Science Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 833,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Forces and gravity')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Forces and gravity');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Earth, Sun and Moon', 'Memahami dan menerapkan topik "Earth, Sun and Moon" pada Science Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 834,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Earth, Sun and Moon')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Earth, Sun and Moon');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Ecosystems', 'Memahami dan menerapkan topik "Ecosystems" pada Science Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 835,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Ecosystems')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Ecosystems');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Electricity and circuits', 'Memahami dan menerapkan topik "Electricity and circuits" pada Science Cambridge Primary (Kelas 5); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 836,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 5', 2, 'Stage 5 - Semester 2', 'Electricity and circuits')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Stage 5 - Semester 2' and t.topic = 'Electricity and circuits');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Plant reproduction', 'Memahami dan menerapkan topik "Plant reproduction" pada Science Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 837,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Plant reproduction')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Plant reproduction');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Human body systems', 'Memahami dan menerapkan topik "Human body systems" pada Science Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 838,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Human body systems')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Human body systems');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Materials and separation', 'Memahami dan menerapkan topik "Materials and separation" pada Science Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 839,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Materials and separation')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Materials and separation');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Chemical changes', 'Memahami dan menerapkan topik "Chemical changes" pada Science Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 840,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 1, 'Stage 6 - Semester 1', 'Chemical changes')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Stage 6 - Semester 1' and t.topic = 'Chemical changes');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Forces and simple machines', 'Memahami dan menerapkan topik "Forces and simple machines" pada Science Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 841,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Forces and simple machines')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Forces and simple machines');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Light and the eye', 'Memahami dan menerapkan topik "Light and the eye" pada Science Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 842,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Light and the eye')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Light and the eye');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Habitats and adaptation', 'Memahami dan menerapkan topik "Habitats and adaptation" pada Science Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 843,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Habitats and adaptation')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Habitats and adaptation');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Review for Checkpoint', 'Memahami dan menerapkan topik "Review for Checkpoint" pada Science Cambridge Primary (Kelas 6); usulan Tera, perlu dicocokkan dengan buku yang dipakai.', 844,
         curriculum_group_id('Kurikulum Cambridge', v_subj, 'Kelas 6', 2, 'Stage 6 - Semester 2', 'Review for Checkpoint')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Cambridge'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Stage 6 - Semester 2' and t.topic = 'Review for Checkpoint');
end $$;
