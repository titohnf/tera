from h2 import *
from svg import fig, svg, _t
# Matematika 6 · Pecahan (campuran, senilai, dan perkalian). Skill materi-belajar v1, rumpun hitungan (SD).
# Rujukan: kisi-kisi TKA SD Matematika (bilangan: pecahan senilai, membandingkan, operasi pecahan; docs/tka-kemendikdasmen).
# Tanpa buku Kemendikdasmen kelas VI di disk: isi dirumuskan Tim penyusun soal Tera. Semua angka dihitung ulang di docs/materi-tera/soal/mat6_pecahan_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 6'; SEMESTER = 1; KURIKULUM = 'Kurikulum Merdeka'
TOPIK = 'Pecahan (campuran, senilai, dan perkalian)'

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
    o = bar(40, 3, 2, 'Made makan 2/3 loyang', ORANYE, ORANYE_T) + bar(112, 9, 5, 'Wati makan 5/9 loyang', HIJAU, HIJAU_T)
    o += _t(160, 168, 'Dua loyang sama besar. Siapa makan lebih banyak?', 14, True, '#b42318')
    return fig(svg(o, 184, 'Dua loyang kue sama besar: bagian Made 2/3, bagian Wati 5/9'))


def senilai():
    o = bar(34, 2, 1, '1/2') + bar(88, 4, 2, '2/4') + bar(142, 8, 4, '4/8')
    o += _t(160, 194, 'Lebih banyak potongan, bagian yang diarsir sama luas', 13, True, '#4b5563')
    return fig(svg(o, 206, 'Tiga batang sama panjang: 1/2, 2/4, dan 4/8 diarsir sama luas'))


def banding_gambar():
    o = bar(34, 9, 6, '2/3 = 6/9 (Made)', ORANYE, ORANYE_T) + bar(98, 9, 5, '5/9 (Wati)', HIJAU, HIJAU_T)
    o += _t(160, 160, 'Penyebut sama (9), jadi bandingkan pembilangnya: 6 > 5', 13, True, '#b42318')
    return fig(svg(o, 176, 'Batang 6/9 lebih panjang daripada batang 5/9'))


def campuran():
    """2 3/4 = 11/4: dua batang penuh (masing-masing 4 bagian) dan satu batang berisi 3 bagian."""
    w = 56; o = ''
    for b in range(3):
        for i in range(4):
            x = 20 + b * (w * 4 // 4 + 28) + i * 14 if False else 20 + b * 100 + i * 22
            o += f'<rect x="{x}" y="40" width="22" height="30" fill="{BIRU if (b < 2 or i < 3) else "#fff"}" stroke="{BIRU_T}" stroke-width="2"/>'
    o += _t(64, 94, '1 utuh', 13, True) + _t(164, 94, '1 utuh', 13, True) + _t(264, 94, '3/4', 13, True)
    o += _t(160, 126, '2 utuh = 8/4, ditambah 3/4 = 11/4', 14, True, '#b42318')
    return fig(svg(o, 140, 'Pecahan campuran 2 3/4: dua utuh dan tiga perempat, sama dengan 11 perempat'))


def kali_bulat():
    """3 x 2/5: tiga batang, tiap batang 2 dari 5 bagian; total 6 bagian seperlima."""
    o = ''
    for r in range(3):
        y = 20 + r * 40
        for i in range(5):
            o += f'<rect x="{24 + i * 40}" y="{y}" width="40" height="28" fill="{BIRU if i < 2 else "#fff"}" stroke="{BIRU_T}" stroke-width="2"/>'
    o += _t(250, 94, '6 bagian\nseperlima\n= 6/5 = 1 1/5', 13, True, '#b42318', 'start')
    return fig(svg(o, 150, 'Tiga batang, masing-masing dua perlima diarsir: total enam perlima'))


def kali_pecahan():
    """3/4 x 2/5 dengan model luas: persegi dibagi 4 baris x 5 kolom; irisan 3 baris x 2 kolom = 6 dari 20."""
    o = ''
    for r in range(4):
        for c in range(5):
            f = '#fff'
            if r < 3 and c < 2: f = HIJAU
            elif r < 3: f = ORANYE if False else '#eef2fb'
            o += f'<rect x="{30 + c * 36}" y="{16 + r * 30}" width="36" height="30" fill="{f}" stroke="#94a3b8" stroke-width="1.5"/>'
    o += f'<rect x="30" y="16" width="72" height="90" fill="none" stroke="{HIJAU_T}" stroke-width="3"/>'
    o += _t(224, 54, '3/4 tinggi\n2/5 lebar', 13, True, '#1f2937', 'start') + _t(224, 100, '6 dari 20 kotak\n= 6/20 = 3/10', 13, True, '#b42318', 'start')
    return fig(svg(o, 140, 'Persegi dibagi 4 baris dan 5 kolom; irisan 3 baris dan 2 kolom berisi 6 dari 20 kotak'))


def dari_bilangan():
    """3/5 dari 40: 40 dibagi 5 bagian, ambil 3."""
    o = ''
    for i in range(5):
        o += f'<rect x="{24 + i * 54}" y="30" width="54" height="34" fill="{BIRU if i < 3 else "#fff"}" stroke="{BIRU_T}" stroke-width="2"/>' + _t(24 + i * 54 + 27, 47, '8', 15, True)
    o += _t(160, 92, '40 : 5 = 8 tiap bagian', 14, True) + _t(160, 114, '3 bagian: 3 × 8 = 24', 14, True, '#b42318')
    return fig(svg(o, 130, '40 dibagi lima bagian sama, tiap bagian 8; tiga bagian berjumlah 24'))


MATERI = [
R(6, 1, TOPIK,
 ['Mencari pecahan senilai dan menyederhanakan pecahan', 'Membandingkan dan mengurutkan pecahan', 'Mengubah pecahan campuran menjadi pecahan biasa dan sebaliknya',
  'Menjumlah dan mengurang pecahan campuran', 'Mengalikan pecahan dengan bilangan bulat, pecahan, dan pecahan campuran'],
[('Kembali ke kue||Jawabannya: Made makan lebih banyak',
   p('Penyebutnya beda (3 dan 9), jadi sulit dibandingkan langsung. Ubah <b>2/3</b> menjadi pecahan berpenyebut 9: kalikan pembilang dan penyebut dengan 3.') +
   banding_gambar() +
   p('2/3 = (2 × 3)/(3 × 3) = <b>6/9</b>. Karena 6/9 lebih besar dari 5/9, <b>Made makan lebih banyak</b>. Kuncinya: <b>samakan penyebut</b> dulu.')),
  ('Pecahan senilai||Rupa beda, nilai sama',
   senilai() +
   p('Pecahan senilai nilainya sama. Cara membuatnya: <b>kalikan</b> pembilang dan penyebut dengan bilangan yang <b>sama</b> (bukan dijumlah).') +
   rumus('1/2 = (1 × 2)/(2 × 2) = 2/4 = (1 × 4)/(2 × 4) = 4/8') +
   cb('Pecahan yang senilai dengan 3/4 dan berpenyebut 12 adalah ...', ['9/12', '7/12', '6/12', '3/12'], 0,
      '12 = 4 × 3, jadi pembilang juga dikali 3: 3 × 3 = 9, hasilnya 9/12. Pilihan 7/12 muncul bila 8 ditambahkan ke penyebut tetapi hanya 4 ke pembilang; menambah tidak menghasilkan pecahan senilai.')),
  ('Pecahan senilai||Menyederhanakan pecahan',
   p('Menyederhanakan = membuat pecahan senilai dengan angka <b>paling kecil</b>. Bagi pembilang dan penyebut dengan <b>FPB</b>-nya (faktor persekutuan terbesar).') +
   fig(__import__('svg').langkah_aljabar([('12/18', 'FPB 12 dan 18 adalah 6'), ('12 : 6 = 2 dan 18 : 6 = 3', 'bagi keduanya dengan 6'), ('= 2/3', 'tidak bisa disederhanakan lagi')], 'Menyederhanakan 12/18 menjadi 2/3')) +
   p('Jika dibagi dengan bilangan yang bukan FPB, pecahan belum paling sederhana. Misalnya 12/18 dibagi 2 menjadi 6/9, yang masih bisa dibagi 3.') +
   cb('Bentuk paling sederhana dari 12/18 adalah ...', ['2/3', '6/9', '4/6', '1/2'], 0,
      'FPB 12 dan 18 adalah 6, jadi 12/18 = 2/3. Pilihan 6/9 dan 4/6 senilai, tetapi masih bisa disederhanakan lagi.')),
  ('Membandingkan||Samakan penyebutnya',
   p('Cara membandingkan atau mengurutkan pecahan berpenyebut beda: ubah semuanya ke <b>penyebut yang sama</b> (pakai <b>KPK</b> penyebutnya), lalu bandingkan pembilangnya.') +
   fig(__import__('svg').langkah_aljabar([('1/2, 3/5, 2/3', 'KPK 2, 5, 3 adalah 30'), ('15/30, 18/30, 20/30', 'ubah ke penyebut 30'), ('15 < 18 < 20', 'urutkan pembilang')], 'Mengurutkan 1/2, 3/5, 2/3')) +
   p('Jadi urutan dari terkecil: <b>1/2, 3/5, 2/3</b>. Pecahan yang pembilangnya sama: makin besar penyebut, makin kecil nilainya (1/8 lebih kecil dari 1/5).') +
   cb('Urutan pecahan dari yang terkecil: 2/3, 1/2, 3/5 menjadi ...', ['1/2, 3/5, 2/3', '1/2, 2/3, 3/5', '3/5, 1/2, 2/3', '2/3, 3/5, 1/2'], 0,
      'Dengan penyebut 30: 2/3 = 20/30, 1/2 = 15/30, 3/5 = 18/30. Urutan 15, 18, 20 berarti 1/2, 3/5, 2/3.')),
  ('Pecahan campuran||Campuran dan pecahan biasa',
   campuran() +
   p('Pecahan campuran = bilangan bulat + pecahan. Mengubah ke pecahan biasa: <b>bulat × penyebut + pembilang</b>, penyebut tetap.') +
   rumus('2 3/4 = (2 × 4 + 3)/4 = 11/4') +
   p('Sebaliknya, 11/4: bagi 11 dengan 4, hasilnya 2 sisa 3, jadi <b>2 3/4</b>.') +
   cb('Pecahan biasa yang sama dengan 5 2/3 adalah ...', ['17/3', '10/3', '13/3', '7/3'], 0,
      '5 × 3 + 2 = 17, jadi 5 2/3 = 17/3. Pilihan 10/3 hanya mengalikan 5 × 2 dan melupakan penyebut.')),
  ('Pecahan campuran||Menjumlah dan mengurang campuran',
   p('Cara paling aman: ubah ke <b>pecahan biasa</b>, hitung, lalu ubah kembali. Contoh: 3 3/4 − 1 1/2.') +
   fig(__import__('svg').langkah_aljabar([('3 3/4 − 1 1/2', 'soal'), ('15/4 − 6/4', 'ubah ke pecahan biasa, penyebut sama 4'), ('= 9/4 = 2 1/4', 'ubah kembali ke campuran')], 'Mengurangkan pecahan campuran')) +
   p('Perhatikan: kalau pecahan di pengurang lebih besar (mis. 4 1/4 − 1 3/4), mengurangi bulat dan pecahan terpisah akan keliru. Pecahan biasa menghindarinya.') +
   cb('4 1/4 − 1 3/4 = ...', ['2 1/2', '3 1/2', '3', '2 3/4'], 0,
      '4 1/4 = 17/4 dan 1 3/4 = 7/4. 17/4 − 7/4 = 10/4 = 2 1/2. Hasil 3 1/2 salah karena mengurangkan 4 − 1 dan 3/4 − 1/4 secara terpisah.')),
  ('Perkalian pecahan||Pecahan kali bilangan bulat',
   kali_bulat() +
   p('3 × 2/5 artinya tiga kali dua perlima: ada 6 bagian seperlima, jadi <b>6/5 = 1 1/5</b>. Cara cepat: kalikan <b>bilangan bulat dengan pembilangnya saja</b>, penyebut tetap.') +
   cb('4 × 3/8 = ...', ['1 1/2', '12/32', '4 3/8', '7/8'], 0,
      '4 × 3 = 12, penyebut tetap 8: 12/8 = 1 4/8 = 1 1/2. Pilihan 12/32 salah karena penyebut ikut dikali 4.')),
  ('Perkalian pecahan||Pecahan dari suatu bilangan',
   dari_bilangan() +
   p('"3/5 dari 40" berarti 3/5 × 40. Praktis: bagi 40 dengan penyebut (5), lalu kalikan hasilnya dengan pembilang (3).') +
   cb('2/5 dari 35 adalah ...', ['14', '7', '17', '87,5'], 0,
      '35 : 5 = 7, lalu 7 × 2 = 14. Pilihan 7 hanya sampai langkah membagi dan lupa mengalikan pembilang.')),
  ('Perkalian pecahan||Pecahan kali pecahan',
   kali_pecahan() +
   p('Kalikan <b>pembilang dengan pembilang</b> dan <b>penyebut dengan penyebut</b>, lalu sederhanakan.') +
   rumus('3/4 × 2/5 = (3 × 2)/(4 × 5) = 6/20 = 3/10') +
   cb('2/3 × 3/5 = ...', ['2/5', '5/8', '6/8', '1/5'], 0,
      '(2 × 3)/(3 × 5) = 6/15 = 2/5. Pilihan 5/8 berasal dari menjumlah pembilang dan penyebut, padahal operasinya perkalian.')),
  ('Perkalian pecahan||Campuran kali campuran',
   p('Pecahan campuran dikalikan: ubah dulu ke <b>pecahan biasa</b>, kalikan, lalu ubah kembali.') +
   fig(__import__('svg').langkah_aljabar([('1 1/2 × 1 1/2', 'soal'), ('3/2 × 3/2', 'ubah ke pecahan biasa'), ('= 9/4 = 2 1/4', 'kalikan, lalu ubah ke campuran')], 'Mengalikan pecahan campuran')) +
   p('Jangan mengalikan bagian bulat dan bagian pecahan secara terpisah.') +
   cb('1 1/2 × 2 1/3 = ...', ['3 1/2', '2 1/6', '3 1/6', '4'], 0,
      '1 1/2 = 3/2 dan 2 1/3 = 7/3. (3 × 7)/(2 × 3) = 21/6 = 7/2 = 3 1/2.')),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   p('Contoh salah ditandai ✗, cara benar ✓.') +
   salah_benar(('2 × 3/5 = 6/10 (penyebut ikut dikali 2)', '2 × 3/5 = 6/5: hanya pembilang yang dikali'),
               ('1/3 + 1/4 = 2/7 (pembilang dan penyebut dijumlah)', 'Samakan penyebut: 4/12 + 3/12 = 7/12'),
               ('3 1/2 = 3/2 (bagian bulat dihilangkan)', '3 1/2 = (3 × 2 + 1)/2 = 7/2'),
               ('Pecahan senilai dari 2/3: 4/5 (kedua angka ditambah 2)', 'Dikali bilangan sama: 4/6 senilai dengan 2/3')) +
   cb('Hasil 2 × 3/5 yang benar adalah ...', ['6/5', '6/10', '5/5', '2/5'], 0,
      'Bilangan bulat hanya mengalikan pembilang: 2 × 3 = 6, penyebut tetap 5, jadi 6/5 = 1 1/5. Pilihan 6/10 mengalikan penyebut juga.')),
  ('Resep untuk soal cerita||Soal cerita pecahan: empat langkah',
   p('Soal cerita pecahan jarang menyuruh "kalikan". Ikuti empat langkah ini:') +
   ol('<b>Tandai</b> yang diketahui dan yang ditanya (mis. total dan bagian yang dipakai).', '<b>Cari bagian</b>: "2/7 dari 3 1/2" berarti 2/7 × 3 1/2.', '<b>Hitung</b> dengan pecahan biasa.', '<b>Jawab sesuai tanya</b>: yang ditanya sisa atau yang dipakai?') +
   p('Contoh: gula 3 1/2 kg, 2/7 bagian dipakai. Dipakai = 2/7 × 7/2 = 1 kg. Sisa = 3 1/2 − 1 = <b>2 1/2 kg</b>.') +
   cb('Ibu punya 4 1/2 kg tepung. Sebanyak 2/3 bagiannya dipakai membuat kue. Tepung yang tersisa adalah ...', ['1 1/2 kg', '3 kg', '2 1/2 kg', '1 kg'], 0,
      'Dipakai = 2/3 × 9/2 = 18/6 = 3 kg. Sisa = 4 1/2 − 3 = 1 1/2 kg. Pilihan 3 kg adalah tepung yang dipakai, bukan sisanya.')),
],
[],
['<b>Kue tadi:</b> 2/3 = 6/9, lebih besar dari 5/9, jadi Made makan lebih banyak. Samakan penyebut dulu.',
 'Pecahan senilai: kalikan atau bagi pembilang dan penyebut dengan bilangan yang <b>sama</b>.',
 'Menyederhanakan: bagi pembilang dan penyebut dengan FPB-nya.',
 'Membandingkan: samakan penyebut dengan KPK, lalu bandingkan pembilang.',
 'Campuran ke biasa: <b>bulat × penyebut + pembilang</b>. Menjumlah, mengurang, dan mengalikan campuran: ubah ke pecahan biasa dulu.',
 'Pecahan × bilangan bulat: kalikan pembilangnya saja. Pecahan × pecahan: pembilang × pembilang, penyebut × penyebut.',
 '"Pecahan dari suatu bilangan": bagi dengan penyebut, kalikan dengan pembilang.'],
[]),
]
MATERI[0]['hero'] = hero()
MATERI[0]['hook'] = '<span class="hj">Dua loyang kue, siapa makan lebih banyak?</span>Made makan 2/3 loyang, Wati makan 5/9 loyang. Loyangnya sama besar, tetapi potongannya beda. Bagaimana membandingkannya?'
