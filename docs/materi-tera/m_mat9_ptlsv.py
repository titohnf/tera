from h2 import *
from svg import fig, garis_bilangan, peta_simbol, alur
MAPEL='Matematika'; KELAS='Kelas 9'; SEMESTER=1; KURIKULUM='TKA'
MATERI=[
R(9,1,'Pertidaksamaan Linear Satu Variabel',
 ['Menyelesaikan pertidaksamaan linear satu variabel','Menggambar penyelesaiannya pada garis bilangan','Menentukan bilangan bulat terkecil atau terbesar yang memenuhi','Menyusun pertidaksamaan dari soal cerita'],
 [('Apa itu pertidaksamaan?',
   p('<b>Persamaan</b> memakai tanda “=” karena kedua sisi bernilai <b>sama</b>. <b>Pertidaksamaan</b> memakai tanda <b>&lt;, &gt;, ≤, atau ≥</b> karena kedua sisi <b>dibandingkan</b>.')+
   p('Pertidaksamaan linear satu variabel (PtLSV) hanya memuat <b>satu variabel</b> (misalnya x) yang berpangkat satu, contohnya <b>2x + 3 &gt; 11</b>.')+
   p('Penyelesaiannya bukan satu nilai, tetapi <b>banyak nilai</b> yang membuat pertidaksamaan benar.')),
  ('Cara membaca tanda',
   fig(peta_simbol([('<','kurang dari'),('>','lebih dari'),('≤','kurang dari atau sama dengan'),('≥','lebih dari atau sama dengan')],'Empat tanda pertidaksamaan'))+
   p('Tanda <b>≤</b> dan <b>≥</b> memuat “sama dengan”, jadi nilai batasnya <b>ikut</b> menjadi penyelesaian. Tanda <b>&lt;</b> dan <b>&gt;</b> tidak, nilai batasnya <b>tidak ikut</b>.')),
  ('Menggambar pada garis bilangan',
   fig(garis_bilangan([('x > 3',3,False,'kanan'),('x ≥ 3',3,True,'kanan'),('x < 3',3,False,'kiri'),('x ≤ 3',3,True,'kiri')],0,6,'Empat bentuk penyelesaian pada garis bilangan'))+
   p('<b>Lingkaran kosong</b> artinya batas tidak ikut (&lt; atau &gt;). <b>Lingkaran penuh</b> artinya batas ikut (≤ atau ≥). Arsiran ke <b>kanan</b> untuk lebih besar, ke <b>kiri</b> untuk lebih kecil.')),
  ('Boleh menambah, mengurangi, mengalikan, membagi',
   p('Seperti pada persamaan, kedua ruas boleh diberi operasi yang sama.')+
   ul('Ditambah atau dikurangi bilangan yang sama: tanda <b>tetap</b>.','Dikali atau dibagi bilangan <b>positif</b>: tanda <b>tetap</b>.','Dikali atau dibagi bilangan <b>negatif</b>: tanda <b>berbalik</b>.')),
  ('Awas: bilangan negatif membalik tanda',
   fig(alur(['2 < 5','kalikan\n(−1)','−2 > −5'],'Mengalikan dengan bilangan negatif membalik tanda',['biru','kuning','merah'],ukuran=14))+
   p('Pada garis bilangan, 2 di kiri 5. Setelah dikali −1, letaknya tertukar: −2 menjadi di <b>kanan</b> −5. Itu sebabnya tanda harus <b>berbalik</b>.')),
  ('Langkah menyelesaikan',
   fig(alur(['3x − 4 ≥ 8','3x ≥ 12','x ≥ 4'],'Menyelesaikan 3x − 4 ≥ 8',['biru','kuning','hijau'],ukuran=14))+
   ol('Pindahkan konstanta ke kanan (ubah tandanya): 3x ≥ 8 + 4 = 12.','Bagi dengan koefisien x: x ≥ 12 ÷ 3 = 4.','Jika koefisien negatif, balik tandanya.')),
  ('Bilangan bulat terkecil dan terbesar',
   fig(garis_bilangan([('x < 7',7,False,'kiri',[3,4,5,6]),('x > 3',3,False,'kanan',[4,5,6,7])],2,8,'Bilangan bulat yang memenuhi'))+
   p('Pada x &lt; 7, angka 7 <b>tidak ikut</b>, jadi bilangan bulat terbesar adalah <b>6</b>. Pada x &gt; 3, angka 3 tidak ikut, jadi yang terkecil adalah <b>4</b>. Bila tandanya ≤ atau ≥, batasnya ikut.')),
  ('Dari cerita ke pertidaksamaan',
   fig(peta_simbol([('>','lebih dari'),('<','kurang dari'),('≥','paling sedikit, minimal'),('≤','paling banyak, maksimal')],'Kata kunci soal cerita'))+
   p('Misalkan umur Ali = x. “Umur Ali <b>lebih dari</b> 12 tahun” ditulis <b>x &gt; 12</b>.'))],
 [('Soal 1: dua langkah',lx('Selesaikan 2x + 3 &gt; 11.',['x &gt; 7','x &gt; 4','x &lt; 4','x &gt; 14'],1,['Pindahkan +3 ke ruas kanan, tandanya jadi −3: <b>2x &gt; 11 − 3</b>.','Hitung ruas kanan: <b>2x &gt; 8</b>.','Bagi kedua ruas dengan 2 (positif, tanda tetap): <b>x &gt; 4</b>.'],'Jadi penyelesaiannya <b>x &gt; 4</b>.')),
  ('Soal 2: dibagi negatif',lx('Selesaikan −2x &lt; 10.',['x &lt; −5','x &gt; −5','x &gt; 5','x &lt; 5'],1,['Bagi kedua ruas dengan <b>−2</b>.','Karena dibagi bilangan negatif, tanda <b>&lt;</b> berbalik menjadi <b>&gt;</b>.','Hitung: x &gt; 10 ÷ (−2) = <b>−5</b>.'],'Jadi <b>x &gt; −5</b>. Cek x = 0: 0 &gt; −5 benar, dan −2(0) = 0 &lt; 10 benar.')),
  ('Soal 3: bilangan bulat',lx('Bilangan bulat terbesar yang memenuhi x &lt; 7 adalah?',['8','7','6','5'],2,['Tandanya &lt; (bukan ≤), jadi angka <b>7 tidak ikut</b>.','Bilangan bulat tepat di bawah 7 adalah <b>6</b>.'],'Jawabannya <b>6</b>.')),
  ('Soal 4: soal cerita',lx('Umur Ali (x) lebih dari 12 tahun. Model dan umur bulat terkecilnya?',['x &gt; 12; 13 tahun','x &lt; 12; 11 tahun','x ≥ 12; 12 tahun','x &gt; 12; 12 tahun'],0,['“Lebih dari” berarti tanda <b>&gt;</b>, jadi modelnya <b>x &gt; 12</b>.','Angka 12 tidak ikut, jadi bilangan bulat terkecil setelahnya adalah <b>13</b>.'],'Model: <b>x &gt; 12</b>; umur bulat terkecil: <b>13 tahun</b>.'))],
 ['Pertidaksamaan memakai &lt;, &gt;, ≤, ≥; penyelesaiannya banyak nilai.','Lingkaran kosong untuk &lt; dan &gt;; lingkaran penuh untuk ≤ dan ≥.','Tambah, kurang, kali, bagi bilangan positif: tanda tetap.','Kali atau bagi bilangan negatif: tanda berbalik.','Bilangan bulat batas: periksa apakah batasnya ikut atau tidak.'],
 []),
]
MATERI[0]['hero']=fig(garis_bilangan([('x ≥ 2',2,True,'kanan'),('x < 5',5,False,'kiri')],0,7,'Pertidaksamaan pada garis bilangan'))
