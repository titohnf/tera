-- 288. Materi bisa ditandai hanya untuk CP tertentu di dalam topiknya.
--
-- Topik TKA Kelas 9 "Bilangan Real" memuat 8 CP, tetapi satu-satunya materinya
-- membahas bilangan berpangkat dan bentuk akar (pindahan dari topik lama yang
-- dilebur di 098). Akibatnya sesi yang mengajarkan perbandingan pun terisi
-- materi bentuk akar dan kolom materinya terkunci.
--
-- Hanya MENAMBAH satu kolom dan menandai satu baris. Aman dijalankan ulang, dan
-- boleh sebelum maupun sesudah kodenya terbit.
alter table curriculum_resources
  add column if not exists cp_ids uuid[];

comment on column curriculum_resources.cp_ids is
  'CP (curriculum_topics.id) yang dibahas materi ini. Null/kosong = berlaku untuk seluruh topik.';

update curriculum_resources
set cp_ids = array['5de1e5c0-fee2-469c-a023-a69e8e6be337'::uuid] -- "Bilangan berpangkat bulat, bentuk akar, dan bilangan dalam notasi ilmiah"
where id = '35556e03-1258-4472-9cd0-64778cb6be37';

notify pgrst, 'reload schema';
