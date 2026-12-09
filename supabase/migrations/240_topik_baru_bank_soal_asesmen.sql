-- ============================================================
-- Topik baru untuk bank soal asesmen (9 Des 2026)
--
-- Draf asesmen (kuis kind=asesmen) disalin ke bank soal sebagai draf dan dipetakan
-- ke topik kurikulum. Enam judul tidak punya topik yang cocok; migrasi ini menambah
-- topiknya (dengan CP) lalu memasang tag butirnya (question_curriculum_tags).
--
-- Dijalankan sesudah topiknya masuk; tag memakai id butir bank yang sudah ada,
-- jadi butir yang tidak ditemukan dilewati. Aman diulang.
-- ============================================================

do $$
declare
  v_subj uuid;
  v_gid uuid;
begin

  -- Biologi Kelas 10: Virus dan Monera (Bakteri) (10 butir)
  select id into v_subj from subjects where name = 'Biologi';
  if v_subj is null then raise exception 'Mapel Biologi tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Virus dan Monera', 'Virus dan Monera (Bakteri)', 'Siswa dapat menjelaskan ciri, struktur, dan cara replikasi virus, mengklasifikasikan bakteri (Monera) berdasarkan bentuk, cara memperoleh nutrisi, dan struktur selnya, serta menalar peran virus dan bakteri bagi kehidupan, baik yang merugikan maupun yang menguntungkan.', 60,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Virus dan Monera', 'Virus dan Monera (Bakteri)')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Virus dan Monera' and t.topic = 'Virus dan Monera (Bakteri)');
  v_gid := curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Virus dan Monera', 'Virus dan Monera (Bakteri)');
  insert into question_curriculum_tags (question_bank_item_id, group_id)
  select b.id, v_gid from question_bank_items b where b.id in (
    '87f34d03-fb02-44c7-8f3e-979596751554','094b5774-2482-49f8-86f2-17f9c3f3a444','70415a70-2e8e-4a7d-8755-d2658d850109','41bcd1f9-fbe0-4821-bab7-d2d9e7a98439','e23c5f13-ac43-4dee-93ec-d01965366c8a','e8f108b4-d3b4-4170-81ce-75c9b4e2f564','0b29e897-2d66-487c-a3c9-6c8dbb3ddb4d','5390a4fd-c2d5-4c7f-8607-f17575a96077','71cbee13-a640-4449-926e-cd7d8bed9a3e','25e96768-322a-4ca1-84cf-b25183327be2'
  ) on conflict do nothing;

  -- Matematika Kelas 9: Kesebangunan dan Kekongruenan (10 butir)
  select id into v_subj from subjects where name = 'Matematika';
  if v_subj is null then raise exception 'Mapel Matematika tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Geometri dan Pengukuran', 'Kesebangunan dan Kekongruenan', 'Siswa dapat menentukan dua bangun datar sebangun atau kongruen dari perbandingan sisi dan besar sudut yang bersesuaian, serta menggunakan kesebangunan dan kekongruenan untuk menghitung panjang sisi dan menyelesaikan masalah kontekstual seperti skala dan bayangan.', 60,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Geometri dan Pengukuran', 'Kesebangunan dan Kekongruenan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Geometri dan Pengukuran' and t.topic = 'Kesebangunan dan Kekongruenan');
  v_gid := curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Geometri dan Pengukuran', 'Kesebangunan dan Kekongruenan');
  insert into question_curriculum_tags (question_bank_item_id, group_id)
  select b.id, v_gid from question_bank_items b where b.id in (
    '39b2e926-4b9a-4960-b35c-8a92db2c149f','fe9ba1ed-4864-4302-a027-68601e703106','d563f891-44e6-43e7-b568-7e07ac080d41','a3951094-c6f8-4d73-a24e-32673c494f05','63511c58-4785-4d58-a45d-da1c4bae38e7','26aed9d7-29d3-4391-b924-2de6850e446c','2b2a5c51-d873-460c-b393-5a9564f28867','8b16764d-2a23-472b-83b0-63466ba66b9d','0c367a81-3b46-4eb5-811f-a49d344e7b9a','6042a372-c7b0-4039-8232-6e2b9b41844a'
  ) on conflict do nothing;

  -- Matematika Kelas 9: Luas Permukaan dan Volume Bangun Ruang (8 butir)
  select id into v_subj from subjects where name = 'Matematika';
  if v_subj is null then raise exception 'Mapel Matematika tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Geometri dan Pengukuran', 'Luas Permukaan dan Volume Bangun Ruang', 'Siswa dapat menghitung luas permukaan dan volume prisma, tabung, limas, kerucut, dan bola, termasuk bangun ruang gabungan, serta menyelesaikan masalah kontekstual yang melibatkan kapasitas dan bahan pembuatan bangun ruang.', 61,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Geometri dan Pengukuran', 'Luas Permukaan dan Volume Bangun Ruang')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Geometri dan Pengukuran' and t.topic = 'Luas Permukaan dan Volume Bangun Ruang');
  v_gid := curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Geometri dan Pengukuran', 'Luas Permukaan dan Volume Bangun Ruang');
  insert into question_curriculum_tags (question_bank_item_id, group_id)
  select b.id, v_gid from question_bank_items b where b.id in (
    'b4fd09a9-54c5-4318-8fb0-bdf43942babc','eda47fb9-400a-47fa-9504-734105988391','088a37d6-b549-4b88-b1da-67d3a0f49816','4afd1377-90f7-4aed-b580-2b1fb0b90936','7db7c588-116d-4945-90fd-364150ccfaf3','6c340abf-6172-40ed-8b2b-4eb361c2a5d1','16725859-e47e-476f-b48c-6ed13425d9ae','bbf2c142-1b34-40dd-a450-dfc041cff264'
  ) on conflict do nothing;

  -- Matematika Kelas 9: Persen, Rasio, dan Perbandingan (8 butir)
  select id into v_subj from subjects where name = 'Matematika';
  if v_subj is null then raise exception 'Mapel Matematika tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Bilangan', 'Persen, Rasio, dan Perbandingan', 'Siswa dapat menyelesaikan masalah kontekstual yang melibatkan persen, rasio, perbandingan senilai dan berbalik nilai, serta untung-rugi dan diskon, dengan memilih representasi dan strategi yang tepat.', 60,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Bilangan', 'Persen, Rasio, dan Perbandingan')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 9' and t.semester = 1 and t.theme = 'Bilangan' and t.topic = 'Persen, Rasio, dan Perbandingan');
  v_gid := curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 9', 1, 'Bilangan', 'Persen, Rasio, dan Perbandingan');
  insert into question_curriculum_tags (question_bank_item_id, group_id)
  select b.id, v_gid from question_bank_items b where b.id in (
    'de185a5f-a063-4d4a-a438-11f4648791f2','b779df17-ae41-4d62-911b-50dc43cd9a83','a30c46ee-a764-4fd5-9de7-adeaaf7a1741','54385e12-6fd4-454a-b70d-a9444eb3c6c2','44dc4245-8e8e-44f2-8790-89a0fc824100','9f92b728-7133-4053-aa46-f416b9cafcf0','b1ad871c-ac53-4041-b82e-92484826c24d','93d2f786-51ee-49f8-917a-66f4c58f0136'
  ) on conflict do nothing;

  -- Matematika Kelas 7: Pengayaan Soal TKA (10 butir)
  select id into v_subj from subjects where name = 'Matematika';
  if v_subj is null then raise exception 'Mapel Matematika tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Pengayaan', 'Pengayaan Soal TKA', 'Siswa dapat menerapkan konsep bilangan, rasio, dan operasi hitung untuk menyelesaikan soal bergaya TKA, termasuk soal bernalar dan kontekstual, serta mengevaluasi strategi pengerjaannya.', 23,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Pengayaan', 'Pengayaan Soal TKA')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 7' and t.semester = 1 and t.theme = 'Pengayaan' and t.topic = 'Pengayaan Soal TKA');
  v_gid := curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 7', 1, 'Pengayaan', 'Pengayaan Soal TKA');
  insert into question_curriculum_tags (question_bank_item_id, group_id)
  select b.id, v_gid from question_bank_items b where b.id in (
    '7f6c142e-f2ac-4187-92b3-287aa4d5ee06','991d228f-187a-4d69-8683-80f5fb313100','d8c3c096-207f-46c3-928f-28b9bfdf469a','4aba0a11-8520-42b4-92a4-1aef29c2eca6','178e5cdf-1565-4676-bd1b-f94e1880242f','f500fb15-8c47-45f3-8cfa-b735a17b4346','9ab11632-6ad5-450e-a7de-4f2fcb720bfb','6a33054b-3536-49cd-97fd-71c27678956b','77b68592-c2f4-4b0c-8672-b3f17d741180','9446ed48-3f8f-43a9-9dc1-4d709d3133e6'
  ) on conflict do nothing;

  -- Kimia Kelas 10: Latihan OSN Kimia (5 butir)
  select id into v_subj from subjects where name = 'Kimia';
  if v_subj is null then raise exception 'Mapel Kimia tidak ditemukan'; end if;
  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Pengayaan', 'Latihan OSN Kimia', 'Siswa dapat menerapkan konsep dasar kimia (struktur atom, stoikiometri, dan ikatan) untuk menyelesaikan soal tingkat olimpiade yang menuntut penalaran bertahap dan perhitungan teliti.', 60,
         curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Pengayaan', 'Latihan OSN Kimia')
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = 'Kelas 10' and t.semester = 1 and t.theme = 'Pengayaan' and t.topic = 'Latihan OSN Kimia');
  v_gid := curriculum_group_id('Kurikulum Merdeka', v_subj, 'Kelas 10', 1, 'Pengayaan', 'Latihan OSN Kimia');
  insert into question_curriculum_tags (question_bank_item_id, group_id)
  select b.id, v_gid from question_bank_items b where b.id in (
    '0104da61-964d-465b-823b-15a8dc397b09','74e1b36e-f0d4-4e07-a39d-3b4e8346b68e','d0658494-5ca7-4a03-9050-041ed374623c','beaaa696-fe93-41d6-9abc-745fc8c31114','639a43d5-c959-40ec-80da-19e93945e607'
  ) on conflict do nothing;
end $$;
