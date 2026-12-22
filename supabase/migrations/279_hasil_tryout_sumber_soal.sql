-- ============================================================
-- Hasil try out: sumber soal dan asal kunci per soal
--
-- Menambah dua keterangan pada hasil try out supaya siswa tahu asal soalnya:
--   * `sumber` (per paket): "Soal TKA", "Simulasi TKA 1", "Simulasi TKA 2" atau "Simulasi TKA",
--     diikuti lembaganya (Pusat Asesmen Pendidikan, Kemendikdasmen). Diturunkan dari judul paket;
--     tidak ada data soal yang diubah.
--   * `kunci_resmi` (per soal): true bila catatan butir menyatakan kunci mengikuti kunci resmi
--     Pusat Asesmen Pendidikan (diverifikasi 22 Des 2026). Selain itu kunci disusun dan diperiksa tim Tera.
--
-- Tahun ajaran ditulis pada nama sumber supaya jelas bila pemerintah memperbarui soalnya; ubah di sini bila ganti.
--
-- ADITIF: tanda tangan fungsi sama, semua kunci lama tetap ada. Aman dijalankan sekali (create or replace).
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
      'sumber', (case when q.title ~* 'Simulasi Paket [0-9]+' then 'Simulasi TKA ' || (regexp_match(q.title, 'Simulasi Paket ([0-9]+)', 'i'))[1] || ' · Pusat Asesmen Pendidikan, Kemendikdasmen (TA 2025/2026)'
                      when q.title ~* 'Simulasi' then 'Simulasi TKA · Pusat Asesmen Pendidikan, Kemendikdasmen (TA 2025/2026)'
                      else 'Soal TKA 2025/2026 · Portal TKA Kemendikdasmen (tka.kemendikdasmen.go.id)' end),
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
                   'kunci_ditinjau', s.ditinjau,
                   'kunci_resmi', s.resmi
                 ) order by s.n), '[]'::jsonb)
        from (
          select qs.id, qs.weight, qs.kompetensi, qs.type, qs.prompt, qs.options, qs.correct_answer,
                 (coalesce(qs.explanation, '') ~ 'PERIKSA') as ditinjau,
                 (coalesce(qs.explanation, '') ~* 'kunci (resmi pusmendik|mengikuti kunci resmi)') as resmi,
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
