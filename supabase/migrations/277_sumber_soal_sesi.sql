-- ============================================================
-- Sumber tiap soal dalam satu sesi latihan, untuk label di layar soal.
--
-- `practice_session_state` dan `practice_session_review` tidak membawa
-- `sumber_soal` (migrasi 276). Fungsi ini sengaja terpisah supaya fungsi lama
-- tidak berubah bentuk kembaliannya (Sora memanggilnya juga). Ia hanya memberi
-- nama sumber (bukan kunci, bukan pembahasan), jadi aman dibaca selama sesi
-- masih berjalan. Gerbangnya sama dengan fungsi `practice_*` lain.
-- Pengembalian: drop function practice_session_sources(uuid, text).
-- ============================================================

create or replace function practice_session_sources(
  p_session_id uuid,
  p_access_code text default ''
)
returns table (item_id uuid, sumber_soal text)
language sql
stable
security definer
set search_path = public
as $$
  select b.id, b.sumber_soal
  from practice_sessions ps
  cross join lateral unnest(ps.item_ids) as i(item_id)
  join question_bank_items b on b.id = i.item_id
  where ps.id = p_session_id
    and ps.learner_id = practice_actor(coalesce(p_access_code, ''), ps.learner_id);
$$;

grant execute on function practice_session_sources(uuid, text) to anon, authenticated;
