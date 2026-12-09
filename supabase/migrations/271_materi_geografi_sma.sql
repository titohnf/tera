-- ============================================================
-- Materi disusun di Tera: Geografi, 23 topik (9 Des 2026)
-- Hanya MENAMBAH baris materi (kind 'materi', link tera:materi/...); aman diulang.
-- Butuh migrasi 257 (kolom konten_html).
-- ============================================================

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Konsep dasar geografi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Konsep dasar geografi</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 10</span><h1>Konsep dasar geografi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan konsep dan pendekatan geografi.</li></ul></section><section><h2>Konsep</h2><p>Konsep esensial: lokasi, jarak, keterjangkauan, pola, morfologi, aglomerasi, nilai kegunaan, interaksi, diferensiasi area, keterkaitan ruang. Pendekatan: keruangan, ekologi, kewilayahan. Prinsip: penyebaran, interrelasi, deskripsi, korologi.</p></section><section><h2>Rangkuman</h2><ul><li>Geografi mengkaji gejala geosfer dalam ruang.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Tiga pendekatan?</summary><p>Keruangan, ekologi, kewilayahan.</p></details><details><summary>2. Aglomerasi?</summary><p>Pengelompokan.</p></details><details><summary>3. Geosfer?</summary><p>Lapisan Bumi.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 1 and g.topic = 'Konsep dasar geografi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Peta dan pemetaan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Peta dan pemetaan</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 10</span><h1>Peta dan pemetaan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membaca peta dan menghitung skala.</li></ul></section><section><h2>Unsur peta</h2><p>Judul, legenda, skala, arah utara, garis koordinat, sumber, tahun. Skala numerik 1 : 100.000 berarti 1 cm = 1 km.</p></section><section><h2>Jarak</h2><p>Jarak sebenarnya = jarak peta × penyebut skala. Proyeksi: silinder, kerucut, azimuthal.</p></section><section><h2>Rangkuman</h2><ul><li>Skala besar = detail, wilayah sempit.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 4 cm skala 1:50.000?</summary><p>2 km.</p></details><details><summary>2. Legenda?</summary><p>Penjelasan simbol.</p></details><details><summary>3. Skala besar?</summary><p>Penyebut kecil.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 1 and g.topic = 'Peta dan pemetaan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pengindraan jauh dan SIG', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pengindraan jauh dan SIG</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 10</span><h1>Pengindraan jauh dan SIG</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan pengindraan jauh dan SIG.</li></ul></section><section><h2>PJ</h2><p>Memperoleh informasi permukaan Bumi tanpa kontak langsung memakai satelit atau drone; komponen: sumber tenaga, atmosfer, objek, sensor, wahana. Interpretasi citra: rona, warna, bentuk, ukuran, tekstur, pola, bayangan, situs.</p></section><section><h2>SIG</h2><p>Sistem berbasis komputer untuk input, pengelolaan, analisis, dan tampilan data spasial dalam lapisan (layer).</p></section><section><h2>Rangkuman</h2><ul><li>SIG menumpuk lapisan data.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Contoh satelit?</summary><p>Landsat.</p></details><details><summary>2. Sensor pasif?</summary><p>Memakai tenaga Matahari.</p></details><details><summary>3. SIG?</summary><p>Sistem informasi geografis.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 1 and g.topic = 'Pengindraan jauh dan SIG'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Dinamika litosfer', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dinamika litosfer</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 10</span><h1>Dinamika litosfer</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan tenaga endogen dan eksogen.</li></ul></section><section><h2>Endogen</h2><p>Tektonisme (lipatan, patahan), vulkanisme, gempa. Teori lempeng tektonik: divergen, konvergen, transform.</p></section><section><h2>Eksogen</h2><p>Pelapukan, erosi, sedimentasi. Jenis batuan: beku, sedimen, metamorf.</p></section><section><h2>Rangkuman</h2><ul><li>Endogen membentuk; eksogen meratakan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Batuan beku?</summary><p>Dari magma.</p></details><details><summary>2. Gempa tektonik?</summary><p>Pergeseran lempeng.</p></details><details><summary>3. Erosi?</summary><p>Pengikisan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 1 and g.topic = 'Dinamika litosfer'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Atmosfer dan hidrosfer', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Atmosfer dan hidrosfer</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 10</span><h1>Atmosfer dan hidrosfer</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan cuaca, iklim, dan siklus air.</li></ul></section><section><h2>Atmosfer</h2><p>Lapisan: troposfer, stratosfer (ozon), mesosfer, termosfer, eksosfer. Iklim Koppen dan Schmidt-Ferguson; unsur: suhu, tekanan, kelembapan, curah hujan.</p></section><section><h2>Hidrosfer</h2><p>Siklus air: evaporasi, kondensasi, presipitasi, infiltrasi, limpasan. Air tanah dan DAS.</p></section><section><h2>Rangkuman</h2><ul><li>Matahari menggerakkan siklus air.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Lapisan ozon?</summary><p>Stratosfer.</p></details><details><summary>2. Suhu turun 0,6°C per?</summary><p>100 m.</p></details><details><summary>3. Presipitasi?</summary><p>Hujan, salju.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 2 and g.topic = 'Atmosfer dan hidrosfer'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Biosfer dan antroposfer', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Biosfer dan antroposfer</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 10</span><h1>Biosfer dan antroposfer</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan persebaran flora-fauna dan penduduk.</li></ul></section><section><h2>Biosfer</h2><p>Garis Wallace dan Weber membagi fauna Asia, peralihan, Australia. Bioma: hutan hujan tropis, sabana, gurun, tundra.</p></section><section><h2>Antroposfer</h2><p>Penduduk: kepadatan, persebaran, migrasi.</p></section><section><h2>Rangkuman</h2><ul><li>Persebaran dipengaruhi iklim dan tanah.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Garis Wallace?</summary><p>Pemisah fauna Asia-peralihan.</p></details><details><summary>2. Bioma tropis?</summary><p>Hutan hujan.</p></details><details><summary>3. Kepadatan?</summary><p>Jiwa per km².</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 2 and g.topic = 'Biosfer dan antroposfer'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Mitigasi bencana alam', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mitigasi bencana alam</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 10</span><h1>Mitigasi bencana alam</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan mitigasi.</li></ul></section><section><h2>Bencana</h2><p>Gempa, tsunami, gunung api, banjir, longsor, kekeringan. Mitigasi struktural (bangunan tahan gempa, tanggul) dan nonstruktural (edukasi, peta rawan, peringatan dini). Siklus: prabencana, tanggap darurat, pascabencana.</p></section><section><h2>Rangkuman</h2><ul><li>Risiko = bahaya × kerentanan ÷ kapasitas.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Mitigasi struktural?</summary><p>Bangunan.</p></details><details><summary>2. Peringatan dini?</summary><p>Nonstruktural.</p></details><details><summary>3. Tanggap darurat?</summary><p>Saat bencana.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 2 and g.topic = 'Mitigasi bencana alam'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sumber daya alam', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sumber daya alam</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 10</span><h1>Sumber daya alam</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan SDA dan pengelolaannya.</li></ul></section><section><h2>SDA</h2><p>Hayati dan nonhayati; terbarukan dan tak terbarukan. Pengelolaan lestari: reboisasi, terasering, rotasi tanam, energi terbarukan, AMDAL.</p></section><section><h2>Rangkuman</h2><ul><li>Kelestarian lingkungan terjaga.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. AMDAL?</summary><p>Analisis dampak lingkungan.</p></details><details><summary>2. Terasering?</summary><p>Cegah erosi.</p></details><details><summary>3. Tambang?</summary><p>Tak terbarukan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 2 and g.topic = 'Sumber daya alam'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Dinamika penduduk dan migrasi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dinamika penduduk dan migrasi</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 11</span><h1>Dinamika penduduk dan migrasi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan faktor demografi.</li></ul></section><section><h2>Demografi</h2><p>Natalitas, mortalitas, migrasi. Pertumbuhan = (lahir − mati) + (masuk − keluar). Transisi demografi. Migrasi: transmigrasi, urbanisasi, komuter.</p></section><section><h2>Rangkuman</h2><ul><li>Faktor pendorong dan penarik migrasi.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Urbanisasi?</summary><p>Desa ke kota.</p></details><details><summary>2. Faktor penarik?</summary><p>Lapangan kerja.</p></details><details><summary>3. Pertumbuhan alami?</summary><p>Lahir − mati.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 1 and g.topic = 'Dinamika penduduk dan migrasi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Wilayah dan pembangunan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Wilayah dan pembangunan</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 11</span><h1>Wilayah dan pembangunan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan wilayah dan pusat pertumbuhan.</li></ul></section><section><h2>Wilayah</h2><p>Formal, fungsional (nodal), perencanaan. Teori tempat sentral (Christaller), kutub pertumbuhan (Perroux). Disparitas antarwilayah.</p></section><section><h2>Rangkuman</h2><ul><li>Pembangunan perlu pemerataan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Wilayah nodal?</summary><p>Berdasar interaksi.</p></details><details><summary>2. Christaller?</summary><p>Tempat sentral.</p></details><details><summary>3. Disparitas?</summary><p>Ketimpangan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 1 and g.topic = 'Wilayah dan pembangunan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pola keruangan desa-kota', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pola keruangan desa-kota</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 11</span><h1>Pola keruangan desa-kota</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membedakan desa dan kota.</li></ul></section><section><h2>Desa-kota</h2><p>Desa: agraris, kekerabatan. Kota: nonagraris, heterogen. Pola kota: konsentris (Burgess), sektoral (Hoyt), inti ganda (Harris-Ullman). Zona rural-urban fringe.</p></section><section><h2>Rangkuman</h2><ul><li>Kota tumbuh ke arah pinggiran.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Burgess?</summary><p>Konsentris.</p></details><details><summary>2. Hoyt?</summary><p>Sektoral.</p></details><details><summary>3. Desa-kota?</summary><p>Kawasan peralihan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 1 and g.topic = 'Pola keruangan desa-kota'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pertanian dan industri', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pertanian dan industri</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 11</span><h1>Pertanian dan industri</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan jenis pertanian dan lokasi industri.</li></ul></section><section><h2>Pertanian</h2><p>Sawah, ladang, perkebunan, peternakan, perikanan; intensif dan ekstensif.</p></section><section><h2>Industri</h2><p>Teori lokasi Weber: biaya angkut, tenaga kerja, aglomerasi. Industri dasar, hilir, kecil.</p></section><section><h2>Rangkuman</h2><ul><li>Weber meminimalkan biaya.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Weber?</summary><p>Lokasi industri.</p></details><details><summary>2. Ladang?</summary><p>Tanpa irigasi.</p></details><details><summary>3. Industri hilir?</summary><p>Barang jadi.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 1 and g.topic = 'Pertanian dan industri'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Transportasi dan perdagangan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Transportasi dan perdagangan</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 11</span><h1>Transportasi dan perdagangan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan peran transportasi.</li></ul></section><section><h2>Transportasi</h2><p>Darat, laut, udara; mendukung distribusi barang dan interaksi wilayah. Teori gravitasi: interaksi berbanding lurus massa dan terbalik jarak.</p></section><section><h2>Rangkuman</h2><ul><li>Aksesibilitas meningkatkan perdagangan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Teori gravitasi?</summary><p>Interaksi dua wilayah.</p></details><details><summary>2. Tol laut?</summary><p>Jalur logistik laut.</p></details><details><summary>3. Aksesibilitas?</summary><p>Kemudahan jangkauan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 2 and g.topic = 'Transportasi dan perdagangan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Kerja sama regional', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kerja sama regional</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 11</span><h1>Kerja sama regional</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan organisasi regional.</li></ul></section><section><h2>Regional</h2><p>ASEAN, APEC, Uni Eropa, NAFTA. Tujuan: ekonomi, politik, keamanan. Dampak: arus perdagangan dan investasi.</p></section><section><h2>Rangkuman</h2><ul><li>Kerja sama saling menguntungkan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Uni Eropa mata uang?</summary><p>Euro.</p></details><details><summary>2. APEC?</summary><p>Asia-Pasifik.</p></details><details><summary>3. ASEAN?</summary><p>Asia Tenggara.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 2 and g.topic = 'Kerja sama regional'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Ketahanan pangan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ketahanan pangan</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 11</span><h1>Ketahanan pangan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan ketahanan pangan.</li></ul></section><section><h2>Pangan</h2><p>Aspek: ketersediaan, akses, pemanfaatan, stabilitas. Upaya: intensifikasi, diversifikasi, cadangan pangan, lumbung, teknologi.</p></section><section><h2>Rangkuman</h2><ul><li>Pangan cukup, bergizi, terjangkau.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Diversifikasi?</summary><p>Beragam pangan.</p></details><details><summary>2. Intensifikasi?</summary><p>Tingkatkan hasil per lahan.</p></details><details><summary>3. Aspek akses?</summary><p>Keterjangkauan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 2 and g.topic = 'Ketahanan pangan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Wilayah negara maju dan berkembang', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Wilayah negara maju dan berkembang</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 11</span><h1>Wilayah negara maju dan berkembang</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membedakan negara maju dan berkembang.</li></ul></section><section><h2>Klasifikasi</h2><p>Indikator: PNB per kapita, IPM, struktur ekonomi, angka harapan hidup. Negara maju: industri-jasa; berkembang: pertanian dan industri awal.</p></section><section><h2>Rangkuman</h2><ul><li>Indonesia negara berkembang.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Indikator?</summary><p>IPM, PNB per kapita.</p></details><details><summary>2. Negara maju sektor?</summary><p>Jasa dan industri.</p></details><details><summary>3. Indonesia?</summary><p>Berkembang.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 2 and g.topic = 'Wilayah negara maju dan berkembang'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pengelolaan lingkungan hidup', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pengelolaan lingkungan hidup</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 12</span><h1>Pengelolaan lingkungan hidup</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan pengelolaan lingkungan.</li></ul></section><section><h2>Lingkungan</h2><p>Pencemaran air, udara, tanah; kerusakan hutan. Pengelolaan: pencegahan, pengendalian, pemulihan; AMDAL, UKL-UPL; UU 32/2009.</p></section><section><h2>Rangkuman</h2><ul><li>Pembangunan berwawasan lingkungan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. AMDAL?</summary><p>Dampak penting.</p></details><details><summary>2. Pemulihan?</summary><p>Perbaikan.</p></details><details><summary>3. Pencemaran?</summary><p>Masuknya zat.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 1 and g.topic = 'Pengelolaan lingkungan hidup'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Perubahan iklim global', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perubahan iklim global</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 12</span><h1>Perubahan iklim global</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan pemanasan global.</li></ul></section><section><h2>Iklim</h2><p>Efek rumah kaca alami dan tambahan (CO₂, CH₄, N₂O). Dampak: es mencair, laut naik, cuaca ekstrem. Mitigasi: Perjanjian Paris, energi bersih.</p></section><section><h2>Rangkuman</h2><ul><li>Batasi kenaikan suhu 1,5°C.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Perjanjian Paris?</summary><p>Batas suhu.</p></details><details><summary>2. Gas utama?</summary><p>CO₂.</p></details><details><summary>3. El Nino?</summary><p>Kekeringan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 1 and g.topic = 'Perubahan iklim global'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sistem informasi geografis lanjut', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sistem informasi geografis lanjut</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 12</span><h1>Sistem informasi geografis lanjut</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan analisis spasial.</li></ul></section><section><h2>SIG</h2><p>Data vektor (titik, garis, poligon) dan raster. Analisis: overlay, buffer, query. Penerapan: tata ruang, mitigasi bencana, rute.</p></section><section><h2>Rangkuman</h2><ul><li>Overlay menggabungkan layer.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Vektor?</summary><p>Titik, garis, poligon.</p></details><details><summary>2. Buffer?</summary><p>Zona penyangga.</p></details><details><summary>3. Raster?</summary><p>Piksel.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 1 and g.topic = 'Sistem informasi geografis lanjut'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Wilayah Indonesia dalam global', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Wilayah Indonesia dalam global</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 12</span><h1>Wilayah Indonesia dalam global</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan posisi Indonesia.</li></ul></section><section><h2>Posisi</h2><p>Kawasan strategis jalur pelayaran Selat Malaka, ALKI, potensi SDA, anggota ASEAN, G20. Tantangan: ketimpangan dan ketergantungan.</p></section><section><h2>Rangkuman</h2><ul><li>Indonesia punya peran penting.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. ALKI?</summary><p>Alur laut kepulauan.</p></details><details><summary>2. Selat?</summary><p>Malaka.</p></details><details><summary>3. G20?</summary><p>Ekonomi besar.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 1 and g.topic = 'Wilayah Indonesia dalam global'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pembangunan berkelanjutan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pembangunan berkelanjutan</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 12</span><h1>Pembangunan berkelanjutan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan SDGs.</li></ul></section><section><h2>SDGs</h2><p>17 tujuan: kemiskinan, pangan, kesehatan, pendidikan, energi bersih, perubahan iklim, ekosistem. Pilar: ekonomi, sosial, lingkungan.</p></section><section><h2>Rangkuman</h2><ul><li>Tidak meninggalkan siapa pun.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Jumlah tujuan?</summary><p>17.</p></details><details><summary>2. Pilar?</summary><p>Ekonomi-sosial-lingkungan.</p></details><details><summary>3. Target tahun?</summary><p>2030.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 2 and g.topic = 'Pembangunan berkelanjutan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Mitigasi dan adaptasi bencana', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mitigasi dan adaptasi bencana</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 12</span><h1>Mitigasi dan adaptasi bencana</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyusun mitigasi dan adaptasi.</li></ul></section><section><h2>Bencana</h2><p>Mitigasi mengurangi risiko; adaptasi menyesuaikan diri (rumah panggung, sistem peringatan). Peta rawan, jalur evakuasi, simulasi.</p></section><section><h2>Rangkuman</h2><ul><li>Masyarakat tangguh bencana.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Adaptasi?</summary><p>Penyesuaian.</p></details><details><summary>2. Simulasi?</summary><p>Latihan evakuasi.</p></details><details><summary>3. Peta rawan?</summary><p>Zona bahaya.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 2 and g.topic = 'Mitigasi dan adaptasi bencana'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Penelitian geografi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Penelitian geografi</title><style>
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
</style></head><body><main><span class="lencana">Geografi · Kelas 12</span><h1>Penelitian geografi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyusun penelitian geografi.</li></ul></section><section><h2>Penelitian</h2><p>Langkah: masalah, tujuan, hipotesis, data primer dan sekunder, teknik sampling, analisis, laporan. Alat: peta, kuesioner, wawancara, GPS.</p></section><section><h2>Rangkuman</h2><ul><li>Data harus valid.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Data primer?</summary><p>Langsung.</p></details><details><summary>2. Sampling?</summary><p>Pengambilan sampel.</p></details><details><summary>3. Hipotesis?</summary><p>Dugaan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Geografi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 2 and g.topic = 'Penelitian geografi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');
