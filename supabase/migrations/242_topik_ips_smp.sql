-- ============================================================
-- Topik IPS SMP (Kelas 7-9), 9 Des 2026
-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.
-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi.
-- ============================================================

do $$
declare v_subj uuid;
begin
  select id into v_subj from subjects where name = 'IPS';
  if v_subj is null then raise exception 'Mapel IPS tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Manusia, Ruang, dan Waktu', 'Manusia, Ruang, dan Waktu', 'Siswa dapat menjelaskan konsep dasar ilmu sejarah: manusia, ruang, waktu, kronologi, dan perubahan.', 100,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Manusia, Ruang, dan Waktu', 'Manusia, Ruang, dan Waktu')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Manusia, Ruang, dan Waktu' and t.topic = 'Manusia, Ruang, dan Waktu');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Interaksi Sosial', 'Interaksi Sosial dalam Masyarakat', 'Siswa dapat menjelaskan proses interaksi sosial dan bentuk-bentuknya dalam masyarakat yang majemuk.', 101,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Interaksi Sosial', 'Interaksi Sosial dalam Masyarakat')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Interaksi Sosial' and t.topic = 'Interaksi Sosial dalam Masyarakat');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Keragaman Sosial Budaya', 'Keragaman Sosial Budaya Indonesia', 'Siswa dapat menjelaskan keragaman sosial budaya Indonesia dan sikap menghargai kebhinekaan untuk menjaga integrasi bangsa.', 102,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Keragaman Sosial Budaya', 'Keragaman Sosial Budaya Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Keragaman Sosial Budaya' and t.topic = 'Keragaman Sosial Budaya Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Lembaga Sosial', 'Lembaga Sosial dan Kearifan Lokal', 'Siswa dapat mengelaborasi peran lembaga sosial serta nilai kearifan lokal dalam masyarakat.', 103,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Lembaga Sosial', 'Lembaga Sosial dan Kearifan Lokal')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Lembaga Sosial' and t.topic = 'Lembaga Sosial dan Kearifan Lokal');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Geografi Indonesia', 'Kondisi Geografis Indonesia', 'Siswa dapat menjelaskan keberagaman kondisi geografis Indonesia dan konektivitas antarruang menggunakan peta.', 104,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Geografi Indonesia', 'Kondisi Geografis Indonesia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Geografi Indonesia' and t.topic = 'Kondisi Geografis Indonesia');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Sumber Daya Alam', 'Potensi dan Pemanfaatan Sumber Daya Alam', 'Siswa dapat menjelaskan potensi sumber daya alam Indonesia serta upaya pemanfaatan dan pelestariannya.', 105,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Sumber Daya Alam', 'Potensi dan Pemanfaatan Sumber Daya Alam')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Sumber Daya Alam' and t.topic = 'Potensi dan Pemanfaatan Sumber Daya Alam');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Kegiatan Ekonomi', 'Kebutuhan dan Kegiatan Ekonomi', 'Siswa dapat mengidentifikasi upaya masyarakat memenuhi kebutuhan melalui kegiatan ekonomi, harga, dan pasar.', 106,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Kegiatan Ekonomi', 'Kebutuhan dan Kegiatan Ekonomi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Kegiatan Ekonomi' and t.topic = 'Kebutuhan dan Kegiatan Ekonomi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Sejarah Awal Nusantara', 'Prasejarah dan Kerajaan Awal Nusantara', 'Siswa dapat menganalisis asal-usul nenek moyang bangsa Indonesia dan perkembangan kerajaan awal Nusantara.', 107,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 2, 'Sejarah Awal Nusantara', 'Prasejarah dan Kerajaan Awal Nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 2 and t.theme = 'Sejarah Awal Nusantara' and t.topic = 'Prasejarah dan Kerajaan Awal Nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Pelaku Ekonomi', 'Pelaku Ekonomi dan Pasar', 'Siswa dapat menjelaskan peran pelaku ekonomi dan mekanisme pasar dalam menentukan harga.', 108,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Pelaku Ekonomi', 'Pelaku Ekonomi dan Pasar')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Pelaku Ekonomi' and t.topic = 'Pelaku Ekonomi dan Pasar');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Perdagangan dan Keuangan', 'Perdagangan dan Lembaga Keuangan', 'Siswa dapat membedakan lembaga keuangan bank dan nonbank serta menjelaskan peran perdagangan dalam perekonomian.', 109,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Perdagangan dan Keuangan', 'Perdagangan dan Lembaga Keuangan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Perdagangan dan Keuangan' and t.topic = 'Perdagangan dan Lembaga Keuangan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Jalur Rempah', 'Kerajaan Islam dan Jalur Rempah Nusantara', 'Siswa dapat menganalisis perkembangan kerajaan Islam dan peran jalur rempah dalam keterhubungan Nusantara.', 110,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Jalur Rempah', 'Kerajaan Islam dan Jalur Rempah Nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Jalur Rempah' and t.topic = 'Kerajaan Islam dan Jalur Rempah Nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Kolonialisme', 'Kolonialisme dan Perlawanan di Nusantara', 'Siswa dapat menganalisis dampak kolonialisme serta bentuk perlawanan masyarakat Nusantara.', 111,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 1, 'Kolonialisme', 'Kolonialisme dan Perlawanan di Nusantara')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 1 and t.theme = 'Kolonialisme' and t.topic = 'Kolonialisme dan Perlawanan di Nusantara');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Perubahan Sosial', 'Perubahan Sosial Budaya', 'Siswa dapat menjelaskan dinamika dan perubahan sistem sosial budaya dalam masyarakat.', 112,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Perubahan Sosial', 'Perubahan Sosial Budaya')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Perubahan Sosial' and t.topic = 'Perubahan Sosial Budaya');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Konflik dan Integrasi', 'Konflik dan Integrasi Sosial', 'Siswa dapat menganalisis penyebab konflik sosial dan upaya mewujudkan integrasi bangsa dengan prinsip kebhinekaan.', 113,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Konflik dan Integrasi', 'Konflik dan Integrasi Sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Konflik dan Integrasi' and t.topic = 'Konflik dan Integrasi Sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Geografi ASEAN', 'Kondisi Geografis ASEAN', 'Siswa dapat menjelaskan kondisi geografis dan konektivitas antarwilayah negara-negara ASEAN.', 114,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Geografi ASEAN', 'Kondisi Geografis ASEAN')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Geografi ASEAN' and t.topic = 'Kondisi Geografis ASEAN');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Pergerakan Nasional', 'Perkembangan Pergerakan Nasional', 'Siswa dapat menganalisis keterhubungan peristiwa pergerakan nasional dengan kehidupan masa kini.', 115,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 8', 2, 'Pergerakan Nasional', 'Perkembangan Pergerakan Nasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 8' and t.semester = 2 and t.theme = 'Pergerakan Nasional' and t.topic = 'Perkembangan Pergerakan Nasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Kerja Sama Ekonomi', 'Kerja Sama Ekonomi ASEAN', 'Siswa dapat menelaah peran kerja sama ekonomi ASEAN bagi pertumbuhan ekonomi Indonesia.', 116,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Kerja Sama Ekonomi', 'Kerja Sama Ekonomi ASEAN')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Kerja Sama Ekonomi' and t.topic = 'Kerja Sama Ekonomi ASEAN');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Perdagangan Internasional', 'Perdagangan Internasional', 'Siswa dapat menjelaskan perdagangan internasional dan perannya dalam perekonomian di era digital.', 117,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Perdagangan Internasional', 'Perdagangan Internasional')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Perdagangan Internasional' and t.topic = 'Perdagangan Internasional');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Kemerdekaan', 'Proklamasi dan Mempertahankan Kemerdekaan', 'Siswa dapat menganalisis peristiwa proklamasi dan upaya mempertahankan kemerdekaan dalam lingkup lokal dan nasional.', 118,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Kemerdekaan', 'Proklamasi dan Mempertahankan Kemerdekaan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Kemerdekaan' and t.topic = 'Proklamasi dan Mempertahankan Kemerdekaan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Kependudukan', 'Dinamika Kependudukan', 'Siswa dapat menganalisis dinamika kependudukan dan pengaruhnya terhadap kehidupan sosial ekonomi.', 119,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Kependudukan', 'Dinamika Kependudukan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Kependudukan' and t.topic = 'Dinamika Kependudukan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Globalisasi', 'Globalisasi dan Perubahan Sosial', 'Siswa dapat menjelaskan dampak globalisasi terhadap perubahan sosial, budaya, dan ekonomi masyarakat.', 120,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Globalisasi', 'Globalisasi dan Perubahan Sosial')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Globalisasi' and t.topic = 'Globalisasi dan Perubahan Sosial');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Perubahan Iklim', 'Perubahan Iklim, Bencana, dan Pembangunan Berkelanjutan', 'Siswa dapat memprediksi dampak perubahan iklim, merefleksikan pola adaptasi dan mitigasi bencana, serta menghubungkannya dengan SDGs.', 121,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Perubahan Iklim', 'Perubahan Iklim, Bencana, dan Pembangunan Berkelanjutan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Perubahan Iklim' and t.topic = 'Perubahan Iklim, Bencana, dan Pembangunan Berkelanjutan');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Era Reformasi', 'Indonesia pada Era Reformasi', 'Siswa dapat menelaah peristiwa penting era reformasi dan keterhubungannya dengan kehidupan masa kini.', 122,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Era Reformasi', 'Indonesia pada Era Reformasi')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Era Reformasi' and t.topic = 'Indonesia pada Era Reformasi');
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Pemantapan', 'Pemantapan Materi IPS Akhir Jenjang', 'Siswa dapat mengintegrasikan konsep geografi, ekonomi, sosiologi, dan sejarah untuk menyelesaikan soal-soal akhir jenjang.', 123,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 2, 'Pemantapan', 'Pemantapan Materi IPS Akhir Jenjang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 2 and t.theme = 'Pemantapan' and t.topic = 'Pemantapan Materi IPS Akhir Jenjang');
end $$;
