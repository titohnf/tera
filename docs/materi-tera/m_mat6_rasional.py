from h2 import *
from svg import fig, svg, _t
# Matematika 6 · Bilangan Rasional (pecahan, desimal, persen). Skill materi-belajar v1, rumpun hitungan (SD).
# Rujukan: kisi-kisi TKA SD Matematika (bilangan: pecahan senilai, membandingkan, operasi pecahan; docs/tka-kemendikdasmen).
# Isi dirumuskan Tim penyusun soal Tera. Angka dicek di docs/materi-tera/soal/mat6_rasional_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 6'; SEMESTER = 1; KURIKULUM = 'Kurikulum Merdeka'
TOPIK = 'Bilangan Rasional'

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


def hero():
    o = bar(40, 20, 5, 'Toko A: diskon 25%', ORANYE, ORANYE_T) + bar(112, 10, 3, 'Toko B: diskon 3/10', HIJAU, HIJAU_T)
    o += _t(160, 170, 'Barang sama. Diskon mana\nyang lebih besar?', 14, True, '#b42318')
    return fig(svg(o, 196, 'Dua batang sama panjang: diskon 25% di Toko A, diskon 3/10 di Toko B'))


def tiga():
    o = ''
    for k, (a, b, c) in enumerate([('1/2', '0,5', '50%'), ('1/4', '0,25', '25%'), ('3/4', '0,75', '75%'), ('1/5', '0,2', '20%')]):
        y = 18 + k * 36
        for j, (t, wr) in enumerate([(a, BIRU), (b, ORANYE), (c, HIJAU)]):
            o += f'<rect x="{20 + j * 94}" y="{y}" width="86" height="28" rx="8" fill="{wr}"/>' + _t(63 + j * 94, y + 14, t, 15, True)
    o += _t(160, 170, 'Pecahan = desimal = persen', 13, True, '#4b5563')
    return fig(svg(o, 184, 'Empat bilangan ditulis dalam tiga bentuk: satu per dua, nol koma lima, lima puluh persen, dan seterusnya'))


def urut():
    o = ''
    for k, (t, v) in enumerate([('1/4', .25), ('28%', .28), ('0,3', .3)]):
        o += _t(40, 30 + k * 36, t, 14, True, '#1f2937', 'start') + f'<rect x="90" y="{16 + k * 36}" width="{v * 600:.0f}" height="24" rx="6" fill="{[BIRU, ORANYE, HIJAU][k]}"/>' + _t(90 + v * 600 + 8, 29 + k * 36, f'{str(v).replace(".", ",")}', 13, False, '#4b5563', 'start')
    o += _t(160, 130, 'Semua diubah ke desimal,\nbaru dibandingkan', 13, True, '#b42318')
    return fig(svg(o, 150, 'Batang 0,25 lebih pendek dari 0,28 dan 0,3'))


MATERI = [
R(6, 1, TOPIK,
 ['Mengubah pecahan, desimal, dan persen ke bentuk lain', 'Membandingkan dan mengurutkan bilangan dalam bentuk berbeda', 'Menghitung persen dari suatu bilangan', 'Menghitung dengan bentuk campuran pecahan, desimal, dan persen'],
[('Kembali ke diskon||Jawabannya: Toko B',
   p('Bentuknya beda (persen dan pecahan), jadi samakan dulu. Ubah <b>3/10</b> menjadi persen: 3/10 = 30/100 = <b>30%</b>.') +
   fig(svg(bar(40, 20, 5, '25%', ORANYE, ORANYE_T) + bar(100, 20, 6, '30% (3/10)', HIJAU, HIJAU_T), 126, 'Batang 30% lebih panjang daripada batang 25%')) +
   p('30% lebih besar dari 25%, jadi <b>diskon Toko B lebih besar</b>. Kuncinya: <b>ubah ke bentuk yang sama</b> sebelum membandingkan.')),
  ('Tiga bentuk, satu bilangan||Pecahan, desimal, dan persen',
   tiga() +
   p('Pecahan, desimal, dan persen adalah tiga cara menulis bilangan yang <b>sama</b>. Persen berarti <b>per seratus</b>: 25% = 25/100 = 0,25.') +
   cb('Bentuk persen dari 2/5 adalah ...', ['40%', '25%', '20%', '52%'], 0,
      '2/5 = 4/10 = 40/100 = 40%. Pilihan 25% dan 20% hanya memakai salah satu angka pecahan; 52% membalik angkanya.')),
  ('Mengubah bentuk||Pecahan menjadi desimal',
   p('Cara 1: jadikan penyebutnya <b>10, 100, atau 1.000</b>. 3/4 = 75/100 = <b>0,75</b>.') +
   p('Cara 2: <b>bagi</b> pembilang dengan penyebut. 3 ÷ 4 = 0,75. Pecahan 3/8: 3 ÷ 8 = 0,375.') +
   fig(__import__('svg').langkah_aljabar([('3/4', 'pecahan'), ('3 ÷ 4', 'bagi pembilang dengan penyebut'), ('= 0,75', 'desimal')], 'Mengubah 3/4 menjadi 0,75')) +
   cb('Bentuk desimal dari 3/4 adalah ...', ['0,75', '3,4', '0,25', '0,34'], 0,
      '3 ÷ 4 = 0,75. Pilihan 3,4 dan 0,34 hanya menuliskan kedua angka berdampingan, bukan membagi.')),
  ('Mengubah bentuk||Desimal menjadi pecahan',
   p('Baca desimalnya sebagai pecahan berpenyebut 10, 100, atau 1.000, lalu sederhanakan.') +
   fig(__import__('svg').langkah_aljabar([('0,35', 'dua angka di belakang koma'), ('35/100', 'penyebut 100'), ('= 7/20', 'sederhanakan dengan FPB 5')], 'Mengubah 0,35 menjadi pecahan 7/20')) +
   cb('Bentuk pecahan paling sederhana dari 0,35 adalah ...', ['7/20', '35/10', '3/5', '1/35'], 0,
      '0,35 = 35/100. FPB 35 dan 100 adalah 5, jadi 35/100 = 7/20. Pilihan 35/10 salah penyebut.')),
  ('Mengubah bentuk||Persen menjadi desimal',
   p('Persen = per seratus, jadi <b>geser koma dua tempat ke kiri</b>. 35% = 0,35. 5% = <b>0,05</b> (bukan 0,5). 120% = 1,2.') +
   fig(__import__('svg').langkah_aljabar([('5%', 'persen'), ('5 ÷ 100', 'per seratus'), ('= 0,05', 'geser koma dua tempat')], 'Mengubah 5 persen menjadi 0,05')) +
   kotak('5% ≠ 0,5. Geser dua tempat, jadi 5% = 0,05; sedangkan 0,5 sama dengan 50%.') +
   cb('8% jika ditulis sebagai desimal adalah ...', ['0,08', '0,8', '8', '80'], 0,
      '8% = 8/100 = 0,08. Pilihan 0,8 hanya menggeser koma satu tempat; itu nilai 80%.')),
  ('Mengubah bentuk||Persen menjadi pecahan',
   p('Tulis di atas 100, lalu sederhanakan. 45% = 45/100 = <b>9/20</b> (dibagi 5).') +
   fig(__import__('svg').langkah_aljabar([('45%', 'per seratus'), ('45/100', 'tulis sebagai pecahan'), ('= 9/20', 'FPB 5')], 'Mengubah 45 persen menjadi pecahan 9/20')) +
   cb('Bentuk pecahan paling sederhana dari 45% adalah ...', ['9/20', '4/5', '1/45', '45/10'], 0,
      '45% = 45/100 dan FPB 45 dan 100 adalah 5, jadi 45/100 = 9/20.')),
  ('Membandingkan||Mengurutkan bentuk yang berbeda',
   urut() +
   p('Untuk membandingkan atau mengurutkan bentuk berbeda: ubah semuanya ke <b>satu bentuk</b> (paling mudah desimal). 1/4 = 0,25; 28% = 0,28; 0,3 tetap. Urutan dari terkecil: <b>1/4, 28%, 0,3</b>.') +
   cb('Urutan dari yang terkecil: 0,3; 1/4; 28% adalah ...', ['1/4, 28%, 0,3', '1/4, 0,3, 28%', '28%, 1/4, 0,3', '0,3, 28%, 1/4'], 0,
      'Ubah ke desimal: 0,3; 0,25; 0,28. Urutan 0,25 < 0,28 < 0,3, yaitu 1/4, 28%, 0,3.')),
  ('Membandingkan||Membandingkan desimal dan pecahan',
   p('Bandingkan desimal <b>tempat demi tempat</b> dari kiri, dan tambahkan nol agar panjangnya sama: 0,7 = 0,70 sehingga lebih besar dari 0,65. Banyaknya angka di belakang koma tidak menentukan besarnya.') +
   fig(__import__('svg').langkah_aljabar([('0,4 dan 3/8', 'bandingkan'), ('0,400 dan 0,375', 'samakan banyak angka'), ('0,4 lebih besar', '400 > 375')], 'Membandingkan 0,4 dan 3/8')) +
   p('Contoh: 0,4 dan 3/8. 3/8 = 0,375. 0,400 > 0,375, jadi <b>0,4 lebih besar</b>.') +
   cb('Manakah yang lebih besar, 0,4 atau 3/8?', ['0,4', '3/8', 'Keduanya sama besar', 'Tidak bisa dibandingkan'], 0,
      '3/8 = 3 ÷ 8 = 0,375. Karena 0,400 > 0,375, bilangan 0,4 lebih besar.')),
  ('Menghitung||Operasi campuran bentuk',
   p('Soal bisa memuat desimal, pecahan, dan persen sekaligus. Ubah semuanya ke satu bentuk dulu, lalu hitung.') +
   fig(__import__('svg').langkah_aljabar([('0,2 + 1/4 + 15%', 'tiga bentuk'), ('0,2 + 0,25 + 0,15', 'semua desimal'), ('= 0,6', 'jumlahkan')], 'Menghitung 0,2 + 1/4 + 15%')) +
   p('Contoh: 0,2 + 1/4 + 15% = 0,2 + 0,25 + 0,15 = <b>0,6</b>.') +
   cb('0,2 + 1/4 + 15% = ...', ['0,6', '0,45', '6', '0,06'], 0,
      '1/4 = 0,25 dan 15% = 0,15, jadi 0,2 + 0,25 + 0,15 = 0,6.')),
  ('Menghitung||Persen dari suatu bilangan',
   p('"30% dari 250" artinya 30/100 × 250 = <b>75</b>. Cara mudah: cari 10% dulu (250 ÷ 10 = 25), lalu kalikan 3.') +
   fig(__import__('svg').langkah_aljabar([('30% dari 250', 'soal'), ('30/100 × 250', 'tulis sebagai pecahan'), ('= 75', 'hitung')], '30 persen dari 250')) +
   cb('30% dari 250 adalah ...', ['75', '7.500', '30', '83'], 0,
      '30/100 × 250 = 75. Pilihan 7.500 lupa membagi 100.')),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   salah_benar(('5% = 0,5', '5% = 0,05 (geser dua tempat)'), ('0,25 lebih besar dari 0,3 karena 25 > 3', 'Samakan tempat: 0,25 < 0,30'),
               ('1/8 lebih besar dari 1/5 karena 8 > 5', 'Pembilang sama: penyebut besar, nilai kecil, jadi 1/5 > 1/8'), ('25% dari 80 = 25 × 80', '25% dari 80 = 25/100 × 80 = 20')) +
   cb('Manakah yang lebih besar, 1/8 atau 1/5?', ['1/5', '1/8', 'Sama besar', 'Tidak dapat dibandingkan'], 0,
      '1/5 = 0,2 dan 1/8 = 0,125, jadi 1/5 lebih besar. Pecahan berpembilang sama: makin besar penyebut, makin kecil nilainya.')),
  ('Resep soal cerita||Soal cerita: bentuk berbeda',
   ol('<b>Tandai</b> semua bilangan beserta bentuknya.', '<b>Ubah</b> semuanya ke satu bentuk (desimal atau persen).', '<b>Hitung atau bandingkan</b>.', '<b>Jawab</b> sesuai tanya, dengan satuan.') +
   p('Contoh: Dina mengerjakan 0,7 bagian tugas, Eka 2/3, Fani 65%. Dalam persen: 70%, 66,7%, 65%. Paling banyak: <b>Dina</b>.') +
   cb('Dina menyelesaikan 0,7 bagian tugas, Eka 3/5 bagian, dan Fani 65%. Siapa yang paling banyak menyelesaikan?', ['Dina', 'Eka', 'Fani', 'Sama banyak'], 0,
      'Dalam persen: Dina 70%, Eka 60%, Fani 65%. Dina paling besar.')),
],
[],
['<b>Diskon tadi:</b> 3/10 = 30%, lebih besar dari 25%, jadi Toko B. Ubah ke satu bentuk dulu.',
 'Pecahan, desimal, dan persen adalah tiga cara menulis bilangan yang sama; persen = per seratus.',
 'Pecahan → desimal: bagi pembilang dengan penyebut. Desimal → pecahan: tulis di atas 10, 100, 1.000, lalu sederhanakan.',
 'Persen → desimal: geser koma dua tempat ke kiri (5% = 0,05).',
 'Mengurutkan bentuk berbeda: ubah semua ke desimal, lalu bandingkan tempat demi tempat.',
 'Persen dari bilangan: persen/100 × bilangan.'],
[]),
]
MATERI[0]['hero'] = hero()
MATERI[0]['hook'] = '<span class="hj">Diskon 25% atau diskon 3/10?</span>Toko A memberi diskon 25%, Toko B memberi diskon 3/10 untuk barang yang sama. Satu ditulis persen, satu pecahan. Mana yang lebih menguntungkan?'
