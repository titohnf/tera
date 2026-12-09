-- ============================================================
-- Pendidikan Agama Kristen, Katolik, Hindu, Buddha, Khonghucu kelas 1-12 dari CP resmi (tingkat unsur), 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
begin
  if not exists (select 1 from subjects where name = 'Pendidikan Agama Kristen') then
    insert into subjects (name, description, level, curriculum) values ('Pendidikan Agama Kristen', 'Pendidikan Agama dan Budi Pekerti (CP resmi 046/H/KR/2025)', array['SD','SMP','SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Pendidikan Agama Katolik') then
    insert into subjects (name, description, level, curriculum) values ('Pendidikan Agama Katolik', 'Pendidikan Agama dan Budi Pekerti (CP resmi 046/H/KR/2025)', array['SD','SMP','SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Pendidikan Agama Hindu') then
    insert into subjects (name, description, level, curriculum) values ('Pendidikan Agama Hindu', 'Pendidikan Agama dan Budi Pekerti (CP resmi 046/H/KR/2025)', array['SD','SMP','SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Pendidikan Agama Buddha') then
    insert into subjects (name, description, level, curriculum) values ('Pendidikan Agama Buddha', 'Pendidikan Agama dan Budi Pekerti (CP resmi 046/H/KR/2025)', array['SD','SMP','SMA'], array['Kurikulum Merdeka']);
  end if;
  if not exists (select 1 from subjects where name = 'Pendidikan Agama Khonghucu') then
    insert into subjects (name, description, level, curriculum) values ('Pendidikan Agama Khonghucu', 'Pendidikan Agama dan Budi Pekerti (CP resmi 046/H/KR/2025)', array['SD','SMP','SMA'], array['Kurikulum Merdeka']);
  end if;
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Pendidikan Agama Kristen';
  if v_subj is null then raise exception 'Mapel Pendidikan Agama Kristen tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 1.1.1. Subelemen Allah Pencipta Memahami Allah menciptakan dirinya sebagai pribadi yang istimewa dan membangun interaksi dengan lingkungan terdekat. 1.1.2. Subelemen Allah Pemelihara Memahami pemeliharaan Allah pada dirinya melalui kehadiran keluarga. 1.1.3. Subelemen Allah Penyelamat - 1.1.4. Subelemen Allah Pembaru', 400,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 1.2.1. Subelemen Hakikat Manusia Memahami diri sebagai pribadi yang bertumbuh dan berkembang. 1.2.2. Subelemen Nilai-nilai Kristiani Memahami makna kebaikan, ramah dan sopan di rumah dan di sekolah.', 401,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 1.3.1. Subelemen Tugas Panggilan Gereja Memahami keberadaan gereja sebagai wadah berkumpul dan beribadah serta kewajiban berdoa dan memuji Tuhan. 1.3.2. Subelemen Masyarakat Majemuk Memahami keragaman suku bangsa sebagai anugerah Allah.', 402,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 1.4.1. Subelemen Alam Ciptaan Allah Memahami alam dan lingkungan hidup sebagai ciptaan Allah. 1.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami tugas memelihara alam dan lingkungan hidup di rumah dan di sekolah.', 403,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 1.1.1. Subelemen Allah Pencipta Memahami Allah menciptakan dirinya sebagai pribadi yang istimewa dan membangun interaksi dengan lingkungan terdekat. 1.1.2. Subelemen Allah Pemelihara Memahami pemeliharaan Allah pada dirinya melalui kehadiran keluarga. 1.1.3. Subelemen Allah Penyelamat - 1.1.4. Subelemen Allah Pembaru', 404,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 1.2.1. Subelemen Hakikat Manusia Memahami diri sebagai pribadi yang bertumbuh dan berkembang. 1.2.2. Subelemen Nilai-nilai Kristiani Memahami makna kebaikan, ramah dan sopan di rumah dan di sekolah.', 405,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 1.3.1. Subelemen Tugas Panggilan Gereja Memahami keberadaan gereja sebagai wadah berkumpul dan beribadah serta kewajiban berdoa dan memuji Tuhan. 1.3.2. Subelemen Masyarakat Majemuk Memahami keragaman suku bangsa sebagai anugerah Allah.', 406,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 1.4.1. Subelemen Alam Ciptaan Allah Memahami alam dan lingkungan hidup sebagai ciptaan Allah. 1.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami tugas memelihara alam dan lingkungan hidup di rumah dan di sekolah.', 407,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 2.1.1. Subelemen Allah Pencipta Memahami Allah menciptakan flora dan fauna, serta manusia (perempuan dan laki-laki). 2.1.2. Subelemen Allah Pemelihara Memahami pemeliharaan Allah pada dirinya dan melalui kehadiran orang- orang di sekitarnya. 2.1.3. Subelemen Allah Penyelamat Memahami Allah sebagai penyelamat. 2.1.4. Subelemen Allah Pembaru Mengenal Allah pembaru', 408,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 2.2.1. Subelemen Hakikat Manusia Memahami diri sebagai makhluk individu dan sosial yang dapat bergaul dan bekerja sama dengan teman, saudara, dan orang tua. 2.2.2. Subelemen Nilai-nilai Kristiani Memahami sikap disiplin di rumah dan di sekolah.', 409,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 2.3.1. Subelemen Tugas Panggilan Gereja Memahami tugas panggilan gereja untuk bersekutu, bersaksi, dan melayani. 2.3.2. Subelemen Masyarakat Majemuk Memahami keragaman budaya dan agama sebagai anugerah Allah.', 410,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 2.4.1. Subelemen Alam Ciptaan Allah Memahami Allah hadir dalam berbagai fenomena alam. 2.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami upaya memelihara alam dan lingkungan sekitarnya.', 411,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 2.1.1. Subelemen Allah Pencipta Memahami Allah menciptakan flora dan fauna, serta manusia (perempuan dan laki-laki). 2.1.2. Subelemen Allah Pemelihara Memahami pemeliharaan Allah pada dirinya dan melalui kehadiran orang- orang di sekitarnya. 2.1.3. Subelemen Allah Penyelamat Memahami Allah sebagai penyelamat. 2.1.4. Subelemen Allah Pembaru Mengenal Allah pembaru', 412,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 2.2.1. Subelemen Hakikat Manusia Memahami diri sebagai makhluk individu dan sosial yang dapat bergaul dan bekerja sama dengan teman, saudara, dan orang tua. 2.2.2. Subelemen Nilai-nilai Kristiani Memahami sikap disiplin di rumah dan di sekolah.', 413,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 2.3.1. Subelemen Tugas Panggilan Gereja Memahami tugas panggilan gereja untuk bersekutu, bersaksi, dan melayani. 2.3.2. Subelemen Masyarakat Majemuk Memahami keragaman budaya dan agama sebagai anugerah Allah.', 414,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 2.4.1. Subelemen Alam Ciptaan Allah Memahami Allah hadir dalam berbagai fenomena alam. 2.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami upaya memelihara alam dan lingkungan sekitarnya.', 415,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 3.1.1. Subelemen Allah Pencipta Memahami Allah Pencipta berkarya melalui keluarga, sekolah, dan masyarakat. 3.1.2. Subelemen Allah Pemelihara Memahami Allah memelihara seluruh umat manusia termasuk mereka yang berkebutuhan khusus. 3.1.3. Subelemen Allah Penyelamat Memahami Allah menyelamatkan manusia melalui Yesus Kristus. 3.1.4. Subelemen Allah Pembaru Memahami Allah membarui hidup Manusia.', 416,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 3.2.1. Subelemen Hakikat Manusia Memahami bahwa manusia adalah makhluk terbatas. 3.2.2. Subelemen Nilai-nilai Kristiani Memahami buah Roh dalam interaksi antarsesama.', 417,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 3.3.1. Subelemen Tugas Panggilan Gereja Memahami pelayanan terhadap sesama sebagai tanggung jawab orang beriman dalam kehidupan. 3.3.2. Subelemen Masyarakat Majemuk Memahami hidup rukun dan toleransi dalam masyarakat majemuk.', 418,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 3.4.1. Subelemen Alam Ciptaan Allah Memahami Allah hadir melalui alam ciptaan. 3.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami tanggung jawab orang beriman dalam memelihara alam dan lingkungan hidup.', 419,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 3.1.1. Subelemen Allah Pencipta Memahami Allah Pencipta berkarya melalui keluarga, sekolah, dan masyarakat. 3.1.2. Subelemen Allah Pemelihara Memahami Allah memelihara seluruh umat manusia termasuk mereka yang berkebutuhan khusus. 3.1.3. Subelemen Allah Penyelamat Memahami Allah menyelamatkan manusia melalui Yesus Kristus. 3.1.4. Subelemen Allah Pembaru Memahami Allah membarui hidup Manusia.', 420,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 3.2.1. Subelemen Hakikat Manusia Memahami bahwa manusia adalah makhluk terbatas. 3.2.2. Subelemen Nilai-nilai Kristiani Memahami buah Roh dalam interaksi antarsesama.', 421,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 3.3.1. Subelemen Tugas Panggilan Gereja Memahami pelayanan terhadap sesama sebagai tanggung jawab orang beriman dalam kehidupan. 3.3.2. Subelemen Masyarakat Majemuk Memahami hidup rukun dan toleransi dalam masyarakat majemuk.', 422,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 3.4.1. Subelemen Alam Ciptaan Allah Memahami Allah hadir melalui alam ciptaan. 3.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami tanggung jawab orang beriman dalam memelihara alam dan lingkungan hidup.', 423,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 4.1.1. Subelemen Allah Pencipta Memahami karya Allah dalam hidup manusia yang mengubah masa depan manusia dan dunia, karya Allah melalui berbagai perubahan yang dihadirkan gereja, perkembangan iptek, dan memanfaatkan iptek secara bertanggung jawab. 4.1.2. Subelemen Allah Pemelihara Memahami Allah memelihara seluruh ciptaan-Nya dan kehidupan manusia yang dinamis ada dalam pemeliharaan-Nya, dan pemeliharaan Allah memberi inspirasi dalam kehidupan. 4.1.3. Subelemen Allah Penyelamat Memahami teladan Yesus Kristus dalam hidup beriman. 4.1.4. Subelemen Allah Pembaru Memahami karya Roh Kudus memimpin hidup orang beriman dalam menghadapi berbagai tantangan.', 424,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 4.2.1. Subelemen Hakikat Manusia Memahami pergaulan remaja masa kini dan menjalaninya dengan meneladani hidup Yesus Kristus. 4.2.2. Subelemen Nilai-Nilai Kristiani Memahami prinsip rendah hati, penguasaan diri, dan peduli terhadap sesama, makna persahabatan dalam kehidupan sehari-hari.', 425,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 4.3.1. Subelemen Tugas Panggilan Gereja Memahami makna kehadiran gereja dalam pelayanan yang membawa pembaruan bagi dunia secara keseluruhan. 4.3.2. Subelemen Masyarakat Majemuk Memahami model dialog dan kerjasama antarumat beragama dalam rangka penguatan moderasi beragama.', 426,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 4.4.1. Subelemen Alam Ciptaan Allah Memahami bahwa pemeliharaan Allah terus berlangsung terhadap alam dan manusia di segala situasi. 4.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami bahwa manusia diberi tugas oleh Allah untuk mengolah serta memelihara alam dan lingkungan hidup.', 427,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 4.1.1. Subelemen Allah Pencipta Memahami karya Allah dalam hidup manusia yang mengubah masa depan manusia dan dunia, karya Allah melalui berbagai perubahan yang dihadirkan gereja, perkembangan iptek, dan memanfaatkan iptek secara bertanggung jawab. 4.1.2. Subelemen Allah Pemelihara Memahami Allah memelihara seluruh ciptaan-Nya dan kehidupan manusia yang dinamis ada dalam pemeliharaan-Nya, dan pemeliharaan Allah memberi inspirasi dalam kehidupan. 4.1.3. Subelemen Allah Penyelamat Memahami teladan Yesus Kristus dalam hidup beriman. 4.1.4. Subelemen Allah Pembaru Memahami karya Roh Kudus memimpin hidup orang beriman dalam menghadapi berbagai tantangan.', 428,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 4.2.1. Subelemen Hakikat Manusia Memahami pergaulan remaja masa kini dan menjalaninya dengan meneladani hidup Yesus Kristus. 4.2.2. Subelemen Nilai-Nilai Kristiani Memahami prinsip rendah hati, penguasaan diri, dan peduli terhadap sesama, makna persahabatan dalam kehidupan sehari-hari.', 429,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 4.3.1. Subelemen Tugas Panggilan Gereja Memahami makna kehadiran gereja dalam pelayanan yang membawa pembaruan bagi dunia secara keseluruhan. 4.3.2. Subelemen Masyarakat Majemuk Memahami model dialog dan kerjasama antarumat beragama dalam rangka penguatan moderasi beragama.', 430,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 4.4.1. Subelemen Alam Ciptaan Allah Memahami bahwa pemeliharaan Allah terus berlangsung terhadap alam dan manusia di segala situasi. 4.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami bahwa manusia diberi tugas oleh Allah untuk mengolah serta memelihara alam dan lingkungan hidup.', 431,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 4.1.1. Subelemen Allah Pencipta Memahami karya Allah dalam hidup manusia yang mengubah masa depan manusia dan dunia, karya Allah melalui berbagai perubahan yang dihadirkan gereja, perkembangan iptek, dan memanfaatkan iptek secara bertanggung jawab. 4.1.2. Subelemen Allah Pemelihara Memahami Allah memelihara seluruh ciptaan-Nya dan kehidupan manusia yang dinamis ada dalam pemeliharaan-Nya, dan pemeliharaan Allah memberi inspirasi dalam kehidupan. 4.1.3. Subelemen Allah Penyelamat Memahami teladan Yesus Kristus dalam hidup beriman. 4.1.4. Subelemen Allah Pembaru Memahami karya Roh Kudus memimpin hidup orang beriman dalam menghadapi berbagai tantangan.', 432,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- nilai Kristiani 4.2.1. Subelemen Hakikat Manusia Memahami pergaulan remaja masa kini dan menjalaninya dengan meneladani hidup Yesus Kristus. 4.2.2. Subelemen Nilai-Nilai Kristiani Memahami prinsip rendah hati, penguasaan diri, dan peduli terhadap sesama, makna persahabatan dalam kehidupan sehari-hari.', 433,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 4.3.1. Subelemen Tugas Panggilan Gereja Memahami makna kehadiran gereja dalam pelayanan yang membawa pembaruan bagi dunia secara keseluruhan. 4.3.2. Subelemen Masyarakat Majemuk Memahami model dialog dan kerjasama antarumat beragama dalam rangka penguatan moderasi beragama.', 434,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 4.4.1. Subelemen Alam Ciptaan Allah Memahami bahwa pemeliharaan Allah terus berlangsung terhadap alam dan manusia di segala situasi. 4.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami bahwa manusia diberi tugas oleh Allah untuk mengolah serta memelihara alam dan lingkungan hidup.', 435,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 5.1.1. Subelemen Allah Pencipta Memahami manusia diberi kemampuan untuk mengembangkan rasio dan kepekaan hati nurani. 5.1.2. Subelemen Allah Pemelihara Memahami bentuk-bentuk pemeliharaan Allah dalam setiap situasi kehidupan. 5.1.3. Subelemen Allah Penyelamat Memahami karya penyelamatan Allah melalui peran keluarga dan orang tua sebagai pendidik pertama dan utama. 5.1.4. Subelemen Allah Pembaru Memahami bahwa Roh Kudus membarui dan memulihkan kehidupan keluarga.', 436,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- Nilai Kristiani 5.2.1. Subelemen Hakikat Manusia Memahami peran dirinya sebagai remaja Kristen mengacu pada teks Alkitab dan tokoh-tokoh inspiratif. 5.2.2. Subelemen Nilai-Nilai Kristiani Memahami prinsip kesetiaan, kasih dan keadilan dalam kehidupan sosial yang lebih luas.', 437,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 5.3.1. Subelemen Tugas Panggilan Gereja Memahami peran gereja dalam mewujudkan solidaritas dan kebersamaan dalam hubungan antarumat beragama dan internal umat beragama terkait dengan isu ras, etnis, serta gender di dalam masyarakat. 5.3.2. Subelemen Masyarakat Majemuk Memahami peran keluarga dan sekolah sebagai lembaga pendidikan yang mendidik kemajemukan.', 438,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 5.4.1. Subelemen Alam Ciptaan Allah Memahami berbagai fakta kerusakan alam dan perubahan iklim serta pemanasan global yang mengancam hidup manusia dan alam. 5.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami berbagai bentuk pencegahan dan pelestarian alam demi keberlanjutan hidup manusia dan alam.', 439,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 5.1.1. Subelemen Allah Pencipta Memahami manusia diberi kemampuan untuk mengembangkan rasio dan kepekaan hati nurani. 5.1.2. Subelemen Allah Pemelihara Memahami bentuk-bentuk pemeliharaan Allah dalam setiap situasi kehidupan. 5.1.3. Subelemen Allah Penyelamat Memahami karya penyelamatan Allah melalui peran keluarga dan orang tua sebagai pendidik pertama dan utama. 5.1.4. Subelemen Allah Pembaru Memahami bahwa Roh Kudus membarui dan memulihkan kehidupan keluarga.', 440,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- Nilai Kristiani 5.2.1. Subelemen Hakikat Manusia Memahami peran dirinya sebagai remaja Kristen mengacu pada teks Alkitab dan tokoh-tokoh inspiratif. 5.2.2. Subelemen Nilai-Nilai Kristiani Memahami prinsip kesetiaan, kasih dan keadilan dalam kehidupan sosial yang lebih luas.', 441,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 5.3.1. Subelemen Tugas Panggilan Gereja Memahami peran gereja dalam mewujudkan solidaritas dan kebersamaan dalam hubungan antarumat beragama dan internal umat beragama terkait dengan isu ras, etnis, serta gender di dalam masyarakat. 5.3.2. Subelemen Masyarakat Majemuk Memahami peran keluarga dan sekolah sebagai lembaga pendidikan yang mendidik kemajemukan.', 442,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 5.4.1. Subelemen Alam Ciptaan Allah Memahami berbagai fakta kerusakan alam dan perubahan iklim serta pemanasan global yang mengancam hidup manusia dan alam. 5.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami berbagai bentuk pencegahan dan pelestarian alam demi keberlanjutan hidup manusia dan alam.', 443,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Allah Berkarya', 'Elemen Allah Berkarya 5.1.1. Subelemen Allah Pencipta Memahami manusia diberi kemampuan untuk mengembangkan rasio dan kepekaan hati nurani. 5.1.2. Subelemen Allah Pemelihara Memahami bentuk-bentuk pemeliharaan Allah dalam setiap situasi kehidupan. 5.1.3. Subelemen Allah Penyelamat Memahami karya penyelamatan Allah melalui peran keluarga dan orang tua sebagai pendidik pertama dan utama. 5.1.4. Subelemen Allah Pembaru Memahami bahwa Roh Kudus membarui dan memulihkan kehidupan keluarga.', 444,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Allah Berkarya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Allah Berkarya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Manusia dan Nilai-nilai Kristiani', 'Elemen Manusia dan Nilai- Nilai Kristiani 5.2.1. Subelemen Hakikat Manusia Memahami peran dirinya sebagai remaja Kristen mengacu pada teks Alkitab dan tokoh-tokoh inspiratif. 5.2.2. Subelemen Nilai-Nilai Kristiani Memahami prinsip kesetiaan, kasih dan keadilan dalam kehidupan sosial yang lebih luas.', 445,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Manusia dan Nilai-nilai Kristiani')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Manusia dan Nilai-nilai Kristiani');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Gereja dan Masyarakat Majemuk', 'Elemen Gereja dan Masyarakat Majemuk 5.3.1. Subelemen Tugas Panggilan Gereja Memahami peran gereja dalam mewujudkan solidaritas dan kebersamaan dalam hubungan antarumat beragama dan internal umat beragama terkait dengan isu ras, etnis, serta gender di dalam masyarakat. 5.3.2. Subelemen Masyarakat Majemuk Memahami peran keluarga dan sekolah sebagai lembaga pendidikan yang mendidik kemajemukan.', 446,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Gereja dan Masyarakat Majemuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Gereja dan Masyarakat Majemuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Alam dan Lingkungan Hidup', 'Elemen Alam dan Lingkungan Hidup 5.4.1. Subelemen Alam Ciptaan Allah Memahami berbagai fakta kerusakan alam dan perubahan iklim serta pemanasan global yang mengancam hidup manusia dan alam. 5.4.2. Subelemen Tanggung Jawab Manusia Terhadap Alam Memahami berbagai bentuk pencegahan dan pelestarian alam demi keberlanjutan hidup manusia dan alam.', 447,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Alam dan Lingkungan Hidup')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Alam dan Lingkungan Hidup');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Pendidikan Agama Katolik';
  if v_subj is null then raise exception 'Mapel Pendidikan Agama Katolik tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami dirinya sebagai pribadi yang dicintai Tuhan, memiliki anggota tubuh yang berguna, memahami cara merawat tubuhnya; memahami teman-teman, lingkungan rumah dan satuan pendidikan sebagai tempat mengembangkan potensi diri.', 500,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami bahwa Tuhan menciptakan langit, bumi, dan seluruh isinya; memahami tokoh-tokoh iman di dalam Perjanjian Lama (Nuh, Abraham, Ishak, dan Yakub); memahami kisah kelahiran Tuhan Yesus, kisah tiga orang Majus, masa kanak-kanak Yesus di Nazaret, Yesus dipersembahkan di Bait Allah, dan berada di Bait Allah pada umur 12 tahun.', 501,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gereja', 'Gereja Memahami imannya dengan cara membuat tanda salib, berdoa Bapa Kami, Salam Maria, dan Kemuliaan; memahami iman dengan melaksanakan perintah Allah, dan membiasakan diri dengan berdoa pujian, syukur dan permohonan.', 502,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Masyarakat', 'Masyarakat Memahami lingkungan keluarga, dan teman-teman, memiliki kebiasaan bekerja sama dengan anggota keluarga dan teman-teman; memahami iman di tengah masyarakat melalui kebiasaan hidup rukun dengan tetangga dan bergotong royong merawat lingkungan.', 503,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami dirinya sebagai pribadi yang dicintai Tuhan, memiliki anggota tubuh yang berguna, memahami cara merawat tubuhnya; memahami teman-teman, lingkungan rumah dan satuan pendidikan sebagai tempat mengembangkan potensi diri.', 504,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami bahwa Tuhan menciptakan langit, bumi, dan seluruh isinya; memahami tokoh-tokoh iman di dalam Perjanjian Lama (Nuh, Abraham, Ishak, dan Yakub); memahami kisah kelahiran Tuhan Yesus, kisah tiga orang Majus, masa kanak-kanak Yesus di Nazaret, Yesus dipersembahkan di Bait Allah, dan berada di Bait Allah pada umur 12 tahun.', 505,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Gereja', 'Gereja Memahami imannya dengan cara membuat tanda salib, berdoa Bapa Kami, Salam Maria, dan Kemuliaan; memahami iman dengan melaksanakan perintah Allah, dan membiasakan diri dengan berdoa pujian, syukur dan permohonan.', 506,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Masyarakat', 'Masyarakat Memahami lingkungan keluarga, dan teman-teman, memiliki kebiasaan bekerja sama dengan anggota keluarga dan teman-teman; memahami iman di tengah masyarakat melalui kebiasaan hidup rukun dengan tetangga dan bergotong royong merawat lingkungan.', 507,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami dirinya sebagai pribadi yang tumbuh dan berkembang, mewujudkan iman dengan cara melakukan perbuatan baik; memahami diri sebagai pribadi yang unik, bersyukur dan bersedia mengembangkan keunikan diri bersama orang lain dan lingkungan sekitar.', 508,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami karya keselamatan Allah melalui tokoh-tokoh Yusuf, Musa, dan Yosua; memahami Sepuluh Perintah Allah sebagai pedoman hidup; memahami bangsa Israel memasuki tanah terjanji, Allah memberkati pemimpin Israel (Samuel, Saul, dan Daud); memahami Yesus sebagai pemenuhan janji Allah yang mewartakan Kerajaan Allah melalui perkataan, perbuatan, dan mukjizat', 509,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Gereja', 'Gereja Murid memahami sakramen baptis, sakramen ekaristi, dan sakramen tobat; mengungkapkan rasa syukur dalam doa pribadi dan doa bersama, mewujudkan makna doa melalui sikap dan tindakan dalam kehidupan sehari-hari.', 510,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Masyarakat', 'Masyarakat Mewujudkan imannya di tengah masyarakat melalui kebiasaan menghormati pemimpin masyarakat, menghargai tradisi masyarakat, melestarikan lingkungan alam; mewujudkan rasa hormat terhadap orang tua, menghormati hidup pribadi, menghormati milik orang lain.', 511,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami dirinya sebagai pribadi yang tumbuh dan berkembang, mewujudkan iman dengan cara melakukan perbuatan baik; memahami diri sebagai pribadi yang unik, bersyukur dan bersedia mengembangkan keunikan diri bersama orang lain dan lingkungan sekitar.', 512,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami karya keselamatan Allah melalui tokoh-tokoh Yusuf, Musa, dan Yosua; memahami Sepuluh Perintah Allah sebagai pedoman hidup; memahami bangsa Israel memasuki tanah terjanji, Allah memberkati pemimpin Israel (Samuel, Saul, dan Daud); memahami Yesus sebagai pemenuhan janji Allah yang mewartakan Kerajaan Allah melalui perkataan, perbuatan, dan mukjizat', 513,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Gereja', 'Gereja Murid memahami sakramen baptis, sakramen ekaristi, dan sakramen tobat; mengungkapkan rasa syukur dalam doa pribadi dan doa bersama, mewujudkan makna doa melalui sikap dan tindakan dalam kehidupan sehari-hari.', 514,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Masyarakat', 'Masyarakat Mewujudkan imannya di tengah masyarakat melalui kebiasaan menghormati pemimpin masyarakat, menghargai tradisi masyarakat, melestarikan lingkungan alam; mewujudkan rasa hormat terhadap orang tua, menghormati hidup pribadi, menghormati milik orang lain.', 515,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami diri sebagai perempuan atau laki-laki sebagai citra Allah yang sederajat dan saling melengkapi; memahami hak dan kewajiban dirinya sebagai warga negara dan bangga sebagai bangsa Indonesia; memahami diri sebagai warga dunia.', 516,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami perjuangan tokoh-tokoh kitab suci: Daud sebagai pemimpin yang tangguh; Salomo yang bijaksana, dan Ester perempuan pemberani, serta tokoh Maria dan Elisabet yang setia dan berserah kepada Allah; meneladani Yesus yang taat kepada Allah; mengajarkan pengampunan, memanggil orang berdosa; menderita, wafat, dan bangkit; mengutus Roh Kudus untuk menguatkan para rasul, dan orang yang beriman kepada-Nya; memahami perjuangan Nabi Elia yang menobatkan bangsa Israel; Nabi Amos sebagai pejuang keadilan; dan Nabi Yesaya yang me-nubuat-kan kedatangan Juru Selamat; memahami Yesus yang mewartakan kerajaan Allah dengan perkataan dan perbuatan.', 517,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Gereja', 'Gereja Mewujudkan iman dalam kehidupan sehari-hari, melibatkan diri dalam kehidupan menggereja, sebagai wujud kehidupan bersama yang dijiwai oleh Roh Kudus; memahami gereja yang satu, kudus, katolik, dan apostolik; persekutuan para kudus; pengampunan dosa, kebangkitan badan dan kehidupan kekal.', 518,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Masyarakat', 'Masyarakat Memahami pentingnya terlibat aktif dalam pelestarian lingkungan, bersikap jujur, bertindak menurut hati nurani, menegakkan keadilan dalam hidup sehari-hari sebagai orang beriman kristiani, melakukan dialog antar umat beragama.', 519,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami diri sebagai perempuan atau laki-laki sebagai citra Allah yang sederajat dan saling melengkapi; memahami hak dan kewajiban dirinya sebagai warga negara dan bangga sebagai bangsa Indonesia; memahami diri sebagai warga dunia.', 520,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami perjuangan tokoh-tokoh kitab suci: Daud sebagai pemimpin yang tangguh; Salomo yang bijaksana, dan Ester perempuan pemberani, serta tokoh Maria dan Elisabet yang setia dan berserah kepada Allah; meneladani Yesus yang taat kepada Allah; mengajarkan pengampunan, memanggil orang berdosa; menderita, wafat, dan bangkit; mengutus Roh Kudus untuk menguatkan para rasul, dan orang yang beriman kepada-Nya; memahami perjuangan Nabi Elia yang menobatkan bangsa Israel; Nabi Amos sebagai pejuang keadilan; dan Nabi Yesaya yang me-nubuat-kan kedatangan Juru Selamat; memahami Yesus yang mewartakan kerajaan Allah dengan perkataan dan perbuatan.', 521,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Gereja', 'Gereja Mewujudkan iman dalam kehidupan sehari-hari, melibatkan diri dalam kehidupan menggereja, sebagai wujud kehidupan bersama yang dijiwai oleh Roh Kudus; memahami gereja yang satu, kudus, katolik, dan apostolik; persekutuan para kudus; pengampunan dosa, kebangkitan badan dan kehidupan kekal.', 522,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Masyarakat', 'Masyarakat Memahami pentingnya terlibat aktif dalam pelestarian lingkungan, bersikap jujur, bertindak menurut hati nurani, menegakkan keadilan dalam hidup sehari-hari sebagai orang beriman kristiani, melakukan dialog antar umat beragama.', 523,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami manusia sebagai citra Allah yang unik, sebagai laki-laki dan perempuan; memahami kemampuan dan keterbatasan; memahami diri yang tumbuh dan berkembang karena peran keluarga, teman, satuan pendidikan, dan gereja.', 524,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami pribadi Yesus yang berbelas kasih, pengampun, dan pendoa; memahami pribadi dan karya Yesus sebagai pemenuhan janji Allah, yang mewartakan kerajaan Allah melalui sabda, perbuatan, dan mukjizat-Nya; memahami Yesus yang memanggil dan mengutus para murid-Nya; memahami sengsara, wafat, dan kebangkitan Yesus, peristiwa Yesus naik ke surga; memahami Yesus yang mengutus Roh Kudus, Roh Kudus memberi kekuatan bagi para murid dan umat manusia.', 525,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Gereja', 'Gereja Memahami gereja sebagai komunitas, karya pelayanan ( Kerygma, Liturgia, Martyria, Koinonia , dan Diakonia ), gereja sebagai sakramen; memahami sakramen-sakramen inisiasi yaitu baptis, ekaristi, dan krisma; memahami sakramen tobat dan sakramen pengurapan orang sakit; memahami makna sakramen perkawinan, sakramen imamat dalam membangun masa depan.', 526,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Masyarakat', 'Masyarakat Memahami kebebasan sebagai anak-anak Allah dan sabda bahagia dalam upaya membangun kehidupan bersama; memahami Allah sebagai sumber keselamatan sejati dan menanggapinya dengan beriman, hidup dalam kebersamaan dengan jemaat serta mengikuti teladan Bunda Maria; memahami hak dan kewajiban anggota gereja dan masyarakat; memahami pentingnya menghargai keluhuran martabat manusia dengan mengembangkan budaya kehidupan, keadilan dan kejujuran; memahami alam sebagai rumah kita bersama (Ensiklik Laudato Si ); memahami sikap gereja Katolik terhadap agama dan kepercayaan lain ( Nostra Aetate ), membangun kebersamaan dengan semua orang.', 527,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami manusia sebagai citra Allah yang unik, sebagai laki-laki dan perempuan; memahami kemampuan dan keterbatasan; memahami diri yang tumbuh dan berkembang karena peran keluarga, teman, satuan pendidikan, dan gereja.', 528,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami pribadi Yesus yang berbelas kasih, pengampun, dan pendoa; memahami pribadi dan karya Yesus sebagai pemenuhan janji Allah, yang mewartakan kerajaan Allah melalui sabda, perbuatan, dan mukjizat-Nya; memahami Yesus yang memanggil dan mengutus para murid-Nya; memahami sengsara, wafat, dan kebangkitan Yesus, peristiwa Yesus naik ke surga; memahami Yesus yang mengutus Roh Kudus, Roh Kudus memberi kekuatan bagi para murid dan umat manusia.', 529,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Gereja', 'Gereja Memahami gereja sebagai komunitas, karya pelayanan ( Kerygma, Liturgia, Martyria, Koinonia , dan Diakonia ), gereja sebagai sakramen; memahami sakramen-sakramen inisiasi yaitu baptis, ekaristi, dan krisma; memahami sakramen tobat dan sakramen pengurapan orang sakit; memahami makna sakramen perkawinan, sakramen imamat dalam membangun masa depan.', 530,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Masyarakat', 'Masyarakat Memahami kebebasan sebagai anak-anak Allah dan sabda bahagia dalam upaya membangun kehidupan bersama; memahami Allah sebagai sumber keselamatan sejati dan menanggapinya dengan beriman, hidup dalam kebersamaan dengan jemaat serta mengikuti teladan Bunda Maria; memahami hak dan kewajiban anggota gereja dan masyarakat; memahami pentingnya menghargai keluhuran martabat manusia dengan mengembangkan budaya kehidupan, keadilan dan kejujuran; memahami alam sebagai rumah kita bersama (Ensiklik Laudato Si ); memahami sikap gereja Katolik terhadap agama dan kepercayaan lain ( Nostra Aetate ), membangun kebersamaan dengan semua orang.', 531,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami manusia sebagai citra Allah yang unik, sebagai laki-laki dan perempuan; memahami kemampuan dan keterbatasan; memahami diri yang tumbuh dan berkembang karena peran keluarga, teman, satuan pendidikan, dan gereja.', 532,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami pribadi Yesus yang berbelas kasih, pengampun, dan pendoa; memahami pribadi dan karya Yesus sebagai pemenuhan janji Allah, yang mewartakan kerajaan Allah melalui sabda, perbuatan, dan mukjizat-Nya; memahami Yesus yang memanggil dan mengutus para murid-Nya; memahami sengsara, wafat, dan kebangkitan Yesus, peristiwa Yesus naik ke surga; memahami Yesus yang mengutus Roh Kudus, Roh Kudus memberi kekuatan bagi para murid dan umat manusia.', 533,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Gereja', 'Gereja Memahami gereja sebagai komunitas, karya pelayanan ( Kerygma, Liturgia, Martyria, Koinonia , dan Diakonia ), gereja sebagai sakramen; memahami sakramen-sakramen inisiasi yaitu baptis, ekaristi, dan krisma; memahami sakramen tobat dan sakramen pengurapan orang sakit; memahami makna sakramen perkawinan, sakramen imamat dalam membangun masa depan.', 534,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Masyarakat', 'Masyarakat Memahami kebebasan sebagai anak-anak Allah dan sabda bahagia dalam upaya membangun kehidupan bersama; memahami Allah sebagai sumber keselamatan sejati dan menanggapinya dengan beriman, hidup dalam kebersamaan dengan jemaat serta mengikuti teladan Bunda Maria; memahami hak dan kewajiban anggota gereja dan masyarakat; memahami pentingnya menghargai keluhuran martabat manusia dengan mengembangkan budaya kehidupan, keadilan dan kejujuran; memahami alam sebagai rumah kita bersama (Ensiklik Laudato Si ); memahami sikap gereja Katolik terhadap agama dan kepercayaan lain ( Nostra Aetate ), membangun kebersamaan dengan semua orang.', 535,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami dirinya sebagai pribadi yang unik, kesetaraan antara laki-laki dan perempuan, memiliki keutuhan martabat sebagai citra Allah; memahami suara hati, mampu bersikap kritis dan bertanggung jawab terhadap pengaruh media massa, media sosial, ideologi, dan gaya hidup saat ini.', 536,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Yesus Kristus', 'Yesus Kristus Memahami Yesus sebagai Putra Allah dan Juru Selamat yang mewartakan kerajaan Allah, mengalami sengsara, wafat, bangkit, dan naik ke surga; memahami Tri Tunggal Maha Kudus, peran Roh Kudus; menjadikan Yesus sebagai idola dan sahabat sejati.', 537,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Gereja', 'Gereja Memahami kitab suci, radisi suci dan magisterium sebagai sumber ajaran kristiani.', 538,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Masyarakat', 'Masyarakat Memahami hidup berpola pada pribadi Yesus Kristus dalam mewujudkan imannya di tengah masyarakat.', 539,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami makna panggilan hidup berkeluarga,membiara, klerus, karya/profesi.', 540,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Yesus Kristus', 'Yesus Kristus -', 541,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Gereja', 'Gereja Memahami gereja sebagai umat Allah; memahami sifat gereja; memahami peran hierarki dan awam; memahami karya pastoral gereja ( Kerygma , Koinonia , Liturgia , Diakonia , Martyria ).', 542,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Masyarakat', 'Masyarakat Memahami hubungan gereja dan dunia, ajaran', 543,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pribadi Peserta Didik', 'Pribadi Peserta Didik Memahami makna panggilan hidup berkeluarga,membiara, klerus, karya/profesi.', 544,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Pribadi Peserta Didik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Pribadi Peserta Didik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Yesus Kristus', 'Yesus Kristus -', 545,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Yesus Kristus')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Yesus Kristus');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Gereja', 'Gereja Memahami gereja sebagai umat Allah; memahami sifat gereja; memahami peran hierarki dan awam; memahami karya pastoral gereja ( Kerygma , Koinonia , Liturgia , Diakonia , Martyria ).', 546,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Gereja')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Gereja');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Masyarakat', 'Masyarakat Memahami hubungan gereja dan dunia, ajaran', 547,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Masyarakat');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Pendidikan Agama Hindu';
  if v_subj is null then raise exception 'Mapel Pendidikan Agama Hindu tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami kitab Ramayana dan Mahabharata.', 600,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Hyang Widhi Wasa sebagai pencipta dan sumber hidup.', 601,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Susila', 'Susila Memahami Subha dan Asubha Karma , serta Tri Kaya Parisudha .', 602,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Acara', 'Acara Memahami Dainika Upasana dan sarana persembahyangan.', 603,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami tokoh-tokoh kerajaan Hindu di Indonesia.', 604,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami kitab Ramayana dan Mahabharata.', 605,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Hyang Widhi Wasa sebagai pencipta dan sumber hidup.', 606,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Susila', 'Susila Memahami Subha dan Asubha Karma , serta Tri Kaya Parisudha .', 607,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Acara', 'Acara Memahami Dainika Upasana dan sarana persembahyangan.', 608,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami tokoh-tokoh kerajaan Hindu di Indonesia.', 609,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami kitab Purana .', 610,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Hyang Widhi Wasa sebagai Tri Murti dan Cadu Sakti.', 611,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Susila', 'Susila Memahami Tri Parartha dan Catur Paramitha.', 612,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Acara', 'Acara Memahami Hari Suci dan Tempat Suci agama Hindu sesuai kearifan lokal.', 613,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami tokoh-tokoh kerajaan Hindu di Indonesia.', 614,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami kitab Purana .', 615,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Hyang Widhi Wasa sebagai Tri Murti dan Cadu Sakti.', 616,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Susila', 'Susila Memahami Tri Parartha dan Catur Paramitha.', 617,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Acara', 'Acara Memahami Hari Suci dan Tempat Suci agama Hindu sesuai kearifan lokal.', 618,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami tokoh-tokoh kerajaan Hindu di Indonesia.', 619,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami Weda Sruti dan Weda Smerti.', 620,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Bhuana Agung dan Bhuana Alit.', 621,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Susila', 'Susila Memahami ajaran Catur Guru dan Catur Asrama .', 622,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Acara', 'Acara Memahami Panca Yadnya dan Manggalaning Yadnya .', 623,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami Sejarah Perkembangan Agama Hindu di Indonesia.', 624,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami Weda Sruti dan Weda Smerti.', 625,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Bhuana Agung dan Bhuana Alit.', 626,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Susila', 'Susila Memahami ajaran Catur Guru dan Catur Asrama .', 627,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Acara', 'Acara Memahami Panca Yadnya dan Manggalaning Yadnya .', 628,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami Sejarah Perkembangan Agama Hindu di Indonesia.', 629,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami Upaweda , Wedangga , dan Nibhanda .', 630,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Atman, Asta Aiswarya, dan Catur Marga.', 631,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Susila', 'Susila Memahami Tri Hita Karana , Catur Purusa Artha , serta Panca Yama Brata dan Panca Niyama Brata .', 632,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Acara', 'Acara Memahami Upakara, Dharma Gita, serta Budaya Hidup Bersih dan Sehat menurut Weda .', 633,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami Sejarah Perkembangan Agama Hindu di Asia.', 634,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami Upaweda , Wedangga , dan Nibhanda .', 635,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Atman, Asta Aiswarya, dan Catur Marga.', 636,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Susila', 'Susila Memahami Tri Hita Karana , Catur Purusa Artha , serta Panca Yama Brata dan Panca Niyama Brata .', 637,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Acara', 'Acara Memahami Upakara, Dharma Gita, serta Budaya Hidup Bersih dan Sehat menurut Weda .', 638,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami Sejarah Perkembangan Agama Hindu di Asia.', 639,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami Upaweda , Wedangga , dan Nibhanda .', 640,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Atman, Asta Aiswarya, dan Catur Marga.', 641,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Susila', 'Susila Memahami Tri Hita Karana , Catur Purusa Artha , serta Panca Yama Brata dan Panca Niyama Brata .', 642,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Acara', 'Acara Memahami Upakara, Dharma Gita, serta Budaya Hidup Bersih dan Sehat menurut Weda .', 643,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami Sejarah Perkembangan Agama Hindu di Asia.', 644,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami Dharmasastra .', 645,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Karmaphala dan Punarbhawa.', 646,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Susila', 'Susila Memahami ajaran Catur Warna.', 647,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Acara', 'Acara Memahami Yadnya dan Ramayana dan Mahabhrata.', 648,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami Corak Keagamaan Hindu di dunia.', 649,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami Kodifikasi Weda dan Ajaran Upanisad .', 650,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Darsana dan Moksa .', 651,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Susila', 'Susila Memahami konsep Keluarga Sukhinah dan Karakter Kepemimpinan Hindu.', 652,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Acara', 'Acara Memahami Seni Keagamaan Hindu serta', 653,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami Corak Keagamaan Hindu di dunia.', 654,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sejarah Agama Hindu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kitab Suci Weda', 'Kitab Suci Weda Memahami Kodifikasi Weda dan Ajaran Upanisad .', 655,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kitab Suci Weda')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kitab Suci Weda');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sraddha dan Bhakti', 'Sraddha dan Bhakti Memahami Darsana dan Moksa .', 656,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sraddha dan Bhakti')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sraddha dan Bhakti');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Susila', 'Susila Memahami konsep Keluarga Sukhinah dan Karakter Kepemimpinan Hindu.', 657,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Susila')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Susila');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Acara', 'Acara Memahami Seni Keagamaan Hindu serta', 658,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Acara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Acara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Sejarah Agama Hindu', 'Sejarah Agama Hindu Memahami Corak Keagamaan Hindu di dunia.', 659,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Sejarah Agama Hindu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Sejarah Agama Hindu');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Pendidikan Agama Buddha';
  if v_subj is null then raise exception 'Mapel Pendidikan Agama Buddha tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Sejarah', 'Sejarah Memahami identitas diri dan keluarganya, serta memiliki keterbukaan untuk menghargai perbedaan identitas dan budaya teman-temannya di lingkungan rumah, sekolah, dan rumah ibadah. murid mengamalkan sifat-sifat kehidupan para Bodhisattva, para Buddha, siswa Buddha atau tokoh Buddhis inspiratif dalam menyayangi diri sendiri dengan menjaga kesehatan fisik dan batin, membiasakan diri untuk bersikap hormat dan menjaga ucapan di lingkungannya sesuai kisah Jataka.', 700,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Ritual', 'Ritual Memahami identitas agama Buddha dan kepercayaan lainnya dalam suatu kelompok dengan anggota yang beragam identitas agama dan kepercayaan. murid memahami simbol-simbol keagamaan Buddha, agama dan kepercayaan lain di lingkungan rumah dan sekolahnya.', 701,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Etika', 'Etika Mengamalkan aturan dan sopan santun di lingkungan rumah, sekolah, dan rumah ibadah. murid memahami pergaulan untuk mempertahankan hidup dalam hubungannya dengan orang lain. murid memahami musyawarah sederhana untuk mufakat di lingkungan sekolahnya berlandaskan nilai-nilai empat sifat luhur, hukum karma dan Pancasila dasar negara berdasarkan pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 702,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Sejarah', 'Sejarah Memahami identitas diri dan keluarganya, serta memiliki keterbukaan untuk menghargai perbedaan identitas dan budaya teman-temannya di lingkungan rumah, sekolah, dan rumah ibadah. murid mengamalkan sifat-sifat kehidupan para Bodhisattva, para Buddha, siswa Buddha atau tokoh Buddhis inspiratif dalam menyayangi diri sendiri dengan menjaga kesehatan fisik dan batin, membiasakan diri untuk bersikap hormat dan menjaga ucapan di lingkungannya sesuai kisah Jataka.', 703,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Ritual', 'Ritual Memahami identitas agama Buddha dan kepercayaan lainnya dalam suatu kelompok dengan anggota yang beragam identitas agama dan kepercayaan. murid memahami simbol-simbol keagamaan Buddha, agama dan kepercayaan lain di lingkungan rumah dan sekolahnya.', 704,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Etika', 'Etika Mengamalkan aturan dan sopan santun di lingkungan rumah, sekolah, dan rumah ibadah. murid memahami pergaulan untuk mempertahankan hidup dalam hubungannya dengan orang lain. murid memahami musyawarah sederhana untuk mufakat di lingkungan sekolahnya berlandaskan nilai-nilai empat sifat luhur, hukum karma dan Pancasila dasar negara berdasarkan pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 705,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Sejarah', 'Sejarah Memahami identitas Buddha Sakyamuni, sebagai dasar keyakinan terhadap Agama Buddha. murid memahami budaya dan bahasa dalam agama Buddha serta memiliki keterbukaan untuk menghargai perbedaan identitas dan budaya orang lain di lingkungan tempat tinggalnya. murid meneladan Buddha Sakyamuni dalam menghargai sesama manusia, menyelesaikan masalah pergaulan di lingkungan terdekatnya, lingkungan sekolah dan rumah ibadah.', 706,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Ritual', 'Ritual Memahami doa Buddhis dalam kegiatan sehari-hari berdasarkan keyakinan kepada Ketuhanan Yang Maha Esa dan Triratna. murid menghargai identitas masing-masing aliran atau tradisi dalam agama Buddha dan bersatu dalam perbedaan.', 707,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Etika', 'Etika Mengamalkan nilai-nilai Pancasila Buddhis berlandaskan pada nilai-nilai Hukum Sebab Akibat yang Saling Bergantungan dalam melaksanakan aturan dan sopan santun; murid mengamalkan kesempurnaan ( pāramī ), sikap tolong menolong antarsesama dalam menyelesaikan masalah sosial, kebersihan, dan kelestarian lingkungan secara musyawarah mufakat di rumah, sekolah, dan rumah ibadah sebagai dasar keyakinan terhadap Agama Buddha, melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 708,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Sejarah', 'Sejarah Memahami identitas Buddha Sakyamuni, sebagai dasar keyakinan terhadap Agama Buddha. murid memahami budaya dan bahasa dalam agama Buddha serta memiliki keterbukaan untuk menghargai perbedaan identitas dan budaya orang lain di lingkungan tempat tinggalnya. murid meneladan Buddha Sakyamuni dalam menghargai sesama manusia, menyelesaikan masalah pergaulan di lingkungan terdekatnya, lingkungan sekolah dan rumah ibadah.', 709,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Ritual', 'Ritual Memahami doa Buddhis dalam kegiatan sehari-hari berdasarkan keyakinan kepada Ketuhanan Yang Maha Esa dan Triratna. murid menghargai identitas masing-masing aliran atau tradisi dalam agama Buddha dan bersatu dalam perbedaan.', 710,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Etika', 'Etika Mengamalkan nilai-nilai Pancasila Buddhis berlandaskan pada nilai-nilai Hukum Sebab Akibat yang Saling Bergantungan dalam melaksanakan aturan dan sopan santun; murid mengamalkan kesempurnaan ( pāramī ), sikap tolong menolong antarsesama dalam menyelesaikan masalah sosial, kebersihan, dan kelestarian lingkungan secara musyawarah mufakat di rumah, sekolah, dan rumah ibadah sebagai dasar keyakinan terhadap Agama Buddha, melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 711,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Sejarah', 'Sejarah Meneladani Buddha Sakyamuni dalam menghadapi hambatan untuk meraih kesuksesan; meneladan kehidupan Buddha Sakyamuni dalam menyelesaikan masalah kehidupan individu dan sosial; murid memahami konsep dasar musyawarah mufakat dalam kehidupan Buddha Sakyamuni.', 712,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Ritual', 'Ritual Memahami keragaman upacara puja dan meditasi ketenangan dari berbagai aliran atau tradisi Agama Buddha. murid mengamalkan sikap bersatu dalam perbedaan dengan berperan serta melakukan dialog moderasi beragama.', 713,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Etika', 'Etika Mengamalkan nilai-nilai Buddhadharma, Pancasila Buddhis, dan nilai-nilai Pancasila dasar negara berlandaskan pada nilai-nilai Hukum Sebab Akibat yang Saling Bergantungan. murid memahami hak dan kewajiban, permasalahan dan solusinya di rumah, sekolah, dan rumah ibadah sebagai dasar keyakinan terhadap Agama Buddha, melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 714,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sejarah', 'Sejarah Meneladani Buddha Sakyamuni dalam menghadapi hambatan untuk meraih kesuksesan; meneladan kehidupan Buddha Sakyamuni dalam menyelesaikan masalah kehidupan individu dan sosial; murid memahami konsep dasar musyawarah mufakat dalam kehidupan Buddha Sakyamuni.', 715,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Ritual', 'Ritual Memahami keragaman upacara puja dan meditasi ketenangan dari berbagai aliran atau tradisi Agama Buddha. murid mengamalkan sikap bersatu dalam perbedaan dengan berperan serta melakukan dialog moderasi beragama.', 716,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Etika', 'Etika Mengamalkan nilai-nilai Buddhadharma, Pancasila Buddhis, dan nilai-nilai Pancasila dasar negara berlandaskan pada nilai-nilai Hukum Sebab Akibat yang Saling Bergantungan. murid memahami hak dan kewajiban, permasalahan dan solusinya di rumah, sekolah, dan rumah ibadah sebagai dasar keyakinan terhadap Agama Buddha, melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 717,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sejarah', 'Sejarah Memahami sifat-sifat Buddha Sakyamuni, para penyokong Buddha, siswa-siswa utama, tokoh Buddhis inspiratif, peristiwa monumental setelah Buddha Sakyamuni Parinibbana, untuk diteladan dan dilestarikan dalam kehidupan sehari-hari dengan bijaksana dalam berperilaku terhadap diri sendiri, sesama manusia, masyarakat, dan lingkungan sekitar.', 718,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Ritual', 'Ritual Memahami meditasi hidup berkesadaran, budaya menghormat ( pūja ), hari raya agama Buddha, tempat-tempat ziarah Agama Buddha, melakukan ziarah ke tempat suci Agama Buddha, kunjungan ke tempat ibadah agama dan kepercayaan lain, menghargai tradisi Agama Buddha di Indonesia, dan melakukan dialog kerukunan umat beragama.', 719,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Etika', 'Etika Memahami nilai-nilai ajaran moralitas, jalan Bodhisattva yaitu Paññadika Bodhisattva, Saddhadika Bodhisattva, Viriyadika Bodhisattva; hukum karma dan kelahiran kembali, hak dan kewajiban moral terhadap sesama dan lingkungan, untuk mewujudkan kehidupan yang harmonis sebagai warga negara dalam menentukan sikap terhadap kesetaraan gender, pergaulan dan permasalahan remaja di lingkungan sekitar melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 720,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Sejarah', 'Sejarah Memahami sifat-sifat Buddha Sakyamuni, para penyokong Buddha, siswa-siswa utama, tokoh Buddhis inspiratif, peristiwa monumental setelah Buddha Sakyamuni Parinibbana, untuk diteladan dan dilestarikan dalam kehidupan sehari-hari dengan bijaksana dalam berperilaku terhadap diri sendiri, sesama manusia, masyarakat, dan lingkungan sekitar.', 721,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Ritual', 'Ritual Memahami meditasi hidup berkesadaran, budaya menghormat ( pūja ), hari raya agama Buddha, tempat-tempat ziarah Agama Buddha, melakukan ziarah ke tempat suci Agama Buddha, kunjungan ke tempat ibadah agama dan kepercayaan lain, menghargai tradisi Agama Buddha di Indonesia, dan melakukan dialog kerukunan umat beragama.', 722,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Etika', 'Etika Memahami nilai-nilai ajaran moralitas, jalan Bodhisattva yaitu Paññadika Bodhisattva, Saddhadika Bodhisattva, Viriyadika Bodhisattva; hukum karma dan kelahiran kembali, hak dan kewajiban moral terhadap sesama dan lingkungan, untuk mewujudkan kehidupan yang harmonis sebagai warga negara dalam menentukan sikap terhadap kesetaraan gender, pergaulan dan permasalahan remaja di lingkungan sekitar melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 723,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Sejarah', 'Sejarah Memahami sifat-sifat Buddha Sakyamuni, para penyokong Buddha, siswa-siswa utama, tokoh Buddhis inspiratif, peristiwa monumental setelah Buddha Sakyamuni Parinibbana, untuk diteladan dan dilestarikan dalam kehidupan sehari-hari dengan bijaksana dalam berperilaku terhadap diri sendiri, sesama manusia, masyarakat, dan lingkungan sekitar.', 724,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Ritual', 'Ritual Memahami meditasi hidup berkesadaran, budaya menghormat ( pūja ), hari raya agama Buddha, tempat-tempat ziarah Agama Buddha, melakukan ziarah ke tempat suci Agama Buddha, kunjungan ke tempat ibadah agama dan kepercayaan lain, menghargai tradisi Agama Buddha di Indonesia, dan melakukan dialog kerukunan umat beragama.', 725,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Etika', 'Etika Memahami nilai-nilai ajaran moralitas, jalan Bodhisattva yaitu Paññadika Bodhisattva, Saddhadika Bodhisattva, Viriyadika Bodhisattva; hukum karma dan kelahiran kembali, hak dan kewajiban moral terhadap sesama dan lingkungan, untuk mewujudkan kehidupan yang harmonis sebagai warga negara dalam menentukan sikap terhadap kesetaraan gender, pergaulan dan permasalahan remaja di lingkungan sekitar melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 726,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sejarah', 'Sejarah Memahami penyiaran Agama Buddha, meneladan perjuangan pelaku sejarah Agama Buddha masa kini.', 727,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Ritual', 'Ritual Memahami meditasi ketenangan batin dengan keyakinan.', 728,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Etika', 'Etika Memahami nilai-nilai moderasi beragama berdasarkan Buddhadharma sebagai dasar dalam memaknai fenomena dan masalah kehidupan. murid memahami ilmu pengetahuan dan teknologi berdasarkan nilai-nilai agama Buddha. murid memahami nilai-nilai Hukum Kebenaran Mutlak melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 729,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sejarah', 'Sejarah Memahami sikap tokoh pendukung Agama Buddha, pelaku sejarah Buddhis lokal, nasional,', 730,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Ritual', 'Ritual Memahami meditasi ketenangan batin dengan keyakinan.', 731,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Etika', 'Etika Memahami nilai-nilai moderasi beragama berdasarkan Buddhadharma sebagai dasar dalam memaknai fenomena dan masalah kehidupan. murid memahami ilmu pengetahuan dan teknologi berdasarkan nilai-nilai agama Buddha. murid memahami nilai-nilai Hukum Kebenaran Mutlak melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 732,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Etika');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sejarah', 'Sejarah Memahami sikap tokoh pendukung Agama Buddha, pelaku sejarah Buddhis lokal, nasional,', 733,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Ritual', 'Ritual Memahami meditasi ketenangan batin dengan keyakinan.', 734,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Ritual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Ritual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Etika', 'Etika Memahami nilai-nilai moderasi beragama berdasarkan Buddhadharma sebagai dasar dalam memaknai fenomena dan masalah kehidupan. murid memahami ilmu pengetahuan dan teknologi berdasarkan nilai-nilai agama Buddha. murid memahami nilai-nilai Hukum Kebenaran Mutlak melalui pembelajaran ramah anak serta mencerminkan kehidupan yang moderat.', 735,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Etika')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Etika');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Pendidikan Agama Khonghucu';
  if v_subj is null then raise exception 'Mapel Pendidikan Agama Khonghucu tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami riwayat dan keluarga Nabi Kŏngzĭ ( 孔 子 ), kisah keteladanan bakti para tokoh agama Khonghucu (Rújiào 儒 教 ), kisah keteladanan sifat solidaritas sesama sahabat dari tokoh agama Khonghucu.', 800,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami ayat-ayat suci yang terdapat dalam kitab Bakti (Xiàojīng 孝 经 ), Sìshū ( 四 书 ) dan Wŭjīng ( 五 经 ) yang berkaitan dengan kisah anak berbakti dan keteladanan Nabi Kŏngzĭ ( 孔 子 ).', 801,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Keimanan', 'Keimanan Memahami konsep Tiān ( 天 ) dalam agama Khonghucu bahwa manusia diciptakan Tiān ( 天 ) melalui kedua orang tua dan peran keberadaan leluhur dalam kehidupan manusia serta Nabi Kŏngzĭ ( 孔 子 ) sebagai genta rohani Tiān ( 天 ), Tiān Zhī Mùduó ( 天 之 木 铎 ).', 802,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami sikap dalam berdoa dan menghormat, sembahyang kepada Tiān ( 天 ), Nabi Kŏngzĭ ( 孔 子 ), dan leluhur serta perlengkapan sembahyang di altar.', 803,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami sikap bakti dan hormat kepada orang tua sebagai wujud hormat kepada Tiān ( 天 ), pembiasaan berdoa sebelum maupun sesudah beraktivitas, dan sikap toleransi dengan teman, serta sikap tanggung jawab terhadap kebutuhan diri sendiri.', 804,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami riwayat dan keluarga Nabi Kŏngzĭ ( 孔 子 ), kisah keteladanan bakti para tokoh agama Khonghucu (Rújiào 儒 教 ), kisah keteladanan sifat solidaritas sesama sahabat dari tokoh agama Khonghucu.', 805,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami ayat-ayat suci yang terdapat dalam kitab Bakti (Xiàojīng 孝 经 ), Sìshū ( 四 书 ) dan Wŭjīng ( 五 经 ) yang berkaitan dengan kisah anak berbakti dan keteladanan Nabi Kŏngzĭ ( 孔 子 ).', 806,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Keimanan', 'Keimanan Memahami konsep Tiān ( 天 ) dalam agama Khonghucu bahwa manusia diciptakan Tiān ( 天 ) melalui kedua orang tua dan peran keberadaan leluhur dalam kehidupan manusia serta Nabi Kŏngzĭ ( 孔 子 ) sebagai genta rohani Tiān ( 天 ), Tiān Zhī Mùduó ( 天 之 木 铎 ).', 807,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Fase A - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami sikap dalam berdoa dan menghormat, sembahyang kepada Tiān ( 天 ), Nabi Kŏngzĭ ( 孔 子 ), dan leluhur serta perlengkapan sembahyang di altar.', 808,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami sikap bakti dan hormat kepada orang tua sebagai wujud hormat kepada Tiān ( 天 ), pembiasaan berdoa sebelum maupun sesudah beraktivitas, dan sikap toleransi dengan teman, serta sikap tanggung jawab terhadap kebutuhan diri sendiri.', 809,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Fase A - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami tentang watak sejati ( xìng 性 ) menurut pendapat Mèngzĭ ( 孟 子 ), sikap teladan dari murid-murid Nabi Kŏngzĭ ( 孔 子 ), riwayat Nabi Kŏngzĭ ( 孔 子 ) sebagai genta rohani Tiān ( 天 ) (Tiān Zhī Mùduó 天 之 木 铎 ), tugas suci pengembaraan Nabi Kŏngzĭ ( 孔 子 ), Zhū Xī ( 朱 熹 ) sebagai tokoh pembaharuan agama Khonghucu (Rújiào 儒 教 ), keteladanan ibunda Nabi Kŏngzĭ ( 孔 子 ), ibunda Mèngzĭ ( 孟 子 ), ibunda Ōuyáng Xiū ( 欧 阳 修 ), dan ibunda Yuè Fēi ( 岳 飛 ).', 810,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami tiga kesukaan yang membawa faedah dan tiga kesukaan yang membawa celaka, bagian-bagian kitab suci yang pokok (Sìshū 四 书 ) dan yang mendasari (Wŭjīng 五 经 ), ayat dalam kitab Sìshū ( 四 书 ) yang berkaitan dengan delapan kebajikan ( bādé 八 德 ).', 811,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Keimanan', 'Keimanan Memahami makna persembahyangan kepada Tiān ( 天 ), Nabi Kŏngzĭ ( 孔 子 ), para suci ( shénmíng 神 明 ) dan leluhur, tanda-tanda khusus menjelang wafat Nabi Kŏngzĭ ( 孔 子 ), nilai-nilai delapan keimanan ( bāchéngzhēnguī 八 诚 箴 规 ), cita-cita mulia dan semangat belajar Nabi Kŏngzĭ ( 孔 子 ).', 812,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami peralatan dan perlengkapan sembahyang dan penataannya di altar leluhur, tata cara menancapkan dupa dalam bersembahyang kepada Tiān ( 天 ), Nabi Kŏngzĭ ( 孔 子 ), para suci ( shénmíng 神 明 ) dan leluhur, sikap berdoa ( bào xīn bādé 抱 心 八 德 ), tata cara dan pelaksanaan ibadah di lĭtáng ( 礼 堂 ) / miào ( 庙 ) /klenteng/kelenteng.', 813,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami sikap dan perilaku luhur Nabi Kŏngzĭ ( 孔 子 ), teladan murid-murid Nabi Kŏngzĭ ( 孔 子 ), menghargai waktu, berhati-hati, saling mengasihi sesama manusia, perilaku sesuai dengan delapan kebajikan ( bādé 八 德 ), mudah bergaul tanpa membedakan, mau mengakui kesalahan dan memperbaiki diri.', 814,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami tentang watak sejati ( xìng 性 ) menurut pendapat Mèngzĭ ( 孟 子 ), sikap teladan dari murid-murid Nabi Kŏngzĭ ( 孔 子 ), riwayat Nabi Kŏngzĭ ( 孔 子 ) sebagai genta rohani Tiān ( 天 ) (Tiān Zhī Mùduó 天 之 木 铎 ), tugas suci pengembaraan Nabi Kŏngzĭ ( 孔 子 ), Zhū Xī ( 朱 熹 ) sebagai tokoh pembaharuan agama Khonghucu (Rújiào 儒 教 ), keteladanan ibunda Nabi Kŏngzĭ ( 孔 子 ), ibunda Mèngzĭ ( 孟 子 ), ibunda Ōuyáng Xiū ( 欧 阳 修 ), dan ibunda Yuè Fēi ( 岳 飛 ).', 815,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami tiga kesukaan yang membawa faedah dan tiga kesukaan yang membawa celaka, bagian-bagian kitab suci yang pokok (Sìshū 四 书 ) dan yang mendasari (Wŭjīng 五 经 ), ayat dalam kitab Sìshū ( 四 书 ) yang berkaitan dengan delapan kebajikan ( bādé 八 德 ).', 816,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Keimanan', 'Keimanan Memahami makna persembahyangan kepada Tiān ( 天 ), Nabi Kŏngzĭ ( 孔 子 ), para suci ( shénmíng 神 明 ) dan leluhur, tanda-tanda khusus menjelang wafat Nabi Kŏngzĭ ( 孔 子 ), nilai-nilai delapan keimanan ( bāchéngzhēnguī 八 诚 箴 规 ), cita-cita mulia dan semangat belajar Nabi Kŏngzĭ ( 孔 子 ).', 817,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami peralatan dan perlengkapan sembahyang dan penataannya di altar leluhur, tata cara menancapkan dupa dalam bersembahyang kepada Tiān ( 天 ), Nabi Kŏngzĭ ( 孔 子 ), para suci ( shénmíng 神 明 ) dan leluhur, sikap berdoa ( bào xīn bādé 抱 心 八 德 ), tata cara dan pelaksanaan ibadah di lĭtáng ( 礼 堂 ) / miào ( 庙 ) /klenteng/kelenteng.', 818,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami sikap dan perilaku luhur Nabi Kŏngzĭ ( 孔 子 ), teladan murid-murid Nabi Kŏngzĭ ( 孔 子 ), menghargai waktu, berhati-hati, saling mengasihi sesama manusia, perilaku sesuai dengan delapan kebajikan ( bādé 八 德 ), mudah bergaul tanpa membedakan, mau mengakui kesalahan dan memperbaiki diri.', 819,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami tentang watak sejati ( xìng 性 ) menurut pendapat Mèngzĭ ( 孟 子 ), sikap teladan dari murid-murid Nabi Kŏngzĭ ( 孔 子 ), riwayat Nabi Kŏngzĭ ( 孔 子 ) sebagai genta rohani Tiān ( 天 ) (Tiān Zhī Mùduó 天 之 木 铎 ), tugas suci pengembaraan Nabi Kŏngzĭ ( 孔 子 ), Zhū Xī ( 朱 熹 ) sebagai tokoh pembaharuan agama Khonghucu (Rújiào 儒 教 ), keteladanan ibunda Nabi Kŏngzĭ ( 孔 子 ), ibunda Mèngzĭ ( 孟 子 ), ibunda Ōuyáng Xiū ( 欧 阳 修 ), dan ibunda Yuè Fēi ( 岳 飛 ).', 820,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami ayat-ayat dalam kitab Sìshū ( 四 书 ) dan Wŭjīng ( 五 经 ) tentang Nabi Kŏngzĭ ( 孔 子 ) sebagai Tiān Zhī Mùduó ( 天 之 木 铎 ), persaudaraan dalam pergaulan, rasa cinta tanah air, empat pantangan sìwù ( 四 勿 ), dan yang berhubungan dengan konsep sāncái ( 三 才 ).', 821,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Keimanan', 'Keimanan Memahami bahwa sembahyang adalah pokok dari agama, definisi iman, hukum yīnyáng ( 阴 阳 ) sebagai dasar hukum alam semesta, konsep Tiga Dasar Kenyataan ( sāncái 三 才 ).', 822,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami hari raya/sembahyang kepada Tiān ( 天 ), Nabi Kŏngzĭ ( 孔 子 ), shénmíng ( 神 明 ), dan leluhur sebagai wujud kesusilaan (lĭ 礼 ), perlengkapan dan peralatan sembahyang sehingga menumbuhkan keimanan dan kepribadian luhur.', 823,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami sikap cinta kasih kepada seluruh makhluk ciptaan Tiān ( 天 ), cinta tanah air, hidup tepa salira dan harmonis kepada sesama, bakti kepada Tiāndìrén ( 天 地 人 ), prinsip empat pantangan ( sìwù 四 勿 ) dan lima hubungan kemasyarakatan ( wŭlún 五 伦 ) dalam keseharian.', 824,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami tentang watak sejati ( xìng 性 ) menurut pendapat Mèngzĭ ( 孟 子 ), sikap teladan dari murid-murid Nabi Kŏngzĭ ( 孔 子 ), riwayat Nabi Kŏngzĭ ( 孔 子 ) sebagai genta rohani Tiān ( 天 ) (Tiān Zhī Mùduó 天 之 木 铎 ), tugas suci pengembaraan Nabi Kŏngzĭ ( 孔 子 ), Zhū Xī ( 朱 熹 ) sebagai tokoh pembaharuan agama Khonghucu (Rújiào 儒 教 ), keteladanan ibunda Nabi Kŏngzĭ ( 孔 子 ), ibunda Mèngzĭ ( 孟 子 ), ibunda Ōuyáng Xiū ( 欧 阳 修 ), dan ibunda Yuè Fēi ( 岳 飛 ).', 825,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami ayat-ayat dalam kitab Sìshū ( 四 书 ) dan Wŭjīng ( 五 经 ) tentang Nabi Kŏngzĭ ( 孔 子 ) sebagai Tiān Zhī Mùduó ( 天 之 木 铎 ), persaudaraan dalam pergaulan, rasa cinta tanah air, empat pantangan sìwù ( 四 勿 ), dan yang berhubungan dengan konsep sāncái ( 三 才 ).', 826,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Keimanan', 'Keimanan Memahami bahwa sembahyang adalah pokok dari agama, definisi iman, hukum yīnyáng ( 阴 阳 ) sebagai dasar hukum alam semesta, konsep Tiga Dasar Kenyataan ( sāncái 三 才 ).', 827,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Fase C - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami hari raya/sembahyang kepada Tiān ( 天 ), Nabi Kŏngzĭ ( 孔 子 ), shénmíng ( 神 明 ), dan leluhur sebagai wujud kesusilaan (lĭ 礼 ), perlengkapan dan peralatan sembahyang sehingga menumbuhkan keimanan dan kepribadian luhur.', 828,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami sikap cinta kasih kepada seluruh makhluk ciptaan Tiān ( 天 ), cinta tanah air, hidup tepa salira dan harmonis kepada sesama, bakti kepada Tiāndìrén ( 天 地 人 ), prinsip empat pantangan ( sìwù 四 勿 ) dan lima hubungan kemasyarakatan ( wŭlún 五 伦 ) dalam keseharian.', 829,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Fase C - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami rangkaian wahyu dalam agama Khonghucu dari nabi purba, raja suci sampai dengan Nabi Kŏngzĭ ( 孔 子 ), keteladanan murid-murid Nabi Kŏngzĭ ( 孔 子 ) dan orang-orang besar, serta perkembangan kehidupan beragama dan bernegara di Indonesia.', 830,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami teks kitab Sìshū ( 四 书 ) dan Wŭjīng ( 五 经 ) serta Xiàojīng ( 孝 经 ) sebagai sumber pengetahuan yang melandasi sejarah suci, keimanan, tata ibadah dan keteladanan perilaku Jūnzĭ ( 君 子 ).', 831,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Keimanan', 'Keimanan Memahami Tiān ( 天 ), kenabian Nabi Kŏngzĭ ( 孔 子 ), dan watak sejati ( xìng 性 ).', 832,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami ritual keagamaan kepada Tiān ( 天 ), dì ( 地 ) dan rén ( 人 ) dalam agama Khonghucu.', 833,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami berperilaku sesuai dengan predikat yang diembannya baik sebagai diri pribadi, bagian dari keluarga, masyarakat, bangsa, negara dan dunia dengan berpedoman pada dìziguī ( 弟 子 规 ), wŭcháng ( 五 常 ) dan delapan kebajikan ( bādé 八 德 ).', 834,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami rangkaian wahyu dalam agama Khonghucu dari nabi purba, raja suci sampai dengan Nabi Kŏngzĭ ( 孔 子 ), keteladanan murid-murid Nabi Kŏngzĭ ( 孔 子 ) dan orang-orang besar, serta perkembangan kehidupan beragama dan bernegara di Indonesia.', 835,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami teks kitab Sìshū ( 四 书 ) dan Wŭjīng ( 五 经 ) serta Xiàojīng ( 孝 经 ) sebagai sumber pengetahuan yang melandasi sejarah suci, keimanan, tata ibadah dan keteladanan perilaku Jūnzĭ ( 君 子 ).', 836,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Keimanan', 'Keimanan Memahami Tiān ( 天 ), kenabian Nabi Kŏngzĭ ( 孔 子 ), dan watak sejati ( xìng 性 ).', 837,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami ritual keagamaan kepada Tiān ( 天 ), dì ( 地 ) dan rén ( 人 ) dalam agama Khonghucu.', 838,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami berperilaku sesuai dengan predikat yang diembannya baik sebagai diri pribadi, bagian dari keluarga, masyarakat, bangsa, negara dan dunia dengan berpedoman pada dìziguī ( 弟 子 规 ), wŭcháng ( 五 常 ) dan delapan kebajikan ( bādé 八 德 ).', 839,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami rangkaian wahyu dalam agama Khonghucu dari nabi purba, raja suci sampai dengan Nabi Kŏngzĭ ( 孔 子 ), keteladanan murid-murid Nabi Kŏngzĭ ( 孔 子 ) dan orang-orang besar, serta perkembangan kehidupan beragama dan bernegara di Indonesia.', 840,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami teks kitab Sìshū ( 四 书 ) dan Wŭjīng ( 五 经 ) serta Xiàojīng ( 孝 经 ) sebagai sumber pengetahuan yang melandasi sejarah suci, keimanan, tata ibadah dan keteladanan perilaku Jūnzĭ ( 君 子 ).', 841,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Keimanan', 'Keimanan Memahami Tiān ( 天 ), kenabian Nabi Kŏngzĭ ( 孔 子 ), dan watak sejati ( xìng 性 ).', 842,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Fase D - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami ritual keagamaan kepada Tiān ( 天 ), dì ( 地 ) dan rén ( 人 ) dalam agama Khonghucu.', 843,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami berperilaku sesuai dengan predikat yang diembannya baik sebagai diri pribadi, bagian dari keluarga, masyarakat, bangsa, negara dan dunia dengan berpedoman pada dìziguī ( 弟 子 规 ), wŭcháng ( 五 常 ) dan delapan kebajikan ( bādé 八 德 ).', 844,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Fase D - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sejarah Suci', 'Sejarah Suci Memahami karya dan nilai keteladanan para nabi, raja suci dan tokoh Khonghucu, kisah hidup murid Nabi Kŏngzĭ ( 孔 子 ).', 845,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami fase perkembangan kitab-kitab suci agama Khonghucu dan bagian-bagian Kitab Wŭjīng ( 五 经 ).', 846,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Keimanan', 'Keimanan Memahami kebesaran jalan suci Tiān (Tiāndào 天 道 ), kekuasaan hukum suci Tiān (Tiānlĭ 天 理 ), makna diturunkannya wahyu Tiān ( 天 ) dalam agama Khonghucu, konsep dasar dan prinsip yīnyáng ( 阴 阳 ).', 847,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami hakikat dan makna ibadah persembahyangan kepada Tiān ( 天 ).', 848,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami hakikat dan sifat dasar manusia, serta sikap moderasi beragama.', 849,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sejarah Suci', 'Sejarah Suci', 850,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami fase perkembangan kitab-kitab suci agama Khonghucu dan bagian-bagian Kitab Wŭjīng ( 五 经 ).', 851,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keimanan', 'Keimanan Memahami kebesaran jalan suci Tiān (Tiāndào 天 道 ), kekuasaan hukum suci Tiān (Tiānlĭ 天 理 ), makna diturunkannya wahyu Tiān ( 天 ) dalam agama Khonghucu, konsep dasar dan prinsip yīnyáng ( 阴 阳 ).', 852,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami hakikat dan makna ibadah persembahyangan kepada Tiān ( 天 ).', 853,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami hakikat dan sifat dasar manusia, serta sikap moderasi beragama.', 854,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Perilaku Junzi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sejarah Suci', 'Sejarah Suci', 855,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Sejarah Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Sejarah Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kitab Suci', 'Kitab Suci Memahami fase perkembangan kitab-kitab suci agama Khonghucu dan bagian-bagian Kitab Wŭjīng ( 五 经 ).', 856,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Kitab Suci')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Kitab Suci');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Keimanan', 'Keimanan Memahami kebesaran jalan suci Tiān (Tiāndào 天 道 ), kekuasaan hukum suci Tiān (Tiānlĭ 天 理 ), makna diturunkannya wahyu Tiān ( 天 ) dalam agama Khonghucu, konsep dasar dan prinsip yīnyáng ( 阴 阳 ).', 857,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Fase F - Semester 1', 'Keimanan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Keimanan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Tata Ibadah', 'Tata Ibadah Memahami hakikat dan makna ibadah persembahyangan kepada Tiān ( 天 ).', 858,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Tata Ibadah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Tata Ibadah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Perilaku Junzi', 'Perilaku Jūnzĭ ( 君 子 ) Memahami hakikat dan sifat dasar manusia, serta sikap moderasi beragama.', 859,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Fase F - Semester 2', 'Perilaku Junzi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Perilaku Junzi');
end $$;
