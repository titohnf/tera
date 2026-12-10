-- Kueri uji siswa (hanya SELECT). Jalankan di Supabase SQL Editor. Ganti :grup dan :siswa (array uuid learner uji). BELUM dijalankan (10 Des 2026).
-- Grup: Pythagoras 13e5f258-7bbc-4acd-ba50-b8cc872f6f36 | PtLSV efb753a8-bd41-4ff1-a196-5528b4de97ef | Relasi dan Fungsi 7e393a2f-06d0-4ac6-9222-70b4e02670e7

-- P2. Kartu "Cek pemahamanmu" dengan salah terbanyak
select kartu, count(*) as dijawab, round(100.0 * avg((not benar)::int), 0) as persen_salah
from jawaban_coba
where group_id = '7e393a2f-06d0-4ac6-9222-70b4e02670e7' and learner_id = any (array[]::uuid[])
group by kartu order by persen_salah desc, dijawab desc;

-- P3. Nilai tiap putaran per siswa (urut waktu). Putaran 1 = sesi pertama paket, putaran 2 = sesi "Kerjakan Lagi".
select ps.learner_id, ps.paket_index, ps.started_at,
       count(pa.id) as soal, sum((pa.is_correct)::int) as benar,
       round(100.0 * sum((pa.is_correct)::int) / nullif(count(pa.id), 0), 0) as persen
from practice_sessions ps
left join practice_answers pa on pa.session_id = ps.id
where ps.paket_group_id = '7e393a2f-06d0-4ac6-9222-70b4e02670e7' and ps.learner_id = any (array[]::uuid[])
group by ps.id order by ps.learner_id, ps.started_at;

-- Lama pengerjaan satu sesi soal (menit)
select ps.learner_id, ps.started_at, round(extract(epoch from (ps.finished_at - ps.started_at)) / 60.0, 1) as menit
from practice_sessions ps
where ps.paket_group_id = '7e393a2f-06d0-4ac6-9222-70b4e02670e7' and ps.learner_id = any (array[]::uuid[]) and ps.finished_at is not null
order by ps.learner_id, ps.started_at;

-- Soal yang paling sering salah pada topik (untuk meninjau butir)
select pa.question_bank_item_id, left(q.prompt, 80) as soal, count(*) as dijawab, round(100.0 * avg((not pa.is_correct)::int), 0) as persen_salah
from practice_answers pa join question_bank_items q on q.id = pa.question_bank_item_id
join practice_sessions ps on ps.id = pa.session_id
where ps.paket_group_id = '7e393a2f-06d0-4ac6-9222-70b4e02670e7' and pa.learner_id = any (array[]::uuid[])
group by pa.question_bank_item_id, q.prompt having count(*) >= 3 order by persen_salah desc limit 15;
