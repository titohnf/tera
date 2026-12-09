-- ============================================================
-- Topik IPA, Fisika, Kimia, Biologi, Informatika dari Usulan ATP, 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'IPA';
  if v_subj is null then raise exception 'Mapel IPA tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Perubahan zat', 'Siswa dapat memahami dan menerapkan konsep "Perubahan zat" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 400,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Perubahan zat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Perubahan zat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Gerak dan gaya', 'Siswa dapat memahami dan menerapkan konsep "Gerak dan gaya" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 401,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Gerak dan gaya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gerak dan gaya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Ekosistem dan interaksi makhluk hidup', 'Siswa dapat memahami dan menerapkan konsep "Ekosistem dan interaksi makhluk hidup" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 402,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Ekosistem dan interaksi makhluk hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Ekosistem dan interaksi makhluk hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Tata surya dan sistem Bumi', 'Siswa dapat memahami dan menerapkan konsep "Tata surya dan sistem Bumi" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 403,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Tata surya dan sistem Bumi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Tata surya dan sistem Bumi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Getaran, gelombang, dan bunyi', 'Siswa dapat memahami dan menerapkan konsep "Getaran, gelombang, dan bunyi" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 404,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Getaran, gelombang, dan bunyi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Getaran, gelombang, dan bunyi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Cahaya dan alat optik', 'Siswa dapat memahami dan menerapkan konsep "Cahaya dan alat optik" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 405,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Cahaya dan alat optik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Cahaya dan alat optik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Unsur, senyawa, dan campuran', 'Siswa dapat memahami dan menerapkan konsep "Unsur, senyawa, dan campuran" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 406,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Unsur, senyawa, dan campuran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Unsur, senyawa, dan campuran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Struktur bumi dan perubahan iklim', 'Siswa dapat memahami dan menerapkan konsep "Struktur bumi dan perubahan iklim" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 407,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Struktur bumi dan perubahan iklim')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Struktur bumi dan perubahan iklim');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Sistem reproduksi dan pewarisan sifat', 'Siswa dapat memahami dan menerapkan konsep "Sistem reproduksi dan pewarisan sifat" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 408,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Sistem reproduksi dan pewarisan sifat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sistem reproduksi dan pewarisan sifat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Kelistrikan statis dan dinamis', 'Siswa dapat memahami dan menerapkan konsep "Kelistrikan statis dan dinamis" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 409,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Kelistrikan statis dan dinamis')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kelistrikan statis dan dinamis');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Kemagnetan', 'Siswa dapat memahami dan menerapkan konsep "Kemagnetan" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 410,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Kemagnetan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kemagnetan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Bioteknologi', 'Siswa dapat memahami dan menerapkan konsep "Bioteknologi" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 411,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Bioteknologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Bioteknologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Sifat larutan asam-basa', 'Siswa dapat memahami dan menerapkan konsep "Sifat larutan asam-basa" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 412,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Sifat larutan asam-basa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Sifat larutan asam-basa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Pencemaran lingkungan dan pelestarian', 'Siswa dapat memahami dan menerapkan konsep "Pencemaran lingkungan dan pelestarian" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 413,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Pencemaran lingkungan dan pelestarian')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Pencemaran lingkungan dan pelestarian');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Energi terbarukan', 'Siswa dapat memahami dan menerapkan konsep "Energi terbarukan" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 414,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Energi terbarukan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Energi terbarukan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Persiapan asesmen akhir jenjang', 'Siswa dapat memahami dan menerapkan konsep "Persiapan asesmen akhir jenjang" pada mata pelajaran IPA sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 415,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Persiapan asesmen akhir jenjang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Persiapan asesmen akhir jenjang');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Fisika';
  if v_subj is null then raise exception 'Mapel Fisika tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Momentum dan impuls', 'Siswa dapat memahami dan menerapkan konsep "Momentum dan impuls" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Momentum dan impuls')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Momentum dan impuls');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Suhu dan kalor', 'Siswa dapat memahami dan menerapkan konsep "Suhu dan kalor" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Suhu dan kalor')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Suhu dan kalor');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Fluida statis', 'Siswa dapat memahami dan menerapkan konsep "Fluida statis" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Fluida statis')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Fluida statis');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Gelombang dan bunyi', 'Siswa dapat memahami dan menerapkan konsep "Gelombang dan bunyi" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Gelombang dan bunyi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Gelombang dan bunyi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kinematika gerak melingkar dan parabola', 'Siswa dapat memahami dan menerapkan konsep "Kinematika gerak melingkar dan parabola" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kinematika gerak melingkar dan parabola')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kinematika gerak melingkar dan parabola');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Dinamika rotasi', 'Siswa dapat memahami dan menerapkan konsep "Dinamika rotasi" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 505,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Dinamika rotasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Dinamika rotasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Fluida dinamis', 'Siswa dapat memahami dan menerapkan konsep "Fluida dinamis" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 506,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Fluida dinamis')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Fluida dinamis');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Termodinamika', 'Siswa dapat memahami dan menerapkan konsep "Termodinamika" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 507,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Termodinamika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Termodinamika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Gelombang mekanik dan cahaya', 'Siswa dapat memahami dan menerapkan konsep "Gelombang mekanik dan cahaya" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 508,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Gelombang mekanik dan cahaya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Gelombang mekanik dan cahaya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Listrik statis', 'Siswa dapat memahami dan menerapkan konsep "Listrik statis" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 509,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Listrik statis')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Listrik statis');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Medan magnet', 'Siswa dapat memahami dan menerapkan konsep "Medan magnet" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 510,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Medan magnet')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Medan magnet');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Induksi elektromagnetik', 'Siswa dapat memahami dan menerapkan konsep "Induksi elektromagnetik" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 511,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Induksi elektromagnetik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Induksi elektromagnetik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Rangkaian arus searah dan bolak-balik', 'Siswa dapat memahami dan menerapkan konsep "Rangkaian arus searah dan bolak-balik" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 512,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Rangkaian arus searah dan bolak-balik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Rangkaian arus searah dan bolak-balik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Listrik dan magnet lanjut', 'Siswa dapat memahami dan menerapkan konsep "Listrik dan magnet lanjut" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 513,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Listrik dan magnet lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Listrik dan magnet lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Gelombang elektromagnetik', 'Siswa dapat memahami dan menerapkan konsep "Gelombang elektromagnetik" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 514,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Gelombang elektromagnetik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Gelombang elektromagnetik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teori relativitas', 'Siswa dapat memahami dan menerapkan konsep "Teori relativitas" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 515,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teori relativitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teori relativitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Fisika modern dan kuantum', 'Siswa dapat memahami dan menerapkan konsep "Fisika modern dan kuantum" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 516,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Fisika modern dan kuantum')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Fisika modern dan kuantum');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Inti atom dan radioaktivitas', 'Siswa dapat memahami dan menerapkan konsep "Inti atom dan radioaktivitas" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 517,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Inti atom dan radioaktivitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Inti atom dan radioaktivitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Fisika digital dasar', 'Siswa dapat memahami dan menerapkan konsep "Fisika digital dasar" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 518,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Fisika digital dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Fisika digital dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan konsep "Persiapan TKA/UTBK" pada mata pelajaran Fisika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 519,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Kimia';
  if v_subj is null then raise exception 'Mapel Kimia tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Larutan elektrolit dan nonelektrolit', 'Siswa dapat memahami dan menerapkan konsep "Larutan elektrolit dan nonelektrolit" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 600,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Larutan elektrolit dan nonelektrolit')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Larutan elektrolit dan nonelektrolit');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Reaksi redoks', 'Siswa dapat memahami dan menerapkan konsep "Reaksi redoks" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 601,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Reaksi redoks')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Reaksi redoks');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Hidrokarbon', 'Siswa dapat memahami dan menerapkan konsep "Hidrokarbon" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 602,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Hidrokarbon')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Hidrokarbon');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Minyak bumi dan energi', 'Siswa dapat memahami dan menerapkan konsep "Minyak bumi dan energi" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 603,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Minyak bumi dan energi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Minyak bumi dan energi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Termokimia', 'Siswa dapat memahami dan menerapkan konsep "Termokimia" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 604,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Termokimia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Termokimia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Laju reaksi', 'Siswa dapat memahami dan menerapkan konsep "Laju reaksi" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 605,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Laju reaksi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Laju reaksi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kesetimbangan kimia', 'Siswa dapat memahami dan menerapkan konsep "Kesetimbangan kimia" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 606,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kesetimbangan kimia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kesetimbangan kimia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Asam-basa', 'Siswa dapat memahami dan menerapkan konsep "Asam-basa" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 607,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Asam-basa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Asam-basa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Larutan penyangga', 'Siswa dapat memahami dan menerapkan konsep "Larutan penyangga" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 608,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Larutan penyangga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Larutan penyangga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Hidrolisis garam', 'Siswa dapat memahami dan menerapkan konsep "Hidrolisis garam" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 609,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Hidrolisis garam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Hidrolisis garam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kelarutan dan Ksp', 'Siswa dapat memahami dan menerapkan konsep "Kelarutan dan Ksp" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 610,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kelarutan dan Ksp')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kelarutan dan Ksp');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem koloid', 'Siswa dapat memahami dan menerapkan konsep "Sistem koloid" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 611,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem koloid')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sistem koloid');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sifat koligatif larutan', 'Siswa dapat memahami dan menerapkan konsep "Sifat koligatif larutan" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 612,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sifat koligatif larutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sifat koligatif larutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Redoks dan elektrokimia', 'Siswa dapat memahami dan menerapkan konsep "Redoks dan elektrokimia" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 613,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Redoks dan elektrokimia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Redoks dan elektrokimia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Unsur golongan utama dan transisi', 'Siswa dapat memahami dan menerapkan konsep "Unsur golongan utama dan transisi" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 614,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Unsur golongan utama dan transisi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Unsur golongan utama dan transisi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kimia lingkungan', 'Siswa dapat memahami dan menerapkan konsep "Kimia lingkungan" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 615,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kimia lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kimia lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Senyawa organik dan gugus fungsi', 'Siswa dapat memahami dan menerapkan konsep "Senyawa organik dan gugus fungsi" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 616,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Senyawa organik dan gugus fungsi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Senyawa organik dan gugus fungsi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Polimer dan biomolekul', 'Siswa dapat memahami dan menerapkan konsep "Polimer dan biomolekul" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 617,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Polimer dan biomolekul')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Polimer dan biomolekul');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Benzena dan turunannya', 'Siswa dapat memahami dan menerapkan konsep "Benzena dan turunannya" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 618,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Benzena dan turunannya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Benzena dan turunannya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan konsep "Persiapan TKA/UTBK" pada mata pelajaran Kimia sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 619,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Biologi';
  if v_subj is null then raise exception 'Mapel Biologi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Plantae dan Animalia', 'Siswa dapat memahami dan menerapkan konsep "Plantae dan Animalia" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 700,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Plantae dan Animalia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Plantae dan Animalia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Ekosistem', 'Siswa dapat memahami dan menerapkan konsep "Ekosistem" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 701,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Ekosistem')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Ekosistem');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Perubahan lingkungan', 'Siswa dapat memahami dan menerapkan konsep "Perubahan lingkungan" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 702,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Perubahan lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Perubahan lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Peran manusia dalam lingkungan', 'Siswa dapat memahami dan menerapkan konsep "Peran manusia dalam lingkungan" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 703,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Peran manusia dalam lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Peran manusia dalam lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sel dan transportasi membran', 'Siswa dapat memahami dan menerapkan konsep "Sel dan transportasi membran" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 704,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sel dan transportasi membran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sel dan transportasi membran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Jaringan dan organ', 'Siswa dapat memahami dan menerapkan konsep "Jaringan dan organ" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 705,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Jaringan dan organ')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Jaringan dan organ');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sistem pencernaan dan pernapasan', 'Siswa dapat memahami dan menerapkan konsep "Sistem pencernaan dan pernapasan" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 706,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sistem pencernaan dan pernapasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sistem pencernaan dan pernapasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sistem peredaran darah dan ekskresi', 'Siswa dapat memahami dan menerapkan konsep "Sistem peredaran darah dan ekskresi" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 707,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sistem peredaran darah dan ekskresi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sistem peredaran darah dan ekskresi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem saraf dan hormon', 'Siswa dapat memahami dan menerapkan konsep "Sistem saraf dan hormon" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 708,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem saraf dan hormon')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sistem saraf dan hormon');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem gerak', 'Siswa dapat memahami dan menerapkan konsep "Sistem gerak" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 709,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem gerak')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sistem gerak');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem reproduksi', 'Siswa dapat memahami dan menerapkan konsep "Sistem reproduksi" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 710,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem reproduksi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sistem reproduksi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Imunitas dan kesehatan', 'Siswa dapat memahami dan menerapkan konsep "Imunitas dan kesehatan" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 711,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Imunitas dan kesehatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Imunitas dan kesehatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Evolusi', 'Siswa dapat memahami dan menerapkan konsep "Evolusi" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 712,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Evolusi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Evolusi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Bioteknologi', 'Siswa dapat memahami dan menerapkan konsep "Bioteknologi" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 713,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Bioteknologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Bioteknologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Mutasi', 'Siswa dapat memahami dan menerapkan konsep "Mutasi" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 714,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Mutasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Mutasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan konsep "Persiapan TKA/UTBK" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 715,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Informatika';
  if v_subj is null then raise exception 'Mapel Informatika tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Berpikir komputasional', 'Siswa dapat memahami dan menerapkan konsep "Berpikir komputasional" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 800,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Berpikir komputasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Berpikir komputasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sistem komputer', 'Siswa dapat memahami dan menerapkan konsep "Sistem komputer" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 801,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sistem komputer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sistem komputer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Jaringan dan internet', 'Siswa dapat memahami dan menerapkan konsep "Jaringan dan internet" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 802,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Jaringan dan internet')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Jaringan dan internet');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Keamanan digital', 'Siswa dapat memahami dan menerapkan konsep "Keamanan digital" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 803,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Keamanan digital')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Keamanan digital');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Algoritma dan pemrograman dasar', 'Siswa dapat memahami dan menerapkan konsep "Algoritma dan pemrograman dasar" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 804,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Algoritma dan pemrograman dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Algoritma dan pemrograman dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Analisis data sederhana', 'Siswa dapat memahami dan menerapkan konsep "Analisis data sederhana" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 805,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Analisis data sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Analisis data sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Dampak sosial informatika', 'Siswa dapat memahami dan menerapkan konsep "Dampak sosial informatika" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 806,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Dampak sosial informatika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Dampak sosial informatika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Praktik lintas bidang', 'Siswa dapat memahami dan menerapkan konsep "Praktik lintas bidang" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 807,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Praktik lintas bidang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Praktik lintas bidang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Dekomposisi dan pola', 'Siswa dapat memahami dan menerapkan konsep "Dekomposisi dan pola" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 808,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Dekomposisi dan pola')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Dekomposisi dan pola');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Algoritma percabangan dan perulangan', 'Siswa dapat memahami dan menerapkan konsep "Algoritma percabangan dan perulangan" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 809,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Algoritma percabangan dan perulangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Algoritma percabangan dan perulangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Analisis data', 'Siswa dapat memahami dan menerapkan konsep "Analisis data" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 810,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Analisis data')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Analisis data');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Jejak digital', 'Siswa dapat memahami dan menerapkan konsep "Jejak digital" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 811,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Jejak digital')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Jejak digital');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Pemrograman blok/teks', 'Siswa dapat memahami dan menerapkan konsep "Pemrograman blok/teks" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 812,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Pemrograman blok/teks')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Pemrograman blok/teks');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Jaringan komputer', 'Siswa dapat memahami dan menerapkan konsep "Jaringan komputer" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 813,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Jaringan komputer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Jaringan komputer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Dampak teknologi', 'Siswa dapat memahami dan menerapkan konsep "Dampak teknologi" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 814,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Dampak teknologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Dampak teknologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Praktik lintas bidang', 'Siswa dapat memahami dan menerapkan konsep "Praktik lintas bidang" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 815,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Praktik lintas bidang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Praktik lintas bidang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Abstraksi dan algoritma', 'Siswa dapat memahami dan menerapkan konsep "Abstraksi dan algoritma" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 816,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Abstraksi dan algoritma')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Abstraksi dan algoritma');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Pemrograman lanjutan', 'Siswa dapat memahami dan menerapkan konsep "Pemrograman lanjutan" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 817,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Pemrograman lanjutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Pemrograman lanjutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Basis data sederhana', 'Siswa dapat memahami dan menerapkan konsep "Basis data sederhana" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 818,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Basis data sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Basis data sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Etika dan keamanan digital', 'Siswa dapat memahami dan menerapkan konsep "Etika dan keamanan digital" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 819,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Etika dan keamanan digital')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Etika dan keamanan digital');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Analisis data dan visualisasi', 'Siswa dapat memahami dan menerapkan konsep "Analisis data dan visualisasi" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 820,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Analisis data dan visualisasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Analisis data dan visualisasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Kecerdasan artifisial pengantar', 'Siswa dapat memahami dan menerapkan konsep "Kecerdasan artifisial pengantar" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 821,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Kecerdasan artifisial pengantar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Kecerdasan artifisial pengantar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Proyek kolaborasi', 'Siswa dapat memahami dan menerapkan konsep "Proyek kolaborasi" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 822,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Proyek kolaborasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Proyek kolaborasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Asesmen akhir jenjang', 'Siswa dapat memahami dan menerapkan konsep "Asesmen akhir jenjang" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 823,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Asesmen akhir jenjang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Asesmen akhir jenjang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Berpikir komputasional', 'Siswa dapat memahami dan menerapkan konsep "Berpikir komputasional" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 824,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Berpikir komputasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Berpikir komputasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sistem komputer dan sistem operasi', 'Siswa dapat memahami dan menerapkan konsep "Sistem komputer dan sistem operasi" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 825,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sistem komputer dan sistem operasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Sistem komputer dan sistem operasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Jaringan dan internet', 'Siswa dapat memahami dan menerapkan konsep "Jaringan dan internet" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 826,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Jaringan dan internet')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Jaringan dan internet');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Analisis data', 'Siswa dapat memahami dan menerapkan konsep "Analisis data" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 827,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Analisis data')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Analisis data');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Algoritma dan pemrograman', 'Siswa dapat memahami dan menerapkan konsep "Algoritma dan pemrograman" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 828,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Algoritma dan pemrograman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Algoritma dan pemrograman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Dampak sosial informatika', 'Siswa dapat memahami dan menerapkan konsep "Dampak sosial informatika" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 829,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Dampak sosial informatika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Dampak sosial informatika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Praktik lintas bidang', 'Siswa dapat memahami dan menerapkan konsep "Praktik lintas bidang" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 830,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Praktik lintas bidang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Praktik lintas bidang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Proyek informatika', 'Siswa dapat memahami dan menerapkan konsep "Proyek informatika" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 831,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Proyek informatika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Proyek informatika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Struktur data', 'Siswa dapat memahami dan menerapkan konsep "Struktur data" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 832,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Struktur data')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Struktur data');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Algoritma lanjut', 'Siswa dapat memahami dan menerapkan konsep "Algoritma lanjut" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 833,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Algoritma lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Algoritma lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Basis data', 'Siswa dapat memahami dan menerapkan konsep "Basis data" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 834,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Basis data')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Basis data');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keamanan jaringan', 'Siswa dapat memahami dan menerapkan konsep "Keamanan jaringan" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 835,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keamanan jaringan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Keamanan jaringan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kecerdasan artifisial', 'Siswa dapat memahami dan menerapkan konsep "Kecerdasan artifisial" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 836,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kecerdasan artifisial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kecerdasan artifisial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Pemrograman berorientasi objek', 'Siswa dapat memahami dan menerapkan konsep "Pemrograman berorientasi objek" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 837,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Pemrograman berorientasi objek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Pemrograman berorientasi objek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Pengembangan aplikasi web', 'Siswa dapat memahami dan menerapkan konsep "Pengembangan aplikasi web" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 838,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Pengembangan aplikasi web')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Pengembangan aplikasi web');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Proyek', 'Siswa dapat memahami dan menerapkan konsep "Proyek" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 839,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Proyek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Proyek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kecerdasan artifisial lanjutan', 'Siswa dapat memahami dan menerapkan konsep "Kecerdasan artifisial lanjutan" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 840,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kecerdasan artifisial lanjutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kecerdasan artifisial lanjutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Analisis data besar', 'Siswa dapat memahami dan menerapkan konsep "Analisis data besar" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 841,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Analisis data besar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Analisis data besar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Etika dan hukum teknologi', 'Siswa dapat memahami dan menerapkan konsep "Etika dan hukum teknologi" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 842,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Etika dan hukum teknologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Etika dan hukum teknologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek lanjutan', 'Siswa dapat memahami dan menerapkan konsep "Proyek lanjutan" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 843,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Proyek lanjutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Proyek lanjutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan asesmen akhir', 'Siswa dapat memahami dan menerapkan konsep "Persiapan asesmen akhir" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 844,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan asesmen akhir')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan asesmen akhir');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Portofolio proyek', 'Siswa dapat memahami dan menerapkan konsep "Portofolio proyek" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 845,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Portofolio proyek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Portofolio proyek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Pengembangan aplikasi', 'Siswa dapat memahami dan menerapkan konsep "Pengembangan aplikasi" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 846,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Pengembangan aplikasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Pengembangan aplikasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Karier bidang teknologi', 'Siswa dapat memahami dan menerapkan konsep "Karier bidang teknologi" pada mata pelajaran Informatika sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 847,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Karier bidang teknologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Karier bidang teknologi');
end $$;
