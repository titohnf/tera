-- ============================================================
-- Materi disusun di Tera: IPA, 20 topik (9 Des 2026)
-- Hanya MENAMBAH baris materi (kind 'materi', link tera:materi/...); aman diulang.
-- Butuh migrasi 257 (kolom konten_html).
-- ============================================================

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pengukuran Dasar 1: Besaran Pokok & Satuan Baku', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pengukuran Dasar 1: Besaran Pokok &amp; Satuan Baku</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 7</span><h1>Pengukuran Dasar 1: Besaran Pokok &amp; Satuan Baku</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyebut besaran pokok dan satuan SI.</li></ul></section><section><h2>Besaran pokok</h2><p>Tujuh besaran pokok SI: panjang (m), massa (kg), waktu (s), suhu (K), kuat arus (A), intensitas cahaya (cd), jumlah zat (mol). Besaran turunan berasal dari besaran pokok, misalnya luas (m²) dan kecepatan (m/s).</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Kecepatan = jarak ÷ waktu, satuannya m/s.</p></section><section><h2>Rangkuman</h2><ul><li>Satuan baku (SI) dipakai seluruh dunia.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Satuan massa SI?</summary><p>Kilogram.</p></details><details><summary>2. Luas besaran?</summary><p>Turunan.</p></details><details><summary>3. Alat ukur panjang?</summary><p>Penggaris, jangka sorong.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 7' and g.semester = 1 and g.topic = 'Pengukuran Dasar 1: Besaran Pokok & Satuan Baku'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Perubahan zat', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perubahan zat</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 7</span><h1>Perubahan zat</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membedakan perubahan fisika dan kimia.</li></ul></section><section><h2>Perubahan</h2><p><b>Fisika</b>: tidak terbentuk zat baru (es mencair, gula larut). <b>Kimia</b>: terbentuk zat baru (kertas terbakar, besi berkarat). Tanda kimia: perubahan warna, gas, endapan, suhu, bau.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Susu basi = perubahan kimia.</p></section><section><h2>Rangkuman</h2><ul><li>Kimia membentuk zat baru.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Air menguap?</summary><p>Fisika.</p></details><details><summary>2. Kayu dibakar?</summary><p>Kimia.</p></details><details><summary>3. Tanda reaksi?</summary><p>Gas, endapan, warna.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 7' and g.semester = 2 and g.topic = 'Perubahan zat'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Gerak dan gaya', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gerak dan gaya</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 7</span><h1>Gerak dan gaya</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung kecepatan dan memakai hukum Newton.</li></ul></section><section><h2>Gerak</h2><div class="rumus">v = s ÷ t</div><p>GLB: kecepatan tetap. GLBB: percepatan tetap, a = Δv ÷ t.</p></section><section><h2>Hukum Newton</h2><p>I: benda diam/GLB bila resultan gaya nol. II: <b>F = m × a</b>. III: aksi–reaksi sama besar berlawanan arah.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Gaya 20 N pada massa 4 kg → a = 5 m/s².</p></section><section><h2>Rangkuman</h2><ul><li>F = m·a.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Mobil 100 m dalam 5 s?</summary><p>20 m/s.</p></details><details><summary>2. F untuk m=2 kg,a=3?</summary><p>6 N.</p></details><details><summary>3. Aksi–reaksi bekerja pada?</summary><p>Dua benda berbeda.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 7' and g.semester = 2 and g.topic = 'Gerak dan gaya'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Ekosistem dan interaksi makhluk hidup', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ekosistem dan interaksi makhluk hidup</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 7</span><h1>Ekosistem dan interaksi makhluk hidup</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan komponen dan interaksi ekosistem.</li></ul></section><section><h2>Ekosistem</h2><p>Biotik: produsen, konsumen, pengurai. Abiotik: air, tanah, cahaya, suhu. Interaksi: mutualisme (sama-sama untung), parasitisme (satu rugi), komensalisme, predasi, kompetisi. Energi mengalir dalam rantai dan jaring makanan.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Lebah dan bunga: mutualisme.</p></section><section><h2>Rangkuman</h2><ul><li>Energi mengalir satu arah.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Cacing pita parasit?</summary><p>Parasitisme.</p></details><details><summary>2. Pengurai?</summary><p>Jamur, bakteri.</p></details><details><summary>3. Komponen abiotik?</summary><p>Air, cahaya.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 7' and g.semester = 2 and g.topic = 'Ekosistem dan interaksi makhluk hidup'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Tata surya dan sistem Bumi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tata surya dan sistem Bumi</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 7</span><h1>Tata surya dan sistem Bumi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan tata surya dan lapisan Bumi.</li></ul></section><section><h2>Tata surya</h2><p>Delapan planet mengelilingi Matahari. Rotasi menyebabkan siang-malam; revolusi menyebabkan pergantian musim. Fase Bulan dan gerhana dari posisi Matahari, Bumi, Bulan. Lapisan Bumi: kerak, mantel, inti.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Gerhana Bulan: Bumi di antara Matahari dan Bulan.</p></section><section><h2>Rangkuman</h2><ul><li>Rotasi: siang-malam; revolusi: tahun.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Planet terdekat Matahari?</summary><p>Merkurius.</p></details><details><summary>2. Gerhana Matahari?</summary><p>Bulan di antara Matahari dan Bumi.</p></details><details><summary>3. Revolusi Bumi?</summary><p>365¼ hari.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 7' and g.semester = 2 and g.topic = 'Tata surya dan sistem Bumi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Tata Surya', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tata Surya</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 8</span><h1>Tata Surya</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan anggota tata surya dan gaya gravitasi.</li></ul></section><section><h2>Anggota</h2><p>Matahari, planet, planet kerdil, satelit, asteroid, komet. Gravitasi Matahari menjaga orbit. Planet dalam: Merkurius–Mars; luar: Jupiter–Neptunus.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Sabuk asteroid di antara Mars dan Jupiter.</p></section><section><h2>Rangkuman</h2><ul><li>Gravitasi mengatur orbit.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Planet terbesar?</summary><p>Jupiter.</p></details><details><summary>2. Komet ekor karena?</summary><p>Angin Matahari.</p></details><details><summary>3. Satelit alami Bumi?</summary><p>Bulan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 8' and g.semester = 1 and g.topic = 'Tata Surya'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pengaruh Pergerakan Bumi dan Benda Langit', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pengaruh Pergerakan Bumi dan Benda Langit</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 8</span><h1>Pengaruh Pergerakan Bumi dan Benda Langit</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan akibat rotasi, revolusi, dan Bulan.</li></ul></section><section><h2>Pengaruh</h2><p>Rotasi: siang-malam, pembelokan arah angin, perbedaan waktu. Revolusi + kemiringan sumbu 23,5°: musim dan perubahan lama siang. Gravitasi Bulan–Matahari: pasang surut.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Pasang purnama (spring tide) saat bulan baru dan purnama.</p></section><section><h2>Rangkuman</h2><ul><li>Kemiringan sumbu penyebab musim.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Penyebab musim?</summary><p>Revolusi dan kemiringan sumbu.</p></details><details><summary>2. Penyebab pasang surut?</summary><p>Gravitasi Bulan.</p></details><details><summary>3. Rotasi menyebabkan?</summary><p>Siang-malam.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 8' and g.semester = 1 and g.topic = 'Pengaruh Pergerakan Bumi dan Benda Langit'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Perubahan Iklim Bumi yang Dipengaruhi Benda Langit', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perubahan Iklim Bumi yang Dipengaruhi Benda Langit</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 8</span><h1>Perubahan Iklim Bumi yang Dipengaruhi Benda Langit</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan faktor astronomi dan perubahan iklim.</li></ul></section><section><h2>Iklim</h2><p>Iklim dipengaruhi posisi Bumi terhadap Matahari, aktivitas Matahari, dan efek rumah kaca. Peningkatan gas rumah kaca (CO₂, CH₄) dari aktivitas manusia menyebabkan pemanasan global, es mencair, muka laut naik.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Hutan menyerap CO₂.</p></section><section><h2>Rangkuman</h2><ul><li>Gas rumah kaca menahan panas.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Gas rumah kaca?</summary><p>CO₂, metana.</p></details><details><summary>2. Dampak pemanasan?</summary><p>Es mencair, laut naik.</p></details><details><summary>3. Cara mengurangi?</summary><p>Hemat energi, tanam pohon.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 8' and g.semester = 1 and g.topic = 'Perubahan Iklim Bumi yang Dipengaruhi Benda Langit'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Organ dan Sistem Organ pada Makhluk Hidup', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Organ dan Sistem Organ pada Makhluk Hidup</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 8</span><h1>Organ dan Sistem Organ pada Makhluk Hidup</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan tingkat organisasi kehidupan.</li></ul></section><section><h2>Tingkat organisasi</h2><p>Sel → jaringan → organ → sistem organ → organisme. Sistem organ manusia: pencernaan, pernapasan, peredaran darah, ekskresi, gerak, saraf, reproduksi.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Jantung (organ) bagian sistem peredaran darah.</p></section><section><h2>Rangkuman</h2><ul><li>Sel → jaringan → organ → sistem organ.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Kumpulan sel sejenis?</summary><p>Jaringan.</p></details><details><summary>2. Lambung?</summary><p>Organ.</p></details><details><summary>3. Sistem untuk menyerap makanan?</summary><p>Pencernaan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 8' and g.semester = 1 and g.topic = 'Organ dan Sistem Organ pada Makhluk Hidup'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Getaran, gelombang, dan bunyi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Getaran, gelombang, dan bunyi</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 8</span><h1>Getaran, gelombang, dan bunyi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung frekuensi, periode, cepat rambat.</li></ul></section><section><h2>Rumus</h2><div class="rumus">T = 1/f; v = λ × f</div><p>Gelombang transversal (cahaya, tali), longitudinal (bunyi). Bunyi: pantulan (gema), resonansi, audio 20–20.000 Hz.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>f = 50 Hz, λ = 4 m → v = 200 m/s.</p></section><section><h2>Rangkuman</h2><ul><li>v = λ·f.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. f=10 Hz, T?</summary><p>0,1 s.</p></details><details><summary>2. Bunyi gelombang?</summary><p>Longitudinal.</p></details><details><summary>3. Infrasonik?</summary><p>< 20 Hz.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 8' and g.semester = 2 and g.topic = 'Getaran, gelombang, dan bunyi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Cahaya dan alat optik', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cahaya dan alat optik</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 8</span><h1>Cahaya dan alat optik</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan pemantulan, pembiasan, cermin, lensa.</li></ul></section><section><h2>Optik</h2><div class="rumus">1/f = 1/s + 1/s′</div><p>Pemantulan: sudut datang = sudut pantul. Pembiasan mendekati garis normal saat ke medium lebih rapat. Alat: mata, kamera, lup, mikroskop.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Lup = lensa cembung, benda di dalam titik fokus.</p></section><section><h2>Rangkuman</h2><ul><li>Sudut datang = sudut pantul.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Cermin cembung?</summary><p>Menyebar.</p></details><details><summary>2. Lup?</summary><p>Lensa cembung.</p></details><details><summary>3. Rabun jauh?</summary><p>Kacamata cekung.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 8' and g.semester = 2 and g.topic = 'Cahaya dan alat optik'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Unsur, senyawa, dan campuran', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unsur, senyawa, dan campuran</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 8</span><h1>Unsur, senyawa, dan campuran</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membedakan unsur, senyawa, campuran.</li></ul></section><section><h2>Zat</h2><p>Unsur: satu jenis atom (O₂, Fe). Senyawa: dua atau lebih unsur terikat tetap (H₂O, NaCl). Campuran: tanpa ikatan, dapat dipisahkan (filtrasi, penyulingan, kromatografi).</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Air garam campuran homogen.</p></section><section><h2>Rangkuman</h2><ul><li>Senyawa dibentuk reaksi kimia.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. H₂O?</summary><p>Senyawa.</p></details><details><summary>2. Pemisahan garam dari air?</summary><p>Penguapan.</p></details><details><summary>3. Besi?</summary><p>Unsur.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 8' and g.semester = 2 and g.topic = 'Unsur, senyawa, dan campuran'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Struktur bumi dan perubahan iklim', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Struktur bumi dan perubahan iklim</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 8</span><h1>Struktur bumi dan perubahan iklim</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan lempeng, gempa, iklim.</li></ul></section><section><h2>Struktur</h2><p>Lempeng tektonik bergerak: gempa, gunung api. Iklim berubah akibat siklus alami dan aktivitas manusia.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Indonesia di Cincin Api Pasifik.</p></section><section><h2>Rangkuman</h2><ul><li>Lempeng bertumbukan → gempa.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Cincin Api?</summary><p>Zona gunung api.</p></details><details><summary>2. Lapisan terluar?</summary><p>Kerak.</p></details><details><summary>3. Penyebab gempa tektonik?</summary><p>Pergeseran lempeng.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 8' and g.semester = 2 and g.topic = 'Struktur bumi dan perubahan iklim'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sistem reproduksi dan pewarisan sifat', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sistem reproduksi dan pewarisan sifat</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 9</span><h1>Sistem reproduksi dan pewarisan sifat</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan reproduksi dan pewarisan.</li></ul></section><section><h2>Reproduksi</h2><p>Manusia: fertilisasi sel telur oleh sperma, embrio, janin. Gen pada DNA/kromosom mewariskan sifat. Hukum Mendel: dominan dan resesif; Aa × Aa → 3 dominan : 1 resesif.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Bulat (B) dominan keriput (b): Bb × Bb → 75% bulat.</p></section><section><h2>Rangkuman</h2><ul><li>Alel dominan menutupi resesif.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Genotipe Bb?</summary><p>Heterozigot.</p></details><details><summary>2. Jumlah kromosom manusia?</summary><p>46.</p></details><details><summary>3. Rasio fenotipe Aa×Aa?</summary><p>3:1.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 9' and g.semester = 1 and g.topic = 'Sistem reproduksi dan pewarisan sifat'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Kelistrikan statis dan dinamis', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kelistrikan statis dan dinamis</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 9</span><h1>Kelistrikan statis dan dinamis</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung arus, tegangan, hambatan.</li></ul></section><section><h2>Listrik</h2><div class="rumus">V = I × R</div><div class="rumus">P = V × I; W = P × t</div><p>Seri: R total dijumlah, arus sama. Paralel: tegangan sama, 1/R total = 1/R₁ + 1/R₂.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>V = 12 V, R = 4 Ω → I = 3 A.</p></section><section><h2>Rangkuman</h2><ul><li>Hukum Ohm.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. R=6,I=2, V?</summary><p>12 V.</p></details><details><summary>2. Dua 4Ω seri?</summary><p>8 Ω.</p></details><details><summary>3. Dua 4Ω paralel?</summary><p>2 Ω.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 9' and g.semester = 1 and g.topic = 'Kelistrikan statis dan dinamis'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Kemagnetan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kemagnetan</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 9</span><h1>Kemagnetan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan magnet dan elektromagnet.</li></ul></section><section><h2>Magnet</h2><p>Kutub sejenis tolak, berbeda tarik. Kawat berarus menghasilkan medan magnet (elektromagnet). Induksi elektromagnetik: perubahan fluks magnet menimbulkan GGL pada generator dan transformator.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Transformator: Vs/Vp = Ns/Np.</p></section><section><h2>Rangkuman</h2><ul><li>Arus listrik menimbulkan medan magnet.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Kutub utara dan utara?</summary><p>Tolak.</p></details><details><summary>2. Prinsip generator?</summary><p>Induksi.</p></details><details><summary>3. Transformator step-up?</summary><p>Ns > Np.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 9' and g.semester = 1 and g.topic = 'Kemagnetan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Bioteknologi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bioteknologi</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 9</span><h1>Bioteknologi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membedakan bioteknologi konvensional dan modern.</li></ul></section><section><h2>Bioteknologi</h2><p>Konvensional: fermentasi (tempe, tape, yoghurt). Modern: rekayasa genetika, kultur jaringan, kloning, produk transgenik. Manfaat dan risiko perlu dipertimbangkan.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Insulin dari bakteri hasil rekayasa genetika.</p></section><section><h2>Rangkuman</h2><ul><li>Fermentasi memakai mikroorganisme.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Pembuat tempe?</summary><p>Rhizopus.</p></details><details><summary>2. Kultur jaringan?</summary><p>Menumbuhkan sel tumbuhan.</p></details><details><summary>3. Kloning?</summary><p>Menghasilkan individu identik.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 9' and g.semester = 1 and g.topic = 'Bioteknologi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sifat larutan asam-basa', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sifat larutan asam-basa</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 9</span><h1>Sifat larutan asam-basa</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menentukan sifat larutan.</li></ul></section><section><h2>Asam-basa</h2><p>Asam pH < 7 (jeruk, cuka), basa pH > 7 (sabun), netral pH = 7. Indikator: lakmus, universal, alami (kol ungu). Asam + basa → garam + air.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Lakmus biru menjadi merah di larutan asam.</p></section><section><h2>Rangkuman</h2><ul><li>pH 7 netral.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. pH 3?</summary><p>Asam.</p></details><details><summary>2. Antasida?</summary><p>Basa penetral asam lambung.</p></details><details><summary>3. Lakmus merah di basa?</summary><p>Biru.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 9' and g.semester = 2 and g.topic = 'Sifat larutan asam-basa'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pencemaran lingkungan dan pelestarian', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pencemaran lingkungan dan pelestarian</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 9</span><h1>Pencemaran lingkungan dan pelestarian</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan pencemaran dan pelestarian.</li></ul></section><section><h2>Pencemaran</h2><p>Pencemaran air, udara, tanah. Penyebab: limbah industri, plastik, kendaraan. Pelestarian: 3R, penghijauan, pengolahan limbah.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Plastik sulit terurai.</p></section><section><h2>Rangkuman</h2><ul><li>Kurangi sampah, tanam pohon.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Penyebab hujan asam?</summary><p>SO₂, NOx.</p></details><details><summary>2. 3R?</summary><p>Reduce, reuse, recycle.</p></details><details><summary>3. Eutrofikasi?</summary><p>Air kaya nutrien.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 9' and g.semester = 2 and g.topic = 'Pencemaran lingkungan dan pelestarian'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Energi terbarukan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Energi terbarukan</title><style>
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
</style></head><body><main><span class="lencana">IPA · Kelas 9</span><h1>Energi terbarukan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan sumber energi terbarukan.</li></ul></section><section><h2>Energi</h2><p>Terbarukan: surya, angin, air, panas bumi, biomassa. Tak terbarukan: minyak, batu bara, gas. Terbarukan rendah emisi, tetapi bergantung kondisi alam.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>PLTA mengubah energi air menjadi listrik.</p></section><section><h2>Rangkuman</h2><ul><li>Terbarukan tidak habis.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. PLTS?</summary><p>Matahari.</p></details><details><summary>2. Bahan bakar fosil?</summary><p>Tak terbarukan.</p></details><details><summary>3. Panas bumi?</summary><p>Terbarukan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'IPA' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 9' and g.semester = 2 and g.topic = 'Energi terbarukan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');
