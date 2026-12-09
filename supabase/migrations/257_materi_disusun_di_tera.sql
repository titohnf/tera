-- ============================================================
-- Materi yang disusun langsung di Tera (bukan berkas Drive).
-- Hanya MENAMBAH satu kolom. Baris materi lama tidak berubah.
-- Baris materi Tera memakai link_url = 'tera:materi/<kode>' dan isi HTML di
-- konten_html; /api/materi/[id] menyajikannya setelah RLS mengizinkan.
-- ============================================================
alter table curriculum_resources
  add column if not exists konten_html text;

comment on column curriculum_resources.konten_html is
  'Isi materi (HTML satu halaman, tanpa skrip) untuk materi yang disusun di Tera. Null = materinya berkas Drive.';
