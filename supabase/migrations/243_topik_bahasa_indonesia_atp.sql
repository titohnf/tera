-- ============================================================
-- Topik Bahasa Indonesia dari Usulan ATP (kelas yang belum ada), 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Indonesia';
  if v_subj is null then raise exception 'Mapel Bahasa Indonesia tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Mengenal huruf vokal dan konsonan', 'Siswa dapat memahami dan menerapkan mengenal huruf vokal dan konsonan dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 200,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Mengenal huruf vokal dan konsonan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Mengenal huruf vokal dan konsonan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Menyimak dan menirukan bunyi, kata, dan kalimat sederhana', 'Siswa dapat memahami dan menerapkan menyimak dan menirukan bunyi, kata, dan kalimat sederhana dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 201,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Menyimak dan menirukan bunyi, kata, dan kalimat sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Menyimak dan menirukan bunyi, kata, dan kalimat sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Membaca suku kata dan kata', 'Siswa dapat memahami dan menerapkan membaca suku kata dan kata dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 202,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Membaca suku kata dan kata')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Membaca suku kata dan kata');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Menulis huruf dan kata', 'Siswa dapat memahami dan menerapkan menulis huruf dan kata dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 203,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Fase A - Semester 1', 'Menulis huruf dan kata')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Fase A - Semester 1' and t.topic = 'Menulis huruf dan kata');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Membaca kalimat sederhana', 'Siswa dapat memahami dan menerapkan membaca kalimat sederhana dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 204,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Membaca kalimat sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Membaca kalimat sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Menulis kalimat dengan huruf kapital dan tanda titik', 'Siswa dapat memahami dan menerapkan menulis kalimat dengan huruf kapital dan tanda titik dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 205,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Menulis kalimat dengan huruf kapital dan tanda titik')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Menulis kalimat dengan huruf kapital dan tanda titik');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Bercerita tentang diri dan keluarga', 'Siswa dapat memahami dan menerapkan bercerita tentang diri dan keluarga dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 206,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Bercerita tentang diri dan keluarga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Bercerita tentang diri dan keluarga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Menyimak cerita pendek bergambar', 'Siswa dapat memahami dan menerapkan menyimak cerita pendek bergambar dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 207,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Fase A - Semester 2', 'Menyimak cerita pendek bergambar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Fase A - Semester 2' and t.topic = 'Menyimak cerita pendek bergambar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Membaca nyaring dan memahami ide pokok paragraf', 'Siswa dapat memahami dan menerapkan membaca nyaring dan memahami ide pokok paragraf dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 208,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Membaca nyaring dan memahami ide pokok paragraf')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Membaca nyaring dan memahami ide pokok paragraf');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Menulis teks deskripsi sederhana', 'Siswa dapat memahami dan menerapkan menulis teks deskripsi sederhana dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 209,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Menulis teks deskripsi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Menulis teks deskripsi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Menyimak dan menceritakan dongeng/fabel', 'Siswa dapat memahami dan menerapkan menyimak dan menceritakan dongeng/fabel dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 210,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Menyimak dan menceritakan dongeng/fabel')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Menyimak dan menceritakan dongeng/fabel');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kosakata sinonim dan antonim', 'Siswa dapat memahami dan menerapkan kosakata sinonim dan antonim dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 211,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Fase B - Semester 1', 'Kosakata sinonim dan antonim')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Kosakata sinonim dan antonim');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Teks petunjuk dan prosedur sederhana', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks petunjuk dan prosedur sederhana, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 212,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Teks petunjuk dan prosedur sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Teks petunjuk dan prosedur sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Menulis surat pendek', 'Siswa dapat memahami dan menerapkan menulis surat pendek dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 213,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Menulis surat pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Menulis surat pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Puisi dan pantun', 'Siswa dapat memahami dan menerapkan puisi dan pantun dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 214,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Puisi dan pantun')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Puisi dan pantun');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Presentasi lisan tentang pengalaman', 'Siswa dapat memahami dan menerapkan presentasi lisan tentang pengalaman dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 215,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Fase B - Semester 2', 'Presentasi lisan tentang pengalaman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Presentasi lisan tentang pengalaman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Teks narasi: unsur tokoh, latar, alur', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks narasi: unsur tokoh, latar, alur, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 216,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Teks narasi: unsur tokoh, latar, alur')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Teks narasi: unsur tokoh, latar, alur');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Ide pokok dan ide pendukung', 'Siswa dapat memahami dan menerapkan ide pokok dan ide pendukung dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 217,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Ide pokok dan ide pendukung')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Ide pokok dan ide pendukung');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Kalimat tanya dan kalimat perintah', 'Siswa dapat memahami dan menerapkan kalimat tanya dan kalimat perintah dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 218,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Kalimat tanya dan kalimat perintah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Kalimat tanya dan kalimat perintah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Menulis narasi sederhana', 'Siswa dapat memahami dan menerapkan menulis narasi sederhana dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 219,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Fase B - Semester 1', 'Menulis narasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Fase B - Semester 1' and t.topic = 'Menulis narasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Teks deskripsi dan teks laporan sederhana', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks deskripsi dan teks laporan sederhana, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 220,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Teks deskripsi dan teks laporan sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Teks deskripsi dan teks laporan sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Penggunaan kata baku', 'Siswa dapat memahami dan menerapkan penggunaan kata baku dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 221,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Penggunaan kata baku')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Penggunaan kata baku');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Teks informasi dari media', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks informasi dari media, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 222,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Teks informasi dari media')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Teks informasi dari media');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Menyampaikan pendapat dengan santun', 'Siswa dapat memahami dan menerapkan menyampaikan pendapat dengan santun dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 223,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Fase B - Semester 2', 'Menyampaikan pendapat dengan santun')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Fase B - Semester 2' and t.topic = 'Menyampaikan pendapat dengan santun');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Teks eksplanasi sederhana', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks eksplanasi sederhana, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 224,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Teks eksplanasi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Teks eksplanasi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Fakta dan opini', 'Siswa dapat memahami dan menerapkan fakta dan opini dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 225,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Fakta dan opini')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Fakta dan opini');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Teks prosedur kompleks', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks prosedur kompleks, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 226,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Teks prosedur kompleks')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Teks prosedur kompleks');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Kata serapan dan istilah', 'Siswa dapat memahami dan menerapkan kata serapan dan istilah dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 227,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Fase C - Semester 1', 'Kata serapan dan istilah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Fase C - Semester 1' and t.topic = 'Kata serapan dan istilah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Teks narasi: sudut pandang dan amanat', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks narasi: sudut pandang dan amanat, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 228,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Teks narasi: sudut pandang dan amanat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Teks narasi: sudut pandang dan amanat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Surat resmi dan tidak resmi', 'Siswa dapat memahami dan menerapkan surat resmi dan tidak resmi dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 229,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Surat resmi dan tidak resmi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Surat resmi dan tidak resmi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Puisi dan majas sederhana', 'Siswa dapat memahami dan menerapkan puisi dan majas sederhana dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 230,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Puisi dan majas sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Puisi dan majas sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Presentasi informasi berstruktur', 'Siswa dapat memahami dan menerapkan presentasi informasi berstruktur dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 231,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Fase C - Semester 2', 'Presentasi informasi berstruktur')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Fase C - Semester 2' and t.topic = 'Presentasi informasi berstruktur');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Teks deskripsi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks deskripsi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 232,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Teks deskripsi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teks deskripsi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Teks narasi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks narasi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 233,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Teks narasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teks narasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Teks prosedur', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks prosedur, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 234,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Teks prosedur')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teks prosedur');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Kaidah kebahasaan: kalimat efektif dan ejaan', 'Siswa dapat memahami dan menerapkan kaidah kebahasaan: kalimat efektif dan ejaan dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 235,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Fase D - Semester 1', 'Kaidah kebahasaan: kalimat efektif dan ejaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Kaidah kebahasaan: kalimat efektif dan ejaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Teks eksposisi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks eksposisi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 236,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Teks eksposisi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks eksposisi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Teks puisi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks puisi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 237,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Teks puisi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks puisi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Teks fiksi (cerpen)', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks fiksi (cerpen), serta menulis dan menyajikannya sesuai tujuan dan konteks.', 238,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Teks fiksi (cerpen)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks fiksi (cerpen)');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Menyunting teks', 'Siswa dapat memahami dan menerapkan menyunting teks dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 239,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Fase D - Semester 2', 'Menyunting teks')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Menyunting teks');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teks berita', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks berita, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 240,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teks berita')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teks berita');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teks iklan, slogan, dan poster', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks iklan, slogan, dan poster, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 241,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teks iklan, slogan, dan poster')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teks iklan, slogan, dan poster');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teks eksplanasi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks eksplanasi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 242,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teks eksplanasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teks eksplanasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teks ulasan', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks ulasan, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 243,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Fase D - Semester 1', 'Teks ulasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Fase D - Semester 1' and t.topic = 'Teks ulasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Teks persuasi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks persuasi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 244,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Teks persuasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks persuasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Teks pidato', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks pidato, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 245,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Teks pidato')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks pidato');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Teks drama', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks drama, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 246,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Teks drama')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks drama');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Teks cerita rakyat dan kebudayaan', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks cerita rakyat dan kebudayaan, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 247,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Fase D - Semester 2', 'Teks cerita rakyat dan kebudayaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Fase D - Semester 2' and t.topic = 'Teks cerita rakyat dan kebudayaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Teks laporan hasil observasi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks laporan hasil observasi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 248,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Teks laporan hasil observasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Teks laporan hasil observasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Teks eksposisi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks eksposisi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 249,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Teks eksposisi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Teks eksposisi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Teks prosedur kompleks', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks prosedur kompleks, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 250,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Teks prosedur kompleks')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Teks prosedur kompleks');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kaidah kebahasaan dan kalimat efektif', 'Siswa dapat memahami dan menerapkan kaidah kebahasaan dan kalimat efektif dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 251,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Fase E - Semester 1', 'Kaidah kebahasaan dan kalimat efektif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Fase E - Semester 1' and t.topic = 'Kaidah kebahasaan dan kalimat efektif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Teks anekdot', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks anekdot, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 252,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Teks anekdot')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Teks anekdot');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Teks cerita pendek', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks cerita pendek, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 253,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Teks cerita pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Teks cerita pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Teks negosiasi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks negosiasi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 254,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Teks negosiasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Teks negosiasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Teks cerita sejarah', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks cerita sejarah, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 255,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Fase E - Semester 2', 'Teks cerita sejarah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Fase E - Semester 2' and t.topic = 'Teks cerita sejarah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks eksplanasi kompleks', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks eksplanasi kompleks, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 256,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks eksplanasi kompleks')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks eksplanasi kompleks');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks ulasan dan resensi', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks ulasan dan resensi, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 257,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks ulasan dan resensi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks ulasan dan resensi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks pidato persuasif', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks pidato persuasif, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 258,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks pidato persuasif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks pidato persuasif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks pantun, puisi, dan syair', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks pantun, puisi, dan syair, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 259,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Fase F - Semester 1', 'Teks pantun, puisi, dan syair')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Fase F - Semester 1' and t.topic = 'Teks pantun, puisi, dan syair');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Teks editorial/opini', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks editorial/opini, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 260,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Teks editorial/opini')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks editorial/opini');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Teks novel', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks novel, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 261,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Teks novel')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks novel');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Teks karya ilmiah', 'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks karya ilmiah, serta menulis dan menyajikannya sesuai tujuan dan konteks.', 262,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Teks karya ilmiah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Teks karya ilmiah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Penulisan surat lamaran dan CV', 'Siswa dapat memahami dan menerapkan penulisan surat lamaran dan CV dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.', 263,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Fase F - Semester 2', 'Penulisan surat lamaran dan CV')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Fase F - Semester 2' and t.topic = 'Penulisan surat lamaran dan CV');
end $$;
