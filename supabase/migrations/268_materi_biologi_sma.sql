-- ============================================================
-- Materi disusun di Tera: Biologi, 23 topik (9 Des 2026)
-- Hanya MENAMBAH baris materi (kind 'materi', link tera:materi/...); aman diulang.
-- Butuh migrasi 257 (kolom konten_html).
-- ============================================================

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Ruang lingkup biologi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ruang lingkup biologi</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 10</span><h1>Ruang lingkup biologi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan objek, cabang, dan metode biologi.</li></ul></section><section><h2>Biologi</h2><p>Biologi mempelajari makhluk hidup pada tingkat organisasi: molekul, sel, jaringan, organ, sistem organ, organisme, populasi, komunitas, ekosistem, biosfer. Cabang: botani, zoologi, mikrobiologi, ekologi, genetika. Metode ilmiah: observasi, hipotesis, eksperimen, kesimpulan.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Mikroskop dipakai mengamati sel.</p></section><section><h2>Rangkuman</h2><ul><li>Tingkat organisasi dari molekul ke biosfer.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Ilmu tumbuhan?</summary><p>Botani.</p></details><details><summary>2. Kumpulan individu sejenis?</summary><p>Populasi.</p></details><details><summary>3. Langkah setelah hipotesis?</summary><p>Eksperimen.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 1 and g.topic = 'Ruang lingkup biologi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Keanekaragaman hayati', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Keanekaragaman hayati</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 10</span><h1>Keanekaragaman hayati</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan tingkat keanekaragaman dan klasifikasi.</li></ul></section><section><h2>Keanekaragaman</h2><p>Tingkat gen, spesies, ekosistem. Klasifikasi: domain, kingdom, filum, kelas, ordo, famili, genus, spesies. Nama ilmiah binomial (Linnaeus), misalnya Oryza sativa. Ancaman: kehilangan habitat, perburuan, spesies invasif.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Harimau sumatera dilindungi.</p></section><section><h2>Rangkuman</h2><ul><li>Binomial: genus + spesies.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Unit terkecil klasifikasi?</summary><p>Spesies.</p></details><details><summary>2. Contoh ancaman?</summary><p>Hilangnya habitat.</p></details><details><summary>3. Penemu binomial?</summary><p>Linnaeus.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 1 and g.topic = 'Keanekaragaman hayati'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Virus dan bakteri', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Virus dan bakteri</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 10</span><h1>Virus dan bakteri</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membedakan virus dan bakteri.</li></ul></section><section><h2>Virus</h2><p>Aselular, kapsid + asam nukleat, hanya berkembang di sel inang (litik, lisogenik). Penyakit: influenza, HIV, COVID-19.</p></section><section><h2>Bakteri</h2><p>Prokariot, dinding sel peptidoglikan, reproduksi biner. Peran: dekomposer, fermentasi, penyakit (TBC, kolera). Antibiotik membunuh bakteri, bukan virus.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Lactobacillus pada yoghurt.</p></section><section><h2>Rangkuman</h2><ul><li>Virus bukan sel.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Antibiotik untuk flu?</summary><p>Tidak efektif.</p></details><details><summary>2. Reproduksi bakteri?</summary><p>Pembelahan biner.</p></details><details><summary>3. Virus butuh?</summary><p>Sel inang.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 1 and g.topic = 'Virus dan bakteri'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Protista dan jamur', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Protista dan jamur</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 10</span><h1>Protista dan jamur</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengenal protista dan jamur.</li></ul></section><section><h2>Protista</h2><p>Eukariot sederhana: mirip hewan (protozoa: amoeba, Plasmodium), mirip tumbuhan (alga), mirip jamur.</p></section><section><h2>Jamur</h2><p>Eukariot heterotrof, dinding kitin, hifa. Kelompok: Zygomycota, Ascomycota, Basidiomycota. Peran: tempe (Rhizopus), roti (Saccharomyces), penyakit kurap.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Plasmodium penyebab malaria.</p></section><section><h2>Rangkuman</h2><ul><li>Jamur dinding kitin.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Penyebab malaria?</summary><p>Plasmodium.</p></details><details><summary>2. Pembuat tempe?</summary><p>Rhizopus.</p></details><details><summary>3. Dinding jamur?</summary><p>Kitin.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 1 and g.topic = 'Protista dan jamur'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Plantae dan Animalia', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Plantae dan Animalia</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 10</span><h1>Plantae dan Animalia</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengklasifikasikan tumbuhan dan hewan.</li></ul></section><section><h2>Plantae</h2><p>Lumut, paku, gymnospermae (biji terbuka), angiospermae (monokotil, dikotil).</p></section><section><h2>Animalia</h2><p>Invertebrata: Porifera, Cnidaria, Platyhelminthes, Nematoda, Annelida, Mollusca, Arthropoda, Echinodermata. Vertebrata: pisces, amfibi, reptil, aves, mamalia.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Monokotil berakar serabut; dikotil berakar tunggang.</p></section><section><h2>Rangkuman</h2><ul><li>Angiospermae berbiji tertutup.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Akar monokotil?</summary><p>Serabut.</p></details><details><summary>2. Hewan bertulang belakang?</summary><p>Vertebrata.</p></details><details><summary>3. Gymnospermae?</summary><p>Biji terbuka.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 2 and g.topic = 'Plantae dan Animalia'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Ekosistem', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ekosistem</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 10</span><h1>Ekosistem</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan aliran energi dan siklus materi.</li></ul></section><section><h2>Ekosistem</h2><p>Komponen biotik dan abiotik. Rantai dan jaring makanan, piramida energi (10% pindah ke tingkat berikutnya). Siklus karbon, nitrogen, air.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Produsen 1000 kJ → konsumen I 100 kJ.</p></section><section><h2>Rangkuman</h2><ul><li>Energi 10% tiap tingkat.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Pengurai?</summary><p>Bakteri dan jamur.</p></details><details><summary>2. Piramida energi?</summary><p>Menurun.</p></details><details><summary>3. Siklus nitrogen?</summary><p>Bakteri pengikat N₂.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 2 and g.topic = 'Ekosistem'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Perubahan lingkungan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perubahan lingkungan</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 10</span><h1>Perubahan lingkungan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan penyebab dan dampak perubahan lingkungan.</li></ul></section><section><h2>Perubahan</h2><p>Alami (gempa, banjir) dan antropogenik (deforestasi, pencemaran, urbanisasi). Dampak: pemanasan global, hilang habitat, hujan asam.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Penggundulan hutan memicu banjir.</p></section><section><h2>Rangkuman</h2><ul><li>Aktivitas manusia mempercepat perubahan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Gas rumah kaca?</summary><p>CO₂, CH₄.</p></details><details><summary>2. Reboisasi?</summary><p>Penanaman kembali.</p></details><details><summary>3. Eutrofikasi?</summary><p>Ledakan alga.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 2 and g.topic = 'Perubahan lingkungan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Peran manusia dalam lingkungan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Peran manusia dalam lingkungan</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 10</span><h1>Peran manusia dalam lingkungan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan pelestarian lingkungan.</li></ul></section><section><h2>Pelestarian</h2><p>In situ (cagar alam, taman nasional) dan ex situ (kebun binatang, bank gen). Prinsip 3R, pembangunan berkelanjutan, energi bersih.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Bank benih.</p></section><section><h2>Rangkuman</h2><ul><li>Pembangunan berkelanjutan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Konservasi in situ?</summary><p>Habitat asli.</p></details><details><summary>2. Ex situ?</summary><p>Di luar habitat.</p></details><details><summary>3. Contoh 3R?</summary><p>Reuse botol.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 10' and g.semester = 2 and g.topic = 'Peran manusia dalam lingkungan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sel dan transportasi membran', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sel dan transportasi membran</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 11</span><h1>Sel dan transportasi membran</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan organel dan transportasi membran.</li></ul></section><section><h2>Sel</h2><p>Inti (DNA), mitokondria (respirasi), ribosom (protein), RE, badan Golgi, lisosom, kloroplas, vakuola, dinding sel (tumbuhan).</p></section><section><h2>Transportasi</h2><p>Pasif: difusi, osmosis, difusi terfasilitasi. Aktif: pompa Na⁺/K⁺, endositosis, eksositosis. Membran: model mozaik cair.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Sel hewan di larutan hipotonik membengkak.</p></section><section><h2>Rangkuman</h2><ul><li>Aktif memerlukan ATP.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Pusat energi?</summary><p>Mitokondria.</p></details><details><summary>2. Air bergerak ke?</summary><p>Konsentrasi zat terlarut tinggi (osmosis).</p></details><details><summary>3. Pasif butuh ATP?</summary><p>Tidak.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 1 and g.topic = 'Sel dan transportasi membran'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Jaringan dan organ', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jaringan dan organ</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 11</span><h1>Jaringan dan organ</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengenal jaringan hewan dan tumbuhan.</li></ul></section><section><h2>Jaringan</h2><p>Hewan: epitel, ikat, otot, saraf. Tumbuhan: meristem, epidermis, parenkim, kolenkim, sklerenkim, xilem, floem.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Xilem mengangkut air; floem hasil fotosintesis.</p></section><section><h2>Rangkuman</h2><ul><li>Meristem membelah.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Otot jantung?</summary><p>Lurik tak sadar.</p></details><details><summary>2. Floem?</summary><p>Mengangkut makanan.</p></details><details><summary>3. Epitel?</summary><p>Pelindung.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 1 and g.topic = 'Jaringan dan organ'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sistem pencernaan dan pernapasan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sistem pencernaan dan pernapasan</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 11</span><h1>Sistem pencernaan dan pernapasan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan pencernaan dan pernapasan.</li></ul></section><section><h2>Pencernaan</h2><p>Mulut (amilase), lambung (pepsin, HCl), usus halus (tripsin, lipase, penyerapan), usus besar (air). Hati menghasilkan empedu.</p></section><section><h2>Pernapasan</h2><p>Hidung, faring, laring, trakea, bronkus, alveolus (difusi O₂ ke kapiler). Inspirasi: diafragma turun, volume paru naik.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Protein dicerna pepsin di lambung asam.</p></section><section><h2>Rangkuman</h2><ul><li>Alveolus tempat pertukaran gas.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Penyerapan?</summary><p>Usus halus.</p></details><details><summary>2. Inspirasi diafragma?</summary><p>Turun.</p></details><details><summary>3. Empedu?</summary><p>Emulsi lemak.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 1 and g.topic = 'Sistem pencernaan dan pernapasan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sistem peredaran darah dan ekskresi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sistem peredaran darah dan ekskresi</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 11</span><h1>Sistem peredaran darah dan ekskresi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan sirkulasi dan ekskresi.</li></ul></section><section><h2>Peredaran</h2><p>Jantung 4 ruang; sirkulasi ganda: besar dan kecil. Darah: eritrosit (hemoglobin), leukosit, trombosit, plasma. Golongan darah ABO.</p></section><section><h2>Ekskresi</h2><p>Ginjal (nefron: filtrasi, reabsorpsi, augmentasi), kulit, paru-paru, hati.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Glukosa seharusnya direabsorpsi; ada di urin pada diabetes.</p></section><section><h2>Rangkuman</h2><ul><li>Urin dibentuk di nefron.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Pembekuan darah?</summary><p>Trombosit.</p></details><details><summary>2. Pengangkut O₂?</summary><p>Hemoglobin.</p></details><details><summary>3. Filtrasi di?</summary><p>Glomerulus.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 1 and g.topic = 'Sistem peredaran darah dan ekskresi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sistem saraf dan hormon', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sistem saraf dan hormon</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 11</span><h1>Sistem saraf dan hormon</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan koordinasi saraf dan hormon.</li></ul></section><section><h2>Saraf</h2><p>Neuron: dendrit, badan sel, akson. Pusat: otak, sumsum tulang belakang. Refleks: reseptor → neuron sensorik → sumsum → neuron motorik → efektor.</p></section><section><h2>Hormon</h2><p>Insulin menurunkan gula darah, glukagon menaikkan, tiroksin metabolisme, adrenalin, estrogen, testosteron.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Refleks lutut tidak lewat otak.</p></section><section><h2>Rangkuman</h2><ul><li>Hormon lambat, saraf cepat.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Hormon gula?</summary><p>Insulin.</p></details><details><summary>2. Neuron sensorik?</summary><p>Reseptor ke pusat.</p></details><details><summary>3. Kelenjar pituitari?</summary><p>Master gland.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 2 and g.topic = 'Sistem saraf dan hormon'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sistem gerak', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sistem gerak</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 11</span><h1>Sistem gerak</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan tulang, sendi, otot.</li></ul></section><section><h2>Gerak</h2><p>Rangka 206 tulang. Sendi: engsel, peluru, pelana, putar. Otot rangka bekerja antagonis (biseps–triseps). Gangguan: osteoporosis, skoliosis, rakitis.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Siku sendi engsel.</p></section><section><h2>Rangkuman</h2><ul><li>Otot menarik tulang.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Sendi bahu?</summary><p>Peluru.</p></details><details><summary>2. Otot antagonis?</summary><p>Berlawanan kerja.</p></details><details><summary>3. Kekurangan vitamin D?</summary><p>Rakitis.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 2 and g.topic = 'Sistem gerak'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sistem reproduksi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sistem reproduksi</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 11</span><h1>Sistem reproduksi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan reproduksi manusia.</li></ul></section><section><h2>Reproduksi</h2><p>Laki-laki: testis (sperma, testosteron). Perempuan: ovarium (sel telur), uterus, tuba. Siklus menstruasi ±28 hari; ovulasi hari ke-14. Fertilisasi di tuba, implantasi, plasenta. Penyakit menular seksual.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Fertilisasi terjadi di tuba fallopi.</p></section><section><h2>Rangkuman</h2><ul><li>Ovulasi di tengah siklus.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Tempat sperma dibentuk?</summary><p>Tubulus seminiferus.</p></details><details><summary>2. Hormon kehamilan?</summary><p>Progesteron/HCG.</p></details><details><summary>3. Tempat janin?</summary><p>Uterus.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 2 and g.topic = 'Sistem reproduksi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Imunitas dan kesehatan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Imunitas dan kesehatan</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 11</span><h1>Imunitas dan kesehatan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan sistem imun.</li></ul></section><section><h2>Imunitas</h2><p>Nonspesifik: kulit, lisozim, fagosit, peradangan. Spesifik: limfosit B (antibodi), limfosit T. Vaksin merangsang memori imun. Gangguan: alergi, autoimun, imunodefisiensi (HIV).</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Vaksin MR mencegah campak dan rubella.</p></section><section><h2>Rangkuman</h2><ul><li>Vaksin = imunitas buatan aktif.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Penghasil antibodi?</summary><p>Limfosit B.</p></details><details><summary>2. HIV menyerang?</summary><p>Sel T helper.</p></details><details><summary>3. Alergi?</summary><p>Imun berlebih.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 11' and g.semester = 2 and g.topic = 'Imunitas dan kesehatan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pertumbuhan dan perkembangan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pertumbuhan dan perkembangan</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 12</span><h1>Pertumbuhan dan perkembangan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan faktor dan hormon pertumbuhan.</li></ul></section><section><h2>Pertumbuhan</h2><p>Pertumbuhan: pertambahan ukuran tak dapat balik. Perkembangan: pendewasaan. Tumbuhan: auksin (pemanjangan), giberelin, sitokinin, etilen, asam absisat. Faktor: cahaya, suhu, air, nutrisi.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Etiolasi di tempat gelap.</p></section><section><h2>Rangkuman</h2><ul><li>Auksin pemanjangan sel.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Etilen?</summary><p>Pematangan buah.</p></details><details><summary>2. Fototropisme?</summary><p>Menuju cahaya.</p></details><details><summary>3. Kecambah di gelap?</summary><p>Etiolasi.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 1 and g.topic = 'Pertumbuhan dan perkembangan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Metabolisme enzim', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Metabolisme enzim</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 12</span><h1>Metabolisme enzim</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan enzim, respirasi, fotosintesis.</li></ul></section><section><h2>Enzim</h2><p>Biokatalis protein, spesifik, bekerja pada pH dan suhu optimum. Model kunci–gembok. Inhibitor kompetitif dan nonkompetitif.</p></section><section><h2>Metabolisme</h2><p>Fotosintesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Respirasi aerob: glikolisis, siklus Krebs, transpor elektron (±36–38 ATP). Fermentasi: anaerob.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Amilase mencerna amilum pada pH netral.</p></section><section><h2>Rangkuman</h2><ul><li>Enzim tidak habis.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Glikolisis tempat?</summary><p>Sitoplasma.</p></details><details><summary>2. Enzim rusak karena?</summary><p>Suhu tinggi.</p></details><details><summary>3. Fermentasi alkohol?</summary><p>Ragi.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 1 and g.topic = 'Metabolisme enzim'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pewarisan sifat dan genetika', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pewarisan sifat dan genetika</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 12</span><h1>Pewarisan sifat dan genetika</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyelesaikan persilangan Mendel.</li></ul></section><section><h2>Mendel</h2><p>Hukum I: segregasi. Hukum II: pengelompokan bebas. Monohibrid Aa × Aa → 3:1. Dihibrid AaBb × AaBb → 9:3:3:1. Penyimpangan: dominansi tak sempurna (1:2:1), gen terpaut kelamin, golongan darah (alel ganda).</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Buta warna terpaut X resesif.</p></section><section><h2>Rangkuman</h2><ul><li>Genotipe, fenotipe, alel.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Rasio dihibrid?</summary><p>9:3:3:1.</p></details><details><summary>2. Genotipe heterozigot?</summary><p>Aa.</p></details><details><summary>3. Buta warna lebih banyak pada?</summary><p>Laki-laki.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 1 and g.topic = 'Pewarisan sifat dan genetika'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Biologi molekuler', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Biologi molekuler</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 12</span><h1>Biologi molekuler</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan DNA, replikasi, sintesis protein.</li></ul></section><section><h2>DNA</h2><p>Struktur heliks ganda; basa A–T, G–C. Replikasi semikonservatif. Dogma sentral: DNA → RNA (transkripsi) → protein (translasi). Kodon tiga basa mengkode asam amino.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>DNA ATG menjadi mRNA UAC.</p></section><section><h2>Rangkuman</h2><ul><li>mRNA dibentuk dari DNA.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Basa RNA pengganti T?</summary><p>U.</p></details><details><summary>2. Translasi di?</summary><p>Ribosom.</p></details><details><summary>3. Kodon?</summary><p>3 basa.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 1 and g.topic = 'Biologi molekuler'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Evolusi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Evolusi</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 12</span><h1>Evolusi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan teori evolusi dan bukti.</li></ul></section><section><h2>Evolusi</h2><p>Lamarck, Darwin (seleksi alam), sintetis modern. Bukti: fosil, anatomi homolog, embriologi, biogeografi, molekuler. Mekanisme: mutasi, aliran gen, hanyutan genetik, seleksi alam. Spesiasi.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Paruh burung finch Darwin menyesuaikan makanan.</p></section><section><h2>Rangkuman</h2><ul><li>Seleksi alam memilih sifat menguntungkan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Penulis On the Origin of Species?</summary><p>Darwin.</p></details><details><summary>2. Organ homolog?</summary><p>Asal sama.</p></details><details><summary>3. Penyebab variasi?</summary><p>Mutasi.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 2 and g.topic = 'Evolusi'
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
</style></head><body><main><span class="lencana">Biologi · Kelas 12</span><h1>Bioteknologi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan bioteknologi dan rekayasa genetika.</li></ul></section><section><h2>Bioteknologi</h2><p>Konvensional: fermentasi. Modern: rekayasa genetika (enzim restriksi, plasmid, PCR, elektroforesis), kultur jaringan, hibridoma, vaksin DNA, tanaman transgenik. Isu etika dan keamanan hayati.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Insulin rekombinan dari E. coli.</p></section><section><h2>Rangkuman</h2><ul><li>Plasmid sebagai vektor.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. PCR?</summary><p>Menggandakan DNA.</p></details><details><summary>2. Enzim pemotong DNA?</summary><p>Restriksi.</p></details><details><summary>3. Kultur jaringan?</summary><p>Klon tumbuhan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 2 and g.topic = 'Bioteknologi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Mutasi', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mutasi</title><style>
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
</style></head><body><main><span class="lencana">Biologi · Kelas 12</span><h1>Mutasi</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan jenis dan penyebab mutasi.</li></ul></section><section><h2>Mutasi</h2><p>Mutasi gen (substitusi, delesi, insersi) dan kromosom (translokasi, inversi) serta genom (aneuploidi seperti sindrom Down trisomi 21). Penyebab: radiasi, bahan kimia, virus. Dampak: netral, merugikan, menguntungkan.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Anemia sel sabit: substitusi satu basa.</p></section><section><h2>Rangkuman</h2><ul><li>Mutasi sumber variasi.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Down syndrome?</summary><p>Trisomi 21.</p></details><details><summary>2. Mutagen?</summary><p>Penyebab mutasi.</p></details><details><summary>3. Mutasi somatik diwariskan?</summary><p>Tidak.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Biologi' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 12' and g.semester = 2 and g.topic = 'Mutasi'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');
