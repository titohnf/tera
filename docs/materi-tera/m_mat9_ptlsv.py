from h2 import *
from svg import fig, foto, garis_bilangan, peta_simbol, alur, timbangan, cermin_bilangan, langkah_aljabar, baris_kata
MAPEL='Matematika'; KELAS='Kelas 9'; SEMESTER=1; KURIKULUM='TKA'
MATERI=[
R(9,1,'Pertidaksamaan Linear Satu Variabel',
 ['Menyelesaikan pertidaksamaan linear satu variabel','Menggambar penyelesaiannya pada garis bilangan','Mengecek nilai x dengan substitusi','Menentukan bilangan bulat terkecil atau terbesar yang memenuhi','Menyusun dan menyelesaikan pertidaksamaan dari soal cerita'],
[('Pertidaksamaan di sekitar kita',
   foto('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/kebumen_800.jpg','Rambu batas kecepatan 30 km di tepi jalan','Rambu batas kecepatan 30 km/jam','Foto: DARMAS SB, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Rambu_Batas_Kecepatan_Di_Jl.Indrakila_Kebumen_Pada_Kendaraan_Maximal_30_Km.jpg">Wikimedia Commons</a>')+
   p('Aturan sehari-hari sering memakai batas: <b>kecepatan maksimum 30 km/jam</b> di depan sekolah, atau film yang <b>hanya untuk usia tidak kurang dari 17 tahun</b>.')+
   p('Perhatikan: kecepatan yang boleh bukan hanya satu angka. 30, 25, 20, bahkan 10 km/jam semuanya boleh. Jawabannya <b>banyak nilai</b>, yaitu semua kecepatan yang tidak lebih dari 30. Inilah ciri pertidaksamaan.')+
   coba('Kecepatan maksimum di depan sekolah 30 km/jam. Kecepatan yang <b>tidak</b> diperbolehkan adalah ...',['25 km/jam','30 km/jam','40 km/jam','15 km/jam'],2,'"Maksimum 30" berarti tidak boleh lebih dari 30, tetapi tepat 30 masih boleh. Jadi yang dilarang adalah 40 km/jam.')),
  ('Apa itu pertidaksamaan?',
   fig(timbangan('Persamaan seimbang, pertidaksamaan miring'))+
   p('<b>Persamaan</b> memakai “=” karena kedua sisi <b>sama</b>. <b>Pertidaksamaan</b> memakai &lt;, &gt;, ≤, atau ≥ karena kedua sisi <b>dibandingkan</b>: ada yang lebih besar atau lebih kecil.')+
   p('Keduanya <b>kalimat terbuka</b>: belum bisa dibilang benar atau salah sebelum x diganti angka. Bedanya, persamaan biasanya punya <b>satu</b> jawaban, pertidaksamaan punya <b>banyak</b> jawaban.')+
   p('<b>Linear satu variabel</b> artinya hanya ada <b>satu huruf</b> (misalnya x) dan pangkatnya <b>satu</b>. Contoh: <b>2x + 3 &gt; 11</b>.')+
   coba('Manakah yang merupakan pertidaksamaan linear satu variabel?',['3 + 4 = 7','2x + 3 &gt; 11','x² &gt; 9','5 &lt; 8'],1,'2x + 3 > 11 punya satu variabel (x) berpangkat satu dan memakai tanda >. "3 + 4 = 7" memakai =, "x² > 9" berpangkat dua, dan "5 < 8" tidak punya variabel.')+
   coba('Manakah yang merupakan kalimat terbuka (belum bisa dinilai benar atau salah)?',['9 &gt; 4','7 − 2 = 5','x + 2 &lt; 6','10 ≤ 100 − 2'],2,'Hanya x + 2 < 6 yang memuat huruf x. Nilai benar atau salahnya bergantung pada x. Tiga yang lain sudah pasti benar atau salah.')),
  ('Cara membaca tanda',
   fig(peta_simbol([('<','kurang dari'),('>','lebih dari'),('≤','kurang dari atau sama dengan'),('≥','lebih dari atau sama dengan')],'Empat tanda pertidaksamaan'))+
   p('Garis di bawah tanda ≤ dan ≥ artinya “<b>atau sama dengan</b>”. Jadi nilai batasnya <b>ikut</b> menjadi penyelesaian. Pada &lt; dan &gt;, nilai batasnya <b>tidak ikut</b>.')+
   coba('Nilai x = 5 memenuhi pertidaksamaan yang mana?',['x &lt; 5','x &gt; 5','x ≤ 5','x &gt; 6'],2,'Tanda ≤ berarti "kurang dari atau sama dengan", sehingga 5 ikut. Pada x < 5 dan x > 5, angka 5 tidak ikut; pada x > 6, 5 terlalu kecil.')+
   coba('Pertidaksamaan −4 ≤ x sama artinya dengan ...',['x ≤ −4','x ≥ −4','x &lt; −4','x &gt; −4'],1,'Bacalah dari sisi x: “−4 kurang dari atau sama dengan x” berarti x lebih besar atau sama dengan −4. Jadi x ≥ −4.')),
  ('Menggambar pada garis bilangan',
   fig(garis_bilangan([('x > 3',3,False,'kanan'),('x ≥ 3',3,True,'kanan'),('x < 3',3,False,'kiri'),('x ≤ 3',3,True,'kiri')],0,6,'Empat bentuk penyelesaian pada garis bilangan'))+
   p('<b>Lingkaran kosong</b>: batas tidak ikut (&lt; atau &gt;). <b>Lingkaran penuh</b>: batas ikut (≤ atau ≥). Arsiran ke <b>kanan</b> untuk nilai lebih besar, ke <b>kiri</b> untuk nilai lebih kecil.')+
   coba('Garis bilangan memiliki lingkaran penuh di 3 dengan arsiran ke kiri. Pertidaksamaannya?',['x &gt; 3','x ≥ 3','x &lt; 3','x ≤ 3'],3,'Lingkaran penuh berarti batas ikut (≤ atau ≥), dan arsiran ke kiri berarti nilai lebih kecil. Jadi x ≤ 3.')),
  ('Menulis himpunan penyelesaian',
   p('Penyelesaian pertidaksamaan ditulis sebagai <b>himpunan penyelesaian (HP)</b>. Contoh: <b>HP = {x | x &lt; 3, x ∈ R}</b>. Dibaca: “himpunan semua x sedemikian sehingga x kurang dari 3, dengan x bilangan real”.')+
   p('Cara lain adalah <b>notasi interval</b>: x ≤ 3 ditulis <b>(−∞, 3]</b>. Kurung biasa “(” berarti batas tidak ikut, kurung siku “]” berarti batas ikut.')+
   p('<b>Bilangan real</b> adalah semua bilangan pada garis bilangan, termasuk pecahan dan desimal. Bila soal meminta x <b>bilangan bulat</b>, HP berupa daftar bilangan bulat saja, misalnya {…, 0, 1, 2}.')+
   coba('Penyelesaian x ≥ 2 untuk x bilangan real ditulis ...',['HP = {x | x &gt; 2, x ∈ R}','HP = {x | x ≥ 2, x ∈ R}','HP = {x | x ≤ 2, x ∈ R}','HP = {2}'],1,'Tanda ≥ memuat 2, jadi x ≥ 2. Pada HP = {x | x > 2} angka 2 tidak ikut, dan {2} hanya memuat satu angka.')+
   coba('Notasi interval (−∞, 3] berarti ...',['x &lt; 3','x ≤ 3','x ≥ 3','x &gt; 3'],1,'Tanda (−∞ berarti tak terbatas ke kiri, dan 3] berarti 3 ikut. Jadi semua x yang kurang dari atau sama dengan 3.')),
  ('Mengecek dengan mencoba nilai',
   p('Cara paling mudah memeriksa jawaban: <b>masukkan nilai x</b> ke pertidaksamaan. Jika hasilnya benar, nilai itu penyelesaian.')+
   p('Contoh: apakah x = 4 memenuhi <b>3x − 2 ≥ 10</b>? Hitung 3(4) − 2 = 10, dan 10 ≥ 10 benar. Jadi <b>ya</b>, x = 4 memenuhi (karena tanda ≥ memuat “sama dengan”).')+
   coba('Manakah nilai x yang memenuhi 2x + 1 &gt; 9?',['x = 3','x = 4','x = 5','x = 0'],2,'Coba satu per satu: 2(5)+1 = 11 > 9 benar. Untuk x = 4, 2(4)+1 = 9 dan 9 > 9 salah (harus lebih besar, bukan sama dengan).')),
  ('Boleh menambah, mengurangi, mengalikan, membagi',
   p('Seperti pada persamaan, kedua ruas boleh diberi operasi yang sama. Pertidaksamaan baru yang didapat punya <b>penyelesaian yang sama</b> dengan yang lama, sehingga disebut <b>pertidaksamaan ekuivalen</b>. Itulah dasar cara menyelesaikannya.')+
   ul('Ditambah atau dikurangi bilangan yang sama: tanda <b>tetap</b>.','Dikali atau dibagi bilangan <b>positif</b>: tanda <b>tetap</b>.','Dikali atau dibagi bilangan <b>negatif</b>: tanda <b>berbalik</b> (kita bahas di slide berikutnya).')+
   coba('Penyelesaian x − 5 ≤ 3 adalah ...',['x ≤ −2','x ≥ 8','x ≤ 8','x ≤ 2'],2,'Tambahkan 5 ke kedua ruas: x ≤ 3 + 5 = 8. Menambah bilangan tidak mengubah tanda.')),
  ('Awas: bilangan negatif membalik tanda',
   fig(cermin_bilangan('Mengalikan 2 < 5 dengan −1 menukar urutannya'))+
   p('Pada garis bilangan, 2 di kiri 5. Setelah dikali −1, letaknya tertukar: −2 menjadi di <b>kanan</b> −5. Karena urutannya tertukar, tanda <b>harus berbalik</b>.')+
   coba('Jika kedua ruas dikali bilangan negatif, tanda pertidaksamaan ...',['hilang','menjadi sama dengan','berbalik','tetap'],2,'Mengalikan atau membagi dengan bilangan negatif menukar urutan bilangan, sehingga < menjadi >, dan ≤ menjadi ≥.')),
  ('Langkah menyelesaikan',
   fig(langkah_aljabar([('3x − 4 ≥ 8','tambah 4 di kedua ruas'),('3x ≥ 12','bagi 3 (tanda tetap)'),('x ≥ 4',None)],'Menyelesaikan 3x − 4 ≥ 8'))+
   p('Dua langkah: <b>(1)</b> pindahkan bilangan tanpa huruf ke satu sisi, <b>(2)</b> bagi dengan koefisien x. Bila koefisien <b>negatif</b>, balik tandanya.')+
   coba('Penyelesaian 4x + 1 ≤ 13 adalah ...',['x ≤ 3','x ≥ 3','x ≤ 12','x ≤ 3,5'],0,'Kurangi 1: 4x ≤ 12. Bagi 4 (positif, tanda tetap): x ≤ 3.')),
  ('Kesalahan yang sering terjadi',
   p('Kenali jebakan ini supaya tidak terkecoh pada soal.')+
   salah_benar(('−2x &lt; 10 → x &lt; −5 (tanda lupa dibalik)','−2x &lt; 10 → x &gt; −5 (dibagi negatif, tanda berbalik)'),('x &gt; 3: bilangan bulat terkecil adalah 3','x &gt; 3: 3 tidak ikut, jadi yang terkecil <b>4</b>'),('3x ≥ 12 → x ≥ 12 (lupa dibagi)','3x ≥ 12 → x ≥ 4 (dibagi 3)'),('2x + 3 &gt; 11 → 2x &gt; 14 (3 dijumlah)','2x + 3 &gt; 11 → 2x &gt; 8 (3 dikurangkan)'))),
  ('Bilangan bulat terkecil dan terbesar',
   fig(garis_bilangan([('x < 7',7,False,'kiri',[3,4,5,6]),('x > 3',3,False,'kanan',[4,5,6,7])],2,8,'Bilangan bulat yang memenuhi'))+
   p('Pada x &lt; 7, angka 7 <b>tidak ikut</b>, jadi bilangan bulat terbesar adalah <b>6</b>. Pada x &gt; 3, angka 3 tidak ikut, jadi yang terkecil adalah <b>4</b>. Bila tandanya ≤ atau ≥, batasnya ikut.')+
   coba('Bilangan bulat terkecil yang memenuhi x &gt; −2 adalah ...',['−2','−1','0','−3'],1,'−2 tidak ikut karena tandanya >. Bilangan bulat tepat setelah −2 adalah −1.')+
   coba('HP dari 3 − 6x ≥ 13 − x untuk x bilangan bulat adalah ...',['{…, −5, −4, −3}','{−2, −1, 0, …}','{…, −4, −3, −2}','{−3, −2, −1, …}'],2,'Kumpulkan x: 3 − 13 ≥ 6x − x, jadi −10 ≥ 5x. Bagi 5: −2 ≥ x, yaitu x ≤ −2. Bilangan bulat yang memenuhi: …, −4, −3, −2 (−2 ikut karena ≤).')),
  ('Variabel di kedua ruas',
   p('Kumpulkan suku x di <b>satu ruas</b>, bilangan biasa di ruas lain. Kurangi atau tambahkan, jangan lupa lakukan di kedua ruas.')+
   fig(langkah_aljabar([('5x − 3 < 2x + 9','kurangi 2x di kedua ruas'),('3x − 3 < 9','tambah 3 di kedua ruas'),('x < 4',None)],'Menyelesaikan 5x − 3 < 2x + 9'))+
   coba('Penyelesaian 3x + 2 &gt; x + 10 adalah ...',['x &gt; 4','x &gt; 6','x &lt; 4','x &gt; 12'],0,'Kurangi x: 2x + 2 > 10. Kurangi 2: 2x > 8. Bagi 2: x > 4.')),
  ('Pertidaksamaan “antara”',
   p('Kadang ada <b>dua batas sekaligus</b>. “Berat badan ayah <b>antara</b> 55 dan 60 kg” berarti lebih dari 55 <b>dan</b> kurang dari 60. Ditulis <b>55 &lt; b &lt; 60</b>. Kata “antara” tidak memuat batasnya.')+
   p('Bila kalimatnya “<b>paling sedikit</b> 55 dan <b>paling banyak</b> 60”, kedua batas ikut: <b>55 ≤ b ≤ 60</b>.')+
   coba('Usia pendaftar harus antara 25 dan 30 tahun. Model yang tepat untuk usia u adalah ...',['25 &lt; u &lt; 30','25 ≤ u ≤ 30','u &gt; 25','u &lt; 30'],0,'"Antara" tidak memuat batasnya, dan ada dua batas sekaligus. Jadi 25 < u < 30.')+
   coba('Tinggi anak t paling sedikit 150 cm dan paling banyak 170 cm. Modelnya ...',['150 &lt; t &lt; 170','150 ≤ t ≤ 170','t ≥ 170','150 ≤ t &lt; 170'],1,'"Paling sedikit" dan "paling banyak" memuat batasnya, sehingga kedua tandanya ≤ : 150 ≤ t ≤ 170.')),
  ('Menyelesaikan pertidaksamaan ganda',
   p('Pertidaksamaan ganda seperti <b>1 &lt; 2x + 3 &lt; 9</b> punya <b>tiga bagian</b>. Kerjakan ketiganya <b>sekaligus</b>: operasi yang sama untuk kiri, tengah, dan kanan.')+
   fig(langkah_aljabar([('1 < 2x + 3 < 9','kurangi 3 di ketiga bagian'),('−2 < 2x < 6','bagi 2 (positif, tanda tetap)'),('−1 < x < 3',None)],'Menyelesaikan 1 < 2x + 3 < 9'))+
   p('Bila dikali atau dibagi bilangan <b>negatif</b>, kedua tanda berbalik <b>dan urutan bagian ikut tertukar</b>.')+
   coba('Penyelesaian 3 ≤ 5 − x &lt; 7 adalah ...',['−2 &lt; x ≤ 2','−2 ≤ x &lt; 2','2 ≤ x &lt; −2','−2 &lt; x &lt; 2'],0,'Kurangi 5: −2 ≤ −x < 2. Kalikan −1: tanda berbalik dan urutan tertukar, sehingga 2 ≥ x > −2, yaitu −2 < x ≤ 2. Cek: x = 2 memberi 5 − 2 = 3 (memenuhi ≤ 3), sedangkan x = −2 memberi 7 (tidak memenuhi < 7).')),
  ('Dari cerita ke pertidaksamaan',
   foto('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/jembatan_800.jpg','Rambu batas beban 10 ton di jembatan','Rambu batas beban 10 ton di jembatan','Foto: Judgefloro, domain publik, via <a href="https://commons.wikimedia.org/wiki/File:10-ton_weight_limit_sign_at_the_Old_Sta._Mesa_Bridge_-_1.jpg">Wikimedia Commons</a>')+
   p('Rambu di jembatan: <b>10 T</b> berarti beban kendaraan <b>tidak lebih dari 10 ton</b>. Kita tulis b ≤ 10, dengan b = beban dalam ton.')+
   fig(baris_kata([('lebih dari 12','x > 12','biru'),('kurang dari 12','x < 12','hijau'),('paling sedikit 12','x ≥ 12','kuning'),('tidak kurang dari 12','x ≥ 12','kuning'),('paling banyak 12','x ≤ 12','ungu'),('tidak lebih dari 12','x ≤ 12','ungu')],'Kata kunci soal cerita'))+
   p('Kata lain: <b>minimal</b> = paling sedikit, <b>maksimal</b> = paling banyak. Ingat: “tidak lebih dari” berarti boleh <b>sama</b>, jadi tandanya ≤.')+
   p('Langkah: <b>(1)</b> beri nama pada yang dicari, misal umur Ali = x. <b>(2)</b> cari kata kunci. <b>(3)</b> tulis pertidaksamaannya.')+
   coba('Umur Ali (x) lebih dari 12 tahun. Model yang tepat adalah ...',['x &gt; 12','x = 12','x &lt; 12','x ≤ 12'],0,'"Lebih dari" berarti >, dan 12 tidak ikut. Jadi x > 12. Itu artinya Ali sudah 13 tahun atau lebih.')+
   coba('Tinggi badan (t) penumpang paling sedikit 150 cm. Model yang tepat adalah ...',['t &gt; 150','t &lt; 150','t ≥ 150','t ≤ 150'],2,'"Paling sedikit" berarti boleh 150 cm atau lebih, sehingga t ≥ 150.')+
   coba('Syarat menjadi pramuka: usia kurang dari 18 tahun. Bila x adalah usiamu sekarang, 4 tahun lagi kamu masih memenuhi syarat. Modelnya ...',['x + 4 &gt; 18','x + 4 ≥ 18','x + 4 &lt; 18','x − 4 &lt; 18'],2,'“4 tahun lagi” berarti usiamu menjadi x + 4. Syaratnya kurang dari 18, jadi x + 4 < 18.')),
  ('Enam langkah soal cerita',
   p('Soal cerita lebih mudah bila dikerjakan <b>berurutan</b>:')+
   ul('<b>Catat</b> yang diketahui dan ditanya, lalu beri nama pada yang dicari.','<b>Buat model</b>: ubah kata kunci menjadi tanda.','<b>Selesaikan</b> pertidaksamaannya.','<b>Tafsirkan</b> hasilnya sesuai cerita. Bila yang dihitung benda utuh (orang, buku), pakai bilangan <b>bulat</b>.','<b>Cek</b> dengan memasukkan nilai batas ke model.','<b>Simpulkan</b> dalam kalimat jawaban.')+
   coba('Model menghasilkan n ≥ 3,2 untuk banyak kursi yang dibutuhkan. Banyak kursi paling sedikit adalah ...',['3','3,2','4','5'],2,'Kursi harus bulat dan n harus paling sedikit 3,2. Tiga kursi kurang dari 3,2, jadi yang terkecil adalah 4.')),
  ('Soal cerita: dari model sampai jawaban',
   p('Tarif taksi <b>Rp8.000 (tetap)</b> ditambah <b>Rp3.000 per km</b>. Uang Rina Rp35.000. Berapa km terjauh? Misal jarak = k km. Biaya tetap dibayar <b>sekali</b>, hanya tarif per km yang dikali k.')+
   fig(langkah_aljabar([('8.000 + 3.000k ≤ 35.000','kurangi 8.000'),('3.000k ≤ 27.000','bagi 3.000'),('k ≤ 9  →  9 km',None)],'Soal cerita dengan biaya tetap'))+
   p('<b>Tafsirkan:</b> jarak boleh 9 km atau kurang, jadi yang terjauh 9 km. <b>Cek:</b> k = 9 memberi 8.000 + 27.000 = 35.000, tepat sama dengan uang Rina (benar untuk ≤). <b>Simpulkan:</b> Rina dapat naik taksi paling jauh <b>9 km</b>.')+
   coba('Pensil seharga Rp2.000 per buah. Uang Budi Rp9.000. Paling banyak pensil yang bisa dibeli adalah ...',['4','5','4,5','3'],0,'Model: 2.000p ≤ 9.000, sehingga p ≤ 4,5. Jumlah pensil harus bulat, jadi paling banyak 4.')+
   coba('Mobil box berdaya angkut tidak lebih dari 1.000 kg. Berat sopir 70 kg dan tiap kotak 30 kg. Paling banyak kotak yang bisa diangkut adalah ...',['30','31','32','33'],1,'Sopir ikut dihitung: 30k + 70 ≤ 1.000, jadi 30k ≤ 930 dan k ≤ 31. Jawaban 33 muncul bila berat sopir lupa dikurangkan (1.000 ÷ 30).')),
  ('Soal rata-rata nilai',
   p('Rata-rata = jumlah nilai ÷ banyak nilai. Bila yang dibatasi adalah rata-rata, tulis <b>(jumlah nilai) ÷ banyak ≥ target</b>, lalu cari nilai yang masih kurang.')+
   fig(langkah_aljabar([('(80+85+90+75+x) / 5 ≥ 85','jumlah nilai: 330 + x'),('330 + x ≥ 425','kali 5, lalu kurangi 330'),('x ≥ 95',None)],'Nilai ke-5 agar rata-rata paling sedikit 85'))+
   coba('Empat nilai Dina: 70, 80, 90, 80. Agar rata-rata lima nilainya paling sedikit 82, nilai kelima minimal ...',['80','82','90','92'],2,'Jumlah empat nilai = 320. Model: (320 + x) ÷ 5 ≥ 82, jadi 320 + x ≥ 410 (karena 82 × 5 = 410) dan x ≥ 90. Dengan nilai 90 rata-ratanya tepat 82.')),
  ('Soal bangun datar',
   p('Panjang sisi dalam soal bangun sering berbentuk <b>(2x − 1)</b>. Rumus luas atau keliling dijadikan pertidaksamaan, dan ingat: <b>ukuran harus positif</b>, jadi 2x − 1 &gt; 0.')+
   fig(langkah_aljabar([('½ · (2x − 1) · 6 ≤ 33','sederhanakan: 3(2x − 1) ≤ 33'),('6x − 3 ≤ 33','tambah 3, bagi 6'),('x ≤ 6',None)],'Luas segitiga tidak lebih dari 33 cm²'))+
   p('Alas harus positif: 2x − 1 &gt; 0, sehingga x &gt; ½. Jadi penyelesaian lengkapnya <b>½ &lt; x ≤ 6</b>.')+
   coba('Persegi panjang berukuran 8 cm × (2x − 3) cm, luasnya tidak lebih dari 40 cm². Nilai x yang mungkin ...',['x ≤ 4','x ≥ 4','1,5 &lt; x ≤ 4','x &gt; 1,5'],2,'Luas: 8(2x − 3) ≤ 40, jadi 2x − 3 ≤ 5 dan x ≤ 4. Lebar harus positif: 2x − 3 > 0, jadi x > 1,5. Gabungan: 1,5 < x ≤ 4.')),
 ],
[('Contoh 1',lx('Diketahui pertidaksamaan 3x + 17 ≤ 7 − 2x. Pernyataan yang menunjukkan himpunan penyelesaiannya adalah ...',['Lingkaran penuh di −2, arsiran ke kiri (x ≤ −2)','Lingkaran kosong di −2, arsiran ke kiri (x &lt; −2)','Lingkaran penuh di −2, arsiran ke kanan (x ≥ −2)','Lingkaran penuh di 2, arsiran ke kiri (x ≤ 2)'],0,['Pindahkan suku x ke kiri dan bilangan ke kanan. Tambah 2x di kedua ruas: <b>5x + 17 ≤ 7</b>.','Kurangi 17: <b>5x ≤ −10</b>.','Bagi 5 (positif, tanda tetap): <b>x ≤ −2</b>.'],'Tanda ≤ berarti −2 ikut (<b>lingkaran penuh</b>) dan nilainya lebih kecil (<b>arsiran ke kiri</b>).',sumber='Soal TKA · pilihan gambar ditulis ulang')),
  ('Contoh 2',lx('Biaya jasa antar: Rp12.000 (tetap) + Rp4.000 per km. Anggaran pelanggan tidak lebih dari Rp40.000. Bila x adalah jarak (km), model dan jarak maksimumnya adalah ...',['4.000x + 12.000 ≤ 40.000; maksimum 7 km','4.000x + 12.000 ≥ 40.000; minimum 7 km','4.000x + 12.000 ≤ 40.000; maksimum 10 km','16.000x ≤ 40.000; maksimum 2,5 km'],0,['“Tidak lebih dari” berarti ≤. Modelnya: <b>4.000x + 12.000 ≤ 40.000</b>.','Kurangi 12.000: <b>4.000x ≤ 28.000</b>.','Bagi 4.000: <b>x ≤ 7</b>.'],'Jarak maksimum <b>7 km</b>. Jika 8 km, biayanya Rp44.000 dan melebihi anggaran.',sumber='Soal TKA · Simulasi Pusmendik, dijadikan satu jawaban')),
 ],
 ['Pertidaksamaan memakai &lt;, &gt;, ≤, ≥; penyelesaiannya banyak nilai.','Lingkaran kosong untuk &lt; dan &gt;; lingkaran penuh untuk ≤ dan ≥.','Tambah, kurang, kali, bagi bilangan positif: tanda tetap.','Kali atau bagi bilangan negatif: tanda berbalik.','Bilangan bulat batas: periksa apakah batasnya ikut atau tidak.','HP ditulis {x | x &lt; a, x ∈ R} atau (−∞, a); “antara a dan b” berarti a &lt; x &lt; b.','Ukuran bangun harus positif; rata-rata: jumlah ÷ banyak.','Soal cerita: catat, buat model, selesaikan, tafsirkan, cek, simpulkan.'],
 []),
]
MATERI[0]['hero']=fig(garis_bilangan([('x ≥ 2',2,True,'kanan'),('x < 5',5,False,'kiri')],0,7,'Pertidaksamaan pada garis bilangan'))

def _pisah(m):
    baru = []
    for j, h in m['konsep']:
        k = h.find('<div class="mc coba"')
        if k < 0: baru.append((j, h)); continue
        baru.append((j, h[:k])); baru.append(('Coba: ' + j, '<p>Uji dirimu dulu sebelum lanjut.</p>' + h[k:]))
    m['konsep'] = baru
_pisah(MATERI[0])


# Dua soal TKA asli sudah ada di Paket Soal topik ini (bank, aktif), jadi kartu Contoh tidak ditampilkan lagi.
MATERI[0]['contoh'] = []

# Soal bank (awalan prompt) -> bagian materi yang menjelaskannya; dipakai halaman hasil untuk "Baca lagi".
MATERI[0]['peta'] = {
    'Boleh menambah, mengurangi, mengalikan, membagi': ['Penyelesaian x + 9'],
    'Awas: bilangan negatif membalik tanda': ['Penyelesaian −3x < 12', 'Jika kedua ruas pertidaksamaan 6 < 10'],
    'Langkah menyelesaikan': ['Penyelesaian 5x + 3'],
    'Bilangan bulat terkecil dan terbesar': ['Bilangan bulat terbesar yang memenuhi x ≤', 'Bilangan bulat terkecil yang memenuhi 2x'],
    'Variabel di kedua ruas': ['Diketahui pertidaksamaan sebagai berikut'],
    'Menggambar pada garis bilangan': ['Diketahui pertidaksamaan sebagai berikut'],
    'Menulis himpunan penyelesaian': ['Diketahui pertidaksamaan sebagai berikut'],
    'Enam langkah soal cerita': ['Sebuah jasa pengantaran'],
        'Dari cerita ke pertidaksamaan': ['Tinggi badan Raka (t)'],
    'Soal cerita: dari model sampai jawaban': ['Sebuah jasa pengantaran'],
}

# Soal resmi pemerintah (scripts/tambah-soal-ptlsv-resmi.mjs) -> kartu penjelasnya. Satu soal dipetakan ke satu kartu.
def _tambah(kartu, *awalan):
    MATERI[0]['peta'].setdefault(kartu, []).extend(awalan)
_tambah('Mengecek dengan mencoba nilai', 'Di antara nilai berikut yang merupakan', 'Manakah pertidaksamaan berikut yang salah')
_tambah('Langkah menyelesaikan', 'Himpunan selesaian dari pertidaksamaan 2x', 'Penyelesaian dari (7x', 'Penyelesaian dari 8x − (5x', 'Penyelesaian dari ½x')
_tambah('Awas: bilangan negatif membalik tanda', 'Jika −(3y')
_tambah('Variabel di kedua ruas', 'Penyelesaian dari 2x − 6')
_tambah('Menulis himpunan penyelesaian', 'Himpunan penyelesaian dari 3 − 6x')
_tambah('Menyelesaikan pertidaksamaan ganda', 'Himpunan penyelesaian dari 6 < 2')
_tambah('Dari cerita ke pertidaksamaan', 'Dua kali suatu bilangan x lebih besar')
_tambah('Soal bangun datar', 'Panjang suatu persegi panjang 4 cm', 'Tanah berbentuk persegi panjang berukuran panjang 20', 'Tanah seluas minimal', 'Tanah berbentuk persegi panjang berukuran panjang 30', 'Panjang diagonal belah ketupat')
_tambah('Soal rata-rata nilai', 'Andri mendapat gaji')
_tambah('Enam langkah soal cerita', 'Alif memiliki uang', 'Seekor paus', 'Mobil box (sekali jalan paling banyak')
_tambah('Soal cerita: dari model sampai jawaban', 'Kelas membuka stan', 'Kamu memiliki Rp180.000', 'Mobil box dapat mengangkut', 'Mobil box berdaya angkut', 'Pak Fredy (60 kg)')

# Soal resmi BERGAMBAR (scripts/tambah-soal-ptlsv-bergambar.mjs)
_tambah('Soal bangun datar', 'Bentuk pertidaksamaan berikut yang menyatakan bahwa bangun', 'Pak Toni ingin memasang pagar', 'Tentukan nilai x sehingga volume balok')
_tambah('Menulis himpunan penyelesaian', 'Di antara garis bilangan berikut yang menunjukkan selesaian', 'Berikut adalah gambar himpunan penyelesaian dari suatu PtLSV')
_tambah('Menggambar pada garis bilangan', 'Perhatikan garis bilangan berikut.')
_tambah('Dari cerita ke pertidaksamaan', 'Pak Bayu mempunyai kayu balok', 'Sebuah almari di koperasi siswa')
_tambah('Mengecek dengan mencoba nilai', 'Muhalim memiliki tiga batang besi')


# ====== Audit cakupan (docs/materi-tera/audit/mat9_ptlsv.md): kartu penutup celah ======
def _kartu(judul, html):
    """Satu kartu; blok Coba dipisah jadi kartu 'Coba: <judul>' seperti _pisah()."""
    k = html.find('<div class="mc coba"')
    if k < 0: return [(judul, html)]
    return [(judul, html[:k]), ('Coba: ' + judul, '<p>Uji dirimu dulu sebelum lanjut.</p>' + html[k:])]

def _sisip(setelah, *kartu):
    """Sisipkan kartu baru sesudah kartu 'setelah' (dan kartu Coba-nya bila ada)."""
    daftar = MATERI[0]['konsep']; judul = [j for j, _ in daftar]
    i = judul.index(setelah)
    if i + 1 < len(daftar) and daftar[i + 1][0] == 'Coba: ' + setelah: i += 1
    baru = [t for j, h in kartu for t in _kartu(j, h)]
    MATERI[0]['konsep'] = daftar[:i + 1] + baru + daftar[i + 1:]

def _pindah(awalan, dari, ke):
    peta = MATERI[0]['peta']
    peta[dari] = [a for a in peta.get(dari, []) if a != awalan]
    peta.setdefault(ke, []).append(awalan)

# N11: pertidaksamaan -> garis bilangan (arah sebaliknya) + uji nilai negatif
_sisip('Menggambar pada garis bilangan',
 ('Dari pertidaksamaan ke garis bilangan',
  p('Sekarang arahnya dibalik: kamu punya pertidaksamaan, lalu menggambar penyelesaiannya. Langkahnya <b>selesaikan dulu</b>, baru <b>gambar</b>.')+
  fig(langkah_aljabar([('2x − 4 ≥ 6','tambah 4'),('2x ≥ 10','bagi 2 (positif)'),('x ≥ 5','lingkaran penuh di 5, arsiran ke kanan')],'Dari 2x − 4 ≥ 6 ke garis bilangan'))+
  fig(garis_bilangan([('x ≥ 5',5,True,'kanan')],2,8,'Penyelesaian 2x − 4 ≥ 6'))+
  p('<b>Memeriksa gambar:</b> ambil satu angka di daerah arsiran, misal 7. 2(7) − 4 = 10, dan 10 ≥ 6 benar. Angka di luar arsiran, misal 3, memberi 2 ≥ 6 yang salah.')+
  coba('Pertidaksamaan 3x + 1 &lt; 10. Gambar penyelesaiannya adalah ...',['lingkaran kosong di 3, arsiran ke kiri','lingkaran penuh di 3, arsiran ke kiri','lingkaran kosong di 3, arsiran ke kanan','lingkaran kosong di 9, arsiran ke kiri'],0,'3x + 1 < 10 → 3x < 9 → x < 3. Tanda < berarti lingkaran kosong, dan "kurang dari" berarti arsiran ke kiri.')+
  coba('Apakah x = −2 memenuhi 1 − 3x &gt; 5?',['ya, 1 − 3(−2) = 7 dan 7 &gt; 5','tidak, 1 − 3(−2) = −5','ya, 1 − 3(−2) = 5','tidak, karena −2 negatif'],0,'Ganti x dengan −2: 1 − 3(−2) = 1 + 6 = 7. Karena 7 > 5, nilai itu memenuhi. Hati-hati: −3 dikali −2 hasilnya positif.')))

# N1: sederhanakan dulu (kurung, tanda minus)
_sisip('Langkah menyelesaikan',
 ('Sederhanakan dulu: kurung dan suku sejenis',
  p('Kadang pertidaksamaan memuat <b>kurung</b>. Buka kurung dulu, gabungkan <b>suku sejenis</b> (yang sama-sama memuat x, atau sama-sama bilangan), baru selesaikan.')+
  p('<b>Awas:</b> tanda <b>minus di depan kurung</b> membalik tanda semua yang ada di dalam: <b>−(2x − 3) = −2x + 3</b>.')+
  fig(langkah_aljabar([('6x − (2x − 3) ≥ 15','buka kurung: −(2x − 3) = −2x + 3'),('6x − 2x + 3 ≥ 15','gabung suku x: 4x + 3 ≥ 15'),('4x ≥ 12','bagi 4'),('x ≥ 3',None)],'Menyederhanakan sebelum menyelesaikan'))+
  coba('Penyelesaian 5x − (3x + 4) &lt; 10 adalah ...',['x &lt; 7','x &lt; 3','x &gt; 7','x &lt; 14'],0,'Buka kurung: 5x − 3x − 4 < 10, jadi 2x − 4 < 10, 2x < 14, x < 7. Jawaban x < 3 muncul bila −(3x + 4) dibuka menjadi −3x + 4 (lupa membalik tanda di dalam kurung).')+
  coba('Penyelesaian −(x − 4) ≥ 2(x − 1) adalah ...',['x ≤ 2','x ≥ 2','x ≤ −2','x ≤ 6'],0,'Buka kurung: −x + 4 ≥ 2x − 2. Kumpulkan: 6 ≥ 3x. Bagi 3: 2 ≥ x, yaitu x ≤ 2. Cek x = 0: −(0 − 4) = 4 dan 2(0 − 1) = −2, benar 4 ≥ −2.')))
_pindah('Penyelesaian dari (7x', 'Langkah menyelesaikan', 'Sederhanakan dulu: kurung dan suku sejenis')
_pindah('Penyelesaian dari 8x − (5x', 'Langkah menyelesaikan', 'Sederhanakan dulu: kurung dan suku sejenis')
_pindah('Jika −(3y', 'Awas: bilangan negatif membalik tanda', 'Sederhanakan dulu: kurung dan suku sejenis')

# N2: koefisien pecahan dan hasil pecahan
_sisip('Variabel di kedua ruas',
 ('Koefisien pecahan dan jawaban pecahan',
  p('Bila x dikali pecahan, misalnya <b>½x</b>, kalikan kedua ruas dengan <b>kebalikannya</b> supaya koefisien menjadi 1. Untuk ½x kalikan 2; untuk ¼x kalikan 4.')+
  fig(langkah_aljabar([('⅓x − 2 < 4','tambah 2'),('⅓x < 6','kali 3 (positif, tanda tetap)'),('x < 18',None)],'Koefisien pecahan'))+
  p('Jawaban juga boleh <b>pecahan</b>. Contoh: −4x ≥ 10, bagi −4 (negatif, tanda berbalik): x ≤ −10/4 = <b>−2½</b>. Bilangan campuran negatif: −2½ lebih kecil dari −2, bukan lebih besar.')+
  coba('Penyelesaian ¼x + 3 ≥ 5 adalah ...',['x ≥ 8','x ≥ 2','x ≥ 1/2','x ≥ 20'],0,'Kurangi 3: ¼x ≥ 2. Kalikan 4: x ≥ 8. Pilihan x ≥ 2 muncul bila lupa mengalikan 4.')+
  coba('Penyelesaian −4x ≥ 10 adalah ...',['x ≤ −2½','x ≥ −2½','x ≤ 2½','x ≥ 2½'],0,'Bagi −4 (negatif), tanda berbalik: x ≤ −10/4 = −2½. Tanda "≥" menjadi "≤" dan hasilnya tetap negatif.')))
_pindah('Penyelesaian dari ½x', 'Langkah menyelesaikan', 'Koefisien pecahan dan jawaban pecahan')

# N3: himpunan kosong
_sisip('Menyelesaikan pertidaksamaan ganda',
 ('Bila tidak ada bilangan bulat yang memenuhi',
  p('Untuk x <b>bilangan bulat</b>, kadang rentang penyelesaiannya <b>terlalu sempit</b>. Contoh: 1 &lt; 3x &lt; 2. Bagi 3: ⅓ &lt; x &lt; ⅔. Tidak ada bilangan bulat di antara ⅓ dan ⅔.')+
  p('Maka himpunan penyelesaiannya <b>kosong</b>, ditulis <b>{ }</b> atau <b>∅</b>. Itu jawaban yang sah, bukan salah hitung.')+
  coba('HP dari 2 &lt; 4x &lt; 3 untuk x bilangan bulat adalah ...',['{1}','{0}','{ }','{0, 1}'],2,'Bagi 4: ½ < x < ¾. Tidak ada bilangan bulat di antara ½ dan ¾, jadi HP = { }.')+
  coba('HP dari −1 &lt; 2x &lt; 1 untuk x bilangan bulat adalah ...',['{0}','{−1, 0, 1}','{ }','{−½, 0, ½}'],0,'Bagi 2: −½ < x < ½. Bilangan bulat di antaranya hanya 0, jadi HP = {0}. Pecahan seperti −½ tidak boleh karena x harus bulat.')))

# N4: rumus bangun (penyegar) dan N5: yang ditanya belum tentu x
_sisip('Soal rata-rata nilai',
 ('Rumus bangun yang sering muncul',
  p('Soal pertidaksamaan sering memakai rumus bangun. Ini <b>penyegar</b> dari pelajaran sebelumnya; hafalkan yang ini saja.')+
  tb(['Bangun','Rumus'],('Persegi panjang (luas)','Luas = p × l'),('Persegi panjang (keliling)','Keliling = 2(p + l)'),('Jajar genjang','Luas = alas × tinggi'),('Segitiga','Luas = ½ × alas × tinggi'),('Belah ketupat','Luas = ½ × d₁ × d₂ (d = diagonal)'),('Balok','Volume = p × l × t'),('Kerangka balok','Panjang rusuk seluruhnya = 4(p + l + t)'))+
  coba('Jajar genjang beralas (x + 2) cm dan tinggi 4 cm. Luasnya tidak lebih dari 40 cm². Pertidaksamaannya ...',['4(x + 2) ≤ 40','½ · 4(x + 2) ≤ 40','2(x + 6) ≤ 40','4 + x + 2 ≤ 40'],0,'Luas jajar genjang = alas × tinggi = (x + 2) × 4. "Tidak lebih dari 40" berarti ≤ 40. Pilihan dengan ½ adalah rumus segitiga.')+
  coba('Kawat sepanjang 100 cm dipakai untuk membuat kerangka balok berukuran p cm × 3 cm × 2 cm. Seluruh rusuk balok tidak boleh lebih panjang dari kawat itu. Pertidaksamaannya ...',['4(p + 3 + 2) ≤ 100','p · 3 · 2 ≤ 100','2(p + 3 + 2) ≤ 100','4p + 3 + 2 ≤ 100'],0,'Balok punya 12 rusuk: 4 rusuk tiap ukuran. Panjang seluruh rusuk = 4(p + 3 + 2). Pilihan p · 3 · 2 adalah rumus volume, bukan panjang rusuk.')),
 ('Yang ditanya belum tentu x',
  p('Kadang yang ditanya bukan x, tetapi <b>ekspresi</b> seperti lebar (4y + 2). Tulis dulu <b>apa yang ditanya</b>, lalu jangan lupa menghitungnya di akhir.')+
  fig(langkah_aljabar([('15(4y + 2) ≥ 150','luas ≥ 150, bagi 15'),('4y + 2 ≥ 10','ini sudah lebarnya'),('lebar ≥ 10 m',None)],'Persegi panjang: panjang 15 m, lebar (4y + 2) m'))+
  p('Kata <b>minimal</b> pada luas membuat <b>biaya minimal</b>: biaya terkecil terjadi pada luas terkecil. Jadi biaya minimal = luas minimal × harga per m².')+
  coba('Persegi panjang berukuran panjang 12 m dan lebar (3y − 1) m. Luasnya tidak lebih dari 96 m². Lebar paling besar adalah ...',['8 m','3 m','96 m','12 m'],0,'12(3y − 1) ≤ 96, jadi 3y − 1 ≤ 8. Itu sudah lebarnya, jadi lebar paling besar 8 m. Jawaban 3 m adalah nilai y (y ≤ 3), bukan lebar.')+
  coba('Tanah seluas minimal 50 m² akan dibangun. Biaya membangun Rp1.500.000 per m². Biaya minimal yang disediakan adalah ...',['Rp75.000.000','Rp50.000.000','Rp7.500.000','Rp750.000.000'],0,'Luas minimal 50 m², jadi biaya minimal = 50 × 1.500.000 = 75.000.000.')))
_pindah('Tanah berbentuk persegi panjang berukuran panjang 20', 'Soal bangun datar', 'Yang ditanya belum tentu x')
_pindah('Tanah seluas minimal', 'Soal bangun datar', 'Yang ditanya belum tentu x')
_pindah('Tanah berbentuk persegi panjang berukuran panjang 30', 'Soal bangun datar', 'Yang ditanya belum tentu x')
_pindah('Bentuk pertidaksamaan berikut yang menyatakan bahwa bangun', 'Soal bangun datar', 'Rumus bangun yang sering muncul')
_pindah('Pak Toni ingin memasang pagar', 'Soal bangun datar', 'Rumus bangun yang sering muncul')
_pindah('Tentukan nilai x sehingga volume balok', 'Soal bangun datar', 'Rumus bangun yang sering muncul')
_pindah('Panjang diagonal belah ketupat', 'Soal bangun datar', 'Rumus bangun yang sering muncul')

# N6: membaca timbangan
_sisip('Bila tidak ada bilangan bulat yang memenuhi',
 ('Membaca timbangan miring',
  p('Pada timbangan, sisi yang <b>lebih berat turun</b>. Dari satu gambar kita dapat <b>satu pertidaksamaan</b>. Dua timbangan memberi <b>dua syarat sekaligus</b>, dan jawabannya adalah nilai yang memenuhi keduanya.')+
  fig(langkah_aljabar([('b < 5','Timbangan 1: satu batang lebih ringan dari 5 g'),('2b > 6','Timbangan 2: dua batang lebih berat dari 6 g, jadi b > 3'),('3 < b < 5',None)],'Dua timbangan, dua syarat'))+
  coba('Sebuah apel beratnya a gram. Pada satu timbangan, 3 apel lebih berat daripada beban 12 g. Pada timbangan lain, 1 apel lebih ringan daripada beban 6 g. Berat satu apel yang mungkin adalah ...',['3 g','4 g','5 g','6 g'],2,'3a > 12 berarti a > 4, dan a < 6. Gabungan: 4 < a < 6, jadi 5 g. Nilai 4 g dan 6 g tidak boleh karena batasnya tidak ikut.')))
_pindah('Muhalim memiliki tiga batang besi', 'Mengecek dengan mencoba nilai', 'Membaca timbangan miring')

# N7-N9: dua besaran, satuan, pembulatan ke atas
_sisip('Enam langkah soal cerita',
 ('Dua besaran yang berhubungan',
  p('Kalau ada dua jenis benda yang jumlahnya dibatasi, tulis <b>keduanya dengan satu huruf saja</b>. Misal bebek 20 ekor lebih banyak dari ayam: ayam = a, bebek = a + 20.')+
  fig(langkah_aljabar([('ayam a, bebek a + 20','bebek 20 lebih banyak'),('a + (a + 20) ≤ 100','jumlah tidak lebih dari 100'),('2a ≤ 80  →  a ≤ 40',None)],'Dua besaran, satu variabel'))+
  p('Model <b>"sisa"</b>: uang Rp200.000 dipakai membeli b barang seharga Rp5.000, dan sisanya tidak boleh kurang dari Rp120.000. Maka <b>200.000 − 5.000b ≥ 120.000</b>.')+
  coba('Kelereng merah 5 butir lebih sedikit daripada kelereng biru. Jumlah keduanya paling banyak 45. Bila kelereng biru b butir, pertidaksamaannya ...',['b + (b − 5) ≤ 45','b + (b + 5) ≤ 45','b − 5 ≤ 45','b + 5 ≤ 45'],0,'Merah 5 lebih sedikit dari biru, jadi merah = b − 5. Jumlah keduanya b + (b − 5), dan paling banyak 45 berarti ≤ 45.')+
  coba('Uang Rp200.000 dipakai membeli b buku seharga Rp8.000. Sisa uang tidak boleh kurang dari Rp100.000. Pertidaksamaannya ...',['200.000 − 8.000b ≥ 100.000','200.000 − 8.000b ≤ 100.000','200.000 + 8.000b ≥ 100.000','8.000b ≥ 100.000'],0,'Sisa uang = 200.000 − 8.000b. "Tidak boleh kurang dari" berarti ≥ 100.000.')),
 ('Samakan satuan dulu',
  p('Sebelum membuat model, <b>samakan satuannya</b>. 1 ton = 1.000 kg, 1 kg = 1.000 g, 1 jam = 60 menit.')+
  p('Contoh: truk berdaya angkut 2 ton, sopir 80 kg, tiap kotak 40 kg. Ubah 2 ton = 2.000 kg. Model: 80 + 40k ≤ 2.000, jadi k ≤ 48.')+
  coba('Kapasitas lift 0,5 ton. Berat Pak Dedi 70 kg dan tiap kardus 20 kg. Paling banyak kardus yang boleh dibawa Pak Dedi adalah ...',['21','22','25','18'],0,'0,5 ton = 500 kg. Model: 70 + 20k ≤ 500, jadi k ≤ 21,5. Kardus utuh, jadi paling banyak 21. Pilihan 25 muncul bila berat Pak Dedi lupa dihitung (500 ÷ 20).')),
 ('Paling sedikit berapa kali? Bulatkan ke atas',
  p('Untuk "paling sedikit berapa kali", <b>bagi</b> jumlah seluruhnya dengan kapasitas sekali jalan, lalu <b>bulatkan ke atas</b>. Contoh: 125 kotak, sekali angkut 30 kotak. 125 ÷ 30 = 4,17. Empat kali masih sisa, jadi <b>5 kali</b>.')+
  coba('Sebuah bus berkapasitas 40 kursi akan mengantar 170 siswa. Paling sedikit berapa kali perjalanan?',['4','5','6','170'],1,'170 ÷ 40 = 4,25. Empat kali masih menyisakan siswa, jadi harus 5 kali. Pembulatan ke atas, bukan ke bawah.')+
  coba('Satu kotak muat 12 buku. Untuk 100 buku, paling sedikit diperlukan kotak sebanyak ...',['8','9','10','12'],1,'100 ÷ 12 = 8,33. Delapan kotak belum cukup, jadi 9 kotak.')))
_pindah('Sebuah almari di koperasi siswa', 'Dari cerita ke pertidaksamaan', 'Dua besaran yang berhubungan')
_pindah('Alif memiliki uang', 'Enam langkah soal cerita', 'Dua besaran yang berhubungan')
_pindah('Mobil box berdaya angkut maksimal', 'Soal cerita: dari model sampai jawaban', 'Samakan satuan dulu')
_pindah('Mobil box (sekali jalan paling banyak 37', 'Enam langkah soal cerita', 'Paling sedikit berapa kali? Bulatkan ke atas')
_pindah('Mobil box (sekali jalan paling banyak 38', 'Enam langkah soal cerita', 'Paling sedikit berapa kali? Bulatkan ke atas')

# N10: model keuntungan
_sisip('Soal cerita: dari model sampai jawaban',
 ('Model keuntungan',
  p('<b>Untung = pendapatan − biaya</b>. Pendapatan = harga × banyak yang terjual. Contoh: jus Rp3.000 per gelas, biaya stan Rp50.000, untung paling sedikit Rp100.000. Model: 3.000n − 50.000 ≥ 100.000, jadi n ≥ 50.')+
  coba('Kue dijual Rp4.000 per buah. Biaya membuat kue Rp60.000. Untung paling sedikit Rp100.000. Banyak kue minimal yang harus terjual adalah ...',['40','25','15','160'],0,'Model: 4.000n − 60.000 ≥ 100.000, jadi 4.000n ≥ 160.000 dan n ≥ 40. Pilihan 25 muncul bila biaya dikurangkan, bukan ditambahkan, pada 100.000.')))
_pindah('Kelas membuka stan', 'Soal cerita: dari model sampai jawaban', 'Model keuntungan')

# J1: jalan pintas (pelengkap)
_sisip('Kesalahan yang sering terjadi',
 ('Jalan pintas: uji batas pada pilihan',
  p('Soal pilihan ganda sering menawarkan <b>x &gt; a</b>, <b>x &lt; a</b>, <b>x ≥ a</b>. Tanpa menghitung semuanya: <b>(1)</b> masukkan batas a ke pertidaksamaan asal. Bila "sama dengan" benar, batas ikut (≤ atau ≥); bila salah, batas tidak ikut. <b>(2)</b> masukkan satu angka di sisi arsiran; kalau benar, arah sudah tepat.')+
  p('Jalan pintas ini bekerja bila pilihan berbeda pada batas atau arah. Bila semua batasnya berbeda, hitung lengkap. Untuk soal "pilih semua yang benar", periksa pernyataan satu per satu.')+
  coba('Pertidaksamaan 5x + 2 &gt; 22. Pilihan yang benar adalah ...',['x &gt; 4','x &lt; 4','x &gt; 20','x &lt; 20'],0,'Uji batas 4: 5(4) + 2 = 22, dan 22 > 22 salah, jadi 4 tidak ikut. Uji x = 5: 27 > 22 benar, jadi arah ke kanan. Jadi x > 4. (Hitung lengkap: 5x > 20, x > 4.)')))

_tambah('Awas: bilangan negatif membalik tanda', 'Penyelesaian 7 − 2x')
MATERI[0]['hook'] = 'Rambu di depan sekolah: <b>maks. 30 km/jam</b>. Motor yang melaju 30 km/jam: boleh atau tidak? Bagaimana dengan 31? Matematika punya cara menulis aturan seperti ini.'
