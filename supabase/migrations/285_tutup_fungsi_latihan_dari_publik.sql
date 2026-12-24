-- 285. Menutup fungsi latihan dari pemanggil tanpa login.
--
-- AMAN DIJALANKAN KAPAN SAJA, juga sebelum versi baru aplikasi terbit: aplikasi memanggil `tka_*` dengan kunci
-- server, dan fungsi `practice_*`/`topik_*` dengan sesi login.
--
-- Masalahnya: Postgres memberi izin EXECUTE kepada semua orang secara bawaan, dan migrasi 280 tidak mencabutnya.
-- Pemegang kode peserta bisa memanggil `tka_mulai_rencana` langsung dengan kunci publik dan mendapat paket penuh
-- tanpa membayar, atau mencatat jawabannya sendiri sebagai benar. Fungsi lain yang menerima `p_access_code` bisa
-- dipakai menebak kode tanpa batas.
do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as tanda, p.proname as nama
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prokind = 'f'
      and (p.proname like 'tka\_%' or 'p_access_code' = any (coalesce(p.proargnames, '{}')))
  loop
    -- Yang sebelumnya terbuka bagi pengguna login tetap terbuka, kecuali `tka_*` yang hanya untuk server.
    if f.nama not like 'tka\_%' and has_function_privilege('authenticated', f.tanda::oid, 'execute') then
      execute format('grant execute on function %s to authenticated', f.tanda);
    end if;
    if f.nama like 'tka\_%' then
      execute format('revoke all on function %s from public, anon, authenticated', f.tanda);
    else
      execute format('revoke all on function %s from public, anon', f.tanda);
    end if;
    execute format('grant execute on function %s to service_role', f.tanda);
  end loop;
end $$;

notify pgrst, 'reload schema';
