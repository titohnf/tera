-- ============================================================
-- Topik PJOK dan Seni Budaya dari Usulan ATP, 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)';
  if v_subj is null then raise exception 'Mapel Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK) tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Gerak lokomotor dasar', 'Siswa dapat memahami dan menerapkan konsep "Gerak lokomotor dasar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 400,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Gerak lokomotor dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Gerak lokomotor dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Gerak non-lokomotor', 'Siswa dapat memahami dan menerapkan konsep "Gerak non-lokomotor" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 401,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Gerak non-lokomotor')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Gerak non-lokomotor');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Permainan sederhana', 'Siswa dapat memahami dan menerapkan konsep "Permainan sederhana" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 402,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Permainan sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Permainan sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Kebersihan diri', 'Siswa dapat memahami dan menerapkan konsep "Kebersihan diri" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 403,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Kebersihan diri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Kebersihan diri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gerak manipulatif', 'Siswa dapat memahami dan menerapkan konsep "Gerak manipulatif" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 404,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gerak manipulatif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Gerak manipulatif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Senam lantai dasar', 'Siswa dapat memahami dan menerapkan konsep "Senam lantai dasar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 405,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Senam lantai dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Senam lantai dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Aktivitas ritmik', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas ritmik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 406,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Aktivitas ritmik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Aktivitas ritmik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Makanan sehat', 'Siswa dapat memahami dan menerapkan konsep "Makanan sehat" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 407,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Makanan sehat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Makanan sehat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Variasi gerak dasar', 'Siswa dapat memahami dan menerapkan konsep "Variasi gerak dasar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 408,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Variasi gerak dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Variasi gerak dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Permainan bola kecil', 'Siswa dapat memahami dan menerapkan konsep "Permainan bola kecil" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 409,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Permainan bola kecil')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Permainan bola kecil');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Senam irama', 'Siswa dapat memahami dan menerapkan konsep "Senam irama" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 410,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Senam irama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Senam irama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Kebersihan lingkungan', 'Siswa dapat memahami dan menerapkan konsep "Kebersihan lingkungan" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 411,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Kebersihan lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Kebersihan lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Kebugaran jasmani sederhana', 'Siswa dapat memahami dan menerapkan konsep "Kebugaran jasmani sederhana" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 412,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Kebugaran jasmani sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Kebugaran jasmani sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Permainan tradisional', 'Siswa dapat memahami dan menerapkan konsep "Permainan tradisional" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 413,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Permainan tradisional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Permainan tradisional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Aktivitas air dasar', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas air dasar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 414,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Aktivitas air dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Aktivitas air dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Hidup sehat', 'Siswa dapat memahami dan menerapkan konsep "Hidup sehat" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 415,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Hidup sehat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Hidup sehat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Gerak dasar atletik', 'Siswa dapat memahami dan menerapkan konsep "Gerak dasar atletik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 416,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Gerak dasar atletik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Gerak dasar atletik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Permainan bola besar sederhana', 'Siswa dapat memahami dan menerapkan konsep "Permainan bola besar sederhana" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 417,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Permainan bola besar sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Permainan bola besar sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Senam ketangkasan', 'Siswa dapat memahami dan menerapkan konsep "Senam ketangkasan" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 418,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Senam ketangkasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Senam ketangkasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kesehatan tubuh', 'Siswa dapat memahami dan menerapkan konsep "Kesehatan tubuh" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 419,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kesehatan tubuh')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Kesehatan tubuh');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Gerak berirama', 'Siswa dapat memahami dan menerapkan konsep "Gerak berirama" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 420,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Gerak berirama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Gerak berirama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Permainan tradisional', 'Siswa dapat memahami dan menerapkan konsep "Permainan tradisional" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 421,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Permainan tradisional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Permainan tradisional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Kebugaran', 'Siswa dapat memahami dan menerapkan konsep "Kebugaran" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 422,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Kebugaran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Kebugaran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Pencegahan penyakit', 'Siswa dapat memahami dan menerapkan konsep "Pencegahan penyakit" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 423,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Pencegahan penyakit')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Pencegahan penyakit');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Atletik: lari, lompat, lempar', 'Siswa dapat memahami dan menerapkan konsep "Atletik: lari, lompat, lempar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 424,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Atletik: lari, lompat, lempar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Atletik: lari, lompat, lempar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Bola besar: kombinasi', 'Siswa dapat memahami dan menerapkan konsep "Bola besar: kombinasi" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 425,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Bola besar: kombinasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Bola besar: kombinasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Senam lantai', 'Siswa dapat memahami dan menerapkan konsep "Senam lantai" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 426,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Senam lantai')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Senam lantai');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Gizi seimbang', 'Siswa dapat memahami dan menerapkan konsep "Gizi seimbang" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 427,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Gizi seimbang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Gizi seimbang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Aktivitas ritmik', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas ritmik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 428,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Aktivitas ritmik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Aktivitas ritmik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Pencak silat dasar', 'Siswa dapat memahami dan menerapkan konsep "Pencak silat dasar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 429,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Pencak silat dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Pencak silat dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Renang dasar', 'Siswa dapat memahami dan menerapkan konsep "Renang dasar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 430,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Renang dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Renang dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Kesehatan reproduksi dasar', 'Siswa dapat memahami dan menerapkan konsep "Kesehatan reproduksi dasar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 431,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Kesehatan reproduksi dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Kesehatan reproduksi dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Atletik lanjutan', 'Siswa dapat memahami dan menerapkan konsep "Atletik lanjutan" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 432,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Atletik lanjutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Atletik lanjutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Permainan bola besar', 'Siswa dapat memahami dan menerapkan konsep "Permainan bola besar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 433,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Permainan bola besar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Permainan bola besar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Senam ketangkasan', 'Siswa dapat memahami dan menerapkan konsep "Senam ketangkasan" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 434,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Senam ketangkasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Senam ketangkasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Kebugaran jasmani', 'Siswa dapat memahami dan menerapkan konsep "Kebugaran jasmani" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 435,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Kebugaran jasmani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Kebugaran jasmani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Pencak silat', 'Siswa dapat memahami dan menerapkan konsep "Pencak silat" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 436,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Pencak silat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Pencak silat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Aktivitas air', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas air" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 437,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Aktivitas air')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Aktivitas air');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Kesehatan dan penyakit', 'Siswa dapat memahami dan menerapkan konsep "Kesehatan dan penyakit" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 438,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Kesehatan dan penyakit')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Kesehatan dan penyakit');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Pertolongan pertama', 'Siswa dapat memahami dan menerapkan konsep "Pertolongan pertama" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 439,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Pertolongan pertama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Pertolongan pertama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Atletik dan lomba', 'Siswa dapat memahami dan menerapkan konsep "Atletik dan lomba" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 440,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Atletik dan lomba')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Atletik dan lomba');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Strategi permainan bola', 'Siswa dapat memahami dan menerapkan konsep "Strategi permainan bola" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 441,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Strategi permainan bola')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Strategi permainan bola');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Senam irama', 'Siswa dapat memahami dan menerapkan konsep "Senam irama" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 442,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Senam irama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Senam irama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Pola hidup sehat', 'Siswa dapat memahami dan menerapkan konsep "Pola hidup sehat" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 443,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Pola hidup sehat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Pola hidup sehat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Kebugaran jasmani terukur', 'Siswa dapat memahami dan menerapkan konsep "Kebugaran jasmani terukur" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 444,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Kebugaran jasmani terukur')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Kebugaran jasmani terukur');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Pencak silat', 'Siswa dapat memahami dan menerapkan konsep "Pencak silat" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 445,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Pencak silat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Pencak silat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Aktivitas luar kelas', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas luar kelas" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 446,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Aktivitas luar kelas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Aktivitas luar kelas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Narkoba dan bahaya', 'Siswa dapat memahami dan menerapkan konsep "Narkoba dan bahaya" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 447,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Narkoba dan bahaya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Narkoba dan bahaya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Permainan bola besar', 'Siswa dapat memahami dan menerapkan konsep "Permainan bola besar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 448,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Permainan bola besar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Permainan bola besar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Atletik', 'Siswa dapat memahami dan menerapkan konsep "Atletik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 449,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Atletik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Atletik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Senam lantai', 'Siswa dapat memahami dan menerapkan konsep "Senam lantai" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 450,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Senam lantai')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Senam lantai');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Kebugaran jasmani', 'Siswa dapat memahami dan menerapkan konsep "Kebugaran jasmani" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 451,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Kebugaran jasmani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kebugaran jasmani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Aktivitas ritmik', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas ritmik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 452,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Aktivitas ritmik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Aktivitas ritmik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Bela diri', 'Siswa dapat memahami dan menerapkan konsep "Bela diri" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 453,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Bela diri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Bela diri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Aktivitas air', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas air" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 454,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Aktivitas air')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Aktivitas air');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Kesehatan reproduksi', 'Siswa dapat memahami dan menerapkan konsep "Kesehatan reproduksi" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 455,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Kesehatan reproduksi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Kesehatan reproduksi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Bola besar lanjut', 'Siswa dapat memahami dan menerapkan konsep "Bola besar lanjut" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 456,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Bola besar lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Bola besar lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Atletik lanjut', 'Siswa dapat memahami dan menerapkan konsep "Atletik lanjut" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 457,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Atletik lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Atletik lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Senam', 'Siswa dapat memahami dan menerapkan konsep "Senam" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 458,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Senam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Senam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Kebugaran', 'Siswa dapat memahami dan menerapkan konsep "Kebugaran" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 459,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Kebugaran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kebugaran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Bela diri', 'Siswa dapat memahami dan menerapkan konsep "Bela diri" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 460,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Bela diri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Bela diri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Aktivitas ritmik', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas ritmik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 461,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Aktivitas ritmik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Aktivitas ritmik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Aktivitas alam bebas', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas alam bebas" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 462,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Aktivitas alam bebas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Aktivitas alam bebas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Gaya hidup sehat', 'Siswa dapat memahami dan menerapkan konsep "Gaya hidup sehat" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 463,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Gaya hidup sehat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gaya hidup sehat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Permainan strategi', 'Siswa dapat memahami dan menerapkan konsep "Permainan strategi" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 464,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Permainan strategi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Permainan strategi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Atletik', 'Siswa dapat memahami dan menerapkan konsep "Atletik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 465,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Atletik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Atletik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Senam', 'Siswa dapat memahami dan menerapkan konsep "Senam" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 466,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Senam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Senam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Perencanaan kebugaran', 'Siswa dapat memahami dan menerapkan konsep "Perencanaan kebugaran" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 467,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Perencanaan kebugaran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Perencanaan kebugaran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Bela diri lanjutan', 'Siswa dapat memahami dan menerapkan konsep "Bela diri lanjutan" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 468,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Bela diri lanjutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Bela diri lanjutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Aktivitas air', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas air" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 469,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Aktivitas air')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Aktivitas air');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Aktivitas alam', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas alam" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 470,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Aktivitas alam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Aktivitas alam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Kesehatan dan keselamatan', 'Siswa dapat memahami dan menerapkan konsep "Kesehatan dan keselamatan" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 471,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Kesehatan dan keselamatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Kesehatan dan keselamatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Permainan bola besar', 'Siswa dapat memahami dan menerapkan konsep "Permainan bola besar" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 472,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Permainan bola besar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Permainan bola besar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Atletik', 'Siswa dapat memahami dan menerapkan konsep "Atletik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 473,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Atletik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Atletik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Senam', 'Siswa dapat memahami dan menerapkan konsep "Senam" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 474,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Senam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Senam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kebugaran jasmani', 'Siswa dapat memahami dan menerapkan konsep "Kebugaran jasmani" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 475,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kebugaran jasmani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Kebugaran jasmani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Aktivitas ritmik', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas ritmik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 476,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Aktivitas ritmik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Aktivitas ritmik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Bela diri', 'Siswa dapat memahami dan menerapkan konsep "Bela diri" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 477,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Bela diri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Bela diri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Aktivitas air', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas air" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 478,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Aktivitas air')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Aktivitas air');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Kesehatan dan gaya hidup', 'Siswa dapat memahami dan menerapkan konsep "Kesehatan dan gaya hidup" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 479,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Kesehatan dan gaya hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Kesehatan dan gaya hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Strategi permainan', 'Siswa dapat memahami dan menerapkan konsep "Strategi permainan" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 480,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Strategi permainan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Strategi permainan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Atletik', 'Siswa dapat memahami dan menerapkan konsep "Atletik" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 481,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Atletik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Atletik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Senam', 'Siswa dapat memahami dan menerapkan konsep "Senam" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 482,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Senam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Senam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Program kebugaran', 'Siswa dapat memahami dan menerapkan konsep "Program kebugaran" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 483,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Program kebugaran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Program kebugaran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Aktivitas ritmik lanjut', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas ritmik lanjut" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 484,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Aktivitas ritmik lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Aktivitas ritmik lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Bela diri', 'Siswa dapat memahami dan menerapkan konsep "Bela diri" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 485,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Bela diri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Bela diri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Aktivitas alam', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas alam" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 486,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Aktivitas alam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Aktivitas alam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Pertolongan pertama', 'Siswa dapat memahami dan menerapkan konsep "Pertolongan pertama" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 487,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Pertolongan pertama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Pertolongan pertama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Permainan dan pertandingan', 'Siswa dapat memahami dan menerapkan konsep "Permainan dan pertandingan" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 488,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Permainan dan pertandingan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Permainan dan pertandingan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kebugaran pribadi', 'Siswa dapat memahami dan menerapkan konsep "Kebugaran pribadi" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 489,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kebugaran pribadi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kebugaran pribadi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Senam', 'Siswa dapat memahami dan menerapkan konsep "Senam" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 490,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Senam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Senam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kesehatan mental', 'Siswa dapat memahami dan menerapkan konsep "Kesehatan mental" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 491,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kesehatan mental')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kesehatan mental');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Aktivitas luar ruang', 'Siswa dapat memahami dan menerapkan konsep "Aktivitas luar ruang" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 492,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Aktivitas luar ruang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Aktivitas luar ruang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Olahraga rekreasi', 'Siswa dapat memahami dan menerapkan konsep "Olahraga rekreasi" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 493,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Olahraga rekreasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Olahraga rekreasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Karier olahraga', 'Siswa dapat memahami dan menerapkan konsep "Karier olahraga" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 494,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Karier olahraga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Karier olahraga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Gaya hidup aktif', 'Siswa dapat memahami dan menerapkan konsep "Gaya hidup aktif" pada mata pelajaran PJOK sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 495,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Gaya hidup aktif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Gaya hidup aktif');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Seni Budaya';
  if v_subj is null then raise exception 'Mapel Seni Budaya tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Menyanyi lagu anak', 'Siswa dapat memahami dan menerapkan konsep "Menyanyi lagu anak" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Menyanyi lagu anak')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Menyanyi lagu anak');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Menggambar bebas', 'Siswa dapat memahami dan menerapkan konsep "Menggambar bebas" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Menggambar bebas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Menggambar bebas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Gerak tari sederhana', 'Siswa dapat memahami dan menerapkan konsep "Gerak tari sederhana" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Gerak tari sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Gerak tari sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Bercerita seni', 'Siswa dapat memahami dan menerapkan konsep "Bercerita seni" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Bercerita seni')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Bercerita seni');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Warna dan bentuk', 'Siswa dapat memahami dan menerapkan konsep "Warna dan bentuk" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Warna dan bentuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Warna dan bentuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Pola ritme', 'Siswa dapat memahami dan menerapkan konsep "Pola ritme" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 505,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Pola ritme')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Pola ritme');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gerak kreatif', 'Siswa dapat memahami dan menerapkan konsep "Gerak kreatif" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 506,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gerak kreatif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Gerak kreatif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Kerajinan sederhana', 'Siswa dapat memahami dan menerapkan konsep "Kerajinan sederhana" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 507,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Kerajinan sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Kerajinan sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Lagu daerah', 'Siswa dapat memahami dan menerapkan konsep "Lagu daerah" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 508,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Lagu daerah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Lagu daerah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Menggambar objek', 'Siswa dapat memahami dan menerapkan konsep "Menggambar objek" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 509,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Menggambar objek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Menggambar objek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Tari anak', 'Siswa dapat memahami dan menerapkan konsep "Tari anak" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 510,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Tari anak')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Tari anak');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Cerita rakyat', 'Siswa dapat memahami dan menerapkan konsep "Cerita rakyat" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 511,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Cerita rakyat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Cerita rakyat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Alat musik sederhana', 'Siswa dapat memahami dan menerapkan konsep "Alat musik sederhana" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 512,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Alat musik sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Alat musik sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Kolase', 'Siswa dapat memahami dan menerapkan konsep "Kolase" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 513,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Kolase')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Kolase');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Gerak berirama', 'Siswa dapat memahami dan menerapkan konsep "Gerak berirama" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 514,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Gerak berirama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Gerak berirama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Drama singkat', 'Siswa dapat memahami dan menerapkan konsep "Drama singkat" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 515,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Drama singkat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Drama singkat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Lagu nasional', 'Siswa dapat memahami dan menerapkan konsep "Lagu nasional" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 516,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Lagu nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Lagu nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Menggambar ekspresi', 'Siswa dapat memahami dan menerapkan konsep "Menggambar ekspresi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 517,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Menggambar ekspresi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Menggambar ekspresi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Tari daerah', 'Siswa dapat memahami dan menerapkan konsep "Tari daerah" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 518,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Tari daerah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Tari daerah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kerajinan daun', 'Siswa dapat memahami dan menerapkan konsep "Kerajinan daun" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 519,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kerajinan daun')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Kerajinan daun');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Notasi angka sederhana', 'Siswa dapat memahami dan menerapkan konsep "Notasi angka sederhana" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 520,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Notasi angka sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Notasi angka sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Seni rupa 2D', 'Siswa dapat memahami dan menerapkan konsep "Seni rupa 2D" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 521,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Seni rupa 2D')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Seni rupa 2D');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Drama', 'Siswa dapat memahami dan menerapkan konsep "Drama" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 522,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Drama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Drama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Pameran kelas', 'Siswa dapat memahami dan menerapkan konsep "Pameran kelas" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 523,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Pameran kelas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Pameran kelas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Nada dan irama', 'Siswa dapat memahami dan menerapkan konsep "Nada dan irama" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 524,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Nada dan irama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Nada dan irama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Seni rupa 3D', 'Siswa dapat memahami dan menerapkan konsep "Seni rupa 3D" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 525,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Seni rupa 3D')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Seni rupa 3D');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Tari kreasi', 'Siswa dapat memahami dan menerapkan konsep "Tari kreasi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 526,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Tari kreasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Tari kreasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Teater boneka', 'Siswa dapat memahami dan menerapkan konsep "Teater boneka" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 527,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Teater boneka')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Teater boneka');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Lagu daerah dan nasional', 'Siswa dapat memahami dan menerapkan konsep "Lagu daerah dan nasional" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 528,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Lagu daerah dan nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Lagu daerah dan nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Kolase', 'Siswa dapat memahami dan menerapkan konsep "Kolase" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 529,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Kolase')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Kolase');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Tari tradisional', 'Siswa dapat memahami dan menerapkan konsep "Tari tradisional" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 530,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Tari tradisional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Tari tradisional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Pentas kelas', 'Siswa dapat memahami dan menerapkan konsep "Pentas kelas" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 531,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Pentas kelas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Pentas kelas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Alat musik daerah', 'Siswa dapat memahami dan menerapkan konsep "Alat musik daerah" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 532,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Alat musik daerah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Alat musik daerah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Gambar perspektif', 'Siswa dapat memahami dan menerapkan konsep "Gambar perspektif" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 533,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Gambar perspektif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Gambar perspektif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Tari kreasi', 'Siswa dapat memahami dan menerapkan konsep "Tari kreasi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 534,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Tari kreasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Tari kreasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Naskah drama', 'Siswa dapat memahami dan menerapkan konsep "Naskah drama" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 535,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Naskah drama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Naskah drama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Paduan suara', 'Siswa dapat memahami dan menerapkan konsep "Paduan suara" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 536,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Paduan suara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Paduan suara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Poster dan kaligrafi', 'Siswa dapat memahami dan menerapkan konsep "Poster dan kaligrafi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 537,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Poster dan kaligrafi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Poster dan kaligrafi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Tari nusantara', 'Siswa dapat memahami dan menerapkan konsep "Tari nusantara" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 538,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Tari nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Tari nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Pementasan', 'Siswa dapat memahami dan menerapkan konsep "Pementasan" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 539,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Pementasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Pementasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Notasi balok', 'Siswa dapat memahami dan menerapkan konsep "Notasi balok" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 540,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Notasi balok')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Notasi balok');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Karya rupa kreatif', 'Siswa dapat memahami dan menerapkan konsep "Karya rupa kreatif" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 541,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Karya rupa kreatif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Karya rupa kreatif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Tari kelompok', 'Siswa dapat memahami dan menerapkan konsep "Tari kelompok" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 542,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Tari kelompok')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Tari kelompok');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Teater tradisional', 'Siswa dapat memahami dan menerapkan konsep "Teater tradisional" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 543,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Teater tradisional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Teater tradisional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Musik ansambel', 'Siswa dapat memahami dan menerapkan konsep "Musik ansambel" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 544,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Musik ansambel')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Musik ansambel');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Pameran karya', 'Siswa dapat memahami dan menerapkan konsep "Pameran karya" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 545,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Pameran karya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Pameran karya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Koreografi', 'Siswa dapat memahami dan menerapkan konsep "Koreografi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 546,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Koreografi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Koreografi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Pementasan akhir', 'Siswa dapat memahami dan menerapkan konsep "Pementasan akhir" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 547,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Pementasan akhir')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Pementasan akhir');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Unsur musik', 'Siswa dapat memahami dan menerapkan konsep "Unsur musik" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 548,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Unsur musik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Unsur musik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Unsur seni rupa', 'Siswa dapat memahami dan menerapkan konsep "Unsur seni rupa" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 549,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Unsur seni rupa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Unsur seni rupa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Gerak tari', 'Siswa dapat memahami dan menerapkan konsep "Gerak tari" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 550,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Gerak tari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Gerak tari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Naskah teater', 'Siswa dapat memahami dan menerapkan konsep "Naskah teater" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 551,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Naskah teater')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Naskah teater');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Menyanyi unisono', 'Siswa dapat memahami dan menerapkan konsep "Menyanyi unisono" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 552,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Menyanyi unisono')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Menyanyi unisono');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Gambar bentuk', 'Siswa dapat memahami dan menerapkan konsep "Gambar bentuk" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 553,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Gambar bentuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gambar bentuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Tari tradisional', 'Siswa dapat memahami dan menerapkan konsep "Tari tradisional" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 554,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Tari tradisional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Tari tradisional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Pementasan sederhana', 'Siswa dapat memahami dan menerapkan konsep "Pementasan sederhana" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 555,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Pementasan sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Pementasan sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Musik ansambel', 'Siswa dapat memahami dan menerapkan konsep "Musik ansambel" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 556,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Musik ansambel')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Musik ansambel');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Seni rupa dua dimensi', 'Siswa dapat memahami dan menerapkan konsep "Seni rupa dua dimensi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 557,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Seni rupa dua dimensi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Seni rupa dua dimensi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Tari kreasi', 'Siswa dapat memahami dan menerapkan konsep "Tari kreasi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 558,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Tari kreasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Tari kreasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teater modern', 'Siswa dapat memahami dan menerapkan konsep "Teater modern" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 559,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teater modern')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teater modern');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Lagu daerah', 'Siswa dapat memahami dan menerapkan konsep "Lagu daerah" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 560,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Lagu daerah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Lagu daerah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Seni rupa tiga dimensi', 'Siswa dapat memahami dan menerapkan konsep "Seni rupa tiga dimensi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 561,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Seni rupa tiga dimensi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Seni rupa tiga dimensi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Tari berkelompok', 'Siswa dapat memahami dan menerapkan konsep "Tari berkelompok" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 562,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Tari berkelompok')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Tari berkelompok');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Pementasan', 'Siswa dapat memahami dan menerapkan konsep "Pementasan" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 563,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Pementasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Pementasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Aransemen', 'Siswa dapat memahami dan menerapkan konsep "Aransemen" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 564,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Aransemen')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Aransemen');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Desain grafis sederhana', 'Siswa dapat memahami dan menerapkan konsep "Desain grafis sederhana" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 565,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Desain grafis sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Desain grafis sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Koreografi', 'Siswa dapat memahami dan menerapkan konsep "Koreografi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 566,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Koreografi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Koreografi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Teater tradisional', 'Siswa dapat memahami dan menerapkan konsep "Teater tradisional" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 567,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Teater tradisional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teater tradisional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Musik kontemporer', 'Siswa dapat memahami dan menerapkan konsep "Musik kontemporer" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 568,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Musik kontemporer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Musik kontemporer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Pameran', 'Siswa dapat memahami dan menerapkan konsep "Pameran" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 569,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Pameran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Pameran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Tari kontemporer', 'Siswa dapat memahami dan menerapkan konsep "Tari kontemporer" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 570,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Tari kontemporer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Tari kontemporer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Pementasan akhir', 'Siswa dapat memahami dan menerapkan konsep "Pementasan akhir" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 571,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Pementasan akhir')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Pementasan akhir');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Apresiasi musik', 'Siswa dapat memahami dan menerapkan konsep "Apresiasi musik" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 572,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Apresiasi musik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Apresiasi musik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Desain visual', 'Siswa dapat memahami dan menerapkan konsep "Desain visual" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 573,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Desain visual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Desain visual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Apresiasi tari', 'Siswa dapat memahami dan menerapkan konsep "Apresiasi tari" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 574,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Apresiasi tari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Apresiasi tari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Apresiasi teater', 'Siswa dapat memahami dan menerapkan konsep "Apresiasi teater" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 575,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Apresiasi teater')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Apresiasi teater');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Praktik musik', 'Siswa dapat memahami dan menerapkan konsep "Praktik musik" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 576,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Praktik musik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Praktik musik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Karya rupa', 'Siswa dapat memahami dan menerapkan konsep "Karya rupa" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 577,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Karya rupa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Karya rupa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Praktik tari', 'Siswa dapat memahami dan menerapkan konsep "Praktik tari" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 578,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Praktik tari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Praktik tari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Praktik teater', 'Siswa dapat memahami dan menerapkan konsep "Praktik teater" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 579,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Praktik teater')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Praktik teater');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Musik nusantara', 'Siswa dapat memahami dan menerapkan konsep "Musik nusantara" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 580,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Musik nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Musik nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Seni rupa nusantara', 'Siswa dapat memahami dan menerapkan konsep "Seni rupa nusantara" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 581,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Seni rupa nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Seni rupa nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Tari nusantara', 'Siswa dapat memahami dan menerapkan konsep "Tari nusantara" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 582,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Tari nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Tari nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teater nusantara', 'Siswa dapat memahami dan menerapkan konsep "Teater nusantara" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 583,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teater nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teater nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Aransemen musik', 'Siswa dapat memahami dan menerapkan konsep "Aransemen musik" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 584,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Aransemen musik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Aransemen musik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Desain dan media baru', 'Siswa dapat memahami dan menerapkan konsep "Desain dan media baru" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 585,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Desain dan media baru')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Desain dan media baru');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Koreografi', 'Siswa dapat memahami dan menerapkan konsep "Koreografi" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 586,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Koreografi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Koreografi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Penyutradaraan', 'Siswa dapat memahami dan menerapkan konsep "Penyutradaraan" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 587,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Penyutradaraan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penyutradaraan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek seni musik', 'Siswa dapat memahami dan menerapkan konsep "Proyek seni musik" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 588,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek seni musik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Proyek seni musik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek seni rupa', 'Siswa dapat memahami dan menerapkan konsep "Proyek seni rupa" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 589,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek seni rupa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Proyek seni rupa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek seni tari', 'Siswa dapat memahami dan menerapkan konsep "Proyek seni tari" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 590,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek seni tari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Proyek seni tari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek teater', 'Siswa dapat memahami dan menerapkan konsep "Proyek teater" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 591,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek teater')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Proyek teater');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Pameran dan pertunjukan', 'Siswa dapat memahami dan menerapkan konsep "Pameran dan pertunjukan" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 592,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Pameran dan pertunjukan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Pameran dan pertunjukan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Kritik seni', 'Siswa dapat memahami dan menerapkan konsep "Kritik seni" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 593,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Kritik seni')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kritik seni');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Manajemen seni', 'Siswa dapat memahami dan menerapkan konsep "Manajemen seni" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 594,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Manajemen seni')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Manajemen seni');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Portofolio', 'Siswa dapat memahami dan menerapkan konsep "Portofolio" pada mata pelajaran Seni Budaya sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 595,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Portofolio')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Portofolio');
end $$;
