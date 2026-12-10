from h2 import *
from svg import fig, svg, _t, foto, ai_gambar, gel_ai, teks_ai
# Matematika 8 · Penerapan Teorema Pythagoras (skill materi-belajar v0, rumpun hitungan).
# Rujukan konsep: Buku Siswa Matematika SMP/MTs Kelas VIII, Kurikulum Merdeka (Pusat Perbukuan Kemendikdasmen), Bab 2.D hlm. 84-89 dan Bab 2.E hlm. 90.
# Contoh dan angka: Tim penyusun soal Tera (bukan salinan buku). Angka kartu dihitung ulang di docs/materi-tera/soal/mat8_pythagoras_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 8'; SEMESTER = 1; KURIKULUM = 'Kurikulum Merdeka'
TOPIK = 'Penerapan Teorema Pythagoras'

_POS = [0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1]  # sebaran kunci kartu: A3 B3 C3 D3
_n = [0]


def cb(soal, opsi, benar, jelas):
    """Coba jawab dengan kunci dipindah ke posisi sasaran (sebaran kunci rata)."""
    from html import escape
    opsi = list(opsi); t = _POS[_n[0] % len(_POS)]; _n[0] += 1
    opsi[benar], opsi[t] = opsi[t], opsi[benar]; benar = t
    return ('<div class="mc coba" data-jelas="' + escape(jelas, quote=True) + '"><p class="mc-tag">Cek pemahamanmu</p><p class="mc-tanya">' + soal + '</p>'
            + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == benar else 0}"><b>{"ABCD"[k]}</b><span>{x}</span></button>' for k, x in enumerate(opsi))
            + '<p class="mc-umpan" hidden></p><p class="mc-sumber">Sumber soal: Sora (Bank Soal)</p></div>')


def rujuk(t):
    return ''  # rujukan per kartu dihapus (10 Des 2026, permintaan pemilik): sumber cukup di label soal dan dokumen audit


BUKU = 'Rujukan konsep: Buku Siswa Matematika SMP/MTs Kelas VIII, Kurikulum Merdeka (Pusat Perbukuan), '
TIM = ' Contoh dan angka: Tim penyusun soal Tera.'


def segi(t, a, m, nama=('', '', ''), label='Segitiga siku-siku'):
    """Segitiga siku-siku: siku di kiri bawah. t = sisi tegak, a = sisi alas, m = sisi miring (teks); nama = keterangan tiap sisi."""
    nt, na, nm = nama
    o = '<polygon points="104,28 104,148 274,148" fill="#dbe7ff" stroke="#3b6fd8" stroke-width="3" stroke-linejoin="round"/>'
    o += '<path d="M104 132 L120 132 L120 148" fill="none" stroke="#3b6fd8" stroke-width="2"/>'
    o += _t(94, 88, t + ('\n' + nt if nt else ''), 15, True, '#1f2937', 'end')
    o += _t(189, 170, a + (' · ' + na if na else ''), 15, True, '#1f2937')
    o += _t(206, 62, m + ('\n' + nm if nm else ''), 15, True, '#b42318', 'start')
    return fig(svg(o, 184, label))


def koord():
    """Bidang koordinat: A(-5,3), B(3,-4), titik siku C(3,3)."""
    px = lambda x: 60 + (x + 6) * 20
    py = lambda y: 20 + (4 - y) * 20
    o = ''
    for x in range(-6, 5): o += f'<line x1="{px(x)}" y1="20" x2="{px(x)}" y2="200" stroke="#e5e7ef" stroke-width="1"/>'
    for y in range(-5, 5): o += f'<line x1="60" y1="{py(y)}" x2="260" y2="{py(y)}" stroke="#e5e7ef" stroke-width="1"/>'
    o += f'<line x1="60" y1="{py(0)}" x2="260" y2="{py(0)}" stroke="#64748b" stroke-width="2"/><line x1="{px(0)}" y1="20" x2="{px(0)}" y2="200" stroke="#64748b" stroke-width="2"/>'
    o += f'<polygon points="{px(-5)},{py(3)} {px(3)},{py(3)} {px(3)},{py(-4)}" fill="#dbe7ff" fill-opacity=".6" stroke="#3b6fd8" stroke-width="2.5" stroke-dasharray="6 4"/>'
    o += f'<line x1="{px(-5)}" y1="{py(3)}" x2="{px(3)}" y2="{py(-4)}" stroke="#b42318" stroke-width="3"/>'
    for (x, y) in [(-5, 3), (3, -4)]: o += f'<circle cx="{px(x)}" cy="{py(y)}" r="5" fill="#b42318"/>'
    o += _t(px(-5), py(3) - 12, 'A(−5, 3)', 13, True, '#b42318')
    o += _t(px(3) - 22, py(-4) + 16, 'B(3, −4)', 13, True, '#b42318')
    o += _t((px(-5) + px(3)) / 2, py(3) - 10, '8 satuan', 13, True, '#1f2937')
    o += _t(px(3) + 34, (py(3) + py(-4)) / 2, '7 satuan', 13, True, '#1f2937')
    return fig(svg(o, 220, 'Jarak titik A dan B pada bidang koordinat'), 'Garis merah = jarak A ke B, sisi miring segitiga siku-siku')



def _hero():
    """Gambar pembuka: taman (gambar AI) + segitiga jalur pinggir 40 m + 30 m dan jalan pintas '? m' ditempel tepat dengan SVG."""
    S, Bp, C = (240, 362), (625, 362), (625, 76)
    o = f'<polyline points="{S[0]},{S[1]} {Bp[0]},{Bp[1]} {C[0]},{C[1]}" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>'
    o += f'<polyline points="{S[0]},{S[1]} {Bp[0]},{Bp[1]} {C[0]},{C[1]}" fill="none" stroke="#b45309" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>'
    o += f'<line x1="{S[0]}" y1="{S[1]}" x2="{C[0]}" y2="{C[1]}" stroke="#d92d20" stroke-width="7" stroke-dasharray="16 12" stroke-linecap="round"/>'
    o += '<path d="M595 362 v-30 h30" fill="none" stroke="#fff" stroke-width="7"/>'
    o += teks_ai(432, 408, '40 m') + teks_ai(650, 232, '30 m', anchor='start') + teks_ai(372, 196, '? m', 40, '#fecaca')
    o += '<rect x="58" y="12" width="262" height="112" rx="20" fill="#fff" fill-opacity=".92"/>'
    o += '<text x="76" y="44" font-size="25" fill="#475569">Lewat pinggir:</text><text x="76" y="80" font-size="32" font-weight="800" fill="#1f2937">40 + 30 = 70 m</text>'
    o += '<text x="76" y="114" font-size="27" fill="#475569">Jalan pintas: <tspan font-weight="800" fill="#d92d20" font-size="32">? m</tspan></text>'
    return ai_gambar('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/pythagoras_taman_ai.jpg', 'Taman: lewat pinggir 40 m lalu 30 m (70 m) atau potong lewat rumput lewat jalan pintas yang panjangnya belum diketahui', o)


MATERI = [
R(8, 1, TOPIK,
 ['Menggunakan rumus Pythagoras untuk mencari sisi miring dan sisi tegak', 'Mengenali segitiga siku-siku dalam soal cerita (tangga, jarak berjalan, diagonal)',
  'Memakai tripel Pythagoras sebagai jalan pintas', 'Menghitung jarak dua titik pada bidang koordinat', 'Menyelesaikan soal cerita yang memuat jarak, kecepatan, dan waktu'],
[('Pythagoras di sekitar kita',
   foto('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/tangga_dinding_800.jpg', 'Tangga merah bersandar miring pada dinding di dekat jendela', 'Tangga bersandar pada dinding',
        'Foto: Baltimore Heritage, <a href="http://creativecommons.org/publicdomain/zero/1.0/">CC0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Ladder_leaning_against_the_wall,_Peabody_Institute,_1_E._Mount_Vernon_Place,_Baltimore,_MD_21202_(39542915101).jpg">Wikimedia Commons</a> · diubah: dikecilkan') +
   p('<b>Tangga bersandar di dinding.</b> Dinding tegak lurus tanah, dan tangga miring. Dinding, tanah, dan tangga membentuk <b>segitiga siku-siku</b>. Tangga adalah sisi terpanjangnya, yaitu sisi miring. Tinggi ujung tangga tidak mudah diukur langsung, tetapi bisa dihitung dari panjang tangga dan jarak kakinya dari dinding.') +
   foto('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/jalan_pintas_800.jpg', 'Jalan tanah memotong sudut rumput di antara dua jalan beraspal di taman', 'Jalan pintas memotong taman',
        'Foto: Metro Centric, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Desire_path_(19811581366).jpg">Wikimedia Commons</a> · diubah: dikecilkan') +
   p('<b>Jalan pintas.</b> Orang memotong sudut taman daripada berjalan lewat dua sisinya. Jalan tanah itu adalah sisi miring dari segitiga siku-siku, dan lebih pendek daripada jalan memutar. ')+
   p('<b>Layar, layang-layang.</b> Diagonal layar monitor sisi miring dari lebar dan tingginya. Tali layang-layang yang ditarik pun begitu: tinggi layang-layang dan jarak anak ke bawahnya adalah dua sisi lainnya.') +
   segi('dinding', 'kaki tangga', 'tangga', ('', '', ''), 'Tangga bersandar di dinding: segitiga siku-siku') +
   p('Teorema Pythagoras menghitung panjang yang sulit diukur itu dari dua panjang yang diketahui. Di materi ini kamu belajar <b>menerapkannya</b> pada soal cerita.') +
   cb('Tangga bersandar di dinding, membentuk segitiga siku-siku dengan tanah. Sisi <b>miring</b> segitiga itu adalah ...', ['dinding', 'tanah', 'tangga', 'sudut antara dinding dan tanah'], 2,
      'Sisi miring (hipotenusa) selalu berhadapan dengan sudut siku-siku dan paling panjang. Di sini sudut siku-sikunya antara dinding dan tanah, jadi tangganya yang menjadi sisi miring.') +
   rujuk(BUKU + 'Bab 2.D (Penerapan Teorema Pythagoras), hlm. 84.' + TIM)),
  ('Ingat dulu: rumus Pythagoras',
   segi('a', 'b', 'c', ('sisi tegak', 'sisi alas', 'sisi miring'), 'Segitiga siku-siku dengan sisi a, b, dan c') +
   rumus('a² + b² = c²') +
   p('<b>c</b> adalah sisi <b>miring</b>: sisi terpanjang, berhadapan dengan sudut siku-siku. <b>a</b> dan <b>b</b> adalah dua sisi yang membentuk sudut siku-siku.') +
   tb(['Yang dicari', 'Rumus', 'Operasi'], ('Sisi miring c', 'c = √(a² + b²)', '<b>jumlahkan</b> kuadrat, lalu akar'), ('Sisi tegak atau alas', 'a = √(c² − b²)', '<b>kurangkan</b> kuadrat, lalu akar')) +
   cb('Sisi tegak 6 dan sisi alas 8. Sisi miringnya adalah ...', ['10', '14', '12', '7'], 0, '6² + 8² = 36 + 64 = 100, dan √100 = 10. Jawaban 14 salah karena hanya menjumlah 6 + 8 tanpa mengkuadratkan.') +
   rujuk(BUKU + 'Bab 2.A-2.B (konsep dan tripel Pythagoras); dibahas penuh pada topik Pengertian Teorema Pythagoras.' + TIM)),
  ('Mencari sisi miring: jumlahkan',
   p('Contoh: Bayu berjalan <b>12 m</b> ke barat, lalu <b>16 m</b> ke selatan. Berapa jarak <b>lurus</b> dari tempat awal?') +
   fig(__import__('svg').langkah_aljabar([('c² = 12² + 16²', 'kuadratkan kedua sisi'), ('c² = 144 + 256 = 400', 'jumlahkan'), ('c = √400 = 20', 'tarik akar')], 'Mencari sisi miring 12 dan 16')) +
   p('Dua arah yang saling tegak lurus (barat lalu selatan) adalah dua sisi siku-siku. Jarak lurus adalah <b>sisi miring</b>, jadi jawabannya <b>20 m</b>.') +
   cb('Sisi tegak 5 dan sisi alas 12. Sisi miringnya adalah ...', ['13', '17', '7', '60'], 0, '5² + 12² = 25 + 144 = 169, dan √169 = 13. Angka 17 dari 5 + 12, angka 60 dari 5 × 12: dua-duanya bukan rumus Pythagoras.') +
   rujuk(BUKU + 'Bab 2.D, contoh jarak dari titik awal (hlm. 84-85).' + TIM)),
  ('Mencari sisi tegak: kurangkan',
   p('Contoh: tangga <b>10 m</b> bersandar di dinding, kakinya <b>6 m</b> dari dinding. Berapa tinggi ujung tangga di dinding?') +
   fig(__import__('svg').langkah_aljabar([('b² = 10² − 6²', 'tangga adalah sisi miring'), ('b² = 100 − 36 = 64', 'kurangkan'), ('b = √64 = 8', 'tarik akar')], 'Mencari sisi tegak')) +
   p('Sisi miring sudah diketahui (10), jadi kita <b>mengurangkan</b> kuadrat sisi yang diketahui dari kuadrat sisi miring. Tingginya <b>8 m</b>.') +
   cb('Tali layang-layang 17 m, jarak mendatar kaki tali ke titik di bawah layang-layang 8 m. Tinggi layang-layang adalah ...', ['25 m', '9 m', '15 m', '12 m'], 2,
      '17² − 8² = 289 − 64 = 225, dan √225 = 15. Tali adalah sisi miring, jadi kuadratnya dikurangi. Angka 25 muncul bila 17 dan 8 dijumlahkan.') +
   rujuk(BUKU + 'Bab 2.D dan Contoh 2.6 (hlm. 87-88).' + TIM)),
  ('Cari dulu segitiga siku-sikunya',
   p('Soal cerita jarang menggambar segitiganya. Tugasmu: <b>gambar sketsa</b>, lalu tandai mana sisi miringnya.') +
   tb(['Situasi dalam soal', 'Sisi tegak dan alas', 'Sisi miring'], ('Berjalan dua arah yang saling tegak lurus (utara lalu timur)', 'dua jarak berjalan', 'jarak lurus awal ke akhir'), ('Tangga bersandar di dinding', 'tinggi dinding dan jarak kaki', 'panjang tangga'), ('Persegi panjang', 'panjang dan lebar', 'diagonal')) +
   p('Kunci kalimatnya: sisi miring <b>selalu yang terpanjang</b>. Jika hasilmu lebih pendek dari salah satu sisi lain, ada yang keliru.') +
   cb('Dina berjalan 9 m ke utara, lalu 12 m ke barat. Jarak lurus dari tempat awal ke tempat akhir adalah ...', ['21 m', '15 m', '108 m', '3 m'], 1,
      'Utara dan barat saling tegak lurus, jadi 9 dan 12 adalah dua sisi siku-siku. √(9² + 12²) = √(81 + 144) = √225 = 15. Angka 21 hanya menjumlah 9 + 12.') +
   rujuk(BUKU + 'Bab 2.D, permainan Bentengan (hlm. 84-85).' + TIM)),
  ('Jalan pintas: tripel Pythagoras',
   p('Beberapa tiga bilangan bulat <b>selalu cocok</b> dengan rumus Pythagoras. Hafalkan, dan kelipatannya ikut berlaku.') +
   ul('<b>3 – 4 – 5</b>, kelipatannya 6 – 8 – 10, 9 – 12 – 15, 12 – 16 – 20, 15 – 20 – 25', '<b>5 – 12 – 13</b>, kelipatannya 10 – 24 – 26', '<b>8 – 15 – 17</b>, kelipatannya 16 – 30 – 34', '<b>7 – 24 – 25</b>, kelipatannya 14 – 48 – 50') +
   p('Jika dua sisi segitiga siku-siku cocok dengan tripel (atau kelipatannya), <b>sisi ketiga langsung ketahuan</b> tanpa menghitung akar. Tetap perhatikan: bilangan terbesar di tripel adalah sisi miring.') +
   cb('Sisi tegak 15 dan sisi alas 20 (kelipatan 5 dari 3 – 4 – 5). Sisi miringnya adalah ...', ['25', '35', '30', '5'], 0, '15 = 3 × 5 dan 20 = 4 × 5, jadi sisi miring 5 × 5 = 25. Periksa: 15² + 20² = 225 + 400 = 625 = 25².') +
   rujuk(BUKU + 'Bab 2.B (Tripel Pythagoras).' + TIM)),
  ('Jarak dua titik pada bidang koordinat',
   koord() +
   p('Dua titik pada bidang koordinat dapat dihubungkan menjadi <b>sisi miring</b>. Sisi tegaknya adalah <b>selisih x</b> dan <b>selisih y</b>.') +
   rumus('jarak = √[(x₂ − x₁)² + (y₂ − y₁)²]') +
   p('Contoh gambar: A(−5, 3) dan B(3, −4). Selisih x = 3 − (−5) = <b>8</b>, selisih y = −4 − 3 = <b>−7</b> (dikuadratkan menjadi 49). Jarak = √(64 + 49) = <b>√113</b> satuan.') +
   cb('Jarak antara titik (1, 2) dan (4, 6) adalah ...', ['5', '7', '25', '3'], 0, 'Selisih x = 3, selisih y = 4. √(3² + 4²) = √25 = 5 (tripel 3 – 4 – 5). Jawaban 7 hanya menjumlah 3 + 4.') +
   rujuk(BUKU + 'Bab 2.D (jarak antara dua titik, hlm. 85-87) dan Bab 2.E Rumus Jarak (pengayaan, hlm. 90).' + TIM)),
  ('Jarak, kecepatan, dan waktu',
   p('Setelah jarak lurus ditemukan, soal sering melanjutkan: <b>berapa lama</b> menempuhnya? Ingat: <b>waktu = jarak ÷ kecepatan</b>.') +
   p('Contoh: perahu bergerak 9 km ke timur, lalu 12 km ke utara. Jika perahu kemudian menempuh jarak lurus kembali ke titik awal dengan kecepatan 30 km/jam, jarak lurus = √(81 + 144) = 15 km. Waktu = 15 ÷ 30 = 0,5 jam = <b>30 menit</b>.') +
   kotak('Samakan satuan dulu: km dengan km/jam, m dengan m/menit. 0,5 jam = 30 menit.') +
   cb('Sebuah perahu bergerak 6 km ke timur lalu 8 km ke utara. Perahu motor lain menempuh jarak lurus antara dua titik itu dengan kecepatan 40 km/jam. Waktu tempuhnya adalah ...', ['15 menit', '21 menit', '25 menit', '10 menit'], 0,
      'Jarak lurus = √(6² + 8²) = 10 km. Waktu = 10 ÷ 40 = 0,25 jam = 15 menit. Jawaban 21 menit muncul bila 6 + 8 = 14 km dipakai (14 ÷ 40 = 0,35 jam).') +
   rujuk(BUKU + 'Contoh 2.6 (hlm. 87-88).' + TIM)),
  ('Dua langkah Pythagoras',
   p('Beberapa soal memakai Pythagoras <b>dua kali</b>: sekali untuk keadaan awal, sekali untuk keadaan akhir, lalu dibandingkan.') +
   p('Contoh: tangga <b>25 m</b>. Mula-mula kaki tangga 7 m dari dinding, tingginya √(25² − 7²) = √(625 − 49) = <b>24 m</b>. Kaki digeser menjadi 15 m dari dinding, tingginya √(625 − 225) = <b>20 m</b>. Ujung tangga <b>turun 24 − 20 = 4 m</b>.') +
   cb('Tangga 13 m. Mula-mula kakinya 5 m dari dinding (tinggi 12 m). Kaki digeser sehingga 12 m dari dinding. Ujung tangga turun sejauh ...', ['7 m', '5 m', '12 m', '17 m'], 0,
      'Kaki 12 m: tinggi = √(13² − 12²) = √25 = 5 m. Turun = 12 − 5 = 7 m. Jawaban 17 hanya menjumlah 12 + 5.') +
   rujuk(BUKU + 'Bab 2.D, Contoh 2.7 (hlm. 88-89): menyelesaikan masalah lebih dari satu segitiga siku-siku.' + TIM)),
  ('Apakah ini segitiga siku-siku?',
   p('Rumus Pythagoras juga bisa dibalik untuk <b>menguji</b>: jika tiga sisi cocok dengan rumus, segitiga itu pasti siku-siku.') +
   rumus('sisi terpanjang² = jumlah kuadrat dua sisi lain') +
   p('Contoh: sisi 7, 9, 12. Sisi terpanjang 12, 12² = 144. Dua sisi lain: 7² + 9² = 49 + 81 = 130. Karena 130 <b>tidak sama</b> dengan 144, segitiga itu <b>bukan</b> siku-siku.') +
   p('Selalu uji sisi <b>terpanjang</b> sebagai sisi miring. Menguji sisi yang lain memberi hasil yang keliru.') +
   cb('Tiga sisi manakah yang membentuk segitiga siku-siku?', ['6, 8, 11', '7, 24, 25', '5, 6, 9', '9, 12, 16'], 1,
      '7² + 24² = 49 + 576 = 625 = 25², jadi 7, 24, 25 siku-siku. Pilihan lain tidak cocok: 6² + 8² = 100 (bukan 121), 5² + 6² = 61 (bukan 81), 9² + 12² = 225 (bukan 256).') +
   rujuk(BUKU + 'Bab 2.A (kebalikan Teorema Pythagoras, Tabel 2.1); dibahas penuh pada topik Pengertian Teorema Pythagoras.' + TIM)),
  ('Kesalahan yang sering terjadi',
   p('Kenali jebakan ini supaya tidak terkecoh pada soal.') +
   salah_benar(('Mencari sisi tegak dengan menjumlah: tegak = √(13² + 5²)', 'Sisi miring diketahui, jadi dikurangi: tegak = √(13² − 5²) = 12'),
               ('Berhenti di c² = 25 dan menjawab 25', 'Tarik akar: c = √25 = 5'),
               ('Menganggap sisi 9, 12, dan 15: 9² + 15² = 12²', 'Sisi miring yang terpanjang: 9² + 12² = 15²'),
               ('Mencampur satuan: 120 cm dengan 5 m', 'Samakan dulu: 120 cm = 1,2 m')) +
   cb('Sisi miring 13 dan satu sisi siku-siku 5. Sisi siku-siku lainnya dicari dengan ...', ['√(13² + 5²)', '√(13² − 5²)', '13 − 5', '13² − 5²'], 1,
      'Sisi miring sudah diketahui, jadi kuadrat sisi lain dikurangkan dari kuadrat sisi miring, lalu diakar: √(169 − 25) = √144 = 12. Pilihan C tidak mengkuadratkan; pilihan D lupa akar.') +
   rujuk(BUKU + 'Bab 2.A-2.D. Kesalahan umum dirumuskan Tim penyusun soal Tera.')),
  ('Soal cerita: lima langkah',
   ol('<b>Baca</b> dan tandai angka serta satuan.', '<b>Gambar sketsa</b> segitiga siku-siku.', '<b>Tandai sisi miring</b> (jarak lurus, tangga, tali, diagonal).',
      'Pilih: sisi miring dicari → <b>jumlah</b>; sisi lain dicari → <b>kurang</b>. Lalu akar.', '<b>Periksa</b>: sisi miring harus yang terpanjang; tulis satuan di jawaban.') +
   cb('Tiang bendera setinggi 9 m. Tali dari puncak tiang diikat ke tanah pada titik 12 m dari kaki tiang. Panjang tali minimal adalah ...', ['15 m', '21 m', '3 m', '225 m'], 0,
      'Tiang dan tanah saling tegak lurus, jadi tali adalah sisi miring: √(9² + 12²) = √225 = 15 m. Angka 21 menjumlah 9 + 12, angka 3 mengurangkan.') +
   rujuk(BUKU + 'Bab 2.D. Langkah pengerjaan dirumuskan Tim penyusun soal Tera.')),
],
[],
['Rumus Pythagoras: <b>a² + b² = c²</b>, dengan c sisi miring (sisi terpanjang, di depan sudut siku-siku).',
 'Mencari <b>sisi miring</b>: jumlahkan kuadrat kedua sisi siku-siku, lalu tarik akar.',
 'Mencari <b>sisi tegak atau alas</b>: kuadrat sisi miring dikurangi kuadrat sisi yang diketahui, lalu tarik akar.',
 'Pada soal cerita, gambar sketsa dan tandai sisi miring sebelum menghitung.',
 'Tripel Pythagoras (3-4-5, 5-12-13, 8-15-17, 7-24-25) dan kelipatannya mempercepat hitungan.',
 'Jarak dua titik: <b>√[(x₂ − x₁)² + (y₂ − y₁)²]</b>.',
 'Soal waktu: hitung jarak lurusnya dulu, lalu waktu = jarak ÷ kecepatan. Samakan satuannya.'],
[]),
]
MATERI[0]['hero'] = _hero()
MATERI[0]['hook'] = '<span class="hj">Lewat pinggir taman, atau potong lewat rumput?</span>Jalan pintas pasti lebih dekat. Tapi hemat berapa meter? Bisa dihitung tanpa mengukur.'
