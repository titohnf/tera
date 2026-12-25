-- 291. TKA Kelas 9 Matematika: topik "Mental Math: Pembagian", dan materi
--      Mental Math hanya untuk CP yang dibahasnya.
--
-- Laporan tutor (kelas KeanuSyafiq, jurnal 30 Juli s.d. 20 Agustus 2026): CP
-- pembagian tidak ada, dan kolom materi terkunci oleh empat materi Mental Math
-- yang isinya penjumlahan, pengurangan, dan perkalian.
--
-- Pembagian dibuat sebagai topik sendiri, bukan CP tambahan di "Mental Math":
-- grupnya baru dan belum bermateri, jadi kolom materi terbuka juga di situs yang
-- kodenya belum mengenal cp_ids (app.bimbeltera.com).
--
-- Penandaan mengikuti pemakaian materi di sesi 16-28 Juli. CP operasi campuran
-- (90b62553) tetap mendapat keempatnya: sesi 20 Nov yang sudah disetujui
-- bersandar pada materi itu. Aman diulang.

do $$
declare
  v_mtk uuid := 'ab9726d1-4f10-4094-9a6d-d7ad538a097a'; -- Matematika
begin
  insert into curriculum_topics (
    curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id
  )
  select
    'TKA', v_mtk, 'Kelas 9', 1, 'Asesmen & Diagnostik', 'Mental Math: Pembagian',
    'Peserta didik mampu membagi bilangan 2–4 digit secara mental dengan memanfaatkan hubungan perkalian dan pembagian, penguraian bilangan, serta pola pembagian khusus (÷4, ÷5, ÷8, ÷9, ÷25), menentukan sisa bagi, dan memeriksa kewajaran hasilnya dengan perkiraan.',
    6,
    curriculum_group_id('TKA', v_mtk, 'Kelas 9', 1, 'Asesmen & Diagnostik', 'Mental Math: Pembagian')
  where not exists (
    select 1 from curriculum_topics
    where subject_id = v_mtk and curriculum = 'TKA' and grade_level = 'Kelas 9'
      and semester = 1 and topic = 'Mental Math: Pembagian'
  );

  -- Mental Math 1-3: penjumlahan dan pengurangan
  update curriculum_resources
  set cp_ids = array['97ab719b-7a10-4ef3-9c9d-0f2a5b03078f', '90b62553-4d4d-4722-ada4-aaf64f153808']::uuid[]
  where id in (
    '0387414d-7726-46b2-acf6-b5fb13f63cdf',
    '452fb089-6837-4774-b107-cc8c0f96551a',
    'efa7ad05-a139-4528-bf10-eb0017dfc611'
  );

  -- Mental Math 4: perkalian
  update curriculum_resources
  set cp_ids = array['b9c89a4e-4181-4adc-b689-0d6972de6328', '90b62553-4d4d-4722-ada4-aaf64f153808']::uuid[]
  where id = '31267b4a-09bc-4282-b7cb-6536dc0ed95a';
end $$;
