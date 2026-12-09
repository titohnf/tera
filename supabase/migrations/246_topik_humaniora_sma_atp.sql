-- ============================================================
-- Topik Pancasila, Sejarah, Geografi, Sosiologi, Ekonomi dari Usulan ATP, 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Pendidikan Pancasila';
  if v_subj is null then raise exception 'Mapel Pendidikan Pancasila tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Mengenal diri dan keluarga', 'Siswa dapat memahami dan menerapkan konsep "Mengenal diri dan keluarga" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 400,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Mengenal diri dan keluarga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Mengenal diri dan keluarga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Aturan di rumah dan sekolah', 'Siswa dapat memahami dan menerapkan konsep "Aturan di rumah dan sekolah" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 401,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Aturan di rumah dan sekolah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Aturan di rumah dan sekolah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Simbol Pancasila (sila 1-2)', 'Siswa dapat memahami dan menerapkan konsep "Simbol Pancasila (sila 1-2)" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 402,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Simbol Pancasila (sila 1-2)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Simbol Pancasila (sila 1-2)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Hidup rukun', 'Siswa dapat memahami dan menerapkan konsep "Hidup rukun" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 403,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Hidup rukun')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Hidup rukun');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Hak dan kewajiban di sekolah', 'Siswa dapat memahami dan menerapkan konsep "Hak dan kewajiban di sekolah" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 404,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Hak dan kewajiban di sekolah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Hak dan kewajiban di sekolah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gotong royong', 'Siswa dapat memahami dan menerapkan konsep "Gotong royong" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 405,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gotong royong')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Gotong royong');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Simbol Pancasila (sila 3-5)', 'Siswa dapat memahami dan menerapkan konsep "Simbol Pancasila (sila 3-5)" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 406,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Simbol Pancasila (sila 3-5)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Simbol Pancasila (sila 3-5)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Keberagaman teman', 'Siswa dapat memahami dan menerapkan konsep "Keberagaman teman" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 407,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Keberagaman teman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Keberagaman teman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Norma di rumah dan sekolah', 'Siswa dapat memahami dan menerapkan konsep "Norma di rumah dan sekolah" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 408,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Norma di rumah dan sekolah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Norma di rumah dan sekolah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Sila Pancasila dalam kehidupan sehari-hari', 'Siswa dapat memahami dan menerapkan konsep "Sila Pancasila dalam kehidupan sehari-hari" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 409,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Sila Pancasila dalam kehidupan sehari-hari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Sila Pancasila dalam kehidupan sehari-hari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Bhinneka Tunggal Ika', 'Siswa dapat memahami dan menerapkan konsep "Bhinneka Tunggal Ika" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 410,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Bhinneka Tunggal Ika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Bhinneka Tunggal Ika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Musyawarah sederhana', 'Siswa dapat memahami dan menerapkan konsep "Musyawarah sederhana" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 411,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Musyawarah sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Musyawarah sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Hak dan kewajiban warga sekolah', 'Siswa dapat memahami dan menerapkan konsep "Hak dan kewajiban warga sekolah" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 412,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Hak dan kewajiban warga sekolah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Hak dan kewajiban warga sekolah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Persatuan di lingkungan', 'Siswa dapat memahami dan menerapkan konsep "Persatuan di lingkungan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 413,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Persatuan di lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Persatuan di lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Menghargai perbedaan', 'Siswa dapat memahami dan menerapkan konsep "Menghargai perbedaan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 414,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Menghargai perbedaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Menghargai perbedaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Tertib di jalan', 'Siswa dapat memahami dan menerapkan konsep "Tertib di jalan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 415,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Tertib di jalan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Tertib di jalan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Pancasila dasar negara', 'Siswa dapat memahami dan menerapkan konsep "Pancasila dasar negara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 416,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Pancasila dasar negara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Pancasila dasar negara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Norma dan aturan', 'Siswa dapat memahami dan menerapkan konsep "Norma dan aturan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 417,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Norma dan aturan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Norma dan aturan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Hak dan kewajiban anak', 'Siswa dapat memahami dan menerapkan konsep "Hak dan kewajiban anak" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 418,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Hak dan kewajiban anak')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Hak dan kewajiban anak');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Keberagaman suku dan agama', 'Siswa dapat memahami dan menerapkan konsep "Keberagaman suku dan agama" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 419,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Keberagaman suku dan agama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Keberagaman suku dan agama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Gotong royong di masyarakat', 'Siswa dapat memahami dan menerapkan konsep "Gotong royong di masyarakat" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 420,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Gotong royong di masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Gotong royong di masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Bhinneka Tunggal Ika di lingkungan', 'Siswa dapat memahami dan menerapkan konsep "Bhinneka Tunggal Ika di lingkungan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 421,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Bhinneka Tunggal Ika di lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Bhinneka Tunggal Ika di lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Peraturan daerah', 'Siswa dapat memahami dan menerapkan konsep "Peraturan daerah" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 422,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Peraturan daerah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Peraturan daerah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Cinta tanah air', 'Siswa dapat memahami dan menerapkan konsep "Cinta tanah air" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 423,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Cinta tanah air')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Cinta tanah air');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Nilai Pancasila dalam kehidupan', 'Siswa dapat memahami dan menerapkan konsep "Nilai Pancasila dalam kehidupan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 424,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Nilai Pancasila dalam kehidupan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Nilai Pancasila dalam kehidupan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Norma kesopanan dan hukum', 'Siswa dapat memahami dan menerapkan konsep "Norma kesopanan dan hukum" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 425,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Norma kesopanan dan hukum')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Norma kesopanan dan hukum');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Hak dan kewajiban warga', 'Siswa dapat memahami dan menerapkan konsep "Hak dan kewajiban warga" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 426,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Hak dan kewajiban warga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Hak dan kewajiban warga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Identitas diri dan bangsa', 'Siswa dapat memahami dan menerapkan konsep "Identitas diri dan bangsa" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 427,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Identitas diri dan bangsa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Identitas diri dan bangsa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Keberagaman budaya daerah', 'Siswa dapat memahami dan menerapkan konsep "Keberagaman budaya daerah" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 428,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Keberagaman budaya daerah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Keberagaman budaya daerah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Persatuan dalam keberagaman', 'Siswa dapat memahami dan menerapkan konsep "Persatuan dalam keberagaman" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 429,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Persatuan dalam keberagaman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Persatuan dalam keberagaman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Lambang negara', 'Siswa dapat memahami dan menerapkan konsep "Lambang negara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 430,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Lambang negara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Lambang negara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Peran serta dalam kegiatan sosial', 'Siswa dapat memahami dan menerapkan konsep "Peran serta dalam kegiatan sosial" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 431,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Peran serta dalam kegiatan sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Peran serta dalam kegiatan sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Sejarah perumusan Pancasila', 'Siswa dapat memahami dan menerapkan konsep "Sejarah perumusan Pancasila" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 432,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Sejarah perumusan Pancasila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sejarah perumusan Pancasila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Nilai sila-sila Pancasila', 'Siswa dapat memahami dan menerapkan konsep "Nilai sila-sila Pancasila" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 433,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Nilai sila-sila Pancasila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Nilai sila-sila Pancasila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Hak, kewajiban, dan tanggung jawab', 'Siswa dapat memahami dan menerapkan konsep "Hak, kewajiban, dan tanggung jawab" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 434,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Hak, kewajiban, dan tanggung jawab')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Hak, kewajiban, dan tanggung jawab');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Tata tertib dan aturan', 'Siswa dapat memahami dan menerapkan konsep "Tata tertib dan aturan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 435,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Tata tertib dan aturan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Tata tertib dan aturan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Bhinneka Tunggal Ika dan toleransi', 'Siswa dapat memahami dan menerapkan konsep "Bhinneka Tunggal Ika dan toleransi" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 436,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Bhinneka Tunggal Ika dan toleransi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Bhinneka Tunggal Ika dan toleransi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Wilayah NKRI', 'Siswa dapat memahami dan menerapkan konsep "Wilayah NKRI" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 437,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Wilayah NKRI')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Wilayah NKRI');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Musyawarah dan kesepakatan', 'Siswa dapat memahami dan menerapkan konsep "Musyawarah dan kesepakatan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 438,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Musyawarah dan kesepakatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Musyawarah dan kesepakatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Peran Indonesia di ASEAN', 'Siswa dapat memahami dan menerapkan konsep "Peran Indonesia di ASEAN" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 439,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Peran Indonesia di ASEAN')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Peran Indonesia di ASEAN');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Pancasila sebagai dasar dan ideologi', 'Siswa dapat memahami dan menerapkan konsep "Pancasila sebagai dasar dan ideologi" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 440,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Pancasila sebagai dasar dan ideologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Pancasila sebagai dasar dan ideologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'UUD NRI 1945 dasar', 'Siswa dapat memahami dan menerapkan konsep "UUD NRI 1945 dasar" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 441,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'UUD NRI 1945 dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'UUD NRI 1945 dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Hukum dan peraturan', 'Siswa dapat memahami dan menerapkan konsep "Hukum dan peraturan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 442,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Hukum dan peraturan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Hukum dan peraturan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sistem pemerintahan sederhana', 'Siswa dapat memahami dan menerapkan konsep "Sistem pemerintahan sederhana" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 443,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sistem pemerintahan sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sistem pemerintahan sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Hak asasi dan kewajiban asasi', 'Siswa dapat memahami dan menerapkan konsep "Hak asasi dan kewajiban asasi" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 444,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Hak asasi dan kewajiban asasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Hak asasi dan kewajiban asasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'NKRI dan ancaman persatuan', 'Siswa dapat memahami dan menerapkan konsep "NKRI dan ancaman persatuan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 445,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'NKRI dan ancaman persatuan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'NKRI dan ancaman persatuan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Kerja sama internasional', 'Siswa dapat memahami dan menerapkan konsep "Kerja sama internasional" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 446,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Kerja sama internasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Kerja sama internasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Warga negara yang baik', 'Siswa dapat memahami dan menerapkan konsep "Warga negara yang baik" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 447,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Warga negara yang baik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Warga negara yang baik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Pancasila sebagai dasar negara', 'Siswa dapat memahami dan menerapkan konsep "Pancasila sebagai dasar negara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 448,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Pancasila sebagai dasar negara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Pancasila sebagai dasar negara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sejarah perumusan UUD NRI 1945', 'Siswa dapat memahami dan menerapkan konsep "Sejarah perumusan UUD NRI 1945" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 449,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sejarah perumusan UUD NRI 1945')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sejarah perumusan UUD NRI 1945');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Norma dan hukum', 'Siswa dapat memahami dan menerapkan konsep "Norma dan hukum" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 450,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Norma dan hukum')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Norma dan hukum');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Hak dan kewajiban warga negara', 'Siswa dapat memahami dan menerapkan konsep "Hak dan kewajiban warga negara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 451,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Hak dan kewajiban warga negara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Hak dan kewajiban warga negara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Keberagaman dan kebinekaan', 'Siswa dapat memahami dan menerapkan konsep "Keberagaman dan kebinekaan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 452,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Keberagaman dan kebinekaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Keberagaman dan kebinekaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Wilayah dan kedaulatan NKRI', 'Siswa dapat memahami dan menerapkan konsep "Wilayah dan kedaulatan NKRI" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 453,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Wilayah dan kedaulatan NKRI')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Wilayah dan kedaulatan NKRI');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Partisipasi dalam kehidupan bermasyarakat', 'Siswa dapat memahami dan menerapkan konsep "Partisipasi dalam kehidupan bermasyarakat" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 454,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Partisipasi dalam kehidupan bermasyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Partisipasi dalam kehidupan bermasyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Bela negara', 'Siswa dapat memahami dan menerapkan konsep "Bela negara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 455,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Bela negara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Bela negara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Pancasila dan kehidupan bernegara', 'Siswa dapat memahami dan menerapkan konsep "Pancasila dan kehidupan bernegara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 456,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Pancasila dan kehidupan bernegara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Pancasila dan kehidupan bernegara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'UUD NRI 1945 dan lembaga negara', 'Siswa dapat memahami dan menerapkan konsep "UUD NRI 1945 dan lembaga negara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 457,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'UUD NRI 1945 dan lembaga negara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'UUD NRI 1945 dan lembaga negara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Peraturan perundang-undangan', 'Siswa dapat memahami dan menerapkan konsep "Peraturan perundang-undangan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 458,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Peraturan perundang-undangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Peraturan perundang-undangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Hak asasi manusia', 'Siswa dapat memahami dan menerapkan konsep "Hak asasi manusia" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 459,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Hak asasi manusia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Hak asasi manusia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Persatuan dalam keberagaman', 'Siswa dapat memahami dan menerapkan konsep "Persatuan dalam keberagaman" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 460,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Persatuan dalam keberagaman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Persatuan dalam keberagaman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Sistem pemerintahan Indonesia', 'Siswa dapat memahami dan menerapkan konsep "Sistem pemerintahan Indonesia" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 461,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Sistem pemerintahan Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Sistem pemerintahan Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Demokrasi dan pemilu', 'Siswa dapat memahami dan menerapkan konsep "Demokrasi dan pemilu" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 462,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Demokrasi dan pemilu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Demokrasi dan pemilu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Ketahanan nasional', 'Siswa dapat memahami dan menerapkan konsep "Ketahanan nasional" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 463,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Ketahanan nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Ketahanan nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Pancasila sebagai ideologi terbuka', 'Siswa dapat memahami dan menerapkan konsep "Pancasila sebagai ideologi terbuka" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 464,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Pancasila sebagai ideologi terbuka')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Pancasila sebagai ideologi terbuka');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Konstitusi dan perubahannya', 'Siswa dapat memahami dan menerapkan konsep "Konstitusi dan perubahannya" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 465,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Konstitusi dan perubahannya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Konstitusi dan perubahannya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Hukum dan keadilan', 'Siswa dapat memahami dan menerapkan konsep "Hukum dan keadilan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 466,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Hukum dan keadilan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Hukum dan keadilan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Hak dan kewajiban dalam demokrasi', 'Siswa dapat memahami dan menerapkan konsep "Hak dan kewajiban dalam demokrasi" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 467,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Hak dan kewajiban dalam demokrasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Hak dan kewajiban dalam demokrasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Kewajiban membela negara', 'Siswa dapat memahami dan menerapkan konsep "Kewajiban membela negara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 468,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Kewajiban membela negara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Kewajiban membela negara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Indonesia di tatanan global', 'Siswa dapat memahami dan menerapkan konsep "Indonesia di tatanan global" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 469,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Indonesia di tatanan global')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Indonesia di tatanan global');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Tantangan globalisasi', 'Siswa dapat memahami dan menerapkan konsep "Tantangan globalisasi" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 470,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Tantangan globalisasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Tantangan globalisasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Asesmen akhir jenjang', 'Siswa dapat memahami dan menerapkan konsep "Asesmen akhir jenjang" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 471,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Asesmen akhir jenjang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Asesmen akhir jenjang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Pancasila dalam ideologi dunia', 'Siswa dapat memahami dan menerapkan konsep "Pancasila dalam ideologi dunia" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 472,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Pancasila dalam ideologi dunia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Pancasila dalam ideologi dunia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'UUD NRI 1945 dan konstitusi', 'Siswa dapat memahami dan menerapkan konsep "UUD NRI 1945 dan konstitusi" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 473,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'UUD NRI 1945 dan konstitusi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'UUD NRI 1945 dan konstitusi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sistem hukum dan peradilan', 'Siswa dapat memahami dan menerapkan konsep "Sistem hukum dan peradilan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 474,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sistem hukum dan peradilan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Sistem hukum dan peradilan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Hak asasi manusia', 'Siswa dapat memahami dan menerapkan konsep "Hak asasi manusia" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 475,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Hak asasi manusia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Hak asasi manusia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Keberagaman dan persatuan', 'Siswa dapat memahami dan menerapkan konsep "Keberagaman dan persatuan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 476,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Keberagaman dan persatuan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Keberagaman dan persatuan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Demokrasi dan pemilu', 'Siswa dapat memahami dan menerapkan konsep "Demokrasi dan pemilu" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 477,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Demokrasi dan pemilu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Demokrasi dan pemilu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Wilayah dan geopolitik Indonesia', 'Siswa dapat memahami dan menerapkan konsep "Wilayah dan geopolitik Indonesia" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 478,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Wilayah dan geopolitik Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Wilayah dan geopolitik Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Ketahanan nasional', 'Siswa dapat memahami dan menerapkan konsep "Ketahanan nasional" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 479,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Ketahanan nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Ketahanan nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Dinamika kehidupan berbangsa', 'Siswa dapat memahami dan menerapkan konsep "Dinamika kehidupan berbangsa" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 480,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Dinamika kehidupan berbangsa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Dinamika kehidupan berbangsa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sistem politik dan budaya demokrasi', 'Siswa dapat memahami dan menerapkan konsep "Sistem politik dan budaya demokrasi" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 481,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sistem politik dan budaya demokrasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sistem politik dan budaya demokrasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Peran masyarakat dalam kebijakan publik', 'Siswa dapat memahami dan menerapkan konsep "Peran masyarakat dalam kebijakan publik" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 482,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Peran masyarakat dalam kebijakan publik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Peran masyarakat dalam kebijakan publik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Hukum dan ketertiban', 'Siswa dapat memahami dan menerapkan konsep "Hukum dan ketertiban" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 483,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Hukum dan ketertiban')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hukum dan ketertiban');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Integrasi nasional', 'Siswa dapat memahami dan menerapkan konsep "Integrasi nasional" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 484,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Integrasi nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Integrasi nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Tantangan globalisasi', 'Siswa dapat memahami dan menerapkan konsep "Tantangan globalisasi" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 485,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Tantangan globalisasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Tantangan globalisasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Wawasan nusantara', 'Siswa dapat memahami dan menerapkan konsep "Wawasan nusantara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 486,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Wawasan nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Wawasan nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kerja sama internasional', 'Siswa dapat memahami dan menerapkan konsep "Kerja sama internasional" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 487,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kerja sama internasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kerja sama internasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Ideologi dan kebijakan publik', 'Siswa dapat memahami dan menerapkan konsep "Ideologi dan kebijakan publik" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 488,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Ideologi dan kebijakan publik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Ideologi dan kebijakan publik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Konstitusi dan amandemen', 'Siswa dapat memahami dan menerapkan konsep "Konstitusi dan amandemen" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 489,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Konstitusi dan amandemen')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Konstitusi dan amandemen');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Penegakan HAM', 'Siswa dapat memahami dan menerapkan konsep "Penegakan HAM" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 490,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Penegakan HAM')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Penegakan HAM');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Peran Indonesia dalam politik global', 'Siswa dapat memahami dan menerapkan konsep "Peran Indonesia dalam politik global" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 491,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Peran Indonesia dalam politik global')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Peran Indonesia dalam politik global');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan asesmen akhir', 'Siswa dapat memahami dan menerapkan konsep "Persiapan asesmen akhir" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 492,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan asesmen akhir')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan asesmen akhir');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Isu kontemporer kewargaan', 'Siswa dapat memahami dan menerapkan konsep "Isu kontemporer kewargaan" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 493,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Isu kontemporer kewargaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Isu kontemporer kewargaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Etika bernegara', 'Siswa dapat memahami dan menerapkan konsep "Etika bernegara" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 494,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Etika bernegara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Etika bernegara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Partisipasi digital', 'Siswa dapat memahami dan menerapkan konsep "Partisipasi digital" pada mata pelajaran Pendidikan Pancasila sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 495,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Partisipasi digital')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Partisipasi digital');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Sejarah';
  if v_subj is null then raise exception 'Mapel Sejarah tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Konsep dasar sejarah', 'Siswa dapat memahami dan menerapkan konsep "Konsep dasar sejarah" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Konsep dasar sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Konsep dasar sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Manusia purba dan prasejarah', 'Siswa dapat memahami dan menerapkan konsep "Manusia purba dan prasejarah" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Manusia purba dan prasejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Manusia purba dan prasejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Peradaban awal dunia dan Indonesia', 'Siswa dapat memahami dan menerapkan konsep "Peradaban awal dunia dan Indonesia" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Peradaban awal dunia dan Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Peradaban awal dunia dan Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kerajaan Hindu-Buddha', 'Siswa dapat memahami dan menerapkan konsep "Kerajaan Hindu-Buddha" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kerajaan Hindu-Buddha')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Kerajaan Hindu-Buddha');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Kerajaan Islam di Nusantara', 'Siswa dapat memahami dan menerapkan konsep "Kerajaan Islam di Nusantara" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Kerajaan Islam di Nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Kerajaan Islam di Nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Jalur rempah dan perdagangan', 'Siswa dapat memahami dan menerapkan konsep "Jalur rempah dan perdagangan" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 505,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Jalur rempah dan perdagangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Jalur rempah dan perdagangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Kolonialisme', 'Siswa dapat memahami dan menerapkan konsep "Kolonialisme" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 506,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Kolonialisme')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Kolonialisme');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Perlawanan terhadap kolonial', 'Siswa dapat memahami dan menerapkan konsep "Perlawanan terhadap kolonial" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 507,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Perlawanan terhadap kolonial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Perlawanan terhadap kolonial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pergerakan nasional', 'Siswa dapat memahami dan menerapkan konsep "Pergerakan nasional" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 508,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pergerakan nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pergerakan nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pendudukan Jepang', 'Siswa dapat memahami dan menerapkan konsep "Pendudukan Jepang" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 509,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pendudukan Jepang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pendudukan Jepang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Proklamasi kemerdekaan', 'Siswa dapat memahami dan menerapkan konsep "Proklamasi kemerdekaan" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 510,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Proklamasi kemerdekaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Proklamasi kemerdekaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Revolusi mempertahankan kemerdekaan', 'Siswa dapat memahami dan menerapkan konsep "Revolusi mempertahankan kemerdekaan" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 511,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Revolusi mempertahankan kemerdekaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Revolusi mempertahankan kemerdekaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Demokrasi liberal', 'Siswa dapat memahami dan menerapkan konsep "Demokrasi liberal" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 512,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Demokrasi liberal')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Demokrasi liberal');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Demokrasi terpimpin', 'Siswa dapat memahami dan menerapkan konsep "Demokrasi terpimpin" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 513,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Demokrasi terpimpin')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Demokrasi terpimpin');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Konflik dan integrasi nasional', 'Siswa dapat memahami dan menerapkan konsep "Konflik dan integrasi nasional" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 514,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Konflik dan integrasi nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Konflik dan integrasi nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Orde Baru', 'Siswa dapat memahami dan menerapkan konsep "Orde Baru" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 515,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Orde Baru')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Orde Baru');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Reformasi dan transisi demokrasi', 'Siswa dapat memahami dan menerapkan konsep "Reformasi dan transisi demokrasi" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 516,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Reformasi dan transisi demokrasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Reformasi dan transisi demokrasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sejarah dunia modern', 'Siswa dapat memahami dan menerapkan konsep "Sejarah dunia modern" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 517,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sejarah dunia modern')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sejarah dunia modern');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perang Dunia dan Perang Dingin', 'Siswa dapat memahami dan menerapkan konsep "Perang Dunia dan Perang Dingin" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 518,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perang Dunia dan Perang Dingin')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perang Dunia dan Perang Dingin');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hubungan internasional', 'Siswa dapat memahami dan menerapkan konsep "Hubungan internasional" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 519,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hubungan internasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hubungan internasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Sejarah lokal dan kontemporer', 'Siswa dapat memahami dan menerapkan konsep "Sejarah lokal dan kontemporer" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 520,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Sejarah lokal dan kontemporer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sejarah lokal dan kontemporer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penelitian sejarah', 'Siswa dapat memahami dan menerapkan konsep "Penelitian sejarah" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 521,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penelitian sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penelitian sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penulisan sejarah', 'Siswa dapat memahami dan menerapkan konsep "Penulisan sejarah" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 522,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penulisan sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penulisan sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan konsep "Persiapan TKA/UTBK" pada mata pelajaran Sejarah sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 523,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Geografi';
  if v_subj is null then raise exception 'Mapel Geografi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Konsep dasar geografi', 'Siswa dapat memahami dan menerapkan konsep "Konsep dasar geografi" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 600,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Konsep dasar geografi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Konsep dasar geografi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Peta dan pemetaan', 'Siswa dapat memahami dan menerapkan konsep "Peta dan pemetaan" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 601,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Peta dan pemetaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Peta dan pemetaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Pengindraan jauh dan SIG', 'Siswa dapat memahami dan menerapkan konsep "Pengindraan jauh dan SIG" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 602,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Pengindraan jauh dan SIG')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Pengindraan jauh dan SIG');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Dinamika litosfer', 'Siswa dapat memahami dan menerapkan konsep "Dinamika litosfer" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 603,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Dinamika litosfer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Dinamika litosfer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Atmosfer dan hidrosfer', 'Siswa dapat memahami dan menerapkan konsep "Atmosfer dan hidrosfer" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 604,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Atmosfer dan hidrosfer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Atmosfer dan hidrosfer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Biosfer dan antroposfer', 'Siswa dapat memahami dan menerapkan konsep "Biosfer dan antroposfer" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 605,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Biosfer dan antroposfer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Biosfer dan antroposfer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Mitigasi bencana alam', 'Siswa dapat memahami dan menerapkan konsep "Mitigasi bencana alam" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 606,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Mitigasi bencana alam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Mitigasi bencana alam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Sumber daya alam', 'Siswa dapat memahami dan menerapkan konsep "Sumber daya alam" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 607,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Sumber daya alam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Sumber daya alam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Dinamika penduduk dan migrasi', 'Siswa dapat memahami dan menerapkan konsep "Dinamika penduduk dan migrasi" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 608,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Dinamika penduduk dan migrasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Dinamika penduduk dan migrasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Wilayah dan pembangunan', 'Siswa dapat memahami dan menerapkan konsep "Wilayah dan pembangunan" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 609,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Wilayah dan pembangunan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Wilayah dan pembangunan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pola keruangan desa-kota', 'Siswa dapat memahami dan menerapkan konsep "Pola keruangan desa-kota" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 610,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pola keruangan desa-kota')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pola keruangan desa-kota');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pertanian dan industri', 'Siswa dapat memahami dan menerapkan konsep "Pertanian dan industri" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 611,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pertanian dan industri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pertanian dan industri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Transportasi dan perdagangan', 'Siswa dapat memahami dan menerapkan konsep "Transportasi dan perdagangan" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 612,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Transportasi dan perdagangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Transportasi dan perdagangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kerja sama regional', 'Siswa dapat memahami dan menerapkan konsep "Kerja sama regional" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 613,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kerja sama regional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kerja sama regional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Ketahanan pangan', 'Siswa dapat memahami dan menerapkan konsep "Ketahanan pangan" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 614,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Ketahanan pangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Ketahanan pangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Wilayah negara maju dan berkembang', 'Siswa dapat memahami dan menerapkan konsep "Wilayah negara maju dan berkembang" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 615,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Wilayah negara maju dan berkembang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Wilayah negara maju dan berkembang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pengelolaan lingkungan hidup', 'Siswa dapat memahami dan menerapkan konsep "Pengelolaan lingkungan hidup" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 616,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pengelolaan lingkungan hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pengelolaan lingkungan hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perubahan iklim global', 'Siswa dapat memahami dan menerapkan konsep "Perubahan iklim global" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 617,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perubahan iklim global')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perubahan iklim global');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sistem informasi geografis lanjut', 'Siswa dapat memahami dan menerapkan konsep "Sistem informasi geografis lanjut" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 618,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sistem informasi geografis lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sistem informasi geografis lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Wilayah Indonesia dalam global', 'Siswa dapat memahami dan menerapkan konsep "Wilayah Indonesia dalam global" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 619,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Wilayah Indonesia dalam global')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Wilayah Indonesia dalam global');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Pembangunan berkelanjutan', 'Siswa dapat memahami dan menerapkan konsep "Pembangunan berkelanjutan" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 620,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Pembangunan berkelanjutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Pembangunan berkelanjutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Mitigasi dan adaptasi bencana', 'Siswa dapat memahami dan menerapkan konsep "Mitigasi dan adaptasi bencana" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 621,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Mitigasi dan adaptasi bencana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Mitigasi dan adaptasi bencana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penelitian geografi', 'Siswa dapat memahami dan menerapkan konsep "Penelitian geografi" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 622,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penelitian geografi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penelitian geografi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan konsep "Persiapan TKA/UTBK" pada mata pelajaran Geografi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 623,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Sosiologi';
  if v_subj is null then raise exception 'Mapel Sosiologi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Hakikat sosiologi', 'Siswa dapat memahami dan menerapkan konsep "Hakikat sosiologi" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 700,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Hakikat sosiologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Hakikat sosiologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Interaksi sosial', 'Siswa dapat memahami dan menerapkan konsep "Interaksi sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 701,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Interaksi sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Interaksi sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kelompok dan lembaga sosial', 'Siswa dapat memahami dan menerapkan konsep "Kelompok dan lembaga sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 702,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kelompok dan lembaga sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Kelompok dan lembaga sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Metode penelitian sosial', 'Siswa dapat memahami dan menerapkan konsep "Metode penelitian sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 703,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Metode penelitian sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Metode penelitian sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Keragaman dan integrasi', 'Siswa dapat memahami dan menerapkan konsep "Keragaman dan integrasi" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 704,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Keragaman dan integrasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Keragaman dan integrasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Nilai dan norma', 'Siswa dapat memahami dan menerapkan konsep "Nilai dan norma" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 705,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Nilai dan norma')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Nilai dan norma');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Sosialisasi dan identitas', 'Siswa dapat memahami dan menerapkan konsep "Sosialisasi dan identitas" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 706,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Sosialisasi dan identitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Sosialisasi dan identitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Pengendalian sosial', 'Siswa dapat memahami dan menerapkan konsep "Pengendalian sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 707,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Pengendalian sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Pengendalian sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Konflik sosial', 'Siswa dapat memahami dan menerapkan konsep "Konflik sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 708,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Konflik sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Konflik sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Mobilitas dan stratifikasi', 'Siswa dapat memahami dan menerapkan konsep "Mobilitas dan stratifikasi" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 709,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Mobilitas dan stratifikasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Mobilitas dan stratifikasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perubahan sosial', 'Siswa dapat memahami dan menerapkan konsep "Perubahan sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 710,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perubahan sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perubahan sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Masalah sosial', 'Siswa dapat memahami dan menerapkan konsep "Masalah sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 711,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Masalah sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Masalah sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Globalisasi dan kebudayaan', 'Siswa dapat memahami dan menerapkan konsep "Globalisasi dan kebudayaan" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 712,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Globalisasi dan kebudayaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Globalisasi dan kebudayaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Gerakan sosial', 'Siswa dapat memahami dan menerapkan konsep "Gerakan sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 713,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Gerakan sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Gerakan sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kebijakan publik dan intervensi', 'Siswa dapat memahami dan menerapkan konsep "Kebijakan publik dan intervensi" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 714,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kebijakan publik dan intervensi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kebijakan publik dan intervensi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Penelitian sosial', 'Siswa dapat memahami dan menerapkan konsep "Penelitian sosial" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 715,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Penelitian sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penelitian sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teori sosiologi', 'Siswa dapat memahami dan menerapkan konsep "Teori sosiologi" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 716,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teori sosiologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teori sosiologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Modernisasi dan pembangunan', 'Siswa dapat memahami dan menerapkan konsep "Modernisasi dan pembangunan" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 717,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Modernisasi dan pembangunan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Modernisasi dan pembangunan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kesenjangan dan kemiskinan', 'Siswa dapat memahami dan menerapkan konsep "Kesenjangan dan kemiskinan" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 718,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kesenjangan dan kemiskinan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kesenjangan dan kemiskinan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Masyarakat digital', 'Siswa dapat memahami dan menerapkan konsep "Masyarakat digital" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 719,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Masyarakat digital')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Masyarakat digital');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penelitian dan penyajian data', 'Siswa dapat memahami dan menerapkan konsep "Penelitian dan penyajian data" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 720,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penelitian dan penyajian data')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penelitian dan penyajian data');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Isu kontemporer', 'Siswa dapat memahami dan menerapkan konsep "Isu kontemporer" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 721,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Isu kontemporer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Isu kontemporer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Etika penelitian', 'Siswa dapat memahami dan menerapkan konsep "Etika penelitian" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 722,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Etika penelitian')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Etika penelitian');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan konsep "Persiapan TKA/UTBK" pada mata pelajaran Sosiologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 723,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Ekonomi';
  if v_subj is null then raise exception 'Mapel Ekonomi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Pendapatan nasional', 'Siswa dapat memahami dan menerapkan konsep "Pendapatan nasional" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 800,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Pendapatan nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Pendapatan nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Uang dan perbankan', 'Siswa dapat memahami dan menerapkan konsep "Uang dan perbankan" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 801,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Uang dan perbankan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Uang dan perbankan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Koperasi dan UMKM', 'Siswa dapat memahami dan menerapkan konsep "Koperasi dan UMKM" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 802,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Koperasi dan UMKM')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Koperasi dan UMKM');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Kewirausahaan', 'Siswa dapat memahami dan menerapkan konsep "Kewirausahaan" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 803,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Kewirausahaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Kewirausahaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Akuntansi dasar dan siklus', 'Siswa dapat memahami dan menerapkan konsep "Akuntansi dasar dan siklus" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 804,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Akuntansi dasar dan siklus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Akuntansi dasar dan siklus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Laporan keuangan', 'Siswa dapat memahami dan menerapkan konsep "Laporan keuangan" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 805,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Laporan keuangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Laporan keuangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Perdagangan internasional', 'Siswa dapat memahami dan menerapkan konsep "Perdagangan internasional" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 806,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Perdagangan internasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Perdagangan internasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Lembaga keuangan', 'Siswa dapat memahami dan menerapkan konsep "Lembaga keuangan" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 807,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Lembaga keuangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Lembaga keuangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Konsep ekonomi lanjut', 'Siswa dapat memahami dan menerapkan konsep "Konsep ekonomi lanjut" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 808,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Konsep ekonomi lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Konsep ekonomi lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pasar modal dan investasi', 'Siswa dapat memahami dan menerapkan konsep "Pasar modal dan investasi" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 809,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pasar modal dan investasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pasar modal dan investasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Ekonomi pembangunan', 'Siswa dapat memahami dan menerapkan konsep "Ekonomi pembangunan" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 810,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Ekonomi pembangunan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Ekonomi pembangunan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Globalisasi ekonomi', 'Siswa dapat memahami dan menerapkan konsep "Globalisasi ekonomi" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 811,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Globalisasi ekonomi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Globalisasi ekonomi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Analisis laporan keuangan', 'Siswa dapat memahami dan menerapkan konsep "Analisis laporan keuangan" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 812,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Analisis laporan keuangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Analisis laporan keuangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Ekonomi digital', 'Siswa dapat memahami dan menerapkan konsep "Ekonomi digital" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 813,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Ekonomi digital')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Ekonomi digital');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Ekonomi berkelanjutan', 'Siswa dapat memahami dan menerapkan konsep "Ekonomi berkelanjutan" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 814,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Ekonomi berkelanjutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Ekonomi berkelanjutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan konsep "Persiapan TKA/UTBK" pada mata pelajaran Ekonomi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 815,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;
