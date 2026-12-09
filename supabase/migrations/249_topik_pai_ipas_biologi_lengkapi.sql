-- ============================================================
-- Melengkapi kurikulum: Pendidikan Agama Islam kelas 1-12, IPAS kelas 5.2-6, Biologi 10.1 dan 12.1, 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Pendidikan Agama Islam';
  if v_subj is null then raise exception 'Mapel Pendidikan Agama Islam tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Mengenal huruf hijaiah berharakat', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 400,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Mengenal huruf hijaiah berharakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Mengenal huruf hijaiah berharakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Mengenal rukun iman dan iman kepada Allah Swt.', 'Memahami Akidah sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 401,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Mengenal rukun iman dan iman kepada Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Mengenal rukun iman dan iman kepada Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Akhlak terpuji kepada Allah Swt. dan diri sendiri', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 402,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Akhlak terpuji kepada Allah Swt. dan diri sendiri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Akhlak terpuji kepada Allah Swt. dan diri sendiri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Rukun Islam, syahadatain, dan bersuci', 'Memahami Fikih sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 403,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Rukun Islam, syahadatain, dan bersuci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Rukun Islam, syahadatain, dan bersuci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Kisah nabi dan rasul', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 404,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Kisah nabi dan rasul')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Kisah nabi dan rasul');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Membaca huruf hijaiah bersambung dan Surah al-Fatihah', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 405,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Membaca huruf hijaiah bersambung dan Surah al-Fatihah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Membaca huruf hijaiah bersambung dan Surah al-Fatihah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Asmaulhusna dan iman kepada malaikat', 'Memahami Akidah sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 406,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Asmaulhusna dan iman kepada malaikat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Asmaulhusna dan iman kepada malaikat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Adab sehari-hari: berdoa dan memuji Allah Swt.', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 407,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Adab sehari-hari: berdoa dan memuji Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Adab sehari-hari: berdoa dan memuji Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Salat fardu, azan, ikamah, zikir, dan doa', 'Memahami Fikih sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 408,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Salat fardu, azan, ikamah, zikir, dan doa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Salat fardu, azan, ikamah, zikir, dan doa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Kisah Nabi Adam a.s. dan nabi lainnya', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 409,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Kisah Nabi Adam a.s. dan nabi lainnya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Kisah Nabi Adam a.s. dan nabi lainnya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Surah pendek: an-Nas dan al-Falaq', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 410,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Surah pendek: an-Nas dan al-Falaq')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Surah pendek: an-Nas dan al-Falaq');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Mengenal asmaulhusna: ar-Rahman dan ar-Rahim', 'Memahami Akidah sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 411,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Mengenal asmaulhusna: ar-Rahman dan ar-Rahim')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Mengenal asmaulhusna: ar-Rahman dan ar-Rahim');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Akhlak kepada orang tua dan keluarga', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 412,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Akhlak kepada orang tua dan keluarga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Akhlak kepada orang tua dan keluarga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Tata cara wudu dan tayamum', 'Memahami Fikih sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 413,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Tata cara wudu dan tayamum')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Tata cara wudu dan tayamum');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Kisah Nabi Muhammad saw. dan kejujuran', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 414,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Kisah Nabi Muhammad saw. dan kejujuran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Kisah Nabi Muhammad saw. dan kejujuran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Surah pendek: al-Ikhlas dan al-Kafirun', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 415,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Surah pendek: al-Ikhlas dan al-Kafirun')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Surah pendek: al-Ikhlas dan al-Kafirun');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Iman kepada rasul Allah Swt.', 'Memahami Akidah sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 416,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Iman kepada rasul Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Iman kepada rasul Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Akhlak kepada teman dan guru', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 417,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Akhlak kepada teman dan guru')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Akhlak kepada teman dan guru');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Salat berjamaah dan salat sunah', 'Memahami Fikih sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 418,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Salat berjamaah dan salat sunah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Salat berjamaah dan salat sunah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Kisah Nabi Ibrahim a.s. dan Nabi Ismail a.s.', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase A Pendidikan Agama Islam dan Budi Pekerti.', 419,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Kisah Nabi Ibrahim a.s. dan Nabi Ismail a.s.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Kisah Nabi Ibrahim a.s. dan Nabi Ismail a.s.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Surah al-Asr dan hadis tentang menjaga kebersihan', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 420,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Surah al-Asr dan hadis tentang menjaga kebersihan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Surah al-Asr dan hadis tentang menjaga kebersihan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Sifat-sifat Allah Swt. dan asmaulhusna', 'Memahami Akidah sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 421,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Sifat-sifat Allah Swt. dan asmaulhusna')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Sifat-sifat Allah Swt. dan asmaulhusna');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Akhlak: berbaik sangka kepada Allah Swt.', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 422,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Akhlak: berbaik sangka kepada Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Akhlak: berbaik sangka kepada Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Puasa dan keutamaannya', 'Memahami Fikih sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 423,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Puasa dan keutamaannya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Puasa dan keutamaannya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Nabi Muhammad saw. sebelum menjadi rasul', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 424,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Nabi Muhammad saw. sebelum menjadi rasul')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Nabi Muhammad saw. sebelum menjadi rasul');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Ayat dan hadis tentang kewajiban salat', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 425,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Ayat dan hadis tentang kewajiban salat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Ayat dan hadis tentang kewajiban salat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Iman kepada kitab-kitab Allah Swt.', 'Memahami Akidah sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 426,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Iman kepada kitab-kitab Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Iman kepada kitab-kitab Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Akhlak kepada orang tua dan keluarga', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 427,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Akhlak kepada orang tua dan keluarga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Akhlak kepada orang tua dan keluarga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Salat Jumat dan salat sunah', 'Memahami Fikih sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 428,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Salat Jumat dan salat sunah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Salat Jumat dan salat sunah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Nabi Muhammad saw. menerima wahyu pertama', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 429,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Nabi Muhammad saw. menerima wahyu pertama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Nabi Muhammad saw. menerima wahyu pertama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Surah pendek: at-Takasur dan al-Humazah', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 430,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Surah pendek: at-Takasur dan al-Humazah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Surah pendek: at-Takasur dan al-Humazah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Iman kepada rasul-rasul Allah Swt.', 'Memahami Akidah sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 431,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Iman kepada rasul-rasul Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Iman kepada rasul-rasul Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Akhlak: berbaik sangka dan jujur', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 432,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Akhlak: berbaik sangka dan jujur')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Akhlak: berbaik sangka dan jujur');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Balig dan tanggung jawab (taklif)', 'Memahami Fikih sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 433,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Balig dan tanggung jawab (taklif)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Balig dan tanggung jawab (taklif)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Dakwah Nabi Muhammad saw. periode Makkah', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 434,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Dakwah Nabi Muhammad saw. periode Makkah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Dakwah Nabi Muhammad saw. periode Makkah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Ayat dan hadis tentang menjaga kebersihan dan kesehatan', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 435,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Ayat dan hadis tentang menjaga kebersihan dan kesehatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Ayat dan hadis tentang menjaga kebersihan dan kesehatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Asmaulhusna dan sifat-sifat Allah Swt.', 'Memahami Akidah sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 436,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Asmaulhusna dan sifat-sifat Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Asmaulhusna dan sifat-sifat Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Akhlak terhadap lingkungan', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 437,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Akhlak terhadap lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Akhlak terhadap lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Salat jamak dan salat qasar', 'Memahami Fikih sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 438,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Salat jamak dan salat qasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Salat jamak dan salat qasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Hijrah Nabi Muhammad saw.', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase B Pendidikan Agama Islam dan Budi Pekerti.', 439,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Hijrah Nabi Muhammad saw.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Hijrah Nabi Muhammad saw.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Surah pendek dan hadis tentang keragaman', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 440,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Surah pendek dan hadis tentang keragaman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Surah pendek dan hadis tentang keragaman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Iman kepada hari akhir', 'Memahami Akidah sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 441,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Iman kepada hari akhir')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Iman kepada hari akhir');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Akhlak: berdoa dan bertawakal kepada Allah Swt.', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 442,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Akhlak: berdoa dan bertawakal kepada Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Akhlak: berdoa dan bertawakal kepada Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Puasa sunah dan zakat', 'Memahami Fikih sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 443,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Puasa sunah dan zakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Puasa sunah dan zakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Nabi Muhammad saw. di Madinah', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 444,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Nabi Muhammad saw. di Madinah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Nabi Muhammad saw. di Madinah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Ayat dan hadis tentang toleransi', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 445,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Ayat dan hadis tentang toleransi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Ayat dan hadis tentang toleransi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Qada dan qadar', 'Memahami Akidah sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 446,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Qada dan qadar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Qada dan qadar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Akhlak terhadap teman dan tetangga', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 447,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Akhlak terhadap teman dan tetangga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Akhlak terhadap teman dan tetangga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Infak, sedekah, dan hadiah', 'Memahami Fikih sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 448,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Infak, sedekah, dan hadiah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Infak, sedekah, dan hadiah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Khulafaurasyidin', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 449,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Khulafaurasyidin')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Khulafaurasyidin');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Surah pendek dan hadis tentang persatuan', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 450,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Surah pendek dan hadis tentang persatuan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Surah pendek dan hadis tentang persatuan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Asmaulhusna lanjutan dan iman kepada qadar', 'Memahami Akidah sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 451,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Asmaulhusna lanjutan dan iman kepada qadar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Asmaulhusna lanjutan dan iman kepada qadar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Akhlak terhadap lingkungan sekitar', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 452,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Akhlak terhadap lingkungan sekitar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Akhlak terhadap lingkungan sekitar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Makanan dan minuman halal dan haram', 'Memahami Fikih sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 453,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Makanan dan minuman halal dan haram')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Makanan dan minuman halal dan haram');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Abu Bakar as-Siddiq dan Umar bin Khattab', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 454,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Abu Bakar as-Siddiq dan Umar bin Khattab')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Abu Bakar as-Siddiq dan Umar bin Khattab');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Ayat dan hadis tentang tolong-menolong', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 455,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Ayat dan hadis tentang tolong-menolong')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Ayat dan hadis tentang tolong-menolong');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Iman kepada hari akhir dan kematian', 'Memahami Akidah sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 456,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Iman kepada hari akhir dan kematian')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Iman kepada hari akhir dan kematian');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Akhlak: menyayangi sesama makhluk', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 457,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Akhlak: menyayangi sesama makhluk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Akhlak: menyayangi sesama makhluk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Zakat fitrah dan kurban', 'Memahami Fikih sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 458,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Zakat fitrah dan kurban')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Zakat fitrah dan kurban');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Utsman bin Affan dan Ali bin Abi Thalib', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase C Pendidikan Agama Islam dan Budi Pekerti.', 459,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Utsman bin Affan dan Ali bin Abi Thalib')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Utsman bin Affan dan Ali bin Abi Thalib');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Ayat dan hadis tentang iman dan takwa', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 460,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Ayat dan hadis tentang iman dan takwa')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Ayat dan hadis tentang iman dan takwa');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Rukun iman dan peneguh iman', 'Memahami Akidah sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 461,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Rukun iman dan peneguh iman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Rukun iman dan peneguh iman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Ikhlas dan bersyukur kepada Allah Swt.', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 462,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Ikhlas dan bersyukur kepada Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Ikhlas dan bersyukur kepada Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sujud dan ketentuan salat', 'Memahami Fikih sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 463,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sujud dan ketentuan salat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sujud dan ketentuan salat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Bani Umayyah', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 464,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Bani Umayyah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Bani Umayyah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Ayat dan hadis tentang toleransi', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 465,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Ayat dan hadis tentang toleransi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Ayat dan hadis tentang toleransi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Iman kepada malaikat dan kitab Allah Swt.', 'Memahami Akidah sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 466,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Iman kepada malaikat dan kitab Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Iman kepada malaikat dan kitab Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Cinta rasul dan husnuzan', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 467,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Cinta rasul dan husnuzan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Cinta rasul dan husnuzan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Salat jenazah dan kewajiban terhadap jenazah', 'Memahami Fikih sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 468,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Salat jenazah dan kewajiban terhadap jenazah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Salat jenazah dan kewajiban terhadap jenazah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Bani Abbasiyah', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 469,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Bani Abbasiyah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Bani Abbasiyah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Ayat dan hadis tentang cinta tanah air', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 470,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Ayat dan hadis tentang cinta tanah air')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Ayat dan hadis tentang cinta tanah air');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Iman kepada rasul Allah Swt.', 'Memahami Akidah sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 471,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Iman kepada rasul Allah Swt.')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Iman kepada rasul Allah Swt.');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Kasih sayang kepada sesama', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 472,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Kasih sayang kepada sesama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kasih sayang kepada sesama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Haji dan umrah', 'Memahami Fikih sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 473,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Haji dan umrah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Haji dan umrah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Peradaban Fatimiyah dan Andalusia', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 474,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Peradaban Fatimiyah dan Andalusia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Peradaban Fatimiyah dan Andalusia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Ayat dan hadis tentang menuntut ilmu', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 475,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Ayat dan hadis tentang menuntut ilmu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Ayat dan hadis tentang menuntut ilmu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Iman kepada hari akhir', 'Memahami Akidah sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 476,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Iman kepada hari akhir')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Iman kepada hari akhir');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Lingkungan dan akhlak terhadap lingkungan', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 477,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Lingkungan dan akhlak terhadap lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Lingkungan dan akhlak terhadap lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Penyembelihan hewan, kurban, dan akikah', 'Memahami Fikih sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 478,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Penyembelihan hewan, kurban, dan akikah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Penyembelihan hewan, kurban, dan akikah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Turki Usmani', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 479,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Turki Usmani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Turki Usmani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Ayat dan hadis tentang kerja keras dan tanggung jawab', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 480,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Ayat dan hadis tentang kerja keras dan tanggung jawab')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Ayat dan hadis tentang kerja keras dan tanggung jawab');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Iman kepada qada dan qadar', 'Memahami Akidah sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 481,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Iman kepada qada dan qadar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Iman kepada qada dan qadar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Husnuzan dan menghindari sifat tercela', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 482,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Husnuzan dan menghindari sifat tercela')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Husnuzan dan menghindari sifat tercela');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Ketentuan zakat dan wakaf', 'Memahami Fikih sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 483,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Ketentuan zakat dan wakaf')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Ketentuan zakat dan wakaf');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Peradaban Syafawi dan Mughal', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 484,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Peradaban Syafawi dan Mughal')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Peradaban Syafawi dan Mughal');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Ayat dan hadis tentang persatuan', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 485,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Ayat dan hadis tentang persatuan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Ayat dan hadis tentang persatuan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Meneguhkan iman dalam kehidupan', 'Memahami Akidah sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 486,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Meneguhkan iman dalam kehidupan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Meneguhkan iman dalam kehidupan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Adab bermedia dan bermasyarakat', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 487,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Adab bermedia dan bermasyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Adab bermedia dan bermasyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Muamalah dan ekonomi dasar dalam Islam', 'Memahami Fikih sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 488,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Muamalah dan ekonomi dasar dalam Islam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Muamalah dan ekonomi dasar dalam Islam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Penyebaran Islam di Nusantara', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase D Pendidikan Agama Islam dan Budi Pekerti.', 489,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Penyebaran Islam di Nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Penyebaran Islam di Nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Ayat dan hadis tentang berlomba dalam kebaikan', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 490,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Ayat dan hadis tentang berlomba dalam kebaikan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Ayat dan hadis tentang berlomba dalam kebaikan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Cabang-cabang iman (syuabul iman)', 'Memahami Akidah sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 491,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Cabang-cabang iman (syuabul iman)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Cabang-cabang iman (syuabul iman)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Menghindari penyakit hati', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 492,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Menghindari penyakit hati')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Menghindari penyakit hati');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sumber hukum Islam', 'Memahami Fikih sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 493,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sumber hukum Islam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Sumber hukum Islam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Peran ulama dalam penyebaran Islam di Indonesia', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 494,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Peran ulama dalam penyebaran Islam di Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Peran ulama dalam penyebaran Islam di Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Ayat dan hadis tentang larangan perundungan dan menjaga lisan', 'Memahami Al-Qur’an Hadis sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 495,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Ayat dan hadis tentang larangan perundungan dan menjaga lisan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Ayat dan hadis tentang larangan perundungan dan menjaga lisan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Iman dan amal saleh', 'Memahami Akidah sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 496,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Iman dan amal saleh')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Iman dan amal saleh');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Akhlak mahmudah dan mazmumah', 'Memahami Akhlak sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 497,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Akhlak mahmudah dan mazmumah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Akhlak mahmudah dan mazmumah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Lima prinsip dasar hukum Islam (al-kulliyat al-khams)', 'Memahami Fikih sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 498,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Lima prinsip dasar hukum Islam (al-kulliyat al-khams)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Lima prinsip dasar hukum Islam (al-kulliyat al-khams)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Ekonomi syariah dan wakaf', 'Memahami Sejarah Peradaban Islam sesuai Capaian Pembelajaran Fase E Pendidikan Agama Islam dan Budi Pekerti.', 499,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Ekonomi syariah dan wakaf')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Ekonomi syariah dan wakaf');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Ayat dan hadis tentang demokrasi dan musyawarah', 'Memahami ayat Al-Qur’an dan hadis tentang nilai-nilai kehidupan bermasyarakat dan berbangsa.', 500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Ayat dan hadis tentang demokrasi dan musyawarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Ayat dan hadis tentang demokrasi dan musyawarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Iman dan toleransi antarumat beragama', 'Memahami iman dan penerapannya dalam kehidupan sehari-hari, termasuk moderasi beragama.', 501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Iman dan toleransi antarumat beragama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Iman dan toleransi antarumat beragama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Akhlak bermasyarakat dan etika digital', 'Menerapkan akhlak mulia dalam kehidupan bermasyarakat dan bermedia.', 502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Akhlak bermasyarakat dan etika digital')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Akhlak bermasyarakat dan etika digital');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Hukum keluarga dalam Islam: nikah dan waris', 'Memahami ketentuan fikih dan penerapannya dalam kehidupan, termasuk muamalah dan ekonomi syariah.', 503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Hukum keluarga dalam Islam: nikah dan waris')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hukum keluarga dalam Islam: nikah dan waris');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Tokoh ulama Indonesia', 'Merefleksikan peran tokoh ulama Indonesia dalam perkembangan peradaban Islam di dunia dan peran organisasi-organisasi Islam di Indonesia.', 504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Tokoh ulama Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Tokoh ulama Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Ayat dan hadis tentang etos kerja', 'Memahami ayat Al-Qur’an dan hadis tentang nilai-nilai kehidupan bermasyarakat dan berbangsa.', 505,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Ayat dan hadis tentang etos kerja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Ayat dan hadis tentang etos kerja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Moderasi beragama', 'Memahami iman dan penerapannya dalam kehidupan sehari-hari, termasuk moderasi beragama.', 506,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Moderasi beragama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Moderasi beragama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Akhlak menghadapi perbedaan', 'Menerapkan akhlak mulia dalam kehidupan bermasyarakat dan bermedia.', 507,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Akhlak menghadapi perbedaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Akhlak menghadapi perbedaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Fikih muamalah dan ekonomi syariah', 'Memahami ketentuan fikih dan penerapannya dalam kehidupan, termasuk muamalah dan ekonomi syariah.', 508,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Fikih muamalah dan ekonomi syariah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Fikih muamalah dan ekonomi syariah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Peradaban Islam dan sains', 'Merefleksikan peran tokoh ulama Indonesia dalam perkembangan peradaban Islam di dunia dan peran organisasi-organisasi Islam di Indonesia.', 509,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Peradaban Islam dan sains')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Peradaban Islam dan sains');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Ayat dan hadis tentang ilmu pengetahuan dan teknologi', 'Memahami ayat Al-Qur’an dan hadis tentang nilai-nilai kehidupan bermasyarakat dan berbangsa.', 510,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Ayat dan hadis tentang ilmu pengetahuan dan teknologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Ayat dan hadis tentang ilmu pengetahuan dan teknologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Iman, takdir, dan ikhtiar', 'Memahami iman dan penerapannya dalam kehidupan sehari-hari, termasuk moderasi beragama.', 511,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Iman, takdir, dan ikhtiar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Iman, takdir, dan ikhtiar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Akhlak kepemimpinan', 'Menerapkan akhlak mulia dalam kehidupan bermasyarakat dan bermedia.', 512,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Akhlak kepemimpinan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Akhlak kepemimpinan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hukum Islam dan kontekstualisasi', 'Memahami ketentuan fikih dan penerapannya dalam kehidupan, termasuk muamalah dan ekonomi syariah.', 513,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Hukum Islam dan kontekstualisasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Hukum Islam dan kontekstualisasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Peran organisasi Islam di Indonesia', 'Merefleksikan peran tokoh ulama Indonesia dalam perkembangan peradaban Islam di dunia dan peran organisasi-organisasi Islam di Indonesia.', 514,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Peran organisasi Islam di Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Peran organisasi Islam di Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Ayat dan hadis tentang kepedulian sosial', 'Memahami ayat Al-Qur’an dan hadis tentang nilai-nilai kehidupan bermasyarakat dan berbangsa.', 515,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Ayat dan hadis tentang kepedulian sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Ayat dan hadis tentang kepedulian sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Meneguhkan iman di era global', 'Memahami iman dan penerapannya dalam kehidupan sehari-hari, termasuk moderasi beragama.', 516,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Meneguhkan iman di era global')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Meneguhkan iman di era global');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Akhlak profesi dan kewirausahaan', 'Menerapkan akhlak mulia dalam kehidupan bermasyarakat dan bermedia.', 517,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Akhlak profesi dan kewirausahaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Akhlak profesi dan kewirausahaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Zakat, infak, dan filantropi Islam', 'Memahami ketentuan fikih dan penerapannya dalam kehidupan, termasuk muamalah dan ekonomi syariah.', 518,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Zakat, infak, dan filantropi Islam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Zakat, infak, dan filantropi Islam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Kontribusi ulama Indonesia dalam peradaban Islam dunia', 'Merefleksikan peran tokoh ulama Indonesia dalam perkembangan peradaban Islam di dunia dan peran organisasi-organisasi Islam di Indonesia.', 519,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Kontribusi ulama Indonesia dalam peradaban Islam dunia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Kontribusi ulama Indonesia dalam peradaban Islam dunia');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'IPAS';
  if v_subj is null then raise exception 'Mapel IPAS tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Ekosistem dan rantai makanan', 'Siswa dapat memahami dan menerapkan konsep "Ekosistem dan rantai makanan" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Ekosistem dan rantai makanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Ekosistem dan rantai makanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Perubahan lingkungan', 'Siswa dapat memahami dan menerapkan konsep "Perubahan lingkungan" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Perubahan lingkungan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Perubahan lingkungan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Keragaman suku dan budaya Indonesia', 'Siswa dapat memahami dan menerapkan konsep "Keragaman suku dan budaya Indonesia" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Keragaman suku dan budaya Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Keragaman suku dan budaya Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Kerajaan dan sejarah lokal', 'Siswa dapat memahami dan menerapkan konsep "Kerajaan dan sejarah lokal" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Kerajaan dan sejarah lokal')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Kerajaan dan sejarah lokal');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sistem pencernaan dan makanan sehat', 'Siswa dapat memahami dan menerapkan konsep "Sistem pencernaan dan makanan sehat" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sistem pencernaan dan makanan sehat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sistem pencernaan dan makanan sehat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Listrik dan kemagnetan sederhana', 'Siswa dapat memahami dan menerapkan konsep "Listrik dan kemagnetan sederhana" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 505,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Listrik dan kemagnetan sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Listrik dan kemagnetan sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Pemanfaatan sumber daya alam', 'Siswa dapat memahami dan menerapkan konsep "Pemanfaatan sumber daya alam" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 506,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Pemanfaatan sumber daya alam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Pemanfaatan sumber daya alam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Bumi dan tata surya', 'Siswa dapat memahami dan menerapkan konsep "Bumi dan tata surya" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 507,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Bumi dan tata surya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Bumi dan tata surya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Perkembangbiakan makhluk hidup', 'Siswa dapat memahami dan menerapkan konsep "Perkembangbiakan makhluk hidup" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 508,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Perkembangbiakan makhluk hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Perkembangbiakan makhluk hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Perubahan lingkungan dan bencana alam', 'Siswa dapat memahami dan menerapkan konsep "Perubahan lingkungan dan bencana alam" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 509,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Perubahan lingkungan dan bencana alam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Perubahan lingkungan dan bencana alam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Indonesia dan negara tetangga', 'Siswa dapat memahami dan menerapkan konsep "Indonesia dan negara tetangga" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 510,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Indonesia dan negara tetangga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Indonesia dan negara tetangga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Perekonomian dan perdagangan', 'Siswa dapat memahami dan menerapkan konsep "Perekonomian dan perdagangan" pada mata pelajaran IPAS sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 511,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Perekonomian dan perdagangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Perekonomian dan perdagangan');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Biologi';
  if v_subj is null then raise exception 'Mapel Biologi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Ruang lingkup biologi', 'Siswa dapat memahami dan menerapkan konsep "Ruang lingkup biologi" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 600,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Ruang lingkup biologi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Ruang lingkup biologi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Keanekaragaman hayati', 'Siswa dapat memahami dan menerapkan konsep "Keanekaragaman hayati" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 601,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Keanekaragaman hayati')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Keanekaragaman hayati');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Virus dan bakteri', 'Siswa dapat memahami dan menerapkan konsep "Virus dan bakteri" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 602,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Virus dan bakteri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Virus dan bakteri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Protista dan jamur', 'Siswa dapat memahami dan menerapkan konsep "Protista dan jamur" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 603,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Protista dan jamur')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Protista dan jamur');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pertumbuhan dan perkembangan', 'Siswa dapat memahami dan menerapkan konsep "Pertumbuhan dan perkembangan" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 604,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pertumbuhan dan perkembangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pertumbuhan dan perkembangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Metabolisme enzim', 'Siswa dapat memahami dan menerapkan konsep "Metabolisme enzim" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 605,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Metabolisme enzim')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Metabolisme enzim');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pewarisan sifat dan genetika', 'Siswa dapat memahami dan menerapkan konsep "Pewarisan sifat dan genetika" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 606,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pewarisan sifat dan genetika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pewarisan sifat dan genetika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Biologi molekuler', 'Siswa dapat memahami dan menerapkan konsep "Biologi molekuler" pada mata pelajaran Biologi sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.', 607,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Biologi molekuler')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Biologi molekuler');
end $$;
