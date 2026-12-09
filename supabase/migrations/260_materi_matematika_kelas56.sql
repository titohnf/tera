-- ============================================================
-- Materi disusun di Tera: Matematika, 32 topik (9 Des 2026)
-- Hanya MENAMBAH baris materi (kind 'materi', link tera:materi/...); aman diulang.
-- Butuh migrasi 257 (kolom konten_html).
-- ============================================================

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Hubungan antar operasi hitung', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hubungan antar operasi hitung</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Hubungan antar operasi hitung</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjelaskan hubungan penjumlahan-pengurangan dan perkalian-pembagian.</li><li>Memakai hubungan itu untuk memeriksa jawaban.</li></ul></section><section><h2>Operasi kebalikan</h2><p>Penjumlahan berkebalikan dengan pengurangan; perkalian berkebalikan dengan pembagian. Jika 15 + 9 = 24 maka 24 − 9 = 15. Jika 8 × 7 = 56 maka 56 ÷ 7 = 8.</p></section><section><h2>Urutan pengerjaan</h2><p>Kerjakan dulu yang di dalam kurung, lalu × dan ÷ dari kiri, baru + dan − dari kiri. Contoh: 4 + 6 × 3 = 4 + 18 = 22.</p></section><section><h2>Contoh</h2><h3>Memeriksa</h3><p>Hasil 245 − 87 = 158 diperiksa: 158 + 87 = 245 ✓.</p></section><section><h2>Rangkuman</h2><ul><li>Operasi kebalikan dipakai untuk memeriksa jawaban.</li><li>× dan ÷ dikerjakan sebelum + dan −.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 72 ÷ 8 = 9, maka 9 × 8 = ?</summary><p>72.</p></details><details><summary>2. 10 + 5 × 2?</summary><p>20.</p></details><details><summary>3. (10 + 5) × 2?</summary><p>30.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Hubungan antar operasi hitung'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Keliling dan luas bangun datar', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Keliling dan luas bangun datar</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Keliling dan luas bangun datar</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung keliling dan luas persegi, persegi panjang, segitiga, jajar genjang, dan trapesium.</li></ul></section><section><h2>Rumus</h2><div class="rumus">Persegi: K = 4 × s, L = s × s</div><div class="rumus">Persegi panjang: K = 2(p + l), L = p × l</div><div class="rumus">Segitiga: L = ½ × alas × tinggi</div><div class="rumus">Jajar genjang: L = alas × tinggi</div><div class="rumus">Trapesium: L = ½ × (a + b) × t</div><p>Keliling = panjang seluruh sisi; luas = daerah di dalam bangun.</p></section><section><h2>Contoh</h2><h3>Segitiga</h3><p>Alas 10 cm, tinggi 6 cm. L = ½ × 10 × 6 = <b>30 cm²</b>.</p><h3>Trapesium</h3><p>Sisi sejajar 5 dan 9 cm, tinggi 4 cm. L = ½ × 14 × 4 = <b>28 cm²</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Keliling = jumlah sisi; luas = daerah.</li><li>Tinggi tegak lurus alas.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Keliling persegi panjang 8 × 5 cm?</summary><p>26 cm.</p></details><details><summary>2. Luas jajar genjang alas 7, tinggi 4?</summary><p>28.</p></details><details><summary>3. Luas segitiga alas 12, tinggi 5?</summary><p>30.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Keliling dan luas bangun datar'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Keliling & Luas Bangun Gabungan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Keliling &amp; Luas Bangun Gabungan</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Keliling &amp; Luas Bangun Gabungan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung luas dan keliling bangun gabungan dengan membagi menjadi bangun sederhana.</li></ul></section><section><h2>Membagi bangun</h2><p>Bagi bangun gabungan menjadi persegi, persegi panjang, atau segitiga. Hitung luas masing-masing lalu jumlahkan. Untuk keliling, jumlahkan hanya sisi yang berada di tepi luar.</p></section><section><h2>Contoh</h2><h3>Bentuk L</h3><p>Persegi panjang 10 × 4 digabung persegi 4 × 4. Luas = 40 + 16 = <b>56 cm²</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Bagi menjadi bangun sederhana, jumlahkan luasnya.</li><li>Sisi yang menempel tidak masuk keliling.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Luas gabungan 6×3 dan 2×2?</summary><p>18 + 4 = 22.</p></details><details><summary>2. Sisi yang menempel dihitung dalam keliling?</summary><p>Tidak.</p></details><details><summary>3. Untuk luas, jumlahkan atau kalikan?</summary><p>Jumlahkan luas bagian.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Keliling & Luas Bangun Gabungan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Denah dan sistem koordinat', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Denah dan sistem koordinat</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Denah dan sistem koordinat</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membaca denah dan skala sederhana.</li><li>Menentukan letak titik pada koordinat.</li></ul></section><section><h2>Koordinat</h2><p>Letak titik ditulis (x, y): x = geser mendatar, y = naik/turun. Titik (3, 2) berarti 3 ke kanan, 2 ke atas dari titik awal (0, 0).</p></section><section><h2>Denah</h2><p>Denah menggambarkan tempat dari atas dengan ukuran diperkecil menurut skala.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Dari (1, 1) ke (4, 1) bergerak 3 satuan ke kanan.</p></section><section><h2>Rangkuman</h2><ul><li>Koordinat (x, y): x dahulu.</li><li>Denah memakai skala.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Titik (2, 5): berapa ke atas?</summary><p>5.</p></details><details><summary>2. Posisi titik awal?</summary><p>(0, 0).</p></details><details><summary>3. Skala 1 cm : 2 m, 5 cm di denah?</summary><p>10 m.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Denah dan sistem koordinat'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pengumpulan, Pengurutan dan Penyajian Data', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pengumpulan, Pengurutan dan Penyajian Data</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Pengumpulan, Pengurutan dan Penyajian Data</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengumpulkan, mengurutkan, dan menyajikan data dalam tabel dan diagram.</li></ul></section><section><h2>Langkah</h2><p>Kumpulkan data (survei), urutkan dari terkecil, hitung frekuensi, sajikan dalam tabel, diagram batang, atau diagram gambar.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Data 6, 8, 7, 8, 9 diurutkan 6, 7, 8, 8, 9. Nilai 8 muncul dua kali.</p></section><section><h2>Rangkuman</h2><ul><li>Urutkan sebelum dihitung.</li><li>Pilih diagram yang sesuai.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Urutkan 9, 4, 7, 5.</summary><p>4, 5, 7, 9.</p></details><details><summary>2. Frekuensi 8 pada contoh?</summary><p>2.</p></details><details><summary>3. Diagram untuk membandingkan kategori?</summary><p>Diagram batang.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Pengumpulan, Pengurutan dan Penyajian Data'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pecahan campuran dan senilai (operasi penjumlahan)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pecahan campuran dan senilai (operasi penjumlahan)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Pecahan campuran dan senilai (operasi penjumlahan)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyatakan pecahan senilai dan campuran.</li><li>Menjumlahkan pecahan berpenyebut berbeda.</li></ul></section><section><h2>Senilai</h2><p>Kalikan atau bagi pembilang dan penyebut dengan bilangan sama: 1/2 = 2/4 = 3/6.</p></section><section><h2>Penjumlahan</h2><p>Samakan penyebut (pakai KPK), lalu jumlahkan pembilang. 1/2 + 1/3 = 3/6 + 2/6 = <b>5/6</b>. Pecahan campuran: 1 1/2 = 3/2.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>2/3 + 1/4 = 8/12 + 3/12 = <b>11/12</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Samakan penyebut sebelum menjumlahkan.</li><li>Penyebut tidak dijumlahkan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 1/4 + 2/4?</summary><p>3/4.</p></details><details><summary>2. 1/2 + 1/6?</summary><p>4/6 = 2/3.</p></details><details><summary>3. Ubah 7/3 menjadi campuran.</summary><p>2 1/3.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Pecahan campuran dan senilai (operasi penjumlahan)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Satuan dan durasi waktu', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Satuan dan durasi waktu</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Satuan dan durasi waktu</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengubah satuan waktu.</li><li>Menghitung durasi.</li></ul></section><section><h2>Satuan waktu</h2><p>1 jam = 60 menit; 1 menit = 60 detik; 1 hari = 24 jam; 1 minggu = 7 hari.</p></section><section><h2>Durasi</h2><div class="rumus">Durasi = waktu selesai − waktu mulai</div></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Mulai 07.45, selesai 09.15: 07.45 ke 09.00 = 75 menit, ditambah 15 = <b>1 jam 30 menit</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Hitung dari mulai ke selesai.</li><li>Ingat 60, bukan 100.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 2 jam berapa menit?</summary><p>120.</p></details><details><summary>2. Dari 13.20 ke 15.00?</summary><p>1 jam 40 menit.</p></details><details><summary>3. 180 detik?</summary><p>3 menit.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Satuan dan durasi waktu'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pengukuran Durasi Waktu', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pengukuran Durasi Waktu</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Pengukuran Durasi Waktu</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung durasi dan waktu akhir dari soal cerita.</li></ul></section><section><h2>Soal cerita</h2><p>Durasi dicari dengan selisih; waktu selesai dengan menambah durasi pada waktu mulai. Pakai jam 24 bila perlu.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Film mulai 18.40 berdurasi 1 jam 50 menit → selesai 20.30.</p></section><section><h2>Rangkuman</h2><ul><li>Selesai = mulai + durasi.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 15.10 + 45 menit?</summary><p>15.55.</p></details><details><summary>2. 08.00 sampai 11.30?</summary><p>3 jam 30 menit.</p></details><details><summary>3. Setengah jam berapa menit?</summary><p>30.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Pengukuran Durasi Waktu'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Sudut (konsep dan jenis-jenis)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sudut (konsep dan jenis-jenis)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Sudut (konsep dan jenis-jenis)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengenal jenis sudut.</li></ul></section><section><h2>Jenis</h2><table><tr><th>Jenis</th><th>Besar</th></tr><tr><td>Lancip</td><td>&lt; 90°</td></tr><tr><td>Siku-siku</td><td>90°</td></tr><tr><td>Tumpul</td><td>90°–180°</td></tr><tr><td>Lurus</td><td>180°</td></tr><tr><td>Refleks</td><td>180°–360°</td></tr></table></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Jarum jam pukul 03.00 membentuk sudut siku-siku.</p></section><section><h2>Rangkuman</h2><ul><li>Besar sudut menentukan jenisnya.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 200° jenis apa?</summary><p>Refleks.</p></details><details><summary>2. Pukul 06.00?</summary><p>Sudut lurus 180°.</p></details><details><summary>3. 50°?</summary><p>Lancip.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Sudut (konsep dan jenis-jenis)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pengukuran Besar Sudut', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pengukuran Besar Sudut</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Pengukuran Besar Sudut</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengukur dan menggambar sudut dengan busur derajat.</li></ul></section><section><h2>Langkah</h2><p>Pusat busur di titik sudut; garis dasar pada salah satu kaki; baca skala dari 0° yang dipakai. Untuk menggambar, buat titik pada ukuran yang diinginkan lalu hubungkan.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Sudut yang kaki keduanya menunjuk 70° adalah sudut lancip 70°.</p></section><section><h2>Rangkuman</h2><ul><li>Mulai dari 0° pada kaki pertama.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Alat ukur sudut?</summary><p>Busur derajat.</p></details><details><summary>2. Ukur sudut 110°: jenisnya?</summary><p>Tumpul.</p></details><details><summary>3. Titik pusat busur diletakkan di mana?</summary><p>Titik sudut.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Pengukuran Besar Sudut'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Bangun ruang (mengenal dan membuat)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bangun ruang (mengenal dan membuat)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Bangun ruang (mengenal dan membuat)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyebut unsur kubus, balok, prisma, limas, tabung, kerucut, bola.</li></ul></section><section><h2>Unsur</h2><p>Bangun ruang punya sisi, rusuk, dan titik sudut. Kubus: 6 sisi, 12 rusuk, 8 titik sudut. Balok sama: 6, 12, 8.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Kardus sepatu berbentuk balok; kaleng berbentuk tabung.</p></section><section><h2>Rangkuman</h2><ul><li>Kubus dan balok: 6 sisi, 12 rusuk, 8 titik sudut.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Rusuk kubus?</summary><p>12.</p></details><details><summary>2. Bola punya titik sudut?</summary><p>Tidak.</p></details><details><summary>3. Contoh tabung?</summary><p>Kaleng.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Bangun ruang (mengenal dan membuat)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Perkalian dan pembagian (2 digit × 2 digit)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perkalian dan pembagian (2 digit × 2 digit)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Perkalian dan pembagian (2 digit × 2 digit)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyelesaikan perkalian dan pembagian bilangan 2 digit.</li></ul></section><section><h2>Perkalian bersusun</h2><p>23 × 14 = 23 × 4 + 23 × 10 = 92 + 230 = <b>322</b>.</p></section><section><h2>Pembagian</h2><p>144 ÷ 12 = 12 karena 12 × 12 = 144.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>36 × 25 = 36 × 100 ÷ 4 = 900.</p></section><section><h2>Rangkuman</h2><ul><li>Pecah menjadi satuan dan puluhan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 45 × 12?</summary><p>540.</p></details><details><summary>2. 252 ÷ 21?</summary><p>12.</p></details><details><summary>3. 18 × 15?</summary><p>270.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Perkalian dan pembagian (2 digit × 2 digit)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Kelipatan Persekutuan Terkecil (KPK) & Faktor Persekutuan Terbesar (FPB)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kelipatan Persekutuan Terkecil (KPK) &amp; Faktor Persekutuan Terbesar (FPB)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Kelipatan Persekutuan Terkecil (KPK) &amp; Faktor Persekutuan Terbesar (FPB)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menentukan KPK dan FPB dua bilangan.</li></ul></section><section><h2>KPK dan FPB</h2><p>KPK: kelipatan sama terkecil. FPB: faktor sama terbesar. Untuk 12 dan 18: faktor 12 = 1,2,3,4,6,12; faktor 18 = 1,2,3,6,9,18. <b>FPB = 6</b>. Kelipatan 12: 12, 24, 36; 18: 18, 36 → <b>KPK = 36</b>.</p></section><section><h2>Contoh</h2><h3>Soal cerita</h3><p>Dua lampu berkedip tiap 4 dan 6 detik. Berkedip bersama setiap KPK = 12 detik.</p></section><section><h2>Rangkuman</h2><ul><li>KPK dipakai untuk "bersamaan"; FPB untuk "membagi sama banyak".</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. KPK 6 dan 8?</summary><p>24.</p></details><details><summary>2. FPB 20 dan 30?</summary><p>10.</p></details><details><summary>3. KPK 3 dan 5?</summary><p>15.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Kelipatan Persekutuan Terkecil (KPK) & Faktor Persekutuan Terbesar (FPB)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Intuisi Bilangan & Nilai Tempat sampai 1.000.000', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Intuisi Bilangan &amp; Nilai Tempat sampai 1.000.000</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Intuisi Bilangan &amp; Nilai Tempat sampai 1.000.000</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membaca dan membandingkan bilangan sampai satu juta.</li></ul></section><section><h2>Nilai tempat</h2><p>Satuan, puluhan, ratusan, ribuan, puluh ribu, ratus ribu, jutaan. 345.280 = 3 ratus ribu + 4 puluh ribu + 5 ribu + 2 ratus + 8 puluh.</p></section><section><h2>Contoh</h2><h3>Membandingkan</h3><p>Bandingkan dari angka terkiri: 450.000 &gt; 449.999.</p></section><section><h2>Rangkuman</h2><ul><li>Mulai membandingkan dari angka terkiri.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Nilai angka 6 pada 462.100?</summary><p>60.000.</p></details><details><summary>2. 999.999 + 1?</summary><p>1.000.000.</p></details><details><summary>3. Lebih besar mana: 305.000 atau 350.000?</summary><p>350.000.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Intuisi Bilangan & Nilai Tempat sampai 1.000.000'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Operasi Hitung sampai 100.000 & Masalah Finansial (Uang)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Operasi Hitung sampai 100.000 &amp; Masalah Finansial (Uang)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Operasi Hitung sampai 100.000 &amp; Masalah Finansial (Uang)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyelesaikan soal cerita uang.</li></ul></section><section><h2>Uang</h2><p>Harga, kembalian, untung/rugi. Kembalian = uang dibayar − harga. Total = harga satuan × banyak.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>3 buku @ Rp4.500 = Rp13.500. Bayar Rp20.000, kembalian <b>Rp6.500</b>.</p></section><section><h2>Rangkuman</h2><ul><li>Tulis dahulu yang diketahui dan ditanya.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 2 × Rp7.500?</summary><p>Rp15.000.</p></details><details><summary>2. Bayar Rp50.000, belanja Rp32.500?</summary><p>Rp17.500.</p></details><details><summary>3. Untung = ?</summary><p>Harga jual − harga beli.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 1 and g.topic = 'Operasi Hitung sampai 100.000 & Masalah Finansial (Uang)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Operasi hitung pecahan dan desimal lanjut', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Operasi hitung pecahan dan desimal lanjut</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Operasi hitung pecahan dan desimal lanjut</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung pecahan dan desimal.</li></ul></section><section><h2>Desimal</h2><p>Sejajarkan koma: 2,5 + 1,75 = 4,25. Pengurangan sama: 5 − 2,3 = 2,7.</p></section><section><h2>Pecahan</h2><p>Kurang/tambah dengan penyebut sama; kali: pembilang × pembilang, penyebut × penyebut: 2/3 × 3/4 = 6/12 = 1/2.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>0,5 × 4 = 2.</p></section><section><h2>Rangkuman</h2><ul><li>Sejajarkan koma.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 3,2 + 1,8?</summary><p>5.</p></details><details><summary>2. 1/2 × 1/3?</summary><p>1/6.</p></details><details><summary>3. 10 − 4,5?</summary><p>5,5.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 2 and g.topic = 'Operasi hitung pecahan dan desimal lanjut'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Rasio, perbandingan, dan skala', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rasio, perbandingan, dan skala</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Rasio, perbandingan, dan skala</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menyatakan perbandingan dan memakai skala.</li></ul></section><section><h2>Rasio</h2><p>Perbandingan 3 : 5 sama dengan 6 : 10. Sederhanakan dengan membagi FPB. Skala 1 : 1.000 berarti 1 cm di peta = 1.000 cm = 10 m sebenarnya.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Peta 1 : 500.000, jarak 4 cm = 2.000.000 cm = 20 km.</p></section><section><h2>Rangkuman</h2><ul><li>Samakan satuan sebelum membandingkan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Sederhanakan 12 : 18.</summary><p>2 : 3.</p></details><details><summary>2. Skala 1:100, 5 cm?</summary><p>500 cm.</p></details><details><summary>3. Laki:perempuan 2:3, laki 10, perempuan?</summary><p>15.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 2 and g.topic = 'Rasio, perbandingan, dan skala'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Volume kubus dan balok', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Volume kubus dan balok</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Volume kubus dan balok</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung volume dan mengubah satuan.</li></ul></section><section><h2>Rumus</h2><div class="rumus">V balok = p × l × t</div><div class="rumus">V kubus = s × s × s</div><p>1 liter = 1.000 cm³ = 1 dm³.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Bak 50 × 40 × 30 cm = 60.000 cm³ = 60 liter.</p></section><section><h2>Rangkuman</h2><ul><li>Satuan volume kubik.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Volume kubus rusuk 5?</summary><p>125.</p></details><details><summary>2. Volume balok 10×4×2?</summary><p>80.</p></details><details><summary>3. 2.000 cm³ = ? L</summary><p>2.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 2 and g.topic = 'Volume kubus dan balok'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Jaring-jaring dan sifat bangun ruang', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jaring-jaring dan sifat bangun ruang</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Jaring-jaring dan sifat bangun ruang</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengenali jaring-jaring kubus dan balok.</li></ul></section><section><h2>Jaring-jaring</h2><p>Jaring-jaring adalah bangun ruang yang dibuka hingga datar. Kubus punya 11 bentuk jaring-jaring dan terdiri atas 6 persegi sama.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Jaring balok: 3 pasang persegi panjang yang sama.</p></section><section><h2>Rangkuman</h2><ul><li>Kubus: 6 persegi sama.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Sisi jaring kubus?</summary><p>6 persegi.</p></details><details><summary>2. Jaring balok punya pasangan sisi yang?</summary><p>sama.</p></details><details><summary>3. Rusuk kubus?</summary><p>12.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 2 and g.topic = 'Jaring-jaring dan sifat bangun ruang'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Rerata, modus, dan penyajian data', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rerata, modus, dan penyajian data</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 5</span><h1>Rerata, modus, dan penyajian data</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung rerata, modus, dan median.</li></ul></section><section><h2>Ukuran pemusatan</h2><div class="rumus">Rerata = jumlah data ÷ banyak data</div><p>Modus = data terbanyak; median = data tengah setelah diurutkan.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Data 6, 7, 7, 8, 12: rerata = 40 ÷ 5 = 8; modus = 7; median = 7.</p></section><section><h2>Rangkuman</h2><ul><li>Urutkan sebelum mencari median.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Rerata 4, 6, 8?</summary><p>6.</p></details><details><summary>2. Modus 2,3,3,5?</summary><p>3.</p></details><details><summary>3. Median 1,3,9?</summary><p>3.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 5' and g.semester = 2 and g.topic = 'Rerata, modus, dan penyajian data'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Bilangan cacah besar (hingga ratusan ribu)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bilangan cacah besar (hingga ratusan ribu)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Bilangan cacah besar (hingga ratusan ribu)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Membaca, membandingkan, membulatkan bilangan besar.</li></ul></section><section><h2>Membulatkan</h2><p>Lihat angka di kanan tempat yang dibulatkan: 5 atau lebih naik, kurang dari 5 turun. 48.650 dibulatkan ke ribuan = 49.000.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Dibulatkan ke ratusan: 3.462 → 3.500.</p></section><section><h2>Rangkuman</h2><ul><li>Angka 5 ke atas dibulatkan naik.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Bulatkan 7.249 ke ratusan.</summary><p>7.200.</p></details><details><summary>2. Bulatkan 125.600 ke ribuan.</summary><p>126.000.</p></details><details><summary>3. Nilai 5 pada 450.000?</summary><p>50.000.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 1 and g.topic = 'Bilangan cacah besar (hingga ratusan ribu)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Perkalian dan pembagian (3 digit × 2 digit)', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perkalian dan pembagian (3 digit × 2 digit)</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Perkalian dan pembagian (3 digit × 2 digit)</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengalikan 3 digit × 2 digit.</li></ul></section><section><h2>Contoh</h2><p>234 × 12 = 234 × 10 + 234 × 2 = 2.340 + 468 = <b>2.808</b>. 504 ÷ 12 = 42.</p></section><section><h2>Contoh</h2><h3>Soal cerita</h3><p>12 kotak @ 125 buku = 1.500 buku.</p></section><section><h2>Rangkuman</h2><ul><li>Perkalian bersusun mulai satuan.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 150 × 14?</summary><p>2.100.</p></details><details><summary>2. 840 ÷ 21?</summary><p>40.</p></details><details><summary>3. 203 × 11?</summary><p>2.233.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 1 and g.topic = 'Perkalian dan pembagian (3 digit × 2 digit)'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Keliling dan luas bangun datar', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Keliling dan luas bangun datar</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Keliling dan luas bangun datar</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung luas lingkaran dan bangun datar.</li></ul></section><section><h2>Lingkaran</h2><div class="rumus">K = 2πr = πd</div><div class="rumus">L = πr²</div><p>π = 22/7 atau 3,14.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>r = 7 cm: K = 2 × 22/7 × 7 = 44 cm; L = 22/7 × 49 = 154 cm².</p></section><section><h2>Rangkuman</h2><ul><li>π ≈ 3,14 atau 22/7.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. K lingkaran d = 14?</summary><p>44.</p></details><details><summary>2. L lingkaran r = 10 (π=3,14)?</summary><p>314.</p></details><details><summary>3. Diameter = ? × jari-jari</summary><p>2.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 1 and g.topic = 'Keliling dan luas bangun datar'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Waktu dan sudut', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Waktu dan sudut</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Waktu dan sudut</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung waktu dan sudut jarum jam.</li></ul></section><section><h2>Sudut jam</h2><p>Satu putaran penuh = 360°; tiap jam = 30°. Pukul 04.00 membentuk sudut 4 × 30 = 120°.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Pukul 09.00: 90° (siku-siku).</p></section><section><h2>Rangkuman</h2><ul><li>Tiap jam 30°.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Pukul 02.00?</summary><p>60°.</p></details><details><summary>2. Pukul 06.00?</summary><p>180°.</p></details><details><summary>3. 1 putaran?</summary><p>360°.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 1 and g.topic = 'Waktu dan sudut'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Rasio, proporsi, dan perbandingan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rasio, proporsi, dan perbandingan</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Rasio, proporsi, dan perbandingan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Memecahkan masalah rasio dan proporsi.</li></ul></section><section><h2>Proporsi</h2><p>Perbandingan senilai: dua kali lipat satu besaran, besaran lain ikut dua kali. 3 pensil Rp9.000 → 5 pensil Rp15.000.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Uang Ani dan Budi berbanding 2 : 5 dengan jumlah Rp14.000. Satu bagian = 14.000 ÷ 7 = 2.000, jadi Ani Rp4.000 dan Budi Rp10.000.</p></section><section><h2>Rangkuman</h2><ul><li>Cari nilai satuan dahulu.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 4 buku Rp20.000, 7 buku?</summary><p>35.000.</p></details><details><summary>2. Bagi 20 dengan rasio 1:3.</summary><p>5 dan 15.</p></details><details><summary>3. 6:9 sederhana?</summary><p>2:3.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 1 and g.topic = 'Rasio, proporsi, dan perbandingan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: FPB dan KPK', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FPB dan KPK</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>FPB dan KPK</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menentukan FPB dan KPK dengan faktorisasi prima.</li></ul></section><section><h2>Faktorisasi prima</h2><p>12 = 2² × 3; 18 = 2 × 3². FPB: prima sama pangkat terkecil = 2 × 3 = 6. KPK: semua prima pangkat terbesar = 2² × 3² = 36.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>FPB 24 dan 36 = 12; KPK = 72.</p></section><section><h2>Rangkuman</h2><ul><li>FPB: terkecil, KPK: terbesar.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. KPK 4 dan 10?</summary><p>20.</p></details><details><summary>2. FPB 16 dan 24?</summary><p>8.</p></details><details><summary>3. Faktorisasi 30?</summary><p>2 × 3 × 5.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 1 and g.topic = 'FPB dan KPK'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Peluang kejadian', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Peluang kejadian</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Peluang kejadian</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung peluang dan frekuensi.</li></ul></section><section><h2>Peluang</h2><div class="rumus">P = hasil yang diinginkan ÷ semua hasil</div><p>Nilai antara 0 dan 1.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Kartu 1 sampai 10, peluang bilangan prima = 4/10 (2, 3, 5, 7).</p></section><section><h2>Rangkuman</h2><ul><li>Peluang 0 sampai 1.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Dadu, angka 6?</summary><p>1/6.</p></details><details><summary>2. Koin, gambar?</summary><p>1/2.</p></details><details><summary>3. Peluang kejadian pasti?</summary><p>1.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 1 and g.topic = 'Peluang kejadian'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Bilangan bulat negatif dan operasinya', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bilangan bulat negatif dan operasinya</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Bilangan bulat negatif dan operasinya</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menjumlah dan mengurang bilangan bulat.</li></ul></section><section><h2>Garis bilangan</h2><p>Kanan nol positif, kiri negatif. −3 + 5 = 2; 4 − 7 = −3; 2 − (−3) = 5.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Suhu −2°C naik 6°C menjadi 4°C.</p></section><section><h2>Rangkuman</h2><ul><li>Mengurang negatif = menambah.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. −5 + 8?</summary><p>3.</p></details><details><summary>2. 3 − 9?</summary><p>−6.</p></details><details><summary>3. −4 − (−4)?</summary><p>0.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 2 and g.topic = 'Bilangan bulat negatif dan operasinya'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Persentase dan perbandingan dalam kehidupan', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Persentase dan perbandingan dalam kehidupan</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Persentase dan perbandingan dalam kehidupan</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung persen untuk diskon dan bunga.</li></ul></section><section><h2>Persen</h2><div class="rumus">Persen dari = (persen ÷ 100) × jumlah</div></section><section><h2>Contoh</h2><h3>Diskon</h3><p>Harga Rp80.000 diskon 25% → potongan Rp20.000, bayar Rp60.000.</p></section><section><h2>Rangkuman</h2><ul><li>Persen = per seratus.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. 10% dari 450?</summary><p>45.</p></details><details><summary>2. 50% dari 90?</summary><p>45.</p></details><details><summary>3. Diskon 20% dari 50.000?</summary><p>10.000.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 2 and g.topic = 'Persentase dan perbandingan dalam kehidupan'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Luas permukaan dan volume bangun ruang', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luas permukaan dan volume bangun ruang</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Luas permukaan dan volume bangun ruang</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menghitung luas permukaan dan volume.</li></ul></section><section><h2>Rumus</h2><div class="rumus">Kubus: LP = 6s², V = s³</div><div class="rumus">Balok: LP = 2(pl + pt + lt), V = p × l × t</div><div class="rumus">Tabung: V = πr²t</div></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Kubus s = 3: LP = 54, V = 27.</p></section><section><h2>Rangkuman</h2><ul><li>LP luas semua sisi.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. LP kubus s=2?</summary><p>24.</p></details><details><summary>2. V balok 4×3×2?</summary><p>24.</p></details><details><summary>3. V tabung r=7,t=10 (π=22/7)?</summary><p>1.540.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 2 and g.topic = 'Luas permukaan dan volume bangun ruang'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Pencerminan dan transformasi sederhana', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pencerminan dan transformasi sederhana</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Pencerminan dan transformasi sederhana</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Mengenal pencerminan, geseran, dan putaran.</li></ul></section><section><h2>Transformasi</h2><p>Pencerminan: bayangan sama bentuk dan ukuran dengan jarak sama ke cermin. Geseran: pindah tanpa berputar. Putaran: berputar pada titik pusat.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Huruf M dicerminkan tetap terbaca M.</p></section><section><h2>Rangkuman</h2><ul><li>Ukuran tidak berubah.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Jarak benda ke cermin 3, bayangan?</summary><p>3.</p></details><details><summary>2. Geser mengubah ukuran?</summary><p>Tidak.</p></details><details><summary>3. Contoh simetri lipat?</summary><p>Persegi.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 2 and g.topic = 'Pencerminan dan transformasi sederhana'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');

insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', 'Materi: Peluang dan analisis data', 'tera:materi/' || g.id, $m$<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Peluang dan analisis data</title><style>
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
</style></head><body><main><span class="lencana">Matematika · Kelas 6</span><h1>Peluang dan analisis data</h1><section><h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul><li>Menganalisis data dan peluang.</li></ul></section><section><h2>Data</h2><p>Rerata, median, modus; peluang dari data: frekuensi relatif = frekuensi ÷ total.</p></section><section><h2>Contoh</h2><h3>Contoh</h3><p>Dari 20 anak, 5 suka biru → peluang 5/20 = 1/4.</p></section><section><h2>Rangkuman</h2><ul><li>Peluang dari data = frekuensi ÷ total.</li></ul></section><section><h2>Cek pemahaman</h2><p>Jawab dulu di kepalamu, lalu ketuk untuk melihat jawabannya.</p><details><summary>1. Rerata 5, 7, 9?</summary><p>7.</p></details><details><summary>2. Modus 1,2,2,3?</summary><p>2.</p></details><details><summary>3. Peluang 3/12?</summary><p>1/4.</p></details></section><p class="catatan">Materi ringkas dari Tera. Angka pada contoh bersifat ilustrasi; untuk aturan yang bisa berubah (misalnya tarif pajak), periksa ketentuan terbaru.</p></main></body></html>$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = 'Matematika' and g.curriculum = 'Kurikulum Merdeka' and g.grade_level = 'Kelas 6' and g.semester = 2 and g.topic = 'Peluang dan analisis data'
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');
