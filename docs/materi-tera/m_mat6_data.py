from h2 import *
from svg import fig, svg, _t
# Matematika 6 · Penyajian dan Penggunaan Data. Skill materi-belajar v1, rumpun hitungan (SD).
# Rujukan: kisi-kisi TKA SD Matematika (bilangan: pecahan senilai, membandingkan, operasi pecahan; docs/tka-kemendikdasmen).
# Isi dirumuskan Tim penyusun soal Tera. Angka dicek di docs/materi-tera/soal/mat6_data_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 6'; SEMESTER = 1; KURIKULUM = 'TKA'
TOPIK = 'Penyajian dan Penggunaan Data'

_POS = [0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1]
_n = [0]
BIRU, BIRU_T = '#dbe7ff', '#3b6fd8'
ORANYE, ORANYE_T = '#fde9c9', '#e8a33d'
HIJAU, HIJAU_T = '#d9f2e1', '#2e9e5b'


def cb(soal, opsi, benar, jelas):
    from html import escape
    opsi = list(opsi); t = _POS[_n[0] % len(_POS)]; _n[0] += 1
    opsi[benar], opsi[t] = opsi[t], opsi[benar]; benar = t
    return ('<div class="mc coba" data-jelas="' + escape(jelas, quote=True) + '"><p class="mc-tag">Cek pemahamanmu</p><p class="mc-tanya">' + soal + '</p>'
            + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == benar else 0}"><b>{"ABCD"[k]}</b><span>{x}</span></button>' for k, x in enumerate(opsi))
            + '<p class="mc-umpan" hidden></p><p class="mc-sumber">Sumber soal: Sora (Bank Soal)</p></div>')


def bar(y, n, k, teks, isi=BIRU, garis=BIRU_T, x0=24, lebar=272, tinggi=30, ukuran=14):
    """Satu batang pecahan: n bagian sama, k bagian pertama diwarnai. teks = label di kiri atas batang."""
    w = lebar / n; o = _t(x0, y - 9, teks, ukuran, True, '#1f2937', 'start')
    for i in range(n):
        o += f'<rect x="{x0 + i * w:.1f}" y="{y}" width="{w:.1f}" height="{tinggi}" fill="{isi if i < k else "#fff"}" stroke="{garis}" stroke-width="2"/>'
    return o


HARI = [('Sen', 24), ('Sel', 18), ('Rab', 30), ('Kam', 36), ('Jum', 12)]


def diagram(garis=None, awal0=True, tinggi=190, data=HARI, skala=40, judul='Botol terjual'):
    x0, y0, lebar = 52, tinggi - 36, 40
    o = f'<line x1="{x0 - 8}" y1="{y0}" x2="304" y2="{y0}" stroke="#64748b" stroke-width="2"/><line x1="{x0 - 8}" y1="{y0}" x2="{x0 - 8}" y2="14" stroke="#64748b" stroke-width="2"/>'
    h = y0 - 24
    for v in range(0, skala + 1, 10):
        yy = y0 - v / skala * h
        o += f'<line x1="{x0 - 12}" y1="{yy:.1f}" x2="304" y2="{yy:.1f}" stroke="#e5e7ef" stroke-width="1"/>' + _t(x0 - 18, yy, str(v), 11, False, '#4b5563', 'end')
    for i, (n, v) in enumerate(data):
        x = x0 + 8 + i * 50
        o += f'<rect x="{x}" y="{y0 - v / skala * h:.1f}" width="{lebar}" height="{v / skala * h:.1f}" fill="{BIRU}" stroke="{BIRU_T}" stroke-width="2"/>' + _t(x + lebar / 2, y0 + 16, n, 12, True) + _t(x + lebar / 2, y0 - v / skala * h - 8, str(v), 11.5, True)
    if garis is not None:
        yy = y0 - garis / skala * h
        o += f'<line x1="{x0 - 8}" y1="{yy:.1f}" x2="304" y2="{yy:.1f}" stroke="#d92d20" stroke-width="3" stroke-dasharray="7 5"/>' + _t(300, yy - 9, f'rata-rata {garis}', 12, True, '#b42318', 'end')
    return o


def hero():
    return fig(svg(diagram() + _t(160, 12, 'Botol air mineral terjual di kantin', 12.5, True, '#1f2937'), 190, 'Diagram batang botol terjual Senin 24, Selasa 18, Rabu 30, Kamis 36, Jumat 12'))


def rata_rata():
    return fig(svg(diagram(garis=24) + _t(160, 12, 'Rata-rata = 120 ÷ 5 = 24 botol', 12.5, True, '#1f2937'), 190, 'Diagram batang dengan garis rata-rata 24 botol per hari'))


def sumbu_salah():
    """Dua diagram data sama (140 dan 142) dengan sumbu dari 0 dan sumbu dari 138."""
    o = _t(80, 16, 'Sumbu dari 0', 12, True) + _t(240, 16, 'Sumbu dari 138', 12, True)
    o += f'<rect x="50" y="40" width="30" height="100" fill="{BIRU}"/><rect x="95" y="38" width="30" height="102" fill="{ORANYE}"/>'
    o += f'<rect x="210" y="124" width="30" height="16" fill="{BIRU}"/><rect x="255" y="92" width="30" height="48" fill="{ORANYE}"/>'
    o += _t(65, 156, 'Made', 11, True) + _t(110, 156, 'Wayan', 11, True) + _t(225, 156, 'Made', 11, True) + _t(270, 156, 'Wayan', 11, True)
    o += _t(160, 176, 'Data sama: 140 cm dan 142 cm. Selisihnya hanya 2 cm.', 12, True, '#b42318')
    return fig(svg(o, 192, 'Dua diagram batang tinggi 140 dan 142 cm; yang sumbunya dimulai dari 138 tampak sangat berbeda'))


MATERI = [
R(6, 1, TOPIK,
 ['Membaca diagram batang dan tabel frekuensi', 'Menghitung rata-rata, median, modus, dan jangkauan', 'Menjelaskan pengaruh penambahan data terhadap rata-rata', 'Menilai skala sumbu yang menyesatkan dan memilih skala yang tepat'],
[('Kembali ke kantin||Jawabannya: rata-rata 24 botol',
   p('Jumlah botol lima hari: 24 + 18 + 30 + 36 + 12 = <b>120</b>. Dibagi banyak hari (5): 120 ÷ 5 = <b>24</b> botol per hari.') + rata_rata() +
   p('Rata-rata adalah nilai yang "meratakan" semua batang: yang di atas garis kelebihan, yang di bawah kekurangan.')),
  ('Membaca diagram||Sumbu, kategori, dan selisih',
   p('<b>Sumbu mendatar</b> berisi kategori (hari). <b>Sumbu tegak</b> berisi nilai (botol). Tinggi batang = nilai. Selisih tertinggi-terendah: Kamis 36 − Jumat 12 = <b>24</b>. Rabu + Kamis = 30 + 36 = <b>66</b>.') +
   cb('Diagram batang botol: Senin 24, Selasa 18, Rabu 30, Kamis 36, Jumat 12. Botol terjual pada Rabu dan Kamis seluruhnya ...', ['66', '54', '60', '30'], 0,
      '30 + 36 = 66. Pilihan 54 menjumlah Selasa dan Kamis.')),
  ('Rata-rata||Mean',
   p('<b>Rata-rata = jumlah semua data ÷ banyak data</b>. Nilai 70, 80, 90, 60, 100: jumlah 400, banyak 5, rata-rata <b>80</b>.') +
   fig(__import__('svg').langkah_aljabar([('70 + 80 + 90 + 60 + 100', 'jumlahkan semua data'), ('= 400', 'jumlah'), ('400 ÷ 5 = 80', 'bagi dengan banyak data (5)')], 'Rata-rata lima nilai adalah 80')) +
   cb('Nilai ulangan lima siswa: 70, 80, 90, 60, dan 100. Rata-ratanya adalah ...', ['80', '75', '400', '60'], 0,
      '70 + 80 + 90 + 60 + 100 = 400 dan 400 ÷ 5 = 80. Pilihan 400 hanya jumlahnya.')),
  ('Median||Nilai tengah',
   p('<b>Median</b>: urutkan data dari terkecil, ambil nilai tengah. Banyak data genap: rata-rata dua nilai tengah.') +
   p('Data 60, 70, 70, 80, 90 → median <b>70</b>. Data 9, 2, 6, 4 → urut 2, 4, 6, 9 → median (4 + 6) ÷ 2 = <b>5</b>. <b>Jangan lupa mengurutkan dulu.</b>') +
   cb('Median dari data 9, 2, 6, 4 adalah ...', ['5', '4', '4,25', '8'], 0,
      'Urutkan: 2, 4, 6, 9. Dua nilai tengah 4 dan 6, rata-ratanya 5. Mengambil 2 dan 6 dari urutan asli adalah kesalahan.')),
  ('Modus dan tabel||Paling sering muncul',
   p('<b>Modus</b> = data yang paling sering muncul. Data 7, 8, 6, 8, 9, 8, 7: angka 8 muncul tiga kali, modus <b>8</b>.') +
   tb(['Nilai', '50', '60', '70', '80', '90', '100'], ('Banyak siswa', '3', '5', '9', '7', '4', '2')) +
   p('Tabel frekuensi: siswa bernilai 80 ke atas = 7 + 4 + 2 = <b>13</b> siswa (total 30).') +
   cb('Pada tabel di atas, banyak siswa yang bernilai 80 atau lebih adalah ...', ['13', '11', '6', '30'], 0,
      '80: 7 siswa, 90: 4 siswa, 100: 2 siswa. 7 + 4 + 2 = 13.')),
  ('Jangkauan||Mengukur sebaran',
   p('<b>Jangkauan = nilai terbesar − nilai terkecil</b>. Kelompok A: 70, 75, 80, 85, 90 (rata-rata 80), jangkauan 20. Kelompok B: 40, 75, 80, 85, 120 (rata-rata juga 80), jangkauan 80.') +
   p('Rata-rata sama belum berarti sebaran sama. Jangkauan menunjukkan seberapa lebar data menyebar.') +
   cb('Kelompok B: nilai 40, 75, 80, 85, 120. Jangkauannya adalah ...', ['80', '20', '120', '40'], 0,
      '120 − 40 = 80. Pilihan 120 dan 40 hanya nilai terbesar dan terkecil.')),
  ('Rata-rata berubah||Data baru masuk',
   p('Lima siswa rata-rata 70, jumlahnya 350. Siswa susulan mendapat 100: jumlah menjadi 450, banyak 6, rata-rata baru 450 ÷ 6 = <b>75</b>.') +
   p('Data yang sangat jauh dari yang lain (pencilan) bisa menggeser rata-rata banyak, tetapi median hanya sedikit berubah.') +
   cb('Rata-rata nilai lima siswa 70. Siswa keenam bernilai 100. Rata-rata keenam siswa menjadi ...', ['75', '85', '70', '80'], 0,
      'Jumlah awal 5 × 70 = 350. Setelah ditambah 100 menjadi 450. 450 ÷ 6 = 75.')),
  ('Diagram menyesatkan||Skala sumbu',
   sumbu_salah() +
   p('Sumbu tegak yang <b>tidak dimulai dari 0</b> membuat selisih kecil tampak sangat besar. Jarak antarlabel harus <b>sama</b> dan batang digambar <b>sebanding</b> dengan nilainya.') +
   cb('Diagram: Made = 140 cm, Wayan = 142 cm, sumbu tegak tidak dari 0 sehingga tampak beda jauh. Selisih sebenarnya ...', ['2 cm', '10 cm', '12 cm', '0 cm'], 0,
      '142 − 140 = 2 cm. Tampilan diagram dilebih-lebihkan oleh sumbunya.')),
  ('Memilih skala||Skala yang pas',
   p('Untuk data 8 sampai 45 kg: pilih sumbu <b>0, 10, 20, 30, 40, 50</b>. Skala 0, 100, 200 membuat semua batang tampak sangat pendek; skala yang tidak konsisten (0, 10, 30, 100) tidak boleh dipakai.') +
   fig(svg(diagram(data=[('A', 8), ('B', 21), ('C', 45)], skala=50), 190, 'Diagram batang hasil panen 8, 21, dan 45 kg dengan sumbu 0 sampai 50')) +
   cb('Hasil panen 8 sampai 45 kg. Skala sumbu tegak yang paling sesuai adalah ...', ['0, 10, 20, 30, 40, 50', '0, 100, 200, 300', '0, 5, 20, 50', '40, 45, 50'], 0,
      'Skala berjarak sama dan mencakup seluruh data. Skala 0, 5, 20, 50 jaraknya tidak konsisten.')),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   salah_benar(('Rata-rata 60, 70, 80 = 210 ÷ 4', 'Bagi dengan banyak data (3): 210 ÷ 3 = 70'), ('Median 8, 3, 5, 9, 2 langsung 5 (tanpa urut)', 'Urutkan 2, 3, 5, 8, 9: median 5'),
               ('Rata-rata sama, sebaran pasti sama', 'Cek jangkauan: sebaran bisa beda'), ('Diagram bagus bila warnanya cerah', 'Cek sumbu dan skala dulu')) +
   cb('Rata-rata dari 60, 70, 80 adalah ...', ['70', '52,5', '210', '60'], 0,
      '60 + 70 + 80 = 210 dan 210 ÷ 3 = 70. Pilihan 52,5 membagi dengan 4.')),
],
[],
['<b>Kantin tadi:</b> 24 + 18 + 30 + 36 + 12 = 120, dibagi 5 hari = rata-rata 24 botol.',
 'Rata-rata = jumlah ÷ banyak data. Median = nilai tengah setelah diurutkan. Modus = paling sering muncul. Jangkauan = terbesar − terkecil.',
 'Banyak data genap: median = rata-rata dua nilai tengah.',
 'Data baru mengubah rata-rata lewat jumlah dan banyak data yang baru.',
 'Sumbu tegak diagram harus berjarak sama; sumbu tidak dari 0 dapat menyesatkan.'],
[]),
]
MATERI[0]['hero'] = hero()
MATERI[0]['hook'] = '<span class="hj">Berapa botol terjual per hari, rata-rata?</span>Kantin sekolah menjual botol air mineral lima hari: Senin 24, Selasa 18, Rabu 30, Kamis 36, Jumat 12. Bagaimana mencari rata-ratanya?'
