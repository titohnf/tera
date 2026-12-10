from h2 import *
from svg import ai_gambar, gel_ai, teks_ai, svg, _t, fig, foto, garis_bilangan, peta_simbol, alur, timbangan, cermin_bilangan, langkah_aljabar, baris_kata
_POS=[0,1,2,3,1,2,3,0,2,3,0,1,3,0,1,2]; _n=[0]
def cb(soal, opsi, benar, jelas):
    """Cek pemahamanmu dengan kunci dipindah ke posisi sasaran (sebaran kunci rata)."""
    from html import escape
    opsi=list(opsi); t=_POS[_n[0]%len(_POS)]; _n[0]+=1
    opsi[benar],opsi[t]=opsi[t],opsi[benar]; benar=t
    return ('<div class="mc coba" data-jelas="'+escape(jelas,quote=True)+'"><p class="mc-tag">Cek pemahamanmu</p><p class="mc-tanya">'+soal+'</p>'
            +''.join(f'<button type="button" class="opsi" data-benar="{1 if k==benar else 0}"><b>{"ABCD"[k]}</b><span>{x}</span></button>' for k,x in enumerate(opsi))
            +'<p class="mc-umpan" hidden></p><p class="mc-sumber">Sumber soal: Sora (Bank Soal)</p></div>')
MAPEL='Matematika'; KELAS='Kelas 9'; SEMESTER=1; KURIKULUM='TKA'
def _kecepatan():
    x0, x1, ya = 24, 296, 70; px = lambda v: x0 + v / 40 * (x1 - x0)
    o = _t(160, 16, 'Kecepatan yang boleh (km/jam)', 15, True, '#1d3f91')
    o += f'<line x1="{x0-8}" y1="{ya}" x2="{x1+8}" y2="{ya}" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>'
    for v in range(0, 41, 10):
        o += f'<line x1="{px(v):.0f}" y1="{ya-5}" x2="{px(v):.0f}" y2="{ya+5}" stroke="#334155" stroke-width="2"/>' + _t(px(v), ya + 20, str(v), 13, False, '#475569')
    o += f'<line x1="{x0-8}" y1="{ya}" x2="{px(30):.0f}" y2="{ya}" stroke="#3b6fd8" stroke-width="7" stroke-linecap="round" opacity=".75"/>'
    for v in (10, 20, 25): o += f'<circle cx="{px(v):.0f}" cy="{ya}" r="5" fill="#2e9e5b" stroke="#fff" stroke-width="1.5"/>'
    o += f'<circle cx="{px(30):.0f}" cy="{ya}" r="8" fill="#3b6fd8" stroke="#3b6fd8" stroke-width="3"/>' + _t(px(30), ya - 18, '30', 14, True, '#1d3f91')
    return fig(svg(o, 100, 'Garis bilangan: semua kecepatan sampai 30 km/jam boleh'))


def _antara():
    x0, x1, a, b = 22, 298, 50, 65; px = lambda v: x0 + (v - a) / (b - a) * (x1 - x0)
    def baris(y, teks, tutup):
        o = _t(10, y + 12, teks, 16, True, '#1d3f91', 'start'); ya = y + 44
        o += f'<line x1="{x0-8}" y1="{ya}" x2="{x1+8}" y2="{ya}" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>'
        for v in range(a, b + 1):
            o += f'<line x1="{px(v):.1f}" y1="{ya-5}" x2="{px(v):.1f}" y2="{ya+5}" stroke="#334155" stroke-width="2"/>'
            if v % 5 == 0: o += _t(px(v), ya + 19, str(v), 12, False, '#475569')
        o += f'<line x1="{px(55):.1f}" y1="{ya}" x2="{px(60):.1f}" y2="{ya}" stroke="#3b6fd8" stroke-width="7" stroke-linecap="round" opacity=".75"/>'
        for v in (55, 60): o += f'<circle cx="{px(v):.1f}" cy="{ya}" r="8" fill="{"#3b6fd8" if tutup else "#fff"}" stroke="#3b6fd8" stroke-width="3"/>'
        return o
    o = baris(0, '55 < b < 60  (batas tidak ikut)', False) + baris(76, '55 ≤ b ≤ 60  (batas ikut)', True)
    return fig(svg(o, 156, 'Garis bilangan: batas tidak ikut pada "antara", batas ikut pada "paling sedikit dan paling banyak"'))

def _enam():
    iso = [('Catat', 'diketahui, ditanya'), ('Model', 'ubah jadi tanda'), ('Selesaikan', 'hitung x'), ('Tafsirkan', 'bulat? satuan?'), ('Cek', 'nilai batas'), ('Simpulkan', 'kalimat jawaban')]
    o = ''
    for i, (j, k) in enumerate(iso):
        x = 4 + (i % 3) * 104; y = 4 + (i // 3) * 92
        o += f'<rect x="{x}" y="{y}" width="100" height="84" rx="12" fill="#f4f7ff" stroke="#9fb4e6" stroke-width="2"/><circle cx="{x+50}" cy="{y+20}" r="13" fill="#3b6fd8"/>' + _t(x + 50, y + 20, str(i + 1), 15, True, '#fff')
        o += _t(x + 50, y + 48, j, 14, True) + _t(x + 50, y + 66, k if len(k) < 16 else k.replace(' dan ', '\n', 1) if ' dan ' in k else k, 10.5, False, '#475569')
    return fig(svg(o, 184, 'Enam langkah soal cerita: catat, model, selesaikan, tafsirkan, cek, simpulkan'))

MATERI=[
R(9,1,'Pertidaksamaan Linear Satu Variabel',
 ['Menyelesaikan pertidaksamaan linear satu variabel','Menggambar penyelesaiannya pada garis bilangan','Mengecek nilai x dengan substitusi','Menentukan bilangan bulat terkecil atau terbesar yang memenuhi','Menyusun dan menyelesaikan pertidaksamaan dari soal cerita'],
[('Kembali ke wahana||Jawabannya: Sinta benar',
   p('“Minimal 120 cm” berarti tinggi harus <b>120 cm atau lebih</b>. Ditulis dengan tanda <b>≥</b> (dibaca “lebih dari atau sama dengan”), dengan t = tinggi anak:')+
   rumus('t ≥ 120')+
   p('Rani tepat <b>120 cm</b>, dan 120 ≥ 120 itu benar. Jadi <b>Rani boleh naik</b>. Dimas keliru karena memakai &gt; (“lebih dari 120”), yang menolak angka 120 sendiri.')+
   cb('Papan wahana: tinggi minimal 120 cm. Anak dengan tinggi berikut yang <b>tidak</b> boleh naik adalah ...',['121 cm','120 cm','119 cm','150 cm'],2,'Tinggi minimal 120 cm berarti t ≥ 120. Anak 119 cm kurang dari 120, jadi belum boleh. Tinggi 120 cm masih boleh karena tanda ≥ menerima batasnya.')),
  ('Dari wahana ke pertidaksamaan||Batas ada di mana-mana',
   foto('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/kebumen_800.jpg','Rambu batas kecepatan 30 km di tepi jalan','Rambu batas kecepatan 30 km/jam','Foto: DARMAS SB, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Rambu_Batas_Kecepatan_Di_Jl.Indrakila_Kebumen_Pada_Kendaraan_Maximal_30_Km.jpg">Wikimedia Commons</a>')+
   p('Di depan sekolah ada batas <b>kecepatan maksimum 30 km/jam</b>. Film tertentu juga punya batas: <b>usia tidak kurang dari 17 tahun</b>.')),
  ('Dari wahana ke pertidaksamaan||Jawabannya bukan satu angka',
   p('Kendaraan yang taat aturan di depan sekolah melaju 30, 25, 20, bahkan 10 km/jam. Semuanya boleh.')+
   _kecepatan()+
   p('Jadi jawabannya <b>banyak nilai</b>: semua kecepatan yang tidak lebih dari 30. Itulah ciri pertidaksamaan.')),
  ('Kenalan dulu||Apa itu pertidaksamaan?',
   fig(timbangan('Persamaan seimbang, pertidaksamaan miring'))+
   p('<b>Persamaan</b> memakai “=” karena kedua sisi <b>sama</b>. <b>Pertidaksamaan</b> memakai &lt;, &gt;, ≤, atau ≥ karena kedua sisi <b>dibandingkan</b>: ada yang lebih besar atau lebih kecil.')+
   p('Keduanya <b>kalimat terbuka</b>: belum bisa dibilang benar atau salah sebelum x diganti angka. Bedanya, persamaan biasanya punya <b>satu</b> jawaban, pertidaksamaan punya <b>banyak</b> jawaban.')+
   p('<b>Linear satu variabel</b> artinya hanya ada <b>satu huruf</b> (misalnya x) dan pangkatnya <b>satu</b>. Contoh: <b>2x + 3 &gt; 11</b>.')+
   cb('Manakah yang merupakan pertidaksamaan linear satu variabel?',['3 + 4 = 7','2x + 3 &gt; 11','x² &gt; 9','5 &lt; 8'],1,'2x + 3 > 11 punya satu variabel (x) berpangkat satu dan memakai tanda >. "3 + 4 = 7" memakai =, "x² > 9" berpangkat dua, dan "5 < 8" tidak punya variabel.')),
  ('Kenalan dulu||Cara membaca tanda',
   p('Papan wahana tadi menulis “minimal 120 cm”. Dalam simbol: <b>t ≥ 120</b>. Sekarang kita kenali keempat tandanya dan cara membacanya.')+
   fig(peta_simbol([('<','kurang dari'),('>','lebih dari'),('≤','kurang dari atau sama dengan'),('≥','lebih dari atau sama dengan')],'Empat tanda pertidaksamaan'))+
   p('Garis di bawah tanda ≤ dan ≥ artinya “<b>atau sama dengan</b>”. Jadi nilai batasnya <b>ikut</b> menjadi penyelesaian. Pada &lt; dan &gt;, nilai batasnya <b>tidak ikut</b>.')+
   cb('Pertidaksamaan −4 ≤ x sama artinya dengan ...',['x ≤ −4','x ≥ −4','x &lt; −4','x &gt; −4'],1,'Bacalah dari sisi x: “−4 kurang dari atau sama dengan x” berarti x lebih besar atau sama dengan −4. Jadi x ≥ −4.')),
  ('Menggambar dan menulis jawaban||Menggambar pada garis bilangan',
   fig(garis_bilangan([('x > 3',3,False,'kanan'),('x ≥ 3',3,True,'kanan'),('x < 3',3,False,'kiri'),('x ≤ 3',3,True,'kiri')],0,6,'Empat bentuk penyelesaian pada garis bilangan'))+
   p('<b>Lingkaran kosong</b>: batas tidak ikut (&lt; atau &gt;). <b>Lingkaran penuh</b>: batas ikut (≤ atau ≥). Arsiran ke <b>kanan</b> untuk nilai lebih besar, ke <b>kiri</b> untuk nilai lebih kecil.')+
   p('Untuk wahana tadi, t ≥ 120 digambar dengan lingkaran <b>penuh</b> di 120 dan arsiran ke kanan: tinggi 120 cm (Rani) <b>ikut</b>.')+
   cb('Garis bilangan memiliki lingkaran penuh di 3 dengan arsiran ke kiri. Pertidaksamaannya?',['x &gt; 3','x ≥ 3','x &lt; 3','x ≤ 3'],3,'Lingkaran penuh berarti batas ikut (≤ atau ≥), dan arsiran ke kiri berarti nilai lebih kecil. Jadi x ≤ 3.')),
  ('Menggambar dan menulis jawaban||Menulis himpunan penyelesaian',
   fig(garis_bilangan([('x ≥ 2',2,True,'kanan')],0,6,'Penyelesaian x ≥ 2 pada garis bilangan'))+
   p('Gambar ini sama artinya dengan <b>HP = {x | x ≥ 2}</b> dan dengan <b>[2, ∞)</b>: tiga cara menulis penyelesaian yang sama.')+
   p('Penyelesaian pertidaksamaan ditulis sebagai <b>himpunan penyelesaian (HP)</b>. Contoh: <b>HP = {x | x &lt; 3, x ∈ R}</b>. Dibaca: “himpunan semua x sedemikian sehingga x kurang dari 3, dengan x bilangan real”.')+
   p('Cara lain adalah <b>notasi interval</b>: x ≤ 3 ditulis <b>(−∞, 3]</b>. Kurung biasa “(” berarti batas tidak ikut, kurung siku “]” berarti batas ikut.')+
   p('<b>Bilangan real</b> adalah semua bilangan pada garis bilangan, termasuk pecahan dan desimal. Bila soal meminta x <b>bilangan bulat</b>, HP berupa daftar bilangan bulat saja, misalnya {…, 0, 1, 2}.')+
   cb('Penyelesaian x ≥ 2 untuk x bilangan real ditulis ...',['HP = {x | x &gt; 2, x ∈ R}','HP = {x | x ≥ 2, x ∈ R}','HP = {x | x ≤ 2, x ∈ R}','HP = {2}'],1,'Tanda ≥ memuat 2, jadi x ≥ 2. Pada HP = {x | x > 2} angka 2 tidak ikut, dan {2} hanya memuat satu angka.')),
  ('Mengecek jawaban||Mengecek dengan mencoba nilai',
   p('Cara paling mudah memeriksa jawaban: <b>masukkan nilai x</b> ke pertidaksamaan. Jika hasilnya benar, nilai itu penyelesaian.')+
   p('Contoh: apakah x = 4 memenuhi <b>3x − 2 ≥ 10</b>? Hitung 3(4) − 2 = 10, dan 10 ≥ 10 benar. Jadi <b>ya</b>, x = 4 memenuhi (karena tanda ≥ memuat “sama dengan”).')+
   cb('Manakah nilai x yang memenuhi 2x + 1 &gt; 9?',['x = 3','x = 4','x = 5','x = 0'],2,'Coba satu per satu: 2(5)+1 = 11 > 9 benar. Untuk x = 4, 2(4)+1 = 9 dan 9 > 9 salah (harus lebih besar, bukan sama dengan).')),
  ('Aturan main menyelesaikan||Boleh menambah, mengurangi, mengalikan, membagi',
   p('Seperti pada persamaan, kedua ruas boleh diberi operasi yang sama. Pertidaksamaan baru yang didapat punya <b>penyelesaian yang sama</b> dengan yang lama, sehingga disebut <b>pertidaksamaan ekuivalen</b>. Itulah dasar cara menyelesaikannya.')+
   ul('Ditambah atau dikurangi bilangan yang sama: tanda <b>tetap</b>.','Dikali atau dibagi bilangan <b>positif</b>: tanda <b>tetap</b>.','Dikali atau dibagi bilangan <b>negatif</b>: tanda <b>berbalik</b> (kita bahas di slide berikutnya).')+
   cb('Penyelesaian x − 5 ≤ 3 adalah ...',['x ≤ −2','x ≥ 8','x ≤ 8','x ≤ 2'],2,'Tambahkan 5 ke kedua ruas: x ≤ 3 + 5 = 8. Menambah bilangan tidak mengubah tanda.')),
  ('Aturan main menyelesaikan||Awas: bilangan negatif membalik tanda',
   fig(cermin_bilangan('Mengalikan 2 < 5 dengan −1 menukar urutannya'))+
   p('Pada garis bilangan, 2 di kiri 5. Setelah dikali −1, letaknya tertukar: −2 menjadi di <b>kanan</b> −5. Karena urutannya tertukar, tanda <b>harus berbalik</b>.')+
   cb('Jika kedua ruas dikali bilangan negatif, tanda pertidaksamaan ...',['hilang','menjadi sama dengan','berbalik','tetap'],2,'Mengalikan atau membagi dengan bilangan negatif menukar urutan bilangan, sehingga < menjadi >, dan ≤ menjadi ≥.')),
  ('Menyelesaikan pertidaksamaan||Langkah menyelesaikan',
   fig(langkah_aljabar([('3x − 4 ≥ 8','tambah 4 di kedua ruas'),('3x ≥ 12','bagi 3 (tanda tetap)'),('x ≥ 4',None)],'Menyelesaikan 3x − 4 ≥ 8'))+
   p('Dua langkah: <b>(1)</b> pindahkan bilangan tanpa huruf ke satu sisi, <b>(2)</b> bagi dengan koefisien x. Bila koefisien <b>negatif</b>, balik tandanya.')+
   cb('Penyelesaian 4x + 1 ≤ 13 adalah ...',['x ≤ 3','x ≥ 3','x ≤ 12','x ≤ 3,5'],0,'Kurangi 1: 4x ≤ 12. Bagi 4 (positif, tanda tetap): x ≤ 3.')),
  ('Menyelesaikan pertidaksamaan||Variabel di kedua ruas',
   p('Kumpulkan suku x di <b>satu ruas</b>, bilangan biasa di ruas lain. Kurangi atau tambahkan, jangan lupa lakukan di kedua ruas.')+
   fig(langkah_aljabar([('5x − 3 < 2x + 9','kurangi 2x di kedua ruas'),('3x − 3 < 9','tambah 3 di kedua ruas'),('x < 4',None)],'Menyelesaikan 5x − 3 < 2x + 9'))+
   cb('Penyelesaian 3x + 2 &gt; x + 10 adalah ...',['x &gt; 4','x &gt; 6','x &lt; 4','x &gt; 12'],0,'Kurangi x: 2x + 2 > 10. Kurangi 2: 2x > 8. Bagi 2: x > 4.')),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   p('Kenali jebakan ini supaya tidak terkecoh pada soal. Contoh salah ditandai merah dan dicoret.')+
   fig(garis_bilangan([('x > 3: 3 tidak ikut',3,False,'kanan'),('x ≥ 3: 3 ikut',3,True,'kanan')],0,6,'Lingkaran kosong berarti batas tidak ikut, lingkaran penuh berarti batas ikut'))+
   salah_benar(('“Minimal 120 cm” ditulis t &gt; 120, jadi Rani (120 cm) tidak boleh naik','“Minimal 120 cm” ditulis t ≥ 120: batas ikut, jadi Rani boleh naik'),('−2x &lt; 10 → x &lt; −5 (tanda lupa dibalik)','−2x &lt; 10 → x &gt; −5 (dibagi negatif, tanda berbalik)'),('x &gt; 3: bilangan bulat terkecil adalah 3','x &gt; 3: 3 tidak ikut, jadi yang terkecil <b>4</b>'),('3x ≥ 12 → x ≥ 12 (lupa dibagi)','3x ≥ 12 → x ≥ 4 (dibagi 3)'),('2x + 3 &gt; 11 → 2x &gt; 14 (3 dijumlah)','2x + 3 &gt; 11 → 2x &gt; 8 (3 dikurangkan)'))),
  ('Inti selesai||Kamu sudah menguasai intinya',
   p('Kamu sudah bisa membaca tanda, menggambar penyelesaian, dan menyelesaikan pertidaksamaan. Itu <b>inti</b> topik ini, dan sudah cukup untuk mulai mengerjakan soal.')+
   p('Kartu berikutnya adalah <b>lanjutan</b>: bilangan bulat, pertidaksamaan ganda, dan soal cerita. Boleh lanjut membaca, atau coba soal dulu lalu kembali ke sini bila perlu.')),
  ('Lanjutan · Variasi soal||Bilangan bulat terkecil dan terbesar',
   fig(garis_bilangan([('x < 7',7,False,'kiri',[3,4,5,6]),('x > 3',3,False,'kanan',[4,5,6,7])],2,8,'Bilangan bulat yang memenuhi'))+
   p('Pada x &lt; 7, angka 7 <b>tidak ikut</b>, jadi bilangan bulat terbesar adalah <b>6</b>. Pada x &gt; 3, angka 3 tidak ikut, jadi yang terkecil adalah <b>4</b>. Bila tandanya ≤ atau ≥, batasnya ikut.')+
   cb('HP dari 3 − 6x ≥ 13 − x untuk x bilangan bulat adalah ...',['{…, −5, −4, −3}','{−2, −1, 0, …}','{…, −4, −3, −2}','{−3, −2, −1, …}'],2,'Kumpulkan x: 3 − 13 ≥ 6x − x, jadi −10 ≥ 5x. Bagi 5: −2 ≥ x, yaitu x ≤ −2. Bilangan bulat yang memenuhi: …, −4, −3, −2 (−2 ikut karena ≤).')),
  ('Lanjutan · Variasi soal||Pertidaksamaan “antara”',
   p('Kadang ada <b>dua batas sekaligus</b>. “Berat badan ayah <b>antara</b> 55 dan 60 kg” berarti lebih dari 55 <b>dan</b> kurang dari 60. Ditulis <b>55 &lt; b &lt; 60</b>. Kata “antara” tidak memuat batasnya.')+
   _antara()+
   p('Bila kalimatnya “<b>paling sedikit</b> 55 dan <b>paling banyak</b> 60”, kedua batas ikut: <b>55 ≤ b ≤ 60</b>.')+
   cb('Usia pendaftar harus antara 25 dan 30 tahun. Model yang tepat untuk usia u adalah ...',['25 &lt; u &lt; 30','25 ≤ u ≤ 30','u &gt; 25','u &lt; 30'],0,'"Antara" tidak memuat batasnya, dan ada dua batas sekaligus. Jadi 25 < u < 30.')),
  ('Lanjutan · Variasi soal||Menyelesaikan pertidaksamaan ganda',
   p('Pertidaksamaan ganda seperti <b>1 &lt; 2x + 3 &lt; 9</b> punya <b>tiga bagian</b>. Kerjakan ketiganya <b>sekaligus</b>: operasi yang sama untuk kiri, tengah, dan kanan.')+
   fig(langkah_aljabar([('1 < 2x + 3 < 9','kurangi 3 di ketiga bagian'),('−2 < 2x < 6','bagi 2 (positif, tanda tetap)'),('−1 < x < 3',None)],'Menyelesaikan 1 < 2x + 3 < 9'))+
   p('Bila dikali atau dibagi bilangan <b>negatif</b>, kedua tanda berbalik <b>dan urutan bagian ikut tertukar</b>.')+
   cb('Penyelesaian 3 ≤ 5 − x &lt; 7 adalah ...',['−2 &lt; x ≤ 2','−2 ≤ x &lt; 2','2 ≤ x &lt; −2','−2 &lt; x &lt; 2'],0,'Kurangi 5: −2 ≤ −x < 2. Kalikan −1: tanda berbalik dan urutan tertukar, sehingga 2 ≥ x > −2, yaitu −2 < x ≤ 2. Cek: x = 2 memberi 5 − 2 = 3 (memenuhi ≤ 3), sedangkan x = −2 memberi 7 (tidak memenuhi < 7).')),
  ('Lanjutan · Soal cerita||Dari cerita ke pertidaksamaan',
   foto('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/jembatan_800.jpg','Rambu batas beban 10 ton di jembatan','Rambu batas beban 10 ton di jembatan','Foto: Judgefloro, domain publik, via <a href="https://commons.wikimedia.org/wiki/File:10-ton_weight_limit_sign_at_the_Old_Sta._Mesa_Bridge_-_1.jpg">Wikimedia Commons</a>')+
   p('Rambu di jembatan: <b>10 T</b> berarti beban kendaraan <b>tidak lebih dari 10 ton</b>. Kita tulis b ≤ 10, dengan b = beban dalam ton.')+
   fig(baris_kata([('lebih dari 12','x > 12','biru'),('kurang dari 12','x < 12','hijau'),('paling sedikit 12','x ≥ 12','kuning'),('tidak kurang dari 12','x ≥ 12','kuning'),('paling banyak 12','x ≤ 12','ungu'),('tidak lebih dari 12','x ≤ 12','ungu')],'Kata kunci soal cerita'))+
   p('Kata lain: <b>minimal</b> = paling sedikit, <b>maksimal</b> = paling banyak. Ingat: “tidak lebih dari” berarti boleh <b>sama</b>, jadi tandanya ≤.')+
   p('Langkah: <b>(1)</b> beri nama pada yang dicari, misal umur Ali = x. <b>(2)</b> cari kata kunci. <b>(3)</b> tulis pertidaksamaannya.')+
   cb('Syarat menjadi pramuka: usia kurang dari 18 tahun. Bila x adalah usiamu sekarang, 4 tahun lagi kamu masih memenuhi syarat. Modelnya ...',['x + 4 &gt; 18','x + 4 ≥ 18','x + 4 &lt; 18','x − 4 &lt; 18'],2,'“4 tahun lagi” berarti usiamu menjadi x + 4. Syaratnya kurang dari 18, jadi x + 4 < 18.')),
  ('Lanjutan · Soal cerita||Enam langkah soal cerita',
   p('Soal cerita lebih mudah bila dikerjakan <b>berurutan</b>:')+
   _enam()+
   p('Ingat: bila yang dihitung benda utuh (orang, buku), jawabannya <b>bilangan bulat</b>.')+
   cb('Model menghasilkan n ≥ 3,2 untuk banyak kursi yang dibutuhkan. Banyak kursi paling sedikit adalah ...',['3','3,2','4','5'],2,'Kursi harus bulat dan n harus paling sedikit 3,2. Tiga kursi kurang dari 3,2, jadi yang terkecil adalah 4.')),
  ('Lanjutan · Soal cerita||Soal cerita: dari model sampai jawaban',
   p('Tarif taksi <b>Rp8.000 (tetap)</b> ditambah <b>Rp3.000 per km</b>. Uang Rina Rp35.000. Berapa km terjauh? Misal jarak = k km. Biaya tetap dibayar <b>sekali</b>, hanya tarif per km yang dikali k.')+
   fig(langkah_aljabar([('8.000 + 3.000k ≤ 35.000','kurangi 8.000'),('3.000k ≤ 27.000','bagi 3.000'),('k ≤ 9  →  9 km',None)],'Soal cerita dengan biaya tetap'))+
   p('<b>Tafsirkan:</b> jarak boleh 9 km atau kurang, jadi yang terjauh 9 km. <b>Cek:</b> k = 9 memberi 8.000 + 27.000 = 35.000, tepat sama dengan uang Rina (benar untuk ≤). <b>Simpulkan:</b> Rina dapat naik taksi paling jauh <b>9 km</b>.')+
   cb('Mobil box berdaya angkut tidak lebih dari 1.000 kg. Berat sopir 70 kg dan tiap kotak 30 kg. Paling banyak kotak yang bisa diangkut adalah ...',['30','31','32','33'],1,'Sopir ikut dihitung: 30k + 70 ≤ 1.000, jadi 30k ≤ 930 dan k ≤ 31. Jawaban 33 muncul bila berat sopir lupa dikurangkan (1.000 ÷ 30).')),
  ('Lanjutan · Soal cerita||Soal rata-rata nilai',
   p('Rata-rata = jumlah nilai ÷ banyak nilai. Bila yang dibatasi adalah rata-rata, tulis <b>(jumlah nilai) ÷ banyak ≥ target</b>, lalu cari nilai yang masih kurang.')+
   fig(langkah_aljabar([('(80+85+90+75+x) / 5 ≥ 85','jumlah nilai: 330 + x'),('330 + x ≥ 425','kali 5, lalu kurangi 330'),('x ≥ 95',None)],'Nilai ke-5 agar rata-rata paling sedikit 85'))+
   cb('Empat nilai Dina: 70, 80, 90, 80. Agar rata-rata lima nilainya paling sedikit 82, nilai kelima minimal ...',['80','82','90','92'],2,'Jumlah empat nilai = 320. Model: (320 + x) ÷ 5 ≥ 82, jadi 320 + x ≥ 410 (karena 82 × 5 = 410) dan x ≥ 90. Dengan nilai 90 rata-ratanya tepat 82.')),
  ('Lanjutan · Soal cerita||Soal bangun datar',
   p('Panjang sisi dalam soal bangun sering berbentuk <b>(2x − 1)</b>. Rumus luas atau keliling dijadikan pertidaksamaan, dan ingat: <b>ukuran harus positif</b>, jadi 2x − 1 &gt; 0.')+
   fig(langkah_aljabar([('½ · (2x − 1) · 6 ≤ 33','sederhanakan: 3(2x − 1) ≤ 33'),('6x − 3 ≤ 33','tambah 3, bagi 6'),('x ≤ 6',None)],'Luas segitiga tidak lebih dari 33 cm²'))+
   p('Alas harus positif: 2x − 1 &gt; 0, sehingga x &gt; ½. Jadi penyelesaian lengkapnya <b>½ &lt; x ≤ 6</b>.')+
   cb('Persegi panjang berukuran 8 cm × (2x − 3) cm, luasnya tidak lebih dari 40 cm². Nilai x yang mungkin ...',['x ≤ 4','x ≥ 4','1,5 &lt; x ≤ 4','x &gt; 1,5'],2,'Luas: 8(2x − 3) ≤ 40, jadi 2x − 3 ≤ 5 dan x ≤ 4. Lebar harus positif: 2x − 3 > 0, jadi x > 1,5. Gabungan: 1,5 < x ≤ 4.')),
 ],
[('Contoh 1',lx('Diketahui pertidaksamaan 3x + 17 ≤ 7 − 2x. Pernyataan yang menunjukkan himpunan penyelesaiannya adalah ...',['Lingkaran penuh di −2, arsiran ke kiri (x ≤ −2)','Lingkaran kosong di −2, arsiran ke kiri (x &lt; −2)','Lingkaran penuh di −2, arsiran ke kanan (x ≥ −2)','Lingkaran penuh di 2, arsiran ke kiri (x ≤ 2)'],0,['Pindahkan suku x ke kiri dan bilangan ke kanan. Tambah 2x di kedua ruas: <b>5x + 17 ≤ 7</b>.','Kurangi 17: <b>5x ≤ −10</b>.','Bagi 5 (positif, tanda tetap): <b>x ≤ −2</b>.'],'Tanda ≤ berarti −2 ikut (<b>lingkaran penuh</b>) dan nilainya lebih kecil (<b>arsiran ke kiri</b>).',sumber='Soal TKA · pilihan gambar ditulis ulang')),
 ],
 ['<b>Wahana tadi:</b> “minimal 120 cm” berarti <b>t ≥ 120</b>, dan batas 120 ikut, jadi Rani boleh naik.','Pertidaksamaan memakai &lt;, &gt;, ≤, ≥; penyelesaiannya banyak nilai.','Lingkaran kosong untuk &lt; dan &gt;; lingkaran penuh untuk ≤ dan ≥.','Tambah, kurang, kali, bagi bilangan positif: tanda tetap.','Kali atau bagi bilangan negatif: tanda berbalik.','Bilangan bulat batas: periksa apakah batasnya ikut atau tidak.','HP ditulis {x | x &lt; a, x ∈ R} atau (−∞, a); “antara a dan b” berarti a &lt; x &lt; b.','Ukuran bangun harus positif; rata-rata: jumlah ÷ banyak.','Soal cerita: catat, buat model, selesaikan, tafsirkan, cek, simpulkan.'],
 []),
]
def _hero9():
    """Gambar pembuka: gerbang wahana (gambar AI), papan kosong ditulisi 'tinggi minimal 120 cm', dua teman berdebat."""
    o = teks_ai(102, 150, 'TINGGI', 28, '#7c2d12', garis='#fff7ed') + teks_ai(102, 190, 'MINIMAL', 28, '#7c2d12', garis='#fff7ed') + teks_ai(102, 252, '120 cm', 38, '#111827', garis='#fff7ed')
    o += gel_ai(398, 38, 204, 76, 575, 198, 'Sinta', 'Boleh naik!')
    o += gel_ai(596, 128, 194, 68, 690, 214, 'Dimas', 'Belum boleh!', 28)
    return ai_gambar('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/ptlsv_wahana_ai.jpg', 'Papan wahana: tinggi minimal 120 cm. Rani tepat 120 cm; Sinta bilang boleh naik, Dimas bilang belum boleh', o)

MATERI[0]['hero'] = _hero9()
MATERI[0]['hook'] = '<span class="hj">Minimal 120 cm, Rani tepat 120. Boleh naik?</span>Sinta dan Dimas berbeda pendapat. Siapa yang benar?'
