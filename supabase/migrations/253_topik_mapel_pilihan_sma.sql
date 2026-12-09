-- ============================================================
-- Mapel pilihan SMA kelas 11-12 (Matematika Lanjut, Antropologi, BIN/BING Lanjut, bahasa asing) - usulan Tera, 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
begin
  if not exists (select 1 from subjects where name = 'Matematika Lanjut') then
    insert into subjects (name, description, level, curriculum) values ('Matematika Lanjut', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Antropologi') then
    insert into subjects (name, description, level, curriculum) values ('Antropologi', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Bahasa Indonesia Tingkat Lanjut') then
    insert into subjects (name, description, level, curriculum) values ('Bahasa Indonesia Tingkat Lanjut', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Bahasa Inggris Tingkat Lanjut') then
    insert into subjects (name, description, level, curriculum) values ('Bahasa Inggris Tingkat Lanjut', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Bahasa Arab') then
    insert into subjects (name, description, level, curriculum) values ('Bahasa Arab', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Bahasa Jerman') then
    insert into subjects (name, description, level, curriculum) values ('Bahasa Jerman', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Bahasa Jepang') then
    insert into subjects (name, description, level, curriculum) values ('Bahasa Jepang', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Bahasa Korea') then
    insert into subjects (name, description, level, curriculum) values ('Bahasa Korea', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Bahasa Mandarin') then
    insert into subjects (name, description, level, curriculum) values ('Bahasa Mandarin', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Bahasa Prancis') then
    insert into subjects (name, description, level, curriculum) values ('Bahasa Prancis', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);
  end if;
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Matematika Lanjut';
  if v_subj is null then raise exception 'Mapel Matematika Lanjut tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Barisan dan deret tak hingga', 'Siswa dapat memahami dan menerapkan "Barisan dan deret tak hingga" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 600,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Barisan dan deret tak hingga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Barisan dan deret tak hingga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Matriks dan determinan', 'Siswa dapat memahami dan menerapkan "Matriks dan determinan" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 601,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Matriks dan determinan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Matriks dan determinan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Transformasi geometri', 'Siswa dapat memahami dan menerapkan "Transformasi geometri" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 602,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Transformasi geometri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Transformasi geometri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Vektor ruang', 'Siswa dapat memahami dan menerapkan "Vektor ruang" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 603,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Vektor ruang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Vektor ruang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kombinatorika lanjut', 'Siswa dapat memahami dan menerapkan "Kombinatorika lanjut" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 604,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Kombinatorika lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kombinatorika lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Peluang lanjut', 'Siswa dapat memahami dan menerapkan "Peluang lanjut" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 605,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Peluang lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Peluang lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Limit fungsi', 'Siswa dapat memahami dan menerapkan "Limit fungsi" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 606,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Limit fungsi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Limit fungsi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Turunan fungsi', 'Siswa dapat memahami dan menerapkan "Turunan fungsi" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 607,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Turunan fungsi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Turunan fungsi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Aplikasi turunan', 'Siswa dapat memahami dan menerapkan "Aplikasi turunan" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 608,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Aplikasi turunan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Aplikasi turunan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Integral tak tentu', 'Siswa dapat memahami dan menerapkan "Integral tak tentu" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 609,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Integral tak tentu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Integral tak tentu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Integral tentu dan luas', 'Siswa dapat memahami dan menerapkan "Integral tentu dan luas" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 610,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Integral tentu dan luas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Integral tentu dan luas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Persamaan diferensial pengantar', 'Siswa dapat memahami dan menerapkan "Persamaan diferensial pengantar" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 611,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Persamaan diferensial pengantar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Persamaan diferensial pengantar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Statistika inferensial', 'Siswa dapat memahami dan menerapkan "Statistika inferensial" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 612,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Statistika inferensial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Statistika inferensial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Distribusi peluang', 'Siswa dapat memahami dan menerapkan "Distribusi peluang" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 613,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Distribusi peluang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Distribusi peluang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Program linear', 'Siswa dapat memahami dan menerapkan "Program linear" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 614,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Program linear')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Program linear');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Matematika Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 615,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Antropologi';
  if v_subj is null then raise exception 'Mapel Antropologi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Hakikat antropologi dan sejarah perkembangannya', 'Siswa dapat memahami dan menerapkan "Hakikat antropologi dan sejarah perkembangannya" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 700,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Hakikat antropologi dan sejarah perkembangannya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hakikat antropologi dan sejarah perkembangannya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Konsep budaya dan kebudayaan', 'Siswa dapat memahami dan menerapkan "Konsep budaya dan kebudayaan" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 701,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Konsep budaya dan kebudayaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Konsep budaya dan kebudayaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Unsur-unsur kebudayaan universal', 'Siswa dapat memahami dan menerapkan "Unsur-unsur kebudayaan universal" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 702,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Unsur-unsur kebudayaan universal')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Unsur-unsur kebudayaan universal');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Metode penelitian antropologi (etnografi)', 'Siswa dapat memahami dan menerapkan "Metode penelitian antropologi (etnografi)" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 703,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Metode penelitian antropologi (etnografi)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Metode penelitian antropologi (etnografi)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Keragaman suku bangsa dan budaya Indonesia', 'Siswa dapat memahami dan menerapkan "Keragaman suku bangsa dan budaya Indonesia" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 704,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Keragaman suku bangsa dan budaya Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Keragaman suku bangsa dan budaya Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem kekerabatan dan organisasi sosial', 'Siswa dapat memahami dan menerapkan "Sistem kekerabatan dan organisasi sosial" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 705,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem kekerabatan dan organisasi sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sistem kekerabatan dan organisasi sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem religi dan kepercayaan', 'Siswa dapat memahami dan menerapkan "Sistem religi dan kepercayaan" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 706,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sistem religi dan kepercayaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sistem religi dan kepercayaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Perubahan sosial budaya', 'Siswa dapat memahami dan menerapkan "Perubahan sosial budaya" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 707,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Perubahan sosial budaya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Perubahan sosial budaya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Antropologi dan globalisasi', 'Siswa dapat memahami dan menerapkan "Antropologi dan globalisasi" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 708,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Antropologi dan globalisasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Antropologi dan globalisasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kearifan lokal dan pelestarian budaya', 'Siswa dapat memahami dan menerapkan "Kearifan lokal dan pelestarian budaya" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 709,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kearifan lokal dan pelestarian budaya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kearifan lokal dan pelestarian budaya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Konflik dan integrasi sosial budaya', 'Siswa dapat memahami dan menerapkan "Konflik dan integrasi sosial budaya" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 710,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Konflik dan integrasi sosial budaya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Konflik dan integrasi sosial budaya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Migrasi dan multikulturalisme', 'Siswa dapat memahami dan menerapkan "Migrasi dan multikulturalisme" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 711,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Migrasi dan multikulturalisme')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Migrasi dan multikulturalisme');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penelitian etnografi lanjut', 'Siswa dapat memahami dan menerapkan "Penelitian etnografi lanjut" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 712,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penelitian etnografi lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penelitian etnografi lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Antropologi terapan', 'Siswa dapat memahami dan menerapkan "Antropologi terapan" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 713,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Antropologi terapan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Antropologi terapan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Warisan budaya dan pariwisata', 'Siswa dapat memahami dan menerapkan "Warisan budaya dan pariwisata" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 714,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Warisan budaya dan pariwisata')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Warisan budaya dan pariwisata');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Antropologi sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 715,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Indonesia Tingkat Lanjut';
  if v_subj is null then raise exception 'Mapel Bahasa Indonesia Tingkat Lanjut tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Telaah teks sastra: puisi dan prosa', 'Siswa dapat memahami dan menerapkan "Telaah teks sastra: puisi dan prosa" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 800,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Telaah teks sastra: puisi dan prosa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Telaah teks sastra: puisi dan prosa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks argumentasi dan debat', 'Siswa dapat memahami dan menerapkan "Teks argumentasi dan debat" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 801,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks argumentasi dan debat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks argumentasi dan debat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kritik dan esai', 'Siswa dapat memahami dan menerapkan "Kritik dan esai" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 802,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kritik dan esai')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kritik dan esai');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Retorika dan pidato', 'Siswa dapat memahami dan menerapkan "Retorika dan pidato" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 803,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Retorika dan pidato')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Retorika dan pidato');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Teks karya ilmiah dan sitasi', 'Siswa dapat memahami dan menerapkan "Teks karya ilmiah dan sitasi" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 804,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Teks karya ilmiah dan sitasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks karya ilmiah dan sitasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Penulisan artikel dan opini', 'Siswa dapat memahami dan menerapkan "Penulisan artikel dan opini" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 805,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Penulisan artikel dan opini')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penulisan artikel dan opini');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Analisis wacana media', 'Siswa dapat memahami dan menerapkan "Analisis wacana media" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 806,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Analisis wacana media')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Analisis wacana media');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Apresiasi drama', 'Siswa dapat memahami dan menerapkan "Apresiasi drama" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 807,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Apresiasi drama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Apresiasi drama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sastra Indonesia modern dan kontemporer', 'Siswa dapat memahami dan menerapkan "Sastra Indonesia modern dan kontemporer" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 808,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sastra Indonesia modern dan kontemporer')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sastra Indonesia modern dan kontemporer');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Penulisan kreatif', 'Siswa dapat memahami dan menerapkan "Penulisan kreatif" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 809,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Penulisan kreatif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Penulisan kreatif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Presentasi dan diskusi ilmiah', 'Siswa dapat memahami dan menerapkan "Presentasi dan diskusi ilmiah" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 810,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Presentasi dan diskusi ilmiah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Presentasi dan diskusi ilmiah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks sastra dan budaya', 'Siswa dapat memahami dan menerapkan "Teks sastra dan budaya" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 811,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks sastra dan budaya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks sastra dan budaya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penulisan karya tulis ilmiah', 'Siswa dapat memahami dan menerapkan "Penulisan karya tulis ilmiah" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 812,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penulisan karya tulis ilmiah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penulisan karya tulis ilmiah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penyuntingan dan penyelarasan', 'Siswa dapat memahami dan menerapkan "Penyuntingan dan penyelarasan" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 813,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Penyuntingan dan penyelarasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penyuntingan dan penyelarasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Telaah teks lanjut', 'Siswa dapat memahami dan menerapkan "Telaah teks lanjut" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 814,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Telaah teks lanjut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Telaah teks lanjut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Bahasa Indonesia Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 815,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Inggris Tingkat Lanjut';
  if v_subj is null then raise exception 'Mapel Bahasa Inggris Tingkat Lanjut tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Argumentative texts', 'Siswa dapat memahami dan menerapkan "Argumentative texts" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 900,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Argumentative texts')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Argumentative texts');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Literary texts: short stories and poems', 'Siswa dapat memahami dan menerapkan "Literary texts: short stories and poems" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 901,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Literary texts: short stories and poems')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Literary texts: short stories and poems');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Academic listening', 'Siswa dapat memahami dan menerapkan "Academic listening" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 902,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Academic listening')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Academic listening');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Discussion and debate', 'Siswa dapat memahami dan menerapkan "Discussion and debate" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 903,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Discussion and debate')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Discussion and debate');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'News items and media texts', 'Siswa dapat memahami dan menerapkan "News items and media texts" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 904,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'News items and media texts')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'News items and media texts');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Analytical writing', 'Siswa dapat memahami dan menerapkan "Analytical writing" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 905,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Analytical writing')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Analytical writing');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Public speaking', 'Siswa dapat memahami dan menerapkan "Public speaking" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 906,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Public speaking')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Public speaking');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Reading advanced texts', 'Siswa dapat memahami dan menerapkan "Reading advanced texts" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 907,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Reading advanced texts')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Reading advanced texts');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Academic essay writing', 'Siswa dapat memahami dan menerapkan "Academic essay writing" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 908,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Academic essay writing')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Academic essay writing');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Literature and culture', 'Siswa dapat memahami dan menerapkan "Literature and culture" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 909,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Literature and culture')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Literature and culture');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Critical reading', 'Siswa dapat memahami dan menerapkan "Critical reading" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 910,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Critical reading')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Critical reading');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Presentations', 'Siswa dapat memahami dan menerapkan "Presentations" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 911,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Presentations')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Presentations');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Research summary writing', 'Siswa dapat memahami dan menerapkan "Research summary writing" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 912,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Research summary writing')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Research summary writing');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Advanced grammar in use', 'Siswa dapat memahami dan menerapkan "Advanced grammar in use" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 913,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Advanced grammar in use')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Advanced grammar in use');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Listening and speaking practice', 'Siswa dapat memahami dan menerapkan "Listening and speaking practice" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 914,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Listening and speaking practice')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Listening and speaking practice');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Bahasa Inggris Tingkat Lanjut sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 915,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Arab';
  if v_subj is null then raise exception 'Mapel Bahasa Arab tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan diri dan keluarga (taaruf)', 'Siswa dapat memahami dan menerapkan "Perkenalan diri dan keluarga (taaruf)" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1000,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan diri dan keluarga (taaruf)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perkenalan diri dan keluarga (taaruf)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kegiatan sehari-hari (al-yaumiyyah)', 'Siswa dapat memahami dan menerapkan "Kegiatan sehari-hari (al-yaumiyyah)" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1001,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kegiatan sehari-hari (al-yaumiyyah)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kegiatan sehari-hari (al-yaumiyyah)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar', 'Siswa dapat memahami dan menerapkan "Kosakata dan tata bahasa dasar" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1002,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kosakata dan tata bahasa dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana', 'Siswa dapat memahami dan menerapkan "Menyimak dan berbicara sederhana" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1003,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Menyimak dan berbicara sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan lingkungan (al-madrasah)', 'Siswa dapat memahami dan menerapkan "Sekolah dan lingkungan (al-madrasah)" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1004,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan lingkungan (al-madrasah)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sekolah dan lingkungan (al-madrasah)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Hobi dan rumah (al-hiwayah, al-bait)', 'Siswa dapat memahami dan menerapkan "Hobi dan rumah (al-hiwayah, al-bait)" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1005,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Hobi dan rumah (al-hiwayah, al-bait)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Hobi dan rumah (al-hiwayah, al-bait)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek', 'Siswa dapat memahami dan menerapkan "Membaca teks pendek" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1006,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Membaca teks pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana', 'Siswa dapat memahami dan menerapkan "Menulis kalimat dan paragraf sederhana" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1007,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Menulis kalimat dan paragraf sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas', 'Siswa dapat memahami dan menerapkan "Hobi dan rutinitas" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1008,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hobi dan rutinitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi', 'Siswa dapat memahami dan menerapkan "Perjalanan dan transportasi" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1009,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perjalanan dan transportasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif', 'Siswa dapat memahami dan menerapkan "Teks naratif dan deskriptif" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1010,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks naratif dan deskriptif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari', 'Siswa dapat memahami dan menerapkan "Percakapan sehari-hari" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1011,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Percakapan sehari-hari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa', 'Siswa dapat memahami dan menerapkan "Budaya dan kehidupan negara pengguna bahasa" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1012,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Budaya dan kehidupan negara pengguna bahasa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)', 'Siswa dapat memahami dan menerapkan "Teks fungsional (pesan, surat, pengumuman)" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1013,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks fungsional (pesan, surat, pengumuman)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana', 'Siswa dapat memahami dan menerapkan "Presentasi sederhana" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1014,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Presentasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Bahasa Arab sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1015,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Jerman';
  if v_subj is null then raise exception 'Mapel Bahasa Jerman tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan dan salam (Vorstellung)', 'Siswa dapat memahami dan menerapkan "Perkenalan dan salam (Vorstellung)" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1100,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan dan salam (Vorstellung)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perkenalan dan salam (Vorstellung)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan teman (Familie und Freunde)', 'Siswa dapat memahami dan menerapkan "Keluarga dan teman (Familie und Freunde)" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1101,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan teman (Familie und Freunde)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Keluarga dan teman (Familie und Freunde)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar', 'Siswa dapat memahami dan menerapkan "Kosakata dan tata bahasa dasar" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1102,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kosakata dan tata bahasa dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana', 'Siswa dapat memahami dan menerapkan "Menyimak dan berbicara sederhana" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1103,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Menyimak dan berbicara sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan jadwal (Schule)', 'Siswa dapat memahami dan menerapkan "Sekolah dan jadwal (Schule)" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1104,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan jadwal (Schule)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sekolah dan jadwal (Schule)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Makanan dan belanja (Essen und Einkaufen)', 'Siswa dapat memahami dan menerapkan "Makanan dan belanja (Essen und Einkaufen)" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1105,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Makanan dan belanja (Essen und Einkaufen)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Makanan dan belanja (Essen und Einkaufen)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek', 'Siswa dapat memahami dan menerapkan "Membaca teks pendek" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1106,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Membaca teks pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana', 'Siswa dapat memahami dan menerapkan "Menulis kalimat dan paragraf sederhana" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1107,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Menulis kalimat dan paragraf sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas', 'Siswa dapat memahami dan menerapkan "Hobi dan rutinitas" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1108,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hobi dan rutinitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi', 'Siswa dapat memahami dan menerapkan "Perjalanan dan transportasi" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1109,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perjalanan dan transportasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif', 'Siswa dapat memahami dan menerapkan "Teks naratif dan deskriptif" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1110,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks naratif dan deskriptif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari', 'Siswa dapat memahami dan menerapkan "Percakapan sehari-hari" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1111,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Percakapan sehari-hari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa', 'Siswa dapat memahami dan menerapkan "Budaya dan kehidupan negara pengguna bahasa" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1112,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Budaya dan kehidupan negara pengguna bahasa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)', 'Siswa dapat memahami dan menerapkan "Teks fungsional (pesan, surat, pengumuman)" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1113,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks fungsional (pesan, surat, pengumuman)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana', 'Siswa dapat memahami dan menerapkan "Presentasi sederhana" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1114,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Presentasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Bahasa Jerman sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1115,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Jepang';
  if v_subj is null then raise exception 'Mapel Bahasa Jepang tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan diri (jikoshokai)', 'Siswa dapat memahami dan menerapkan "Perkenalan diri (jikoshokai)" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1200,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan diri (jikoshokai)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perkenalan diri (jikoshokai)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan kegiatan harian', 'Siswa dapat memahami dan menerapkan "Keluarga dan kegiatan harian" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1201,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan kegiatan harian')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Keluarga dan kegiatan harian');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar', 'Siswa dapat memahami dan menerapkan "Kosakata dan tata bahasa dasar" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1202,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kosakata dan tata bahasa dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana', 'Siswa dapat memahami dan menerapkan "Menyimak dan berbicara sederhana" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1203,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Menyimak dan berbicara sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan benda di sekitar', 'Siswa dapat memahami dan menerapkan "Sekolah dan benda di sekitar" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1204,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan benda di sekitar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sekolah dan benda di sekitar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Belanja dan makanan', 'Siswa dapat memahami dan menerapkan "Belanja dan makanan" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1205,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Belanja dan makanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Belanja dan makanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek', 'Siswa dapat memahami dan menerapkan "Membaca teks pendek" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1206,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Membaca teks pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana', 'Siswa dapat memahami dan menerapkan "Menulis kalimat dan paragraf sederhana" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1207,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Menulis kalimat dan paragraf sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas', 'Siswa dapat memahami dan menerapkan "Hobi dan rutinitas" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1208,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hobi dan rutinitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi', 'Siswa dapat memahami dan menerapkan "Perjalanan dan transportasi" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1209,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perjalanan dan transportasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif', 'Siswa dapat memahami dan menerapkan "Teks naratif dan deskriptif" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1210,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks naratif dan deskriptif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari', 'Siswa dapat memahami dan menerapkan "Percakapan sehari-hari" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1211,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Percakapan sehari-hari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa', 'Siswa dapat memahami dan menerapkan "Budaya dan kehidupan negara pengguna bahasa" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1212,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Budaya dan kehidupan negara pengguna bahasa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)', 'Siswa dapat memahami dan menerapkan "Teks fungsional (pesan, surat, pengumuman)" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1213,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks fungsional (pesan, surat, pengumuman)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana', 'Siswa dapat memahami dan menerapkan "Presentasi sederhana" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1214,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Presentasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Bahasa Jepang sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1215,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Korea';
  if v_subj is null then raise exception 'Mapel Bahasa Korea tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan diri (jaegi sogae)', 'Siswa dapat memahami dan menerapkan "Perkenalan diri (jaegi sogae)" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1300,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan diri (jaegi sogae)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perkenalan diri (jaegi sogae)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan kegiatan harian', 'Siswa dapat memahami dan menerapkan "Keluarga dan kegiatan harian" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1301,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan kegiatan harian')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Keluarga dan kegiatan harian');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar', 'Siswa dapat memahami dan menerapkan "Kosakata dan tata bahasa dasar" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1302,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kosakata dan tata bahasa dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana', 'Siswa dapat memahami dan menerapkan "Menyimak dan berbicara sederhana" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1303,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Menyimak dan berbicara sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan tempat', 'Siswa dapat memahami dan menerapkan "Sekolah dan tempat" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1304,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan tempat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sekolah dan tempat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Belanja dan makanan', 'Siswa dapat memahami dan menerapkan "Belanja dan makanan" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1305,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Belanja dan makanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Belanja dan makanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek', 'Siswa dapat memahami dan menerapkan "Membaca teks pendek" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1306,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Membaca teks pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana', 'Siswa dapat memahami dan menerapkan "Menulis kalimat dan paragraf sederhana" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1307,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Menulis kalimat dan paragraf sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas', 'Siswa dapat memahami dan menerapkan "Hobi dan rutinitas" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1308,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hobi dan rutinitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi', 'Siswa dapat memahami dan menerapkan "Perjalanan dan transportasi" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1309,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perjalanan dan transportasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif', 'Siswa dapat memahami dan menerapkan "Teks naratif dan deskriptif" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1310,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks naratif dan deskriptif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari', 'Siswa dapat memahami dan menerapkan "Percakapan sehari-hari" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1311,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Percakapan sehari-hari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa', 'Siswa dapat memahami dan menerapkan "Budaya dan kehidupan negara pengguna bahasa" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1312,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Budaya dan kehidupan negara pengguna bahasa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)', 'Siswa dapat memahami dan menerapkan "Teks fungsional (pesan, surat, pengumuman)" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1313,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks fungsional (pesan, surat, pengumuman)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana', 'Siswa dapat memahami dan menerapkan "Presentasi sederhana" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1314,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Presentasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Bahasa Korea sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1315,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Mandarin';
  if v_subj is null then raise exception 'Mapel Bahasa Mandarin tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan diri (zìwǒ jièshào)', 'Siswa dapat memahami dan menerapkan "Perkenalan diri (zìwǒ jièshào)" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1400,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan diri (zìwǒ jièshào)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perkenalan diri (zìwǒ jièshào)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan kegiatan harian', 'Siswa dapat memahami dan menerapkan "Keluarga dan kegiatan harian" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1401,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan kegiatan harian')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Keluarga dan kegiatan harian');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar', 'Siswa dapat memahami dan menerapkan "Kosakata dan tata bahasa dasar" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1402,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kosakata dan tata bahasa dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana', 'Siswa dapat memahami dan menerapkan "Menyimak dan berbicara sederhana" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1403,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Menyimak dan berbicara sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan tempat', 'Siswa dapat memahami dan menerapkan "Sekolah dan tempat" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1404,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan tempat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sekolah dan tempat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Belanja dan makanan', 'Siswa dapat memahami dan menerapkan "Belanja dan makanan" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1405,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Belanja dan makanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Belanja dan makanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek', 'Siswa dapat memahami dan menerapkan "Membaca teks pendek" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1406,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Membaca teks pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana', 'Siswa dapat memahami dan menerapkan "Menulis kalimat dan paragraf sederhana" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1407,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Menulis kalimat dan paragraf sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas', 'Siswa dapat memahami dan menerapkan "Hobi dan rutinitas" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1408,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hobi dan rutinitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi', 'Siswa dapat memahami dan menerapkan "Perjalanan dan transportasi" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1409,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perjalanan dan transportasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif', 'Siswa dapat memahami dan menerapkan "Teks naratif dan deskriptif" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1410,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks naratif dan deskriptif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari', 'Siswa dapat memahami dan menerapkan "Percakapan sehari-hari" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1411,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Percakapan sehari-hari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa', 'Siswa dapat memahami dan menerapkan "Budaya dan kehidupan negara pengguna bahasa" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1412,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Budaya dan kehidupan negara pengguna bahasa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)', 'Siswa dapat memahami dan menerapkan "Teks fungsional (pesan, surat, pengumuman)" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1413,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks fungsional (pesan, surat, pengumuman)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana', 'Siswa dapat memahami dan menerapkan "Presentasi sederhana" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1414,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Presentasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Bahasa Mandarin sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1415,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Prancis';
  if v_subj is null then raise exception 'Mapel Bahasa Prancis tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan dan salam (se présenter)', 'Siswa dapat memahami dan menerapkan "Perkenalan dan salam (se présenter)" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Perkenalan dan salam (se présenter)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perkenalan dan salam (se présenter)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan kegiatan harian', 'Siswa dapat memahami dan menerapkan "Keluarga dan kegiatan harian" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keluarga dan kegiatan harian')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Keluarga dan kegiatan harian');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar', 'Siswa dapat memahami dan menerapkan "Kosakata dan tata bahasa dasar" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kosakata dan tata bahasa dasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kosakata dan tata bahasa dasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana', 'Siswa dapat memahami dan menerapkan "Menyimak dan berbicara sederhana" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Menyimak dan berbicara sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Menyimak dan berbicara sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan tempat', 'Siswa dapat memahami dan menerapkan "Sekolah dan tempat" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sekolah dan tempat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sekolah dan tempat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Belanja dan makanan', 'Siswa dapat memahami dan menerapkan "Belanja dan makanan" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1505,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Belanja dan makanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Belanja dan makanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek', 'Siswa dapat memahami dan menerapkan "Membaca teks pendek" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1506,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Membaca teks pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Membaca teks pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana', 'Siswa dapat memahami dan menerapkan "Menulis kalimat dan paragraf sederhana" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1507,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Menulis kalimat dan paragraf sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Menulis kalimat dan paragraf sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas', 'Siswa dapat memahami dan menerapkan "Hobi dan rutinitas" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1508,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hobi dan rutinitas')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hobi dan rutinitas');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi', 'Siswa dapat memahami dan menerapkan "Perjalanan dan transportasi" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1509,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Perjalanan dan transportasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Perjalanan dan transportasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif', 'Siswa dapat memahami dan menerapkan "Teks naratif dan deskriptif" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1510,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Teks naratif dan deskriptif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks naratif dan deskriptif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari', 'Siswa dapat memahami dan menerapkan "Percakapan sehari-hari" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1511,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Percakapan sehari-hari')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Percakapan sehari-hari');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa', 'Siswa dapat memahami dan menerapkan "Budaya dan kehidupan negara pengguna bahasa" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1512,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Budaya dan kehidupan negara pengguna bahasa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Budaya dan kehidupan negara pengguna bahasa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)', 'Siswa dapat memahami dan menerapkan "Teks fungsional (pesan, surat, pengumuman)" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1513,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Teks fungsional (pesan, surat, pengumuman)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks fungsional (pesan, surat, pengumuman)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana', 'Siswa dapat memahami dan menerapkan "Presentasi sederhana" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1514,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Presentasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Presentasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK', 'Siswa dapat memahami dan menerapkan "Persiapan TKA/UTBK" pada mata pelajaran Bahasa Prancis sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.', 1515,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Persiapan TKA/UTBK')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Persiapan TKA/UTBK');
end $$;
