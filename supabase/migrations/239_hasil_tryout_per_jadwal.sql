-- ============================================================
-- Hasil try out per jadwal: "hasil dibuka" dan pembanding peserta ikut jadwalnya
--
-- Migrasi 238 membuat satu paket bisa dipakai di banyak jadwal. Tetapi "hasil dibuka" masih satu
-- bendera per paket (`quizzes.settings.hasil_dibuka`): begitu hasil sebuah paket dibuka di jadwal
-- pertama, hasil jadwal kedua ikut terbuka sejak peserta pertamanya selesai, padahal aturan
-- awalnya justru menahan hasil sampai SEMUA sesi selesai (supaya pembahasan tidak bocor ke peserta
-- yang belum selesai). Migrasi ini memindahkan bendera itu ke jadwalnya:
--
--   1. kolom `jadwal_tryout_paket.hasil_dibuka` (default false);
--   2. `hasil_tryout_learner` (dipakai `hasil_peserta_tryout` dan `hasil_tryout_saya`) memakai
--        - bendera jadwal untuk percobaan yang terikat jadwal (`attempts.jadwal_paket_id` terisi),
--        - bendera paket (perilaku lama) untuk percobaan tanpa jadwal;
--      `jumlah_peserta` dan `skor_rata` per soal kini dihitung hanya dari percobaan jadwal yang sama;
--      keluaran ditambah `jadwal_paket_id` dan `jadwal_nama` (kolom lama tetap ada, tidak ada yang berubah).
--
-- ADITIF: satu kolom baru dan satu fungsi diganti isinya (tanda tangan sama). Percobaan yang sudah
-- ada tidak terikat jadwal, jadi hasilnya tetap persis seperti sekarang. Aman dijalankan kapan saja,
-- sekali. Jalankan SEBELUM kode aplikasi tahap 4 dideploy.
-- ============================================================

begin;

alter table jadwal_tryout_paket add column if not exists hasil_dibuka boolean not null default false;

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
                   'skor', s.skor, 'skor_rata', s.rata
                 ) order by s.n), '[]'::jsonb)
        from (
          select qs.id, qs.weight, qs.kompetensi,
                 row_number() over (order by qs.order_index, qs.id) as n,
                 coalesce(an.manual_score, an.auto_score, 0) as skor,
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
