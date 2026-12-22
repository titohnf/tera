-- ============================================================
-- Hasil try out: sertakan isi soal, jawaban siswa, dan kunci per soal
--
-- Halaman hasil (Sora, /hasil/<kode>) ingin membuka tiap indikator dan menampilkan soalnya beserta
-- jawaban siswa dan kuncinya. `hasil_tryout_learner` (dipakai `hasil_peserta_tryout` dan
-- `hasil_tryout_saya`) kini menambahkan enam kunci pada tiap butir `soal`:
--
--   tipe            questions.type            (mcq_single | mcq_multi | statement_grid)
--   prompt          questions.prompt
--   opsi            questions.options
--   jawaban         answers.response          (null bila tidak dijawab)
--   kunci           questions.correct_answer  (null bila kuncinya masih ditinjau)
--   kunci_ditinjau  true bila catatan butir memuat penanda PERIKSA (kunci belum diperiksa tutor)
--
-- Pembahasan (`explanation`) SENGAJA tidak dikirim. Kunci butir bertanda PERIKSA juga tidak dikirim,
-- supaya kunci yang belum teruji tidak tampil sebagai jawaban pasti; nilai dan status benar/salahnya
-- disembunyikan di layar untuk butir itu.
--
-- Pembukaannya tetap mengikuti aturan lama: isi soal dan kunci hanya keluar bila hasil jadwal/paketnya
-- sudah dibuka (`hasil_dibuka`), persis seperti skor.
--
-- ADITIF: tanda tangan fungsi sama, semua kunci lama tetap ada dan tidak berubah. Aman dijalankan
-- kapan saja, sekali (create or replace).
-- ============================================================

begin;

create or replace function hasil_tryout_learner(p_learner uuid, p_nama text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_paket jsonb := '[]'::jsonb;
  v_menunggu jsonb := '[]'::jsonb;
  q record;
  v_buka boolean;
begin
  for q in
    select z.id, z.title, z.settings, a.id as attempt_id, a.submitted_at, a.total_score,
           a.jadwal_paket_id, jp.hasil_dibuka as jp_buka, j.nama as jadwal_nama
    from attempts a
    join quizzes z on z.id = a.quiz_id
    left join jadwal_tryout_paket jp on jp.id = a.jadwal_paket_id
    left join jadwal_tryout j on j.id = jp.jadwal_id
    where a.learner_id = p_learner
      and a.submitted_at is not null
      and z.kind = 'tryout'
    order by a.submitted_at desc
  loop
    -- Percobaan terikat jadwal: bendera jadwalnya. Tanpa jadwal: bendera paket (perilaku lama).
    if q.jadwal_paket_id is not null then
      v_buka := coalesce(q.jp_buka, false);
    else
      v_buka := coalesce((q.settings ->> 'hasil_dibuka')::boolean, false);
    end if;

    if v_buka is not true then
      v_menunggu := v_menunggu || jsonb_build_object('judul', q.title, 'quiz_id', q.id, 'jadwal_paket_id', q.jadwal_paket_id);
      continue;
    end if;

    v_paket := v_paket || jsonb_build_object(
      'quiz_id', q.id,
      'jadwal_paket_id', q.jadwal_paket_id,
      'jadwal_nama', q.jadwal_nama,
      'judul', q.title,
      'dikirim', q.submitted_at,
      'skor', q.total_score,
      'jumlah_peserta', (select count(*) from attempts x
                          where x.quiz_id = q.id and x.submitted_at is not null
                            and x.jadwal_paket_id is not distinct from q.jadwal_paket_id),
      'soal', (
        select coalesce(jsonb_agg(
                 jsonb_build_object(
                   'id', s.id, 'nomor', s.n, 'bobot', s.weight, 'kompetensi', s.kompetensi,
                   'skor', s.skor, 'skor_rata', s.rata,
                   'tipe', s.type,
                   'prompt', s.prompt,
                   'opsi', s.options,
                   'jawaban', s.jawaban,
                   'kunci', case when s.ditinjau then null else s.correct_answer end,
                   'kunci_ditinjau', s.ditinjau
                 ) order by s.n), '[]'::jsonb)
        from (
          select qs.id, qs.weight, qs.kompetensi, qs.type, qs.prompt, qs.options, qs.correct_answer,
                 (coalesce(qs.explanation, '') ~ 'PERIKSA') as ditinjau,
                 row_number() over (order by qs.order_index, qs.id) as n,
                 coalesce(an.manual_score, an.auto_score, 0) as skor,
                 an.response as jawaban,
                 (select avg(coalesce(y.manual_score, y.auto_score, 0))
                    from answers y
                    join attempts ay on ay.id = y.attempt_id
                   where y.question_id = qs.id and ay.submitted_at is not null
                     and ay.jadwal_paket_id is not distinct from q.jadwal_paket_id) as rata
          from questions qs
          left join answers an on an.question_id = qs.id and an.attempt_id = q.attempt_id
          where qs.quiz_id = q.id
        ) s
      )
    );
  end loop;

  return jsonb_build_object('nama', p_nama, 'paket', v_paket, 'menunggu', v_menunggu);
end $$;

revoke all on function hasil_tryout_learner(uuid, text) from public, anon, authenticated;

commit;
