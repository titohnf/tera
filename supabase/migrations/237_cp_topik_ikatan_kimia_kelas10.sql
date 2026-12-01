-- ============================================================
-- Isi CP dua topik Ikatan Kimia (Kimia Kelas 10 Semester 1)
--
-- Migrasi 236 menambah topik "Kestabilan Unsur dan Ikatan Ion" dan "Ikatan
-- Kovalen". Versi 236 yang pertama kali dijalankan belum memuat CP, dan
-- menjalankan 236 ulang tidak mengisinya karena penjaga `not exists` melewati
-- topik yang sudah ada. Migrasi ini mengisi CP-nya.
--
-- Hanya mengisi yang masih kosong: CP yang sudah diubah admin tidak ditimpa.
-- Aman diulang.
-- ============================================================

update curriculum_topics t
set learning_outcomes = v.cp
from (values
  ('Kestabilan Unsur dan Ikatan Ion',
   'Siswa dapat menjelaskan kecenderungan atom mencapai kestabilan seperti gas mulia melalui aturan oktet dan duplet, menggambarkan serah terima elektron antara logam dan nonlogam dengan struktur Lewis, serta menalar sifat senyawa ion (titik leleh tinggi, rapuh, menghantarkan listrik saat lebur atau terlarut) dari susunan ion-ionnya.'),
  ('Ikatan Kovalen',
   'Siswa dapat menggambarkan pemakaian pasangan elektron bersama antaratom nonlogam dengan struktur Lewis untuk ikatan tunggal, rangkap dua, dan rangkap tiga, serta membedakan ikatan kovalen nonpolar, polar, dan koordinasi beserta pengaruhnya pada sifat senyawa kovalen.')
) as v(topic, cp)
where t.subject_id = (select id from subjects where name = 'Kimia')
  and t.curriculum = 'Kurikulum Merdeka'
  and t.grade_level = 'Kelas 10'
  and t.semester = 1
  and t.theme = 'Ikatan Kimia'
  and t.topic = v.topic
  and t.learning_outcomes is null;
