from h2 import *
from svg import fig, garis_bilangan, peta_simbol, alur, timbangan, cermin_bilangan, langkah_aljabar, baris_kata
MAPEL='Matematika'; KELAS='Kelas 9'; SEMESTER=1; KURIKULUM='TKA'
MATERI=[
R(9,1,'Pertidaksamaan Linear Satu Variabel',
 ['Menyelesaikan pertidaksamaan linear satu variabel','Menggambar penyelesaiannya pada garis bilangan','Mengecek nilai x dengan substitusi','Menentukan bilangan bulat terkecil atau terbesar yang memenuhi','Menyusun dan menyelesaikan pertidaksamaan dari soal cerita'],
[('Pertidaksamaan di sekitar kita',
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
    'Boleh menambah, mengurangi, mengalikan, membagi': ['Penyelesaian x - 5'],
    'Awas: bilangan negatif membalik tanda': ['Penyelesaian -2x < 10', 'Jika kedua ruas dikali bilangan neg'],
    'Langkah menyelesaikan': ['Penyelesaian 3x - 4', 'Penyelesaian 2x + 3 > 11'],
    'Bilangan bulat terkecil dan terbesar': ['Bilangan bulat terbesar yang memenu', 'Nilai x bulat terkecil'],
    'Variabel di kedua ruas': ['Diketahui pertidaksamaan sebagai berikut'],
    'Menggambar pada garis bilangan': ['Diketahui pertidaksamaan sebagai berikut'],
    'Menulis himpunan penyelesaian': ['Diketahui pertidaksamaan sebagai berikut'],
    'Enam langkah soal cerita': ['Sebuah jasa pengantaran'],
    'Pertidaksamaan di sekitar kita': ['Umur Ali (x) lebih dari 12'],
    'Dari cerita ke pertidaksamaan': ['Umur Ali (x) lebih dari 12'],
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
