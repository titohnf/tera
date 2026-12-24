-- 287. Hasil try out menurut kode hanya bisa diminta server Tera.
--
-- JALANKAN SESUDAH versi baru Tera terbit di Vercel DAN Netlify: versi lama masih memanggil fungsi ini dengan kunci
-- publik, dan halaman hasilnya akan kosong bila izinnya dicabut lebih dulu.
revoke all on function hasil_peserta_tryout(text) from public, anon, authenticated;
grant execute on function hasil_peserta_tryout(text) to service_role;

notify pgrst, 'reload schema';
