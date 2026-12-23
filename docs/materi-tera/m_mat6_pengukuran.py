from h2 import *
from svg import fig, svg, _t
# Matematika 6 · Pengukuran (waktu, satuan, luas, volume, sudut). Skill materi-belajar v1, rumpun hitungan (SD).
# Rujukan: kisi-kisi TKA SD Matematika (bilangan: pecahan senilai, membandingkan, operasi pecahan; docs/tka-kemendikdasmen).
# Isi dirumuskan Tim penyusun soal Tera. Angka dicek di docs/materi-tera/soal/mat6_pengukuran_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 6'; SEMESTER = 1; KURIKULUM = 'TKA'
TOPIK = 'Pengukuran'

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


def jam(y, a, b, ket_a, ket_b, tengah):
    """Garis waktu dari a ke b (menit sejak 0)."""
    o = f'<line x1="30" y1="{y}" x2="290" y2="{y}" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>'
    for x, t, k in [(40, a, ket_a), (270, b, ket_b)]:
        o += f'<circle cx="{x}" cy="{y}" r="8" fill="{BIRU_T}"/>' + _t(x, y - 22, t, 15, True) + _t(x, y + 24, k, 12, False, '#4b5563')
    o += _t(155, y - 14, tengah, 13, True, '#b42318')
    return o


def hero():
    o = jam(60, '08.45', '12.10', 'berangkat', 'tiba', 'berapa lama?')
    o += _t(160, 118, 'Menit berbasis 60, bukan 100.\nHitunglah per tahap.', 14, True, '#b42318')
    return fig(svg(o, 150, 'Kereta berangkat pukul 08.45 dan tiba pukul 12.10: berapa lama perjalanannya'))


def durasi_langkah():
    o = jam(40, '08.45', '12.10', '', '', '') + _t(95, 92, '+15 mnt', 13, True, '#2e9e5b') + _t(190, 92, '+3 jam', 13, True, '#2e9e5b') + _t(255, 92, '+10 mnt', 13, True, '#2e9e5b')
    o += _t(160, 124, '08.45 → 09.00 → 12.00 → 12.10', 13, False, '#4b5563') + _t(160, 150, '15 mnt + 3 jam + 10 mnt\n= 3 jam 25 menit', 13, True, '#b42318')
    return fig(svg(o, 176, 'Dari 08.45 ke 09.00 lima belas menit, ke 12.00 tiga jam, ke 12.10 sepuluh menit: total 3 jam 25 menit'))


def tangga_satuan():
    o = ''
    for k, (a, b, c) in enumerate([('km', '× 1.000', 'm'), ('m', '× 100', 'cm'), ('kg', '× 1.000', 'g'), ('liter', '× 1.000', 'mL')]):
        y = 14 + k * 40
        o += f'<rect x="20" y="{y}" width="80" height="30" rx="8" fill="{BIRU}"/>' + _t(60, y + 15, a, 15, True) + _t(160, y + 15, b + ' →', 14, True, '#b42318') + f'<rect x="220" y="{y}" width="80" height="30" rx="8" fill="{HIJAU}"/>' + _t(260, y + 15, c, 15, True)
    o += _t(160, 182, 'Ke satuan kecil: kali. Ke satuan besar: bagi.', 13, True, '#4b5563')
    return fig(svg(o, 196, 'Konversi satuan: kilometer ke meter dikali 1000, meter ke sentimeter dikali 100, kilogram ke gram dikali 1000, liter ke mililiter dikali 1000'))


def rumah():
    """Persegi panjang 10 x 6 dengan atap segitiga alas 10, sisi miring 7."""
    o = f'<rect x="60" y="80" width="200" height="90" fill="{BIRU}" stroke="{BIRU_T}" stroke-width="3"/>'
    o += f'<polygon points="60,80 260,80 160,20" fill="{ORANYE}" stroke="{ORANYE_T}" stroke-width="3"/>'
    o += f'<line x1="60" y1="80" x2="260" y2="80" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>'
    o += _t(160, 125, 'persegi panjang\n10 × 6', 13, True) + _t(160, 62, 'segitiga', 13, True) + _t(160, 188, '10', 13, True) + _t(40, 125, '6', 13, True) + _t(98, 40, '7', 13, True) + _t(228, 40, '7', 13, True)
    o += _t(160, 206, 'Garis putus-putus menyatu,\ntidak ikut keliling', 12, False, '#b42318')
    return fig(svg(o, 232, 'Bangun rumah: persegi panjang 10 kali 6 dengan atap segitiga alas 10 dan sisi miring 7'))


def kubus_tumpuk():
    o = ''
    for k in range(2):
        y = 70 - k * 54
        o += f'<rect x="100" y="{y}" width="64" height="54" fill="{BIRU if k == 0 else HIJAU}" stroke="{BIRU_T}" stroke-width="3"/>'
    o += _t(132, 97, '4 cm', 13, True) + _t(132, 43, '4 cm', 13, True)
    o += _t(250, 70, 'Bidang yang\nmenempel (4 × 4)\ntidak ikut luas\npermukaan', 13, True, '#b42318')
    return fig(svg(o, 150, 'Dua kubus rusuk 4 cm ditumpuk; bidang yang menempel tidak ikut luas permukaan'))


def segitiga_sudut():
    o = f'<polygon points="40,150 250,150 120,30" fill="{BIRU}" stroke="{BIRU_T}" stroke-width="3"/>'
    o += _t(80, 138, '45°', 14, True) + _t(215, 138, '55°', 14, True) + _t(120, 70, '? = 80°', 14, True, '#b42318')
    o += _t(160, 176, '45° + 55° + ? = 180°', 13, True, '#4b5563')
    return fig(svg(o, 190, 'Segitiga dengan sudut 45 derajat dan 55 derajat; sudut ketiga 80 derajat'))


MATERI = [
R(6, 1, TOPIK,
 ['Menghitung durasi dan waktu selesai (menit berbasis 60)', 'Mengubah dan membandingkan satuan panjang, berat, dan volume', 'Menghitung keliling dan luas bangun gabungan',
  'Mencari panjang dari luas', 'Menghitung luas permukaan dan volume kubus dan balok', 'Menentukan besar sudut dari jumlah sudut segitiga dan jarum jam'],
[('Kembali ke kereta||Jawabannya: 3 jam 25 menit',
   p('Kereta berangkat <b>08.45</b> dan tiba <b>12.10</b>. Jangan kurangkan "12,10 − 8,45" seperti bilangan biasa: menit berbasis <b>60</b>. Hitunglah bertahap sampai jam bulat.') +
   durasi_langkah() +
   p('08.45 → 09.00 = 15 menit. 09.00 → 12.00 = 3 jam. 12.00 → 12.10 = 10 menit. Total <b>3 jam 25 menit</b>.')),
  ('Waktu||Menghitung durasi',
   p('Cara lain: "pinjam" 1 jam = 60 menit. 12.10 − 08.45: menit 10 kurang dari 45, jadi pinjam 1 jam. 11 jam 70 menit − 8 jam 45 menit = 3 jam 25 menit.') +
   fig(__import__('svg').langkah_aljabar([('16.05 − 13.40', 'rapat dimulai 13.40, selesai 16.05'), ('15 jam 65 mnt − 13 jam 40 mnt', 'pinjam 1 jam = 60 menit'), ('= 2 jam 25 menit', 'durasi rapat')], 'Menghitung durasi 13.40 sampai 16.05')) +
   cb('Rapat dimulai pukul 13.40 dan selesai pukul 16.05. Lama rapat adalah ...', ['2 jam 25 menit', '2 jam 35 menit', '3 jam 35 menit', '2 jam 65 menit'], 0,
      '13.40 → 14.00 = 20 menit, 14.00 → 16.00 = 2 jam, 16.00 → 16.05 = 5 menit. Total 2 jam 25 menit.')),
  ('Waktu||Waktu selesai dan lewat tengah malam',
   p('Waktu selesai = waktu mulai + durasi. 19.20 + 1 jam 55 menit: 19.20 + 1 jam = 20.20, lalu + 55 menit = 21.15 (20.20 + 40 menit = 21.00, tambah 15 menit lagi).') +
   p('Melewati tengah malam: hitung sampai 24.00 dahulu, lalu lanjut. 22.30 → 05.15: 1 jam 30 menit sampai 24.00, ditambah 5 jam 15 menit = <b>6 jam 45 menit</b>.') +
   cb('Sebuah film dimulai pukul 19.20 dan berdurasi 1 jam 55 menit. Film itu selesai pukul ...', ['21.15', '21.75', '20.75', '21.05'], 0,
      '19.20 + 1 jam = 20.20. 20.20 + 55 menit = 21.15. Jawaban 21.75 salah karena menit tidak boleh melebihi 59.')),
  ('Satuan baku||Tangga satuan',
   tangga_satuan() +
   p('Dari satuan <b>besar ke kecil</b>: kali. Dari satuan <b>kecil ke besar</b>: bagi. Menggeser koma juga bisa: 250 cm = 2,5 m (geser dua tempat).') +
   cb('Tali sepanjang 250 sentimeter jika ditulis dalam meter adalah ...', ['2,5 meter', '25 meter', '0,25 meter', '25.000 meter'], 0,
      '1 meter = 100 sentimeter, jadi 250 cm : 100 = 2,5 m. Satuan kecil ke besar dibagi.')),
  ('Satuan baku||Membandingkan dan menjumlah',
   p('Samakan satuan dulu, baru bandingkan atau jumlahkan. 3 kg dan 2.500 g: 3 kg = 3.000 g, jadi 3 kg lebih berat.') +
   p('Contoh: 1,5 kg gula + 800 g tepung = 1.500 g + 800 g = <b>2.300 g</b>. Truk 3 ton dibongkar 500 kg: 3 ton = 3.000 kg, sisa <b>2.500 kg</b>.') +
   cb('Rani membeli 1,5 kg gula dan 800 g tepung. Total belanjaannya dalam gram adalah ...', ['2.300', '2.300 kg', '830', '1.580'], 0,
      '1,5 kg = 1.500 g. 1.500 + 800 = 2.300 g. Pilihan 830 dan 1.580 menjumlah angka tanpa menyamakan satuan.')),
  ('Bangun gabungan||Luas bangun gabungan',
   rumah() +
   p('Bagi bangun menjadi bangun yang rumusnya kamu kenal, hitung luas masing-masing, lalu jumlahkan. Rumah: persegi panjang 10 × 6 = 60, segitiga ½ × 10 × tinggi.') +
   p('Taman: persegi panjang 12 × 6 = 72 m² ditambah segitiga alas 6, tinggi 4: ½ × 6 × 4 = 12 m². Total <b>84 m²</b>.') +
   cb('Taman: persegi panjang 12 m × 6 m digabung segitiga (alas 6 m, tinggi 4 m) pada sisi lebarnya. Luas totalnya adalah ...', ['84 m²', '72 m²', '96 m²', '90 m²'], 0,
      '12 × 6 = 72 dan ½ × 6 × 4 = 12. Totalnya 84 m². Pilihan 72 melupakan segitiga.')),
  ('Bangun gabungan||Keliling bangun gabungan',
   p('Keliling = panjang <b>garis luar</b>. Sisi yang menyatu (garis putus-putus pada gambar rumah) <b>tidak dihitung</b>.') +
   fig(__import__('svg').langkah_aljabar([('10 + 6 + 6 + 7 + 7', 'alas, dua sisi tegak, dua sisi atap'), ('= 36 cm', 'sisi 10 cm yang menyatu tidak dihitung')], 'Keliling rumah 36 cm')) +
   p('Taman huruf L dari persegi panjang 10 × 8 dikurangi pojok 4 × 3: keliling tetap seperti persegi panjang besar, 2 × (10 + 8) = <b>36 m</b>.') +
   cb('Taman: persegi panjang 9 m × 4 m ditempeli persegi sisi 4 m pada sisi 4 m. Pagar di seluruh sisi luar sepanjang ...', ['34 m', '42 m', '26 m', '50 m'], 0,
      'Hasilnya persegi panjang 13 × 4. Keliling = 2 × (13 + 4) = 34 m. Pilihan 42 menghitung sisi yang menyatu dua kali.')),
  ('Dari luas ke panjang||Mencari panjang dari luas',
   p('Persegi panjang: <b>lebar = luas ÷ panjang</b>. Segitiga: <b>tinggi = 2 × luas ÷ alas</b>, karena luasnya ½ × alas × tinggi.') +
   fig(__import__('svg').langkah_aljabar([('Luas segitiga 90 cm², alas 15 cm', 'cari tinggi'), ('tinggi = 2 × 90 ÷ 15', 'kali 2 dulu, lalu bagi alas'), ('= 12 cm', 'tinggi segitiga')], 'Mencari tinggi segitiga dari luas')) +
   cb('Luas segitiga 90 cm² dan alasnya 15 cm. Tingginya adalah ...', ['12 cm', '6 cm', '24 cm', '3 cm'], 0,
      'Tinggi = 2 × 90 ÷ 15 = 180 ÷ 15 = 12 cm. Pilihan 6 muncul bila luas dibagi alas tanpa dikali 2.')),
  ('Bangun ruang||Volume dan luas permukaan',
   p('Kubus rusuk s: volume <b>s × s × s</b>, luas permukaan <b>6 × s × s</b>. Balok p × l × t: volume <b>p × l × t</b>, luas permukaan <b>2 × (pl + pt + lt)</b>.') +
   fig(__import__('svg').langkah_aljabar([('Balok 8 × 6 × 3 cm', 'luas permukaan'), ('2 × (8·6 + 8·3 + 6·3)', 'pasangan sisi: pl, pt, lt'), ('= 2 × (48 + 24 + 18) = 180 cm²', 'jumlahkan, lalu kali 2')], 'Luas permukaan balok 8 kali 6 kali 3')) +
   cb('Balok panjang 8 cm, lebar 6 cm, tinggi 3 cm. Luas permukaannya adalah ...', ['180 cm²', '144 cm³', '90 cm²', '98 cm²'], 0,
      '2 × (48 + 24 + 18) = 180 cm². Pilihan 144 adalah volume (8 × 6 × 3) dan satuannya juga berbeda (cm³).')),
  ('Bangun ruang||Dua bangun ditumpuk',
   kubus_tumpuk() +
   p('Dua kubus rusuk 4 cm ditumpuk: tiap kubus 6 × 16 = 96 cm². Bidang yang menempel 4 × 4 = 16 cm² hilang dua kali (satu dari tiap kubus): 2 × 96 − 2 × 16 = <b>160 cm²</b>.') +
   cb('Dua kubus identik rusuk 4 cm ditumpuk. Luas permukaan bangun gabungan adalah ...', ['160 cm²', '192 cm²', '128 cm²', '176 cm²'], 0,
      '2 × 96 = 192 dikurangi dua bidang menempel (2 × 16 = 32) = 160 cm². 192 lupa mengurangi bidang yang menempel.')),
  ('Sudut||Jumlah sudut dan jarum jam',
   segitiga_sudut() +
   p('Jumlah sudut dalam segitiga <b>180°</b>. Sudut ketiga = 180° − 45° − 55° = <b>80°</b>. Jam: satu jam = 30° (360° ÷ 12). Pukul 04.00: jarum jam dan menit berselisih 4 angka = <b>120°</b>.') +
   cb('Pada pukul 04.00 tepat, sudut antara jarum pendek dan jarum panjang adalah ...', ['120°', '90°', '60°', '150°'], 0,
      'Jarum panjang di angka 12, jarum pendek di angka 4. Selisih 4 angka × 30° = 120°.')),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   salah_benar(('08.45 → 12.10: 12,10 − 8,45 = 3,65 jam', 'Hitung bertahap: 15 menit + 3 jam + 10 menit = 3 jam 25 menit'),
               ('Keliling rumah: 10 + 10 + 6 + 6 + 7 + 7 (sisi menyatu dihitung)', 'Sisi yang menyatu tidak dihitung: 36 cm'),
               ('Volume balok 8 × 6 × 3 = 144 cm²', 'Volume = 144 cm³ (satuan kubik), luas = cm²'),
               ('Tinggi segitiga = luas ÷ alas', 'Tinggi = 2 × luas ÷ alas')) +
   cb('Hasil volume balok 8 × 6 × 3 yang ditulis dengan satuan yang benar adalah ...', ['144 cm³', '144 cm²', '17 cm³', '144 cm'], 0,
      'Volume memakai satuan kubik: 8 × 6 × 3 = 144 cm³. Satuan cm² untuk luas, cm untuk panjang.')),
],
[],
['<b>Kereta tadi:</b> 08.45 ke 12.10 = 15 menit + 3 jam + 10 menit = 3 jam 25 menit (menit berbasis 60).',
 'Durasi: hitung bertahap sampai jam bulat atau pinjam 60 menit; lewat tengah malam: hitung sampai 24.00 dahulu.',
 'Konversi: satuan besar ke kecil dikali, kecil ke besar dibagi; samakan satuan sebelum membandingkan atau menjumlah.',
 'Bangun gabungan: luas = jumlah luas bagian; keliling = garis luar (sisi yang menyatu tidak dihitung).',
 'Mencari panjang dari luas: lebar = luas ÷ panjang; tinggi segitiga = 2 × luas ÷ alas.',
 'Kubus: V = s³, LP = 6s². Balok: V = p·l·t, LP = 2(pl + pt + lt). Dua bangun ditumpuk: kurangi bidang yang menempel.',
 'Jumlah sudut segitiga 180°; satu jam pada jam dinding = 30°.'],
[]),
]
MATERI[0]['hero'] = hero()
MATERI[0]['hook'] = '<span class="hj">Kereta berangkat 08.45, tiba 12.10. Berapa lama di jalan?</span>Jam dan menit bukan bilangan biasa: satu jam isinya 60 menit. Bagaimana menghitung lama perjalanannya dengan benar?'
