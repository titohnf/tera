-- ============================================================
-- Materi disusun di Tera: Matematika, 13 topik (9 Des 2026)
-- Hanya MENAMBAH baris materi (kind 'materi', link tera:materi/...); aman diulang.
-- Butuh migrasi 257 (kolom konten_html).
-- ============================================================

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Peluang (probabilitas 0 sampai 1)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Peluang (probabilitas 0 sampai 1)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Peluang (probabilitas 0 sampai 1)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyebut peluang suatu kejadian dengan kata: pasti, mungkin, mustahil.</li><li>Menyatakan peluang sebagai pecahan dari 0 sampai 1.</li><li>Menghitung peluang kejadian sederhana pada dadu, koin, dan kelereng.</li></ul></section><section><h2>Pasti, mungkin, mustahil</h2><ul><li><b>Pasti</b>: pasti terjadi. Contoh: matahari terbit esok hari. Peluangnya <b>1</b>.</li><li><b>Mustahil</b>: tidak mungkin terjadi. Contoh: melempar dadu biasa lalu muncul angka 7. Peluangnya <b>0</b>.</li><li><b>Mungkin</b>: bisa terjadi, bisa tidak. Peluangnya di antara 0 dan 1.</li></ul></section><section><h2>Menghitung peluang</h2><div class="rumus">Peluang = banyak hasil yang diinginkan ÷ banyak semua hasil yang mungkin</div><p>Peluang ditulis sebagai pecahan. Semakin dekat ke 1, semakin mungkin terjadi.</p></section><section><h2>Contoh</h2><h3>Dadu</h3><p>Sebuah dadu bersisi 1 sampai 6 dilempar. Peluang muncul angka genap?</p><p>Hasil yang diinginkan: 2, 4, 6 = 3 hasil. Semua hasil = 6. Peluang = 3/6 = <b>1/2</b>.</p><h3>Kelereng</h3><p>Dalam kantong ada 3 kelereng merah dan 2 biru. Peluang terambil biru = <b>2/5</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Peluang bernilai 0 sampai 1.</li><li>Pasti = 1, mustahil = 0.</li><li>Peluang = hasil yang diinginkan ÷ semua hasil yang mungkin.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Sebuah koin dilempar. Berapa peluang muncul angka?</summary><p>Ada 2 hasil (angka, gambar), yang diinginkan 1. Peluangnya <b>1/2</b>.</p></details><details><summary>2. Kantong hanya berisi bola merah. Berapa peluang terambil bola merah?</summary><p><b>1</b>, karena pasti.</p></details><details><summary>3. Dadu dilempar. Berapa peluang muncul angka lebih dari 4?</summary><p>Angka 5 dan 6, jadi <b>2/6 = 1/3</b>.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 1 and g.topic = 'Peluang (probabilitas 0 sampai 1)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Klasifikasi bangun datar (garis sejajar dan siku-siku)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Klasifikasi bangun datar (garis sejajar dan siku-siku)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Klasifikasi bangun datar (garis sejajar dan siku-siku)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengenali garis sejajar dan siku-siku pada bangun datar.</li><li>Mengelompokkan bangun datar berdasarkan sisi dan sudutnya.</li></ul></section><section><h2>Garis sejajar dan siku-siku</h2><ul><li><b>Garis sejajar</b>: dua garis yang selalu berjarak sama dan tidak pernah bertemu, seperti rel kereta.</li><li><b>Siku-siku</b>: dua garis yang membentuk sudut 90°, seperti sudut buku.</li></ul></section><section><h2>Mengelompokkan bangun datar</h2><table><tr><th>Bangun</th><th>Sisi sejajar</th><th>Sudut siku-siku</th></tr><tr><td>Persegi</td><td>2 pasang</td><td>4</td></tr><tr><td>Persegi panjang</td><td>2 pasang</td><td>4</td></tr><tr><td>Jajar genjang</td><td>2 pasang</td><td>0</td></tr><tr><td>Trapesium</td><td>1 pasang</td><td>0 (kecuali trapesium siku-siku)</td></tr><tr><td>Segitiga siku-siku</td><td>0</td><td>1</td></tr></table></section><section><h2>Contoh</h2><h3>Memilih bangun</h3><p>Bangun dengan 4 sisi sama panjang dan 4 sudut siku-siku adalah <b>persegi</b>. Bila sisi berhadapan sama panjang tetapi sisi yang bersebelahan berbeda, itu <b>persegi panjang</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Garis sejajar tidak pernah bertemu.</li><li>Sudut siku-siku besarnya 90°.</li><li>Persegi dan persegi panjang punya 2 pasang sisi sejajar dan 4 sudut siku-siku.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Berapa pasang sisi sejajar pada persegi panjang?</summary><p><b>2 pasang</b>.</p></details><details><summary>2. Segitiga siku-siku punya berapa sudut siku-siku?</summary><p><b>1</b>.</p></details><details><summary>3. Bangun apa yang punya tepat 1 pasang sisi sejajar?</summary><p><b>Trapesium</b>.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 1 and g.topic = 'Klasifikasi bangun datar (garis sejajar dan siku-siku)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Perkalian dan pembagian (termasuk bilangan prima dan faktor)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perkalian dan pembagian (termasuk bilangan prima dan faktor)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Perkalian dan pembagian (termasuk bilangan prima dan faktor)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menentukan faktor dan kelipatan suatu bilangan.</li><li>Mengenali bilangan prima.</li><li>Menyelesaikan perkalian dan pembagian bersusun.</li></ul></section><section><h2>Faktor dan kelipatan</h2><p><b>Faktor</b> suatu bilangan adalah bilangan yang membagi habis bilangan itu. Faktor 12: 1, 2, 3, 4, 6, 12. <b>Kelipatan</b> 3: 3, 6, 9, 12, 15, …</p></section><section><h2>Bilangan prima</h2><p><b>Bilangan prima</b> adalah bilangan lebih dari 1 yang hanya punya <b>dua faktor</b>: 1 dan dirinya sendiri. Contoh: 2, 3, 5, 7, 11, 13. Angka 1 bukan prima; 9 bukan prima karena faktornya 1, 3, 9.</p></section><section><h2>Perkalian dan pembagian</h2><p>Perkalian dan pembagian saling berkebalikan: bila 6 × 7 = 42 maka 42 ÷ 7 = 6. Gunakan itu untuk memeriksa jawaban.</p></section><section><h2>Contoh</h2><h3>Faktor 18</h3><p>1 × 18, 2 × 9, 3 × 6. Jadi faktor 18: <b>1, 2, 3, 6, 9, 18</b>.</p><h3>Pembagian</h3><p>96 ÷ 4 = 24, karena 4 × 24 = 96.</p></section><section><h2>Rangkuman</h2><ul><li>Faktor membagi habis suatu bilangan.</li><li>Bilangan prima punya tepat dua faktor.</li><li>2 adalah satu-satunya prima genap.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Sebutkan semua faktor 20.</summary><p><b>1, 2, 4, 5, 10, 20</b>.</p></details><details><summary>2. Apakah 15 bilangan prima?</summary><p>Bukan, faktornya 1, 3, 5, 15.</p></details><details><summary>3. Sebutkan bilangan prima di antara 10 dan 20.</summary><p><b>11, 13, 17, 19</b>.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 1 and g.topic = 'Perkalian dan pembagian (termasuk bilangan prima dan faktor)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Volume dan isi bangun', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Volume dan isi bangun</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Volume dan isi bangun</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Memahami volume sebagai ukuran ruang yang ditempati benda.</li><li>Menghitung volume kubus dan balok dengan satuan kubus.</li><li>Mengenal satuan isi: liter dan mililiter.</li></ul></section><section><h2>Volume</h2><p><b>Volume</b> menyatakan seberapa banyak ruang yang ditempati suatu benda. Pada tingkat ini volume dihitung dengan menghitung banyak <b>kubus satuan</b> yang mengisi bangun.</p><div class="rumus">Volume balok = panjang × lebar × tinggi</div><div class="rumus">Volume kubus = sisi × sisi × sisi</div></section><section><h2>Satuan isi</h2><p>1 liter = 1.000 mililiter. Isi cairan dalam wadah dinyatakan dalam liter atau mL.</p></section><section><h2>Contoh</h2><h3>Balok</h3><p>Balok ukuran 5 cm × 3 cm × 2 cm. Volume = 5 × 3 × 2 = <b>30 cm³</b>.</p><h3>Kubus</h3><p>Kubus rusuk 4 cm. Volume = 4 × 4 × 4 = <b>64 cm³</b>.</p><h3>Isi</h3><p>2 liter = 2 × 1.000 = <b>2.000 mL</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Volume = ukuran ruang suatu benda.</li><li>Balok: p × l × t; kubus: sisi × sisi × sisi.</li><li>1 L = 1.000 mL.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Volume balok 6 × 4 × 3 cm?</summary><p>6 × 4 × 3 = <b>72 cm³</b>.</p></details><details><summary>2. Volume kubus rusuk 3 cm?</summary><p><b>27 cm³</b>.</p></details><details><summary>3. 3.500 mL sama dengan berapa liter?</summary><p><b>3,5 liter</b>.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 1 and g.topic = 'Volume dan isi bangun'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Penyajian data (diagram batang, tabel frekuensi)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Penyajian data (diagram batang, tabel frekuensi)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Penyajian data (diagram batang, tabel frekuensi)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membuat tabel frekuensi dari data.</li><li>Membaca dan membuat diagram batang.</li></ul></section><section><h2>Tabel frekuensi</h2><p>Data dikumpulkan lalu dihitung berapa kali setiap nilai muncul. Banyaknya muncul disebut <b>frekuensi</b>. Gunakan tally (turus): ||||, lima turus dicoret ||||.</p><table><tr><th>Buah favorit</th><th>Frekuensi</th></tr><tr><td>Apel</td><td>5</td></tr><tr><td>Jeruk</td><td>8</td></tr><tr><td>Mangga</td><td>7</td></tr></table></section><section><h2>Diagram batang</h2><p>Setiap kategori digambar sebagai batang. Tinggi batang menunjukkan frekuensi. Beri judul, nama sumbu, dan skala yang rata.</p></section><section><h2>Contoh</h2><h3>Membaca</h3><p>Dari tabel di atas, buah paling banyak dipilih adalah <b>jeruk</b> (8). Jumlah semua anak = 5 + 8 + 7 = <b>20</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Frekuensi = berapa kali data muncul.</li><li>Diagram batang: tinggi batang = frekuensi.</li><li>Skala sumbu harus rata.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Pada tabel di atas, selisih pemilih jeruk dan apel?</summary><p>8 − 5 = <b>3</b>.</p></details><details><summary>2. Apa yang ditunjukkan tinggi batang?</summary><p>Frekuensi (banyaknya data).</p></details><details><summary>3. Mengapa skala harus rata?</summary><p>Agar perbandingan tinggi batang tidak menyesatkan.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 1 and g.topic = 'Penyajian data (diagram batang, tabel frekuensi)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pola bilangan (angka dan bentuk)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pola bilangan (angka dan bentuk)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Pola bilangan (angka dan bentuk)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menemukan aturan pola bilangan.</li><li>Melanjutkan pola angka dan pola bentuk.</li></ul></section><section><h2>Mencari aturan</h2><p>Lihat selisih tiap suku berurutan. 3, 7, 11, 15, … selisihnya selalu +4, jadi suku berikutnya 19. Pola 2, 4, 8, 16 berlipat dua (×2).</p></section><section><h2>Pola bentuk</h2><p>Susunan titik atau kotak yang bertambah teratur: 1, 3, 5, 7 (bertambah 2) atau 1, 4, 9, 16 (bilangan kuadrat).</p></section><section><h2>Contoh</h2><h3>Melanjutkan</h3><p>5, 10, 15, 20, … aturan +5. Suku ke-5 = 25, suku ke-6 = 30.</p></section><section><h2>Rangkuman</h2><ul><li>Cari selisih atau pengali antarsuku.</li><li>Pola bisa bertambah, berkurang, atau berlipat.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Lanjutkan: 4, 8, 12, 16, …</summary><p>Aturan +4, selanjutnya <b>20, 24</b>.</p></details><details><summary>2. Aturan 100, 90, 80, 70?</summary><p>Dikurangi 10 tiap langkah.</p></details><details><summary>3. Lanjutkan 1, 4, 9, 16, …</summary><p><b>25</b> (5 × 5).</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 1 and g.topic = 'Pola bilangan (angka dan bentuk)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sudut (pengukuran dan jenis)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sudut (pengukuran dan jenis)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Sudut (pengukuran dan jenis)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengenal jenis sudut.</li><li>Mengukur sudut dengan busur derajat.</li></ul></section><section><h2>Jenis sudut</h2><table><tr><th>Jenis</th><th>Besar</th></tr><tr><td>Lancip</td><td>kurang dari 90°</td></tr><tr><td>Siku-siku</td><td>tepat 90°</td></tr><tr><td>Tumpul</td><td>lebih dari 90° dan kurang dari 180°</td></tr><tr><td>Lurus</td><td>180°</td></tr></table></section><section><h2>Mengukur</h2><p>Letakkan titik pusat busur di titik sudut, garis 0° pada salah satu kaki sudut, lalu baca angka tempat kaki kedua berada.</p></section><section><h2>Contoh</h2><h3>Menentukan jenis</h3><p>Sudut 65° adalah lancip. Sudut 120° adalah tumpul.</p></section><section><h2>Rangkuman</h2><ul><li>Lancip < 90°, siku-siku = 90°, tumpul antara 90° dan 180°.</li><li>Gunakan busur derajat dengan titik pusat tepat di titik sudut.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Sudut 45° termasuk jenis apa?</summary><p>Lancip.</p></details><details><summary>2. Sudut 135°?</summary><p>Tumpul.</p></details><details><summary>3. Besar sudut lurus?</summary><p>180°.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 1 and g.topic = 'Sudut (pengukuran dan jenis)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Bilangan cacah sampai 100.000 dan operasi hitung', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bilangan cacah sampai 100.000 dan operasi hitung</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Bilangan cacah sampai 100.000 dan operasi hitung</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membaca dan menulis bilangan sampai 100.000.</li><li>Menggunakan nilai tempat.</li><li>Menyelesaikan penjumlahan dan pengurangan bilangan besar.</li></ul></section><section><h2>Nilai tempat</h2><p>Dari kanan: satuan, puluhan, ratusan, ribuan, puluhan ribu. Pada 48.325: 4 puluh ribu, 8 ribu, 3 ratus, 2 puluh, 5 satuan. Ditulis 48.325 dibaca empat puluh delapan ribu tiga ratus dua puluh lima.</p></section><section><h2>Operasi</h2><p>Penjumlahan dan pengurangan bersusun: mulai dari satuan, perhatikan menyimpan dan meminjam.</p></section><section><h2>Contoh</h2><h3>Penjumlahan</h3><p>25.480 + 13.795 = <b>39.275</b>.</p><h3>Pengurangan</h3><p>50.000 − 18.250 = <b>31.750</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Nilai tempat menentukan nilai angka.</li><li>Susun ke bawah sesuai nilai tempat.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Nilai angka 7 pada 73.402?</summary><p>70.000.</p></details><details><summary>2. 62.000 + 9.500?</summary><p><b>71.500</b>.</p></details><details><summary>3. 90.000 − 45.000?</summary><p><b>45.000</b>.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 2 and g.topic = 'Bilangan cacah sampai 100.000 dan operasi hitung'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pecahan desimal dan persen sederhana', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pecahan desimal dan persen sederhana</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Pecahan desimal dan persen sederhana</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengubah pecahan ke desimal dan persen.</li><li>Membandingkan desimal.</li></ul></section><section><h2>Pecahan, desimal, persen</h2><p>1/2 = 0,5 = 50%. 1/4 = 0,25 = 25%. 3/4 = 0,75 = 75%. Persen artinya per seratus: 50% = 50/100.</p></section><section><h2>Membandingkan</h2><p>Bandingkan angka di depan koma, lalu tiap tempat desimal. 0,6 > 0,45 karena 0,60 > 0,45.</p></section><section><h2>Contoh</h2><h3>Mengubah</h3><p>7/10 = 0,7 = 70%.</p></section><section><h2>Rangkuman</h2><ul><li>Persen = per seratus.</li><li>Samakan jumlah angka di belakang koma untuk membandingkan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 1/5 dalam desimal dan persen?</summary><p>0,2 dan 20%.</p></details><details><summary>2. Lebih besar mana: 0,8 atau 0,75?</summary><p><b>0,8</b>.</p></details><details><summary>3. 25% sebagai pecahan?</summary><p>25/100 = 1/4.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 2 and g.topic = 'Pecahan desimal dan persen sederhana'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Luas persegi dan persegi panjang', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luas persegi dan persegi panjang</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Luas persegi dan persegi panjang</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung luas persegi dan persegi panjang.</li><li>Menyelesaikan soal cerita luas.</li></ul></section><section><h2>Rumus luas</h2><div class="rumus">Luas persegi = sisi × sisi</div><div class="rumus">Luas persegi panjang = panjang × lebar</div><p>Satuan luas ditulis kuadrat, misalnya cm² atau m².</p></section><section><h2>Contoh</h2><h3>Persegi</h3><p>Sisi 6 cm. Luas = 6 × 6 = <b>36 cm²</b>.</p><h3>Persegi panjang</h3><p>Panjang 9 m, lebar 4 m. Luas = <b>36 m²</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Luas dihitung dengan satuan persegi.</li><li>Persegi: s × s; persegi panjang: p × l.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Luas persegi sisi 8 cm?</summary><p><b>64 cm²</b>.</p></details><details><summary>2. Persegi panjang 12 × 5 m?</summary><p><b>60 m²</b>.</p></details><details><summary>3. Luas 40 cm², lebar 5 cm. Panjang?</summary><p>40 ÷ 5 = <b>8 cm</b>.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 2 and g.topic = 'Luas persegi dan persegi panjang'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sudut, garis sejajar, dan tegak lurus', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sudut, garis sejajar, dan tegak lurus</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Sudut, garis sejajar, dan tegak lurus</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengenali garis sejajar dan tegak lurus.</li><li>Menghubungkan sudut dengan garis.</li></ul></section><section><h2>Hubungan antargaris</h2><p>Garis <b>sejajar</b> tidak berpotongan. Garis <b>tegak lurus</b> berpotongan membentuk sudut 90°. Garis berpotongan lain membentuk sudut lancip dan tumpul.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Tepi atas dan bawah papan tulis sejajar; tepi atas dan sisi samping tegak lurus.</p></section><section><h2>Rangkuman</h2><ul><li>Sejajar: tidak bertemu.</li><li>Tegak lurus: membentuk 90°.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Dua garis tegak lurus membentuk sudut berapa?</summary><p>90°.</p></details><details><summary>2. Contoh dua garis sejajar?</summary><p>Dua sisi berhadapan pada penggaris.</p></details><details><summary>3. Apakah garis sejajar bisa berpotongan?</summary><p>Tidak.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 2 and g.topic = 'Sudut, garis sejajar, dan tegak lurus'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pola bilangan dan kalimat matematika', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pola bilangan dan kalimat matematika</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Pola bilangan dan kalimat matematika</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menuliskan pola sebagai kalimat matematika.</li><li>Mencari bilangan yang belum diketahui.</li></ul></section><section><h2>Kalimat matematika</h2><p>Kalimat dengan tanda sama dengan, misalnya 8 + □ = 15. Bilangan yang hilang dicari dengan operasi kebalikan: □ = 15 − 8 = 7.</p></section><section><h2>Pola dalam kalimat</h2><p>Jika setiap meja memuat 4 kursi, banyak kursi = banyak meja × 4.</p></section><section><h2>Contoh</h2><h3>Soal cerita</h3><p>Ani punya 12 permen, tiap anak diberi 3. 12 ÷ 3 = <b>4 anak</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Gunakan operasi kebalikan.</li><li>Tulis soal cerita menjadi kalimat matematika.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. □ + 9 = 20. Nilai □?</summary><p>11.</p></details><details><summary>2. 7 × □ = 56?</summary><p>8.</p></details><details><summary>3. Tulis: 5 kantong, tiap kantong 6 bola.</summary><p>5 × 6 = 30 bola.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 2 and g.topic = 'Pola bilangan dan kalimat matematika'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pengolahan dan interpretasi data', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pengolahan dan interpretasi data</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 4</span><h1>Pengolahan dan interpretasi data</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengolah data menjadi tabel dan diagram.</li><li>Menafsirkan informasi dari data.</li></ul></section><section><h2>Mengolah data</h2><p>Kumpulkan data, urutkan, hitung frekuensi, lalu sajikan dalam tabel atau diagram.</p></section><section><h2>Menafsirkan</h2><p>Cari data terbanyak, paling sedikit, selisih, dan jumlah. Berikan kesimpulan yang sesuai data.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Nilai ulangan: 7, 8, 8, 9, 7, 8. Nilai 8 muncul 3 kali, paling sering.</p></section><section><h2>Rangkuman</h2><ul><li>Frekuensi terbesar = data paling sering muncul.</li><li>Kesimpulan harus berdasar data.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Data 5, 6, 6, 7, 6. Nilai paling sering?</summary><p>6.</p></details><details><summary>2. Jumlah data pada contoh?</summary><p>6 data.</p></details><details><summary>3. Mengapa diagram membantu?</summary><p>Perbedaan data lebih mudah dilihat.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 4' and g.semester = 2 and g.topic = 'Pengolahan dan interpretasi data'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');
