from h2 import *
from svg import fig, svg, _t
# Matematika 6 · Bangun datar dan bangun ruang (perbandingan sifat). Skill materi-belajar v1, rumpun hitungan (SD).
# Rujukan: kisi-kisi TKA SD Matematika (bilangan: pecahan senilai, membandingkan, operasi pecahan; docs/tka-kemendikdasmen).
# Isi dirumuskan Tim penyusun soal Tera. Angka dicek di docs/materi-tera/soal/mat6_sifat_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 6'; SEMESTER = 1; KURIKULUM = 'Kurikulum Merdeka'
TOPIK = 'Bangun datar dan bangun ruang (perbandingan sifat)'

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


def segiempat():
    """Empat segiempat dengan sisi sama dan sudut siku-siku diperlihatkan: persegi, persegi panjang, belah ketupat, jajar genjang."""
    o = ''
    f = [('persegi', '<rect x="12" y="20" width="56" height="56" fill="%s" stroke="%s" stroke-width="3"/>' % (BIRU, BIRU_T)),
         ('persegi panjang', '<rect x="86" y="30" width="78" height="40" fill="%s" stroke="%s" stroke-width="3"/>' % (HIJAU, HIJAU_T)),
         ('belah ketupat', '<polygon points="214,18 244,48 214,78 184,48" fill="%s" stroke="%s" stroke-width="3"/>' % (ORANYE, ORANYE_T)),
         ('jajar genjang', '<polygon points="256,72 300,72 316,28 272,28" fill="#fbdcdc" stroke="#d9534f" stroke-width="3"/>')]
    for nama, bentuk in f: o += bentuk
    o += _t(40, 96, 'persegi', 11.5, True) + _t(125, 96, 'persegi panjang', 11.5, True) + _t(214, 96, 'belah ketupat', 11.5, True) + _t(286, 96, 'jajar genjang', 11.5, True)
    o += _t(160, 126, 'Sama-sama 4 sisi. Beda: sisi sama? sudut siku-siku?', 12, True, '#b42318')
    return fig(svg(o, 142, 'Persegi, persegi panjang, belah ketupat, dan jajar genjang'))


def hero():
    o = f'<polygon points="60,64 120,18 180,64 120,110" fill="{ORANYE}" stroke="{ORANYE_T}" stroke-width="3"/><rect x="200" y="30" width="80" height="80" fill="{BIRU}" stroke="{BIRU_T}" stroke-width="3"/>'
    o += _t(120, 64, 'sisi sama', 12, True) + _t(240, 70, 'sisi sama', 12, True)
    o += _t(160, 150, 'Keempat sisinya sama panjang.\nApakah pasti persegi?', 14, True, '#b42318')
    return fig(svg(o, 172, 'Belah ketupat dan persegi: keempat sisi sama panjang'))


def jaring():
    o = ''
    for (c, r) in [(1, 0), (0, 1), (1, 1), (2, 1), (1, 2), (1, 3)]:
        o += f'<rect x="{60 + c * 30}" y="{10 + r * 30}" width="30" height="30" fill="{HIJAU}" stroke="{HIJAU_T}" stroke-width="2"/>'
    o += _t(230, 70, '6 persegi\n= kubus', 14, True, '#1f2937')
    return fig(svg(o, 140, 'Jaring-jaring kubus terdiri dari enam persegi'))


def segitiga3():
    o = f'<polygon points="20,80 90,80 55,20" fill="{BIRU}" stroke="{BIRU_T}" stroke-width="3"/><polygon points="120,80 190,80 190,20" fill="{HIJAU}" stroke="{HIJAU_T}" stroke-width="3"/><polygon points="220,80 300,80 262,22" fill="{ORANYE}" stroke="{ORANYE_T}" stroke-width="3"/>'
    o += '<path d="M178 80 v-12 h12" fill="none" stroke="#2e9e5b" stroke-width="2"/>'
    o += _t(55, 100, 'sama sisi', 12, True) + _t(155, 100, 'siku-siku', 12, True) + _t(260, 100, 'sama kaki', 12, True)
    return fig(svg(o, 116, 'Segitiga sama sisi, segitiga siku-siku, dan segitiga sama kaki'))


def ruang():
    o = f'<rect x="14" y="30" width="48" height="48" fill="{BIRU}" stroke="{BIRU_T}" stroke-width="3"/><polygon points="14,30 30,16 78,16 62,30" fill="#c7d8fb" stroke="{BIRU_T}" stroke-width="3"/><polygon points="62,30 78,16 78,64 62,78" fill="#b3c9f5" stroke="{BIRU_T}" stroke-width="3"/>'
    o += f'<ellipse cx="130" cy="30" rx="26" ry="9" fill="{HIJAU}" stroke="{HIJAU_T}" stroke-width="3"/><rect x="104" y="30" width="52" height="46" fill="{HIJAU}" stroke="none"/><line x1="104" y1="30" x2="104" y2="76" stroke="{HIJAU_T}" stroke-width="3"/><line x1="156" y1="30" x2="156" y2="76" stroke="{HIJAU_T}" stroke-width="3"/><ellipse cx="130" cy="76" rx="26" ry="9" fill="{HIJAU}" stroke="{HIJAU_T}" stroke-width="3"/>'
    o += f'<polygon points="210,14 184,76 236,76" fill="{ORANYE}" stroke="{ORANYE_T}" stroke-width="3"/><ellipse cx="210" cy="76" rx="26" ry="8" fill="{ORANYE}" stroke="{ORANYE_T}" stroke-width="3"/>'
    o += f'<circle cx="282" cy="48" r="32" fill="#fbdcdc" stroke="#d9534f" stroke-width="3"/>'
    o += _t(46, 100, 'kubus', 12, True) + _t(130, 100, 'tabung', 12, True) + _t(210, 100, 'kerucut', 12, True) + _t(282, 100, 'bola', 12, True)
    return fig(svg(o, 116, 'Kubus, tabung, kerucut, dan bola'))


MATERI = [
R(6, 1, TOPIK,
 ['Membandingkan sifat persegi, persegi panjang, belah ketupat, jajar genjang, dan trapesium', 'Mengenali segitiga berdasarkan sisi dan sudut', 'Menyebut sisi, rusuk, dan titik sudut bangun ruang', 'Mengenali bangun ruang dari benda sehari-hari dan jaring-jaringnya'],
[('Kembali ke sisi sama||Jawabannya: belum tentu persegi',
   segiempat() +
   p('Keempat sisi sama panjang berlaku untuk <b>persegi</b> dan <b>belah ketupat</b>. Yang membedakan: persegi punya <b>4 sudut siku-siku</b>, belah ketupat tidak. Jadi harus dicek <b>sudutnya</b>.')),
  ('Segiempat||Tabel sifat segiempat',
   segiempat() +
   tb(['Bangun', 'Sisi', 'Sudut'], ('Persegi', '4 sisi sama, sisi berhadapan sejajar', '4 sudut siku-siku'), ('Persegi panjang', 'sisi berhadapan sama dan sejajar', '4 sudut siku-siku'),
      ('Belah ketupat', '4 sisi sama, berhadapan sejajar', 'sudut berhadapan sama, tidak siku-siku'), ('Jajar genjang', 'sisi berhadapan sama dan sejajar', 'sudut berhadapan sama'), ('Trapesium', 'tepat 1 pasang sisi sejajar', '—')) +
   cb('Bangun datar: 4 sisi sama panjang dan tidak ada sudut siku-siku. Bangun itu adalah ...', ['belah ketupat', 'persegi', 'persegi panjang', 'trapesium'], 0,
      'Empat sisi sama menunjuk persegi atau belah ketupat. Karena tidak siku-siku, jawabannya belah ketupat.')),
  ('Segiempat||Hubungan antarbangun',
   p('Persegi adalah <b>kasus khusus</b>: ia persegi panjang (sudutnya siku-siku) dan juga belah ketupat (sisinya sama). Sebaliknya <b>tidak berlaku</b>: persegi panjang belum tentu persegi.') +
   cb('Pernyataan yang benar adalah ...', ['Setiap persegi adalah persegi panjang', 'Setiap persegi panjang adalah persegi', 'Setiap jajar genjang adalah belah ketupat', 'Setiap trapesium adalah jajar genjang'], 0,
      'Persegi memenuhi semua sifat persegi panjang, jadi persegi adalah persegi panjang khusus. Pernyataan lain membalik arah hubungannya.')),
  ('Segitiga||Dikenali dari sisi dan sudut',
   segitiga3() +
   p('Berdasarkan sisi: <b>sama sisi</b> (3 sisi sama), <b>sama kaki</b> (2 sisi sama), sembarang. Berdasarkan sudut: <b>siku-siku</b> (satu sudut 90°), lancip, tumpul. Jumlah sudut selalu 180°.') +
   p('Segitiga tetap segitiga walau diputar atau dibalik. Segitiga tumpul masih bisa sama kaki.') +
   cb('Atap rumah berbentuk segitiga dengan tiga sisi sama panjang disebut segitiga ...', ['sama sisi', 'sama kaki', 'siku-siku', 'tumpul'], 0,
      'Tiga sisi sama panjang berarti segitiga sama sisi. Sama kaki hanya mensyaratkan dua sisi sama.')),
  ('Bangun ruang||Sisi, rusuk, titik sudut',
   ruang() +
   tb(['Bangun', 'Sisi', 'Rusuk', 'Titik sudut'], ('Kubus / balok', '6', '12', '8'), ('Prisma segitiga', '5', '9', '6'), ('Prisma segi enam', '8', '18', '12'), ('Limas segiempat', '5', '8', '5'), ('Bola', '1 (lengkung)', '0', '0')) +
   p('Prisma segi-n: sisi n + 2, rusuk 3n, titik sudut 2n. Limas segi-n: sisi n + 1, rusuk 2n, titik sudut n + 1.') +
   cb('Wadah perhiasan berbentuk prisma beralas segi enam beraturan. Banyak rusuknya adalah ...', ['18', '24', '15', '12'], 0,
      'Prisma segi-6: dua alas masing-masing 6 rusuk (12) ditambah 6 rusuk tegak = 18.')),
  ('Bangun ruang||Benda sehari-hari',
   ruang() +
   p('Kaleng susu = <b>tabung</b>. Topi ulang tahun = <b>kerucut</b>. Bola sepak = <b>bola</b>. Dadu = <b>kubus</b>. Kardus sepatu = <b>balok</b>. Bangun ruang bersisi lengkung: tabung, kerucut, bola.') +
   p('Ciri dari pandangan: dari atas lingkaran dan dari samping persegi panjang → <b>tabung</b>. Dari atas dan samping sama-sama persegi → <b>kubus</b>.') +
   cb('Benda dilihat dari atas lingkaran, dari samping persegi panjang. Benda itu ...', ['tabung', 'kerucut', 'bola', 'kubus'], 0,
      'Alas lingkaran dengan sisi samping persegi panjang adalah ciri tabung. Kerucut dari samping tampak segitiga, bola selalu lingkaran.')),
  ('Bangun ruang||Kubus dan balok',
   jaring() +
   p('Kubus: 6 sisi persegi sama besar. Balok: 6 sisi persegi panjang (sisi berhadapan sama; kadang ada sepasang persegi). Kubus adalah balok khusus; balok belum tentu kubus.') +
   cb('Ciri yang membedakan balok dari kubus adalah ...', ['sisi balok boleh persegi panjang yang tidak sama besar', 'balok punya 8 rusuk', 'balok punya 4 sisi', 'balok tidak punya titik sudut'], 0,
      'Kubus semua sisinya persegi sama besar; balok sisinya persegi panjang yang pasangan berhadapannya sama.')),
  ('Jaring-jaring||Dibuka dari bangun ruang',
   jaring() +
   p('Kubus = <b>6 persegi</b>. Tabung = <b>2 lingkaran + 1 persegi panjang</b>. Limas segiempat = <b>1 persegi + 4 segitiga</b>.') +
   cb('Jaring-jaring: 1 persegi dan 4 segitiga sama besar. Bangun ruangnya adalah ...', ['limas segiempat', 'kubus', 'balok', 'prisma segitiga'], 0,
      'Satu persegi menjadi alas, empat segitiga menjadi sisi tegak yang bertemu di puncak: limas segiempat.')),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   salah_benar(('4 sisi sama panjang pasti persegi', 'Cek sudut: tidak siku-siku berarti belah ketupat'), ('Segitiga terbalik bukan segitiga', 'Diputar atau dibalik tetap segitiga'),
               ('Bola punya 1 titik sudut', 'Bola: 1 sisi lengkung, 0 rusuk, 0 titik sudut'), ('Kubus bukan balok', 'Kubus balok khusus (semua sisi persegi)')) +
   cb('Banyak sisi, rusuk, dan titik sudut sebuah kubus berturut-turut adalah ...', ['6, 12, 8', '8, 12, 6', '6, 8, 12', '12, 6, 8'], 0,
      'Kubus: 6 sisi, 12 rusuk, 8 titik sudut. Urutan lain menukar bilangannya.')),
],
[],
['<b>Sisi sama tadi:</b> belum tentu persegi; cek sudutnya: tidak siku-siku berarti belah ketupat.',
 'Persegi = persegi panjang khusus = belah ketupat khusus; kebalikannya tidak berlaku.',
 'Segitiga dikenali dari sisi (sama sisi, sama kaki) dan sudut (siku-siku, lancip, tumpul); jumlah sudut 180°.',
 'Kubus/balok: 6 sisi, 12 rusuk, 8 titik sudut. Prisma segi-n: n+2, 3n, 2n. Limas segi-n: n+1, 2n, n+1.',
 'Tabung, kerucut, bola bersisi lengkung; jaring-jaring kubus 6 persegi, tabung 2 lingkaran + persegi panjang, limas segiempat 1 persegi + 4 segitiga.'],
[]),
]
MATERI[0]['hero'] = hero()
MATERI[0]['hook'] = '<span class="hj">Keempat sisinya sama panjang. Pasti persegi?</span>Dedi mengukur sebuah bangun datar dan mendapati keempat sisinya sama panjang. Ia langsung menyebutnya persegi. Benarkah?'
