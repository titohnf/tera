-- ============================================================
-- Topik elemen CP Bahasa Indonesia (Menyimak, Berbicara, Menulis) dan Bahasa Inggris (Listening-Speaking, Writing) kelas 1-12, 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi. Topik baru masih kosong materi/soal.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Indonesia';
  if v_subj is null then raise exception 'Mapel Bahasa Indonesia tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menyimak', 'Menyimak: bunyi dan kata di sekitar', 'Capaian Pembelajaran elemen Menyimak Fase A.', 800,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menyimak', 'Menyimak: bunyi dan kata di sekitar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: bunyi dan kata di sekitar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menyimak', 'Menyimak: perintah dan petunjuk sederhana', 'Capaian Pembelajaran elemen Menyimak Fase A.', 801,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menyimak', 'Menyimak: perintah dan petunjuk sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: perintah dan petunjuk sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: memperkenalkan diri', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase A.', 802,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: memperkenalkan diri')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: memperkenalkan diri');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menulis', 'Menulis: huruf dan kata', 'Capaian Pembelajaran elemen Menulis Fase A.', 803,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menulis', 'Menulis: huruf dan kata')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: huruf dan kata');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menyimak', 'Menyimak: cerita pendek bergambar', 'Capaian Pembelajaran elemen Menyimak Fase A.', 804,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menyimak', 'Menyimak: cerita pendek bergambar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: cerita pendek bergambar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menyimak', 'Menyimak: lagu dan syair anak', 'Capaian Pembelajaran elemen Menyimak Fase A.', 805,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menyimak', 'Menyimak: lagu dan syair anak')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: lagu dan syair anak');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: bertanya dan menjawab', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase A.', 806,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: bertanya dan menjawab')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: bertanya dan menjawab');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menulis', 'Menulis: kalimat sederhana', 'Capaian Pembelajaran elemen Menulis Fase A.', 807,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menulis', 'Menulis: kalimat sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: kalimat sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menyimak', 'Menyimak: pengumuman di sekolah', 'Capaian Pembelajaran elemen Menyimak Fase A.', 808,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menyimak', 'Menyimak: pengumuman di sekolah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: pengumuman di sekolah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menyimak', 'Menyimak: dongeng dan fabel', 'Capaian Pembelajaran elemen Menyimak Fase A.', 809,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menyimak', 'Menyimak: dongeng dan fabel')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: dongeng dan fabel');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: menceritakan pengalaman', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase A.', 810,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: menceritakan pengalaman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: menceritakan pengalaman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menulis', 'Menulis: pesan pendek', 'Capaian Pembelajaran elemen Menulis Fase A.', 811,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menulis', 'Menulis: pesan pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: pesan pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menyimak', 'Menyimak: informasi tentang keluarga', 'Capaian Pembelajaran elemen Menyimak Fase A.', 812,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menyimak', 'Menyimak: informasi tentang keluarga')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: informasi tentang keluarga');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menyimak', 'Menyimak: percakapan dua orang', 'Capaian Pembelajaran elemen Menyimak Fase A.', 813,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menyimak', 'Menyimak: percakapan dua orang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: percakapan dua orang');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: menyampaikan pendapat sederhana', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase A.', 814,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: menyampaikan pendapat sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: menyampaikan pendapat sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menulis', 'Menulis: cerita tiga kalimat', 'Capaian Pembelajaran elemen Menulis Fase A.', 815,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menulis', 'Menulis: cerita tiga kalimat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: cerita tiga kalimat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menyimak', 'Menyimak: ide pokok informasi lisan', 'Capaian Pembelajaran elemen Menyimak Fase B.', 816,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menyimak', 'Menyimak: ide pokok informasi lisan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: ide pokok informasi lisan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menyimak', 'Menyimak: urutan kejadian dalam cerita', 'Capaian Pembelajaran elemen Menyimak Fase B.', 817,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menyimak', 'Menyimak: urutan kejadian dalam cerita')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: urutan kejadian dalam cerita');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: menyampaikan pendapat dengan alasan', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase B.', 818,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: menyampaikan pendapat dengan alasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: menyampaikan pendapat dengan alasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menulis', 'Menulis: teks deskripsi sederhana', 'Capaian Pembelajaran elemen Menulis Fase B.', 819,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menulis', 'Menulis: teks deskripsi sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: teks deskripsi sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menyimak', 'Menyimak: teks deskripsi hewan dan tumbuhan', 'Capaian Pembelajaran elemen Menyimak Fase B.', 820,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menyimak', 'Menyimak: teks deskripsi hewan dan tumbuhan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks deskripsi hewan dan tumbuhan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menyimak', 'Menyimak: petunjuk arah', 'Capaian Pembelajaran elemen Menyimak Fase B.', 821,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menyimak', 'Menyimak: petunjuk arah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: petunjuk arah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: bercerita dengan urutan runtut', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase B.', 822,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: bercerita dengan urutan runtut')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: bercerita dengan urutan runtut');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menulis', 'Menulis: teks prosedur sederhana', 'Capaian Pembelajaran elemen Menulis Fase B.', 823,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menulis', 'Menulis: teks prosedur sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: teks prosedur sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menyimak', 'Menyimak: berita anak', 'Capaian Pembelajaran elemen Menyimak Fase B.', 824,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menyimak', 'Menyimak: berita anak')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: berita anak');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menyimak', 'Menyimak: pantun dan puisi anak', 'Capaian Pembelajaran elemen Menyimak Fase B.', 825,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menyimak', 'Menyimak: pantun dan puisi anak')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: pantun dan puisi anak');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: melaporkan hasil pengamatan', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase B.', 826,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: melaporkan hasil pengamatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: melaporkan hasil pengamatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menulis', 'Menulis: surat pendek', 'Capaian Pembelajaran elemen Menulis Fase B.', 827,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menulis', 'Menulis: surat pendek')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: surat pendek');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menyimak', 'Menyimak: wawancara sederhana', 'Capaian Pembelajaran elemen Menyimak Fase B.', 828,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menyimak', 'Menyimak: wawancara sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: wawancara sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menyimak', 'Menyimak: teks prosedur lisan', 'Capaian Pembelajaran elemen Menyimak Fase B.', 829,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menyimak', 'Menyimak: teks prosedur lisan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks prosedur lisan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: berdiskusi dalam kelompok', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase B.', 830,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: berdiskusi dalam kelompok')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: berdiskusi dalam kelompok');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menulis', 'Menulis: cerita pengalaman', 'Capaian Pembelajaran elemen Menulis Fase B.', 831,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menulis', 'Menulis: cerita pengalaman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: cerita pengalaman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menyimak', 'Menyimak: gagasan pokok teks informasi', 'Capaian Pembelajaran elemen Menyimak Fase C.', 832,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menyimak', 'Menyimak: gagasan pokok teks informasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: gagasan pokok teks informasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menyimak', 'Menyimak: fakta dan opini dalam siaran', 'Capaian Pembelajaran elemen Menyimak Fase C.', 833,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menyimak', 'Menyimak: fakta dan opini dalam siaran')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: fakta dan opini dalam siaran');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: presentasi hasil pengamatan', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase C.', 834,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: presentasi hasil pengamatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: presentasi hasil pengamatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menulis', 'Menulis: teks narasi dengan tokoh dan latar', 'Capaian Pembelajaran elemen Menulis Fase C.', 835,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menulis', 'Menulis: teks narasi dengan tokoh dan latar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: teks narasi dengan tokoh dan latar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menyimak', 'Menyimak: teks eksplanasi lisan', 'Capaian Pembelajaran elemen Menyimak Fase C.', 836,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menyimak', 'Menyimak: teks eksplanasi lisan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks eksplanasi lisan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menyimak', 'Menyimak: cerita rakyat', 'Capaian Pembelajaran elemen Menyimak Fase C.', 837,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menyimak', 'Menyimak: cerita rakyat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: cerita rakyat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: pidato singkat', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase C.', 838,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: pidato singkat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: pidato singkat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menulis', 'Menulis: surat resmi dan tidak resmi', 'Capaian Pembelajaran elemen Menulis Fase C.', 839,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menulis', 'Menulis: surat resmi dan tidak resmi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: surat resmi dan tidak resmi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menyimak', 'Menyimak: pidato sederhana', 'Capaian Pembelajaran elemen Menyimak Fase C.', 840,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menyimak', 'Menyimak: pidato sederhana')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: pidato sederhana');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menyimak', 'Menyimak: laporan hasil pengamatan', 'Capaian Pembelajaran elemen Menyimak Fase C.', 841,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menyimak', 'Menyimak: laporan hasil pengamatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: laporan hasil pengamatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: menanggapi pendapat teman', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase C.', 842,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: menanggapi pendapat teman')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: menanggapi pendapat teman');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menulis', 'Menulis: laporan pengamatan', 'Capaian Pembelajaran elemen Menulis Fase C.', 843,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menulis', 'Menulis: laporan pengamatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: laporan pengamatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menyimak', 'Menyimak: diskusi kelompok', 'Capaian Pembelajaran elemen Menyimak Fase C.', 844,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menyimak', 'Menyimak: diskusi kelompok')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: diskusi kelompok');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menyimak', 'Menyimak: puisi yang dibacakan', 'Capaian Pembelajaran elemen Menyimak Fase C.', 845,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menyimak', 'Menyimak: puisi yang dibacakan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: puisi yang dibacakan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: membacakan puisi', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase C.', 846,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: membacakan puisi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: membacakan puisi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menulis', 'Menulis: puisi dan pantun', 'Capaian Pembelajaran elemen Menulis Fase C.', 847,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menulis', 'Menulis: puisi dan pantun')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: puisi dan pantun');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menyimak', 'Menyimak: gagasan dan pandangan dalam teks lisan', 'Capaian Pembelajaran elemen Menyimak Fase D.', 848,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menyimak', 'Menyimak: gagasan dan pandangan dalam teks lisan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: gagasan dan pandangan dalam teks lisan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menyimak', 'Menyimak: teks narasi dan cerita fiksi', 'Capaian Pembelajaran elemen Menyimak Fase D.', 849,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menyimak', 'Menyimak: teks narasi dan cerita fiksi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks narasi dan cerita fiksi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: menyajikan teks narasi', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase D.', 850,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: menyajikan teks narasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: menyajikan teks narasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menulis', 'Menulis: teks deskripsi dan narasi', 'Capaian Pembelajaran elemen Menulis Fase D.', 851,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menulis', 'Menulis: teks deskripsi dan narasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: teks deskripsi dan narasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menyimak', 'Menyimak: teks eksposisi lisan', 'Capaian Pembelajaran elemen Menyimak Fase D.', 852,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menyimak', 'Menyimak: teks eksposisi lisan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks eksposisi lisan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menyimak', 'Menyimak: teks prosedur dan petunjuk', 'Capaian Pembelajaran elemen Menyimak Fase D.', 853,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menyimak', 'Menyimak: teks prosedur dan petunjuk')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks prosedur dan petunjuk');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: menyampaikan pendapat dan argumen', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase D.', 854,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: menyampaikan pendapat dan argumen')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: menyampaikan pendapat dan argumen');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menulis', 'Menulis: teks prosedur dan eksposisi', 'Capaian Pembelajaran elemen Menulis Fase D.', 855,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menulis', 'Menulis: teks prosedur dan eksposisi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: teks prosedur dan eksposisi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menyimak', 'Menyimak: berita dan fakta aktual', 'Capaian Pembelajaran elemen Menyimak Fase D.', 856,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menyimak', 'Menyimak: berita dan fakta aktual')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: berita dan fakta aktual');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menyimak', 'Menyimak: teks deskripsi dan laporan', 'Capaian Pembelajaran elemen Menyimak Fase D.', 857,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menyimak', 'Menyimak: teks deskripsi dan laporan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks deskripsi dan laporan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: presentasi hasil pengamatan', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase D.', 858,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: presentasi hasil pengamatan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: presentasi hasil pengamatan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menulis', 'Menulis: teks laporan dan berita', 'Capaian Pembelajaran elemen Menulis Fase D.', 859,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menulis', 'Menulis: teks laporan dan berita')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: teks laporan dan berita');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menyimak', 'Menyimak: diskusi dan debat', 'Capaian Pembelajaran elemen Menyimak Fase D.', 860,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menyimak', 'Menyimak: diskusi dan debat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: diskusi dan debat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menyimak', 'Menyimak: puisi dan lagu', 'Capaian Pembelajaran elemen Menyimak Fase D.', 861,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menyimak', 'Menyimak: puisi dan lagu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: puisi dan lagu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: wawancara dengan narasumber', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase D.', 862,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: wawancara dengan narasumber')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: wawancara dengan narasumber');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menulis', 'Menulis: surat dan teks persuasif', 'Capaian Pembelajaran elemen Menulis Fase D.', 863,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menulis', 'Menulis: surat dan teks persuasif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: surat dan teks persuasif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menyimak', 'Menyimak: wawancara dan narasumber', 'Capaian Pembelajaran elemen Menyimak Fase D.', 864,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menyimak', 'Menyimak: wawancara dan narasumber')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: wawancara dan narasumber');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menyimak', 'Menyimak: teks persuasif', 'Capaian Pembelajaran elemen Menyimak Fase D.', 865,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menyimak', 'Menyimak: teks persuasif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks persuasif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: berdiskusi dan menanggapi', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase D.', 866,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: berdiskusi dan menanggapi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: berdiskusi dan menanggapi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menulis', 'Menulis: puisi dan cerpen', 'Capaian Pembelajaran elemen Menulis Fase D.', 867,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menulis', 'Menulis: puisi dan cerpen')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: puisi dan cerpen');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menyimak', 'Menyimak: drama dan dialog', 'Capaian Pembelajaran elemen Menyimak Fase D.', 868,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menyimak', 'Menyimak: drama dan dialog')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: drama dan dialog');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menyimak', 'Menyimak: ceramah dan pidato', 'Capaian Pembelajaran elemen Menyimak Fase D.', 869,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menyimak', 'Menyimak: ceramah dan pidato')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: ceramah dan pidato');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: berdebat dengan santun', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase D.', 870,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: berdebat dengan santun')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: berdebat dengan santun');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menulis', 'Menulis: proposal dan karya tulis', 'Capaian Pembelajaran elemen Menulis Fase D.', 871,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menulis', 'Menulis: proposal dan karya tulis')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: proposal dan karya tulis');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menyimak', 'Menyimak: mengevaluasi gagasan dalam teks lisan', 'Capaian Pembelajaran elemen Menyimak Fase E.', 872,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menyimak', 'Menyimak: mengevaluasi gagasan dalam teks lisan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: mengevaluasi gagasan dalam teks lisan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menyimak', 'Menyimak: teks ceramah dan pidato persuasif', 'Capaian Pembelajaran elemen Menyimak Fase E.', 873,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menyimak', 'Menyimak: teks ceramah dan pidato persuasif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks ceramah dan pidato persuasif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: presentasi gagasan dan pandangan', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase E.', 874,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: presentasi gagasan dan pandangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: presentasi gagasan dan pandangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menulis', 'Menulis: teks argumentasi dan eksposisi', 'Capaian Pembelajaran elemen Menulis Fase E.', 875,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menulis', 'Menulis: teks argumentasi dan eksposisi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: teks argumentasi dan eksposisi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menyimak', 'Menyimak: teks sastra yang dibacakan', 'Capaian Pembelajaran elemen Menyimak Fase E.', 876,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menyimak', 'Menyimak: teks sastra yang dibacakan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks sastra yang dibacakan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menyimak', 'Menyimak: debat dan diskusi ilmiah', 'Capaian Pembelajaran elemen Menyimak Fase E.', 877,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menyimak', 'Menyimak: debat dan diskusi ilmiah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: debat dan diskusi ilmiah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: berdebat dengan argumen terstruktur', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase E.', 878,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: berdebat dengan argumen terstruktur')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: berdebat dengan argumen terstruktur');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menulis', 'Menulis: teks laporan, proposal, dan ulasan', 'Capaian Pembelajaran elemen Menulis Fase E.', 879,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menulis', 'Menulis: teks laporan, proposal, dan ulasan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: teks laporan, proposal, dan ulasan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menyimak', 'Menyimak: mengevaluasi gagasan dan pandangan narasumber', 'Capaian Pembelajaran elemen Menyimak Fase F.', 880,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menyimak', 'Menyimak: mengevaluasi gagasan dan pandangan narasumber')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: mengevaluasi gagasan dan pandangan narasumber');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menyimak', 'Menyimak: teks opini dan editorial lisan', 'Capaian Pembelajaran elemen Menyimak Fase F.', 881,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menyimak', 'Menyimak: teks opini dan editorial lisan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks opini dan editorial lisan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: presentasi ilmiah dan debat', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase F.', 882,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: presentasi ilmiah dan debat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: presentasi ilmiah dan debat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menulis', 'Menulis: karya tulis ilmiah', 'Capaian Pembelajaran elemen Menulis Fase F.', 883,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menulis', 'Menulis: karya tulis ilmiah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: karya tulis ilmiah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menyimak', 'Menyimak: sastra dan drama yang dibacakan', 'Capaian Pembelajaran elemen Menyimak Fase F.', 884,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menyimak', 'Menyimak: sastra dan drama yang dibacakan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: sastra dan drama yang dibacakan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menyimak', 'Menyimak: presentasi ilmiah', 'Capaian Pembelajaran elemen Menyimak Fase F.', 885,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menyimak', 'Menyimak: presentasi ilmiah')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: presentasi ilmiah');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: mempresentasikan karya tulis', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase F.', 886,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: mempresentasikan karya tulis')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: mempresentasikan karya tulis');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menulis', 'Menulis: artikel dan opini', 'Capaian Pembelajaran elemen Menulis Fase F.', 887,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menulis', 'Menulis: artikel dan opini')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: artikel dan opini');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menyimak', 'Menyimak: debat dan forum diskusi', 'Capaian Pembelajaran elemen Menyimak Fase F.', 888,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menyimak', 'Menyimak: debat dan forum diskusi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: debat dan forum diskusi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menyimak', 'Menyimak: teks hasil wawancara', 'Capaian Pembelajaran elemen Menyimak Fase F.', 889,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menyimak', 'Menyimak: teks hasil wawancara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Menyimak' and t.topic = 'Menyimak: teks hasil wawancara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: berpidato persuasif', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase F.', 890,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Berbicara dan Mempresentasikan', 'Berbicara: berpidato persuasif')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: berpidato persuasif');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menulis', 'Menulis: cerpen, puisi, dan esai', 'Capaian Pembelajaran elemen Menulis Fase F.', 891,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menulis', 'Menulis: cerpen, puisi, dan esai')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Menulis' and t.topic = 'Menulis: cerpen, puisi, dan esai');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menyimak', 'Menyimak: pidato dan orasi', 'Capaian Pembelajaran elemen Menyimak Fase F.', 892,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menyimak', 'Menyimak: pidato dan orasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: pidato dan orasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menyimak', 'Menyimak: podcast dan media digital', 'Capaian Pembelajaran elemen Menyimak Fase F.', 893,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menyimak', 'Menyimak: podcast dan media digital')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Menyimak' and t.topic = 'Menyimak: podcast dan media digital');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: diskusi panel dan moderator', 'Capaian Pembelajaran elemen Berbicara dan Mempresentasikan Fase F.', 894,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Berbicara dan Mempresentasikan', 'Berbicara: diskusi panel dan moderator')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Berbicara dan Mempresentasikan' and t.topic = 'Berbicara: diskusi panel dan moderator');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menulis', 'Menulis: surat lamaran dan CV', 'Capaian Pembelajaran elemen Menulis Fase F.', 895,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menulis', 'Menulis: surat lamaran dan CV')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Menulis' and t.topic = 'Menulis: surat lamaran dan CV');
end $$;

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'Bahasa Inggris';
  if v_subj is null then raise exception 'Mapel Bahasa Inggris tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menyimak - Berbicara', 'Listening: greetings and names', 'Capaian Pembelajaran elemen Menyimak Fase A.', 900,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menyimak - Berbicara', 'Listening: greetings and names')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: greetings and names');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menyimak - Berbicara', 'Speaking: introducing myself', 'Capaian Pembelajaran elemen Menyimak Fase A.', 901,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menyimak - Berbicara', 'Speaking: introducing myself')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: introducing myself');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menulis - Mempresentasikan', 'Writing: my name and letters', 'Capaian Pembelajaran elemen Menulis Fase A.', 902,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menulis - Mempresentasikan', 'Writing: my name and letters')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: my name and letters');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menulis - Mempresentasikan', 'Writing: simple words', 'Capaian Pembelajaran elemen Menulis Fase A.', 903,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 1, 'Menulis - Mempresentasikan', 'Writing: simple words')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: simple words');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menyimak - Berbicara', 'Listening: classroom instructions', 'Capaian Pembelajaran elemen Menyimak Fase A.', 904,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menyimak - Berbicara', 'Listening: classroom instructions')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: classroom instructions');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menyimak - Berbicara', 'Speaking: colors, numbers and objects', 'Capaian Pembelajaran elemen Menyimak Fase A.', 905,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menyimak - Berbicara', 'Speaking: colors, numbers and objects')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: colors, numbers and objects');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menulis - Mempresentasikan', 'Writing: labeling pictures', 'Capaian Pembelajaran elemen Menulis Fase A.', 906,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menulis - Mempresentasikan', 'Writing: labeling pictures')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: labeling pictures');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menulis - Mempresentasikan', 'Writing: short sentences about me', 'Capaian Pembelajaran elemen Menulis Fase A.', 907,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 1', 2, 'Menulis - Mempresentasikan', 'Writing: short sentences about me')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 1' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: short sentences about me');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menyimak - Berbicara', 'Listening: family and friends', 'Capaian Pembelajaran elemen Menyimak Fase A.', 908,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menyimak - Berbicara', 'Listening: family and friends')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: family and friends');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menyimak - Berbicara', 'Speaking: my family', 'Capaian Pembelajaran elemen Menyimak Fase A.', 909,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menyimak - Berbicara', 'Speaking: my family')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: my family');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menulis - Mempresentasikan', 'Writing: my family words', 'Capaian Pembelajaran elemen Menulis Fase A.', 910,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menulis - Mempresentasikan', 'Writing: my family words')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: my family words');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menulis - Mempresentasikan', 'Writing: simple descriptions', 'Capaian Pembelajaran elemen Menulis Fase A.', 911,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 1, 'Menulis - Mempresentasikan', 'Writing: simple descriptions')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: simple descriptions');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menyimak - Berbicara', 'Listening: animals and sounds', 'Capaian Pembelajaran elemen Menyimak Fase A.', 912,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menyimak - Berbicara', 'Listening: animals and sounds')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: animals and sounds');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menyimak - Berbicara', 'Speaking: simple questions and answers', 'Capaian Pembelajaran elemen Menyimak Fase A.', 913,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menyimak - Berbicara', 'Speaking: simple questions and answers')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: simple questions and answers');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menulis - Mempresentasikan', 'Writing: my favorite things', 'Capaian Pembelajaran elemen Menulis Fase A.', 914,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menulis - Mempresentasikan', 'Writing: my favorite things')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: my favorite things');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menulis - Mempresentasikan', 'Writing: a short sentence about animals', 'Capaian Pembelajaran elemen Menulis Fase A.', 915,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 2', 2, 'Menulis - Mempresentasikan', 'Writing: a short sentence about animals')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 2' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short sentence about animals');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menyimak - Berbicara', 'Listening: daily routines', 'Capaian Pembelajaran elemen Menyimak Fase B.', 916,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menyimak - Berbicara', 'Listening: daily routines')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: daily routines');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menyimak - Berbicara', 'Speaking: talking about my day', 'Capaian Pembelajaran elemen Menyimak Fase B.', 917,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menyimak - Berbicara', 'Speaking: talking about my day')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: talking about my day');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menulis - Mempresentasikan', 'Writing: a short description', 'Capaian Pembelajaran elemen Menulis Fase B.', 918,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menulis - Mempresentasikan', 'Writing: a short description')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short description');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menulis - Mempresentasikan', 'Writing: my daily routine', 'Capaian Pembelajaran elemen Menulis Fase B.', 919,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 1, 'Menulis - Mempresentasikan', 'Writing: my daily routine')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: my daily routine');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menyimak - Berbicara', 'Listening: places at school', 'Capaian Pembelajaran elemen Menyimak Fase B.', 920,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menyimak - Berbicara', 'Listening: places at school')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: places at school');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menyimak - Berbicara', 'Speaking: describing my school', 'Capaian Pembelajaran elemen Menyimak Fase B.', 921,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menyimak - Berbicara', 'Speaking: describing my school')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: describing my school');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menulis - Mempresentasikan', 'Writing: a list of school items', 'Capaian Pembelajaran elemen Menulis Fase B.', 922,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menulis - Mempresentasikan', 'Writing: a list of school items')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a list of school items');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menulis - Mempresentasikan', 'Writing: a short message', 'Capaian Pembelajaran elemen Menulis Fase B.', 923,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 3', 2, 'Menulis - Mempresentasikan', 'Writing: a short message')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 3' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short message');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menyimak - Berbicara', 'Listening: food and drinks', 'Capaian Pembelajaran elemen Menyimak Fase B.', 924,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menyimak - Berbicara', 'Listening: food and drinks')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: food and drinks');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menyimak - Berbicara', 'Speaking: ordering food', 'Capaian Pembelajaran elemen Menyimak Fase B.', 925,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menyimak - Berbicara', 'Speaking: ordering food')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: ordering food');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menulis - Mempresentasikan', 'Writing: my favorite food', 'Capaian Pembelajaran elemen Menulis Fase B.', 926,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menulis - Mempresentasikan', 'Writing: my favorite food')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: my favorite food');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menulis - Mempresentasikan', 'Writing: a simple menu', 'Capaian Pembelajaran elemen Menulis Fase B.', 927,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 1, 'Menulis - Mempresentasikan', 'Writing: a simple menu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a simple menu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menyimak - Berbicara', 'Listening: directions and places', 'Capaian Pembelajaran elemen Menyimak Fase B.', 928,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menyimak - Berbicara', 'Listening: directions and places')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: directions and places');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menyimak - Berbicara', 'Speaking: asking for and giving directions', 'Capaian Pembelajaran elemen Menyimak Fase B.', 929,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menyimak - Berbicara', 'Speaking: asking for and giving directions')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: asking for and giving directions');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menulis - Mempresentasikan', 'Writing: a simple map label', 'Capaian Pembelajaran elemen Menulis Fase B.', 930,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menulis - Mempresentasikan', 'Writing: a simple map label')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a simple map label');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menulis - Mempresentasikan', 'Writing: a short invitation text', 'Capaian Pembelajaran elemen Menulis Fase B.', 931,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 4', 2, 'Menulis - Mempresentasikan', 'Writing: a short invitation text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 4' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short invitation text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menyimak - Berbicara', 'Listening: people and occupations', 'Capaian Pembelajaran elemen Menyimak Fase C.', 932,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menyimak - Berbicara', 'Listening: people and occupations')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: people and occupations');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menyimak - Berbicara', 'Speaking: describing people', 'Capaian Pembelajaran elemen Menyimak Fase C.', 933,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menyimak - Berbicara', 'Speaking: describing people')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: describing people');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menulis - Mempresentasikan', 'Writing: a description of a person', 'Capaian Pembelajaran elemen Menulis Fase C.', 934,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menulis - Mempresentasikan', 'Writing: a description of a person')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a description of a person');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menulis - Mempresentasikan', 'Writing: a daily activity paragraph', 'Capaian Pembelajaran elemen Menulis Fase C.', 935,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 1, 'Menulis - Mempresentasikan', 'Writing: a daily activity paragraph')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a daily activity paragraph');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menyimak - Berbicara', 'Listening: shopping conversations', 'Capaian Pembelajaran elemen Menyimak Fase C.', 936,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menyimak - Berbicara', 'Listening: shopping conversations')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: shopping conversations');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menyimak - Berbicara', 'Speaking: buying and selling', 'Capaian Pembelajaran elemen Menyimak Fase C.', 937,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menyimak - Berbicara', 'Speaking: buying and selling')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: buying and selling');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menulis - Mempresentasikan', 'Writing: a shopping list', 'Capaian Pembelajaran elemen Menulis Fase C.', 938,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menulis - Mempresentasikan', 'Writing: a shopping list')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a shopping list');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menulis - Mempresentasikan', 'Writing: a short note', 'Capaian Pembelajaran elemen Menulis Fase C.', 939,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 5', 2, 'Menulis - Mempresentasikan', 'Writing: a short note')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 5' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short note');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menyimak - Berbicara', 'Listening: health and sickness', 'Capaian Pembelajaran elemen Menyimak Fase C.', 940,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menyimak - Berbicara', 'Listening: health and sickness')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: health and sickness');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menyimak - Berbicara', 'Speaking: talking about feelings', 'Capaian Pembelajaran elemen Menyimak Fase C.', 941,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menyimak - Berbicara', 'Speaking: talking about feelings')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: talking about feelings');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menulis - Mempresentasikan', 'Writing: a health tip', 'Capaian Pembelajaran elemen Menulis Fase C.', 942,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menulis - Mempresentasikan', 'Writing: a health tip')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a health tip');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menulis - Mempresentasikan', 'Writing: a short story', 'Capaian Pembelajaran elemen Menulis Fase C.', 943,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 1, 'Menulis - Mempresentasikan', 'Writing: a short story')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short story');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menyimak - Berbicara', 'Listening: past events simple', 'Capaian Pembelajaran elemen Menyimak Fase C.', 944,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menyimak - Berbicara', 'Listening: past events simple')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: past events simple');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menyimak - Berbicara', 'Speaking: telling past events', 'Capaian Pembelajaran elemen Menyimak Fase C.', 945,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menyimak - Berbicara', 'Speaking: telling past events')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: telling past events');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menulis - Mempresentasikan', 'Writing: my plans', 'Capaian Pembelajaran elemen Menulis Fase C.', 946,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menulis - Mempresentasikan', 'Writing: my plans')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: my plans');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menulis - Mempresentasikan', 'Writing: a short descriptive text', 'Capaian Pembelajaran elemen Menulis Fase C.', 947,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 6', 2, 'Menulis - Mempresentasikan', 'Writing: a short descriptive text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 6' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short descriptive text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menyimak - Berbicara', 'Listening: self-introduction and personal information', 'Capaian Pembelajaran elemen Menyimak Fase D.', 948,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menyimak - Berbicara', 'Listening: self-introduction and personal information')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: self-introduction and personal information');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menyimak - Berbicara', 'Speaking: describing myself and others', 'Capaian Pembelajaran elemen Menyimak Fase D.', 949,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menyimak - Berbicara', 'Speaking: describing myself and others')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: describing myself and others');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menulis - Mempresentasikan', 'Writing: a self-introduction text', 'Capaian Pembelajaran elemen Menulis Fase D.', 950,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menulis - Mempresentasikan', 'Writing: a self-introduction text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a self-introduction text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menulis - Mempresentasikan', 'Writing: a descriptive text', 'Capaian Pembelajaran elemen Menulis Fase D.', 951,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Menulis - Mempresentasikan', 'Writing: a descriptive text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a descriptive text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menyimak - Berbicara', 'Listening: asking and giving opinions', 'Capaian Pembelajaran elemen Menyimak Fase D.', 952,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menyimak - Berbicara', 'Listening: asking and giving opinions')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: asking and giving opinions');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menyimak - Berbicara', 'Speaking: expressing likes and dislikes', 'Capaian Pembelajaran elemen Menyimak Fase D.', 953,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menyimak - Berbicara', 'Speaking: expressing likes and dislikes')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: expressing likes and dislikes');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menulis - Mempresentasikan', 'Writing: a short narrative', 'Capaian Pembelajaran elemen Menulis Fase D.', 954,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menulis - Mempresentasikan', 'Writing: a short narrative')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short narrative');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menulis - Mempresentasikan', 'Writing: a recount text', 'Capaian Pembelajaran elemen Menulis Fase D.', 955,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Menulis - Mempresentasikan', 'Writing: a recount text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a recount text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menyimak - Berbicara', 'Listening: announcements and instructions', 'Capaian Pembelajaran elemen Menyimak Fase D.', 956,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menyimak - Berbicara', 'Listening: announcements and instructions')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: announcements and instructions');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menyimak - Berbicara', 'Speaking: giving instructions', 'Capaian Pembelajaran elemen Menyimak Fase D.', 957,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menyimak - Berbicara', 'Speaking: giving instructions')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: giving instructions');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menulis - Mempresentasikan', 'Writing: a procedure text', 'Capaian Pembelajaran elemen Menulis Fase D.', 958,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menulis - Mempresentasikan', 'Writing: a procedure text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a procedure text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menulis - Mempresentasikan', 'Writing: a report text', 'Capaian Pembelajaran elemen Menulis Fase D.', 959,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Menulis - Mempresentasikan', 'Writing: a report text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a report text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menyimak - Berbicara', 'Listening: short dialogues about activities', 'Capaian Pembelajaran elemen Menyimak Fase D.', 960,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menyimak - Berbicara', 'Listening: short dialogues about activities')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: short dialogues about activities');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menyimak - Berbicara', 'Speaking: talking about plans', 'Capaian Pembelajaran elemen Menyimak Fase D.', 961,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menyimak - Berbicara', 'Speaking: talking about plans')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: talking about plans');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menulis - Mempresentasikan', 'Writing: a short announcement', 'Capaian Pembelajaran elemen Menulis Fase D.', 962,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menulis - Mempresentasikan', 'Writing: a short announcement')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short announcement');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menulis - Mempresentasikan', 'Writing: an invitation and thank-you message', 'Capaian Pembelajaran elemen Menulis Fase D.', 963,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Menulis - Mempresentasikan', 'Writing: an invitation and thank-you message')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: an invitation and thank-you message');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menyimak - Berbicara', 'Listening: narrative and stories', 'Capaian Pembelajaran elemen Menyimak Fase D.', 964,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menyimak - Berbicara', 'Listening: narrative and stories')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: narrative and stories');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menyimak - Berbicara', 'Speaking: retelling a story', 'Capaian Pembelajaran elemen Menyimak Fase D.', 965,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menyimak - Berbicara', 'Speaking: retelling a story')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: retelling a story');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menulis - Mempresentasikan', 'Writing: a personal letter', 'Capaian Pembelajaran elemen Menulis Fase D.', 966,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menulis - Mempresentasikan', 'Writing: a personal letter')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a personal letter');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menulis - Mempresentasikan', 'Writing: an explanation text', 'Capaian Pembelajaran elemen Menulis Fase D.', 967,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Menulis - Mempresentasikan', 'Writing: an explanation text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: an explanation text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menyimak - Berbicara', 'Listening: explaining processes', 'Capaian Pembelajaran elemen Menyimak Fase D.', 968,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menyimak - Berbicara', 'Listening: explaining processes')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: explaining processes');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menyimak - Berbicara', 'Speaking: presenting a short topic', 'Capaian Pembelajaran elemen Menyimak Fase D.', 969,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menyimak - Berbicara', 'Speaking: presenting a short topic')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: presenting a short topic');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menulis - Mempresentasikan', 'Writing: a short email', 'Capaian Pembelajaran elemen Menulis Fase D.', 970,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menulis - Mempresentasikan', 'Writing: a short email')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a short email');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menulis - Mempresentasikan', 'Writing: a review of a book or film', 'Capaian Pembelajaran elemen Menulis Fase D.', 971,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Menulis - Mempresentasikan', 'Writing: a review of a book or film')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a review of a book or film');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menyimak - Berbicara', 'Listening: discussing an issue', 'Capaian Pembelajaran elemen Menyimak Fase E.', 972,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menyimak - Berbicara', 'Listening: discussing an issue')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: discussing an issue');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menyimak - Berbicara', 'Speaking: giving an opinion and arguing', 'Capaian Pembelajaran elemen Menyimak Fase E.', 973,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menyimak - Berbicara', 'Speaking: giving an opinion and arguing')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: giving an opinion and arguing');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menulis - Mempresentasikan', 'Writing: an analytical exposition', 'Capaian Pembelajaran elemen Menulis Fase E.', 974,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menulis - Mempresentasikan', 'Writing: an analytical exposition')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: an analytical exposition');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menulis - Mempresentasikan', 'Writing: a report text', 'Capaian Pembelajaran elemen Menulis Fase E.', 975,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Menulis - Mempresentasikan', 'Writing: a report text')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a report text');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menyimak - Berbicara', 'Listening: news and reports', 'Capaian Pembelajaran elemen Menyimak Fase E.', 976,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menyimak - Berbicara', 'Listening: news and reports')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: news and reports');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menyimak - Berbicara', 'Speaking: presenting a report', 'Capaian Pembelajaran elemen Menyimak Fase E.', 977,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menyimak - Berbicara', 'Speaking: presenting a report')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: presenting a report');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menulis - Mempresentasikan', 'Writing: a review', 'Capaian Pembelajaran elemen Menulis Fase E.', 978,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menulis - Mempresentasikan', 'Writing: a review')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a review');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menulis - Mempresentasikan', 'Writing: a formal letter and email', 'Capaian Pembelajaran elemen Menulis Fase E.', 979,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 2, 'Menulis - Mempresentasikan', 'Writing: a formal letter and email')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a formal letter and email');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menyimak - Berbicara', 'Listening: academic talks and lectures', 'Capaian Pembelajaran elemen Menyimak Fase F.', 980,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menyimak - Berbicara', 'Listening: academic talks and lectures')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: academic talks and lectures');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menyimak - Berbicara', 'Speaking: debate and discussion', 'Capaian Pembelajaran elemen Menyimak Fase F.', 981,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menyimak - Berbicara', 'Speaking: debate and discussion')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: debate and discussion');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menulis - Mempresentasikan', 'Writing: an argumentative essay', 'Capaian Pembelajaran elemen Menulis Fase F.', 982,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menulis - Mempresentasikan', 'Writing: an argumentative essay')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: an argumentative essay');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menulis - Mempresentasikan', 'Writing: a formal essay', 'Capaian Pembelajaran elemen Menulis Fase F.', 983,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 1, 'Menulis - Mempresentasikan', 'Writing: a formal essay')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a formal essay');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menyimak - Berbicara', 'Listening: news broadcasts and interviews', 'Capaian Pembelajaran elemen Menyimak Fase F.', 984,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menyimak - Berbicara', 'Listening: news broadcasts and interviews')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: news broadcasts and interviews');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menyimak - Berbicara', 'Speaking: an academic presentation', 'Capaian Pembelajaran elemen Menyimak Fase F.', 985,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menyimak - Berbicara', 'Speaking: an academic presentation')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: an academic presentation');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menulis - Mempresentasikan', 'Writing: an opinion article', 'Capaian Pembelajaran elemen Menulis Fase F.', 986,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menulis - Mempresentasikan', 'Writing: an opinion article')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: an opinion article');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menulis - Mempresentasikan', 'Writing: a research summary', 'Capaian Pembelajaran elemen Menulis Fase F.', 987,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 11', 2, 'Menulis - Mempresentasikan', 'Writing: a research summary')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 11' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a research summary');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menyimak - Berbicara', 'Listening: podcasts and speeches', 'Capaian Pembelajaran elemen Menyimak Fase F.', 988,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menyimak - Berbicara', 'Listening: podcasts and speeches')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: podcasts and speeches');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menyimak - Berbicara', 'Speaking: expressing and defending views', 'Capaian Pembelajaran elemen Menyimak Fase F.', 989,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menyimak - Berbicara', 'Speaking: expressing and defending views')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: expressing and defending views');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menulis - Mempresentasikan', 'Writing: a business letter and email', 'Capaian Pembelajaran elemen Menulis Fase F.', 990,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menulis - Mempresentasikan', 'Writing: a business letter and email')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a business letter and email');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menulis - Mempresentasikan', 'Writing: a cause and effect essay', 'Capaian Pembelajaran elemen Menulis Fase F.', 991,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 1, 'Menulis - Mempresentasikan', 'Writing: a cause and effect essay')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 1 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a cause and effect essay');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menyimak - Berbicara', 'Listening: TKA and UTBK listening practice', 'Capaian Pembelajaran elemen Menyimak Fase F.', 992,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menyimak - Berbicara', 'Listening: TKA and UTBK listening practice')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Listening: TKA and UTBK listening practice');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menyimak - Berbicara', 'Speaking: public speaking', 'Capaian Pembelajaran elemen Menyimak Fase F.', 993,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menyimak - Berbicara', 'Speaking: public speaking')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Menyimak - Berbicara' and t.topic = 'Speaking: public speaking');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menulis - Mempresentasikan', 'Writing: an academic paragraph', 'Capaian Pembelajaran elemen Menulis Fase F.', 994,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menulis - Mempresentasikan', 'Writing: an academic paragraph')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: an academic paragraph');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menulis - Mempresentasikan', 'Writing: a personal statement and CV', 'Capaian Pembelajaran elemen Menulis Fase F.', 995,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 12', 2, 'Menulis - Mempresentasikan', 'Writing: a personal statement and CV')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 12' and t.semester = 2 and t.theme = 'Menulis - Mempresentasikan' and t.topic = 'Writing: a personal statement and CV');
end $$;
