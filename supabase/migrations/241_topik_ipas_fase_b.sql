-- ============================================================
-- Topik IPAS Fase B (Kelas 3-4), dari Usulan ATP + CP resmi 046/H/KR/2025 (9 Des 2026)
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang. Usulan Tera, bukan ATP resmi.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'IPAS';
  if v_subj is null then raise exception 'Mapel IPAS tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Makhluk Hidup', 'Makhluk Hidup dan Lingkungannya', 'Siswa dapat menjelaskan bentuk dan fungsi pancaindra serta menganalisis hubungan makhluk hidup dengan lingkungan tempat hidupnya.', 100,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Makhluk Hidup', 'Makhluk Hidup dan Lingkungannya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Makhluk Hidup' and t.topic = 'Makhluk Hidup dan Lingkungannya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Materi dan Perubahannya', 'Wujud Benda dan Perubahannya', 'Siswa dapat membedakan wujud padat, cair, dan gas serta menyimpulkan proses perubahan wujud zat dalam kehidupan sehari-hari.', 101,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Materi dan Perubahannya', 'Wujud Benda dan Perubahannya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Materi dan Perubahannya' and t.topic = 'Wujud Benda dan Perubahannya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Materi dan Perubahannya', 'Panas dan Perubahan Wujud', 'Siswa dapat menjelaskan pengaruh panas terhadap perubahan wujud benda melalui pengamatan sederhana dan mencatat hasilnya.', 102,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Materi dan Perubahannya', 'Panas dan Perubahan Wujud')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Materi dan Perubahannya' and t.topic = 'Panas dan Perubahan Wujud');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Bumi dan Antariksa', 'Bumi dan Benda Langit Sederhana', 'Siswa dapat menjelaskan benda-benda langit yang tampak dari bumi serta kenampakan siang dan malam.', 103,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Bumi dan Antariksa', 'Bumi dan Benda Langit Sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Bumi dan Antariksa' and t.topic = 'Bumi dan Benda Langit Sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Gaya dan Energi', 'Gaya dan Gerak Sederhana', 'Siswa dapat membedakan jenis gaya (tarik, dorong) dan pengaruhnya terhadap arah, gerak, dan bentuk benda.', 104,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Gaya dan Energi', 'Gaya dan Gerak Sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Gaya dan Energi' and t.topic = 'Gaya dan Gerak Sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Gaya dan Energi', 'Sumber Energi di Sekitar Kita', 'Siswa dapat menjelaskan sumber dan bentuk energi serta perubahan bentuk energi dalam kehidupan sehari-hari.', 105,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Gaya dan Energi', 'Sumber Energi di Sekitar Kita')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Gaya dan Energi' and t.topic = 'Sumber Energi di Sekitar Kita');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Masyarakat dan Budaya', 'Keragaman Budaya di Lingkungan Sekitar', 'Siswa dapat mengklasifikasikan ragam budaya di lingkungan tempat tinggal dan menjelaskan upaya melestarikannya.', 106,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Masyarakat dan Budaya', 'Keragaman Budaya di Lingkungan Sekitar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Masyarakat dan Budaya' and t.topic = 'Keragaman Budaya di Lingkungan Sekitar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Masyarakat dan Ekonomi', 'Kebutuhan Hidup Manusia', 'Siswa dapat menjelaskan nilai mata uang dan fungsinya serta membedakan kebutuhan dan keinginan dalam mengelola uang secara bijak.', 107,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Masyarakat dan Ekonomi', 'Kebutuhan Hidup Manusia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Masyarakat dan Ekonomi' and t.topic = 'Kebutuhan Hidup Manusia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Makhluk Hidup', 'Bagian Tumbuhan dan Fungsinya', 'Siswa dapat menjelaskan bagian tumbuhan beserta fungsinya dan menganalisis siklus hidup tumbuhan.', 108,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Makhluk Hidup', 'Bagian Tumbuhan dan Fungsinya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Makhluk Hidup' and t.topic = 'Bagian Tumbuhan dan Fungsinya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Makhluk Hidup', 'Hewan dan Habitatnya', 'Siswa dapat menganalisis siklus hidup hewan, kaitannya dengan habitat, serta upaya pelestarian makhluk hidup.', 109,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Makhluk Hidup', 'Hewan dan Habitatnya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Makhluk Hidup' and t.topic = 'Hewan dan Habitatnya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Gaya dan Energi', 'Gaya dan Pengaruhnya pada Benda', 'Siswa dapat membedakan jenis gaya (gravitasi, gesek, magnet, otot) dan pengaruhnya terhadap arah, gerak, dan bentuk benda.', 110,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Gaya dan Energi', 'Gaya dan Pengaruhnya pada Benda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Gaya dan Energi' and t.topic = 'Gaya dan Pengaruhnya pada Benda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Cahaya dan Bunyi', 'Cahaya dan Bunyi di Sekitar Kita', 'Siswa dapat menjelaskan sumber, sifat cahaya, dan bunyi dalam kehidupan sehari-hari.', 111,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Cahaya dan Bunyi', 'Cahaya dan Bunyi di Sekitar Kita')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Cahaya dan Bunyi' and t.topic = 'Cahaya dan Bunyi di Sekitar Kita');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Materi dan Perubahannya', 'Perubahan Wujud Benda', 'Siswa dapat menyimpulkan proses perubahan wujud zat (mencair, membeku, menguap, mengembun, menyublim) dari hasil percobaan sederhana.', 112,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Materi dan Perubahannya', 'Perubahan Wujud Benda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Materi dan Perubahannya' and t.topic = 'Perubahan Wujud Benda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Gaya dan Energi', 'Sumber dan Perubahan Energi', 'Siswa dapat menjelaskan sumber energi, bentuk energi, dan perubahannya, serta upaya menghemat energi.', 113,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Gaya dan Energi', 'Sumber dan Perubahan Energi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Gaya dan Energi' and t.topic = 'Sumber dan Perubahan Energi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Bumi dan Wilayah', 'Kenampakan Alam dan Peta', 'Siswa dapat mengenali letak kabupaten/kota dan provinsi dengan peta serta mengklasifikasikan ragam bentang alam dan kaitannya dengan profesi masyarakat.', 114,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Bumi dan Wilayah', 'Kenampakan Alam dan Peta')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Bumi dan Wilayah' and t.topic = 'Kenampakan Alam dan Peta');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Masyarakat dan Ekonomi', 'Kegiatan Ekonomi Masyarakat', 'Siswa dapat menjelaskan peran dan interaksi sosial serta kegiatan ekonomi masyarakat di sekitar tempat tinggal dan sekolah.', 115,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Masyarakat dan Ekonomi', 'Kegiatan Ekonomi Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Masyarakat dan Ekonomi' and t.topic = 'Kegiatan Ekonomi Masyarakat');
end $$;
