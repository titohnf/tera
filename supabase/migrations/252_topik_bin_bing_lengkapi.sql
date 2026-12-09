-- ============================================================
-- Melengkapi Bahasa Indonesia (2.2, 6.2, 9.2, 12.2) dan Bahasa Inggris (1.1, 1.2, 2.2, 5.2, 11.2), 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Indonesia';
  if v_subj is null then raise exception 'Mapel Bahasa Indonesia tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Mengenal tanda baca (titik, koma, tanya)', 'Siswa dapat memahami dan menerapkan mengenal tanda baca (titik, koma, tanya) dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Mengenal tanda baca (titik, koma, tanya)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Mengenal tanda baca (titik, koma, tanya)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Menulis cerita pendek dua-tiga kalimat', 'Siswa dapat memahami dan menerapkan menulis cerita pendek dua-tiga kalimat dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Menulis cerita pendek dua-tiga kalimat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Menulis cerita pendek dua-tiga kalimat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Pantun dan puisi anak', 'Siswa dapat memahami dan menerapkan pantun dan puisi anak dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Pantun dan puisi anak')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Pantun dan puisi anak');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Bertanya dan menjawab informasi sederhana', 'Siswa dapat memahami dan menerapkan bertanya dan menjawab informasi sederhana dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Bertanya dan menjawab informasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Bertanya dan menjawab informasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Menulis teks eksposisi sederhana', 'Siswa dapat memahami dan menerapkan menulis teks eksposisi sederhana dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Menulis teks eksposisi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Menulis teks eksposisi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Teks fiksi: cerpen', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks fiksi: cerpen, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 505,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Teks fiksi: cerpen')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Teks fiksi: cerpen');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Wawancara dan laporan', 'Siswa dapat memahami dan menerapkan wawancara dan laporan dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 506,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Wawancara dan laporan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Wawancara dan laporan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Diskusi kelompok dan menanggapi pendapat', 'Siswa dapat memahami dan menerapkan diskusi kelompok dan menanggapi pendapat dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 507,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Diskusi kelompok dan menanggapi pendapat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Diskusi kelompok dan menanggapi pendapat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Teks proposal dan laporan', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks proposal dan laporan, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 508,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Teks proposal dan laporan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks proposal dan laporan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Teks karya sastra: novel dan puisi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks karya sastra: novel dan puisi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 509,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Teks karya sastra: novel dan puisi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks karya sastra: novel dan puisi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Debat', 'Siswa dapat memahami dan menerapkan debat dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 510,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Debat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Debat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Persiapan asesmen akhir jenjang', 'Siswa dapat memahami dan menerapkan persiapan asesmen akhir jenjang dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 511,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Persiapan asesmen akhir jenjang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Persiapan asesmen akhir jenjang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Menyusun proposal dan laporan', 'Siswa dapat memahami dan menerapkan menyusun proposal dan laporan dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 512,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Menyusun proposal dan laporan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Menyusun proposal dan laporan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Ringkasan dan sintesis teks', 'Siswa dapat memahami dan menerapkan ringkasan dan sintesis teks dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 513,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Ringkasan dan sintesis teks')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Ringkasan dan sintesis teks');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi ilmiah', 'Siswa dapat memahami dan menerapkan presentasi ilmiah dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 514,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi ilmiah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Presentasi ilmiah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK literasi', 'Siswa dapat memahami dan menerapkan persiapan TKA/UTBK literasi dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 515,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK literasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK literasi');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Inggris';
  if v_subj is null then raise exception 'Mapel Bahasa Inggris tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Shopping', 'Siswa dapat memahami dan merespons teks tentang "Shopping", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 600,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Shopping')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Shopping');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Public signs', 'Siswa dapat memahami dan merespons teks tentang "Public signs", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 601,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Public signs')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Public signs');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Health and sickness', 'Siswa dapat memahami dan merespons teks tentang "Health and sickness", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 602,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Health and sickness')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Health and sickness');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Past events (introduction)', 'Siswa dapat memahami dan merespons teks tentang "Past events (introduction)", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 603,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Past events (introduction)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Past events (introduction)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Analytical exposition', 'Siswa dapat memahami dan merespons teks tentang "Analytical exposition", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 604,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Analytical exposition')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Analytical exposition');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Report text', 'Siswa dapat memahami dan merespons teks tentang "Report text", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 605,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Report text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Report text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Reported speech', 'Siswa dapat memahami dan merespons teks tentang "Reported speech", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 606,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Reported speech')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Reported speech');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Business letters and email', 'Siswa dapat memahami dan merespons teks tentang "Business letters and email", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 607,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Business letters and email')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Business letters and email');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Greetings and introducing myself', 'Siswa dapat memahami dan merespons teks tentang "Greetings and introducing myself", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 608,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Greetings and introducing myself')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Greetings and introducing myself');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Colors and numbers 1-10', 'Siswa dapat memahami dan merespons teks tentang "Colors and numbers 1-10", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 609,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Colors and numbers 1-10')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Colors and numbers 1-10');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Classroom objects', 'Siswa dapat memahami dan merespons teks tentang "Classroom objects", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 610,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Classroom objects')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Classroom objects');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Family members', 'Siswa dapat memahami dan merespons teks tentang "Family members", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 611,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Family members')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Family members');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Animals', 'Siswa dapat memahami dan merespons teks tentang "Animals", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 612,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Animals')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Animals');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Parts of the body', 'Siswa dapat memahami dan merespons teks tentang "Parts of the body", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 613,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Parts of the body')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Parts of the body');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Fruits and food', 'Siswa dapat memahami dan merespons teks tentang "Fruits and food", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 614,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Fruits and food')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Fruits and food');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Days of the week', 'Siswa dapat memahami dan merespons teks tentang "Days of the week", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 615,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Days of the week')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Days of the week');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Simple commands', 'Siswa dapat memahami dan merespons teks tentang "Simple commands", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.', 616,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Simple commands')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Simple commands');
end $$;
