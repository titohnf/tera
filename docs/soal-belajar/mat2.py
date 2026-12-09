from dasar import *
from math import gcd
OUT={}
def N(n): return f"{n:,}".replace(',','.')
def pk(a,b): return f"{a}/{b}"
def mix(f): w,r=divmod(f.numerator,f.denominator); return f"{w} {r}/{f.denominator}" if r else str(w)
# 0 Pecahan biasa & campuran kls4
r=rng(100); L=[]
L.append(Q(r,"Bentuk pecahan campuran dari 7/3 adalah ...","2 1/3",["3 1/2","2 2/3","1 4/3"]))
L.append(Q(r,"Bentuk pecahan biasa dari 3 1/4 adalah ...","13/4",["7/4","12/4","31/4"]))
L.append(Q(r,"2/7 + 3/7 = ...","5/7",["5/14","6/7","1/7"]))
L.append(Q(r,"9/10 - 4/10 = ...","1/2",["5/20","13/10","4/10"]))
L.append(Q(r,"1 1/2 + 2 1/2 = ...","4",["3 1/2","3 2/4","4 1/2"]))
L.append(Q(r,"3 × 2/5 = ...","6/5",["6/15","5/6","2/15"]))
L.append(Q(r,"Ibu membeli 2 1/2 kg gula dan 1 1/2 kg tepung. Berat belanjaan Ibu adalah ... kg","4",["3","3 1/2","4 1/2"]))
L.append(Q(r,"Pecahan yang lebih besar dari 1 adalah ...","5/4",["3/4","2/3","4/5"]))
L.append(Q(r,"Pecahan campuran 2 3/5 sama dengan ...","13/5",["6/5","11/5","23/5"]))
OUT[0]=L
# 1 Bilangan rasional kls6
r=rng(101); L=[]
L.append(Q(r,"Bentuk desimal dari 3/4 adalah ...","0,75",["0,34","0,25","3,4"]))
L.append(Q(r,"Bentuk persen dari 2/5 adalah ...","40%",["25%","20%","52%"]))
L.append(Q(r,"Bentuk pecahan dari 0,6 adalah ...","3/5",["6/100","1/6","2/5"]))
L.append(Q(r,"Bentuk pecahan paling sederhana dari 45% adalah ...","9/20",["45/10","4/5","1/45"]))
L.append(Q(r,"1/2 + 1/4 = ...","3/4",["2/6","2/4","1/6"]))
L.append(Q(r,"3/4 - 1/2 = ...","1/4",["2/2","2/4","1/2"]))
L.append(Q(r,"2/3 × 3/4 = ...","1/2",["5/7","6/7","5/12"]))
L.append(Q(r,"3/5 : 1/5 = ...","3",["3/25","3/10","15"]))
L.append(Q(r,"Urutan dari yang terkecil: 0,5; 1/4; 60%; 3/10","1/4, 3/10, 0,5, 60%",["60%, 0,5, 3/10, 1/4","3/10, 1/4, 0,5, 60%","1/4, 0,5, 3/10, 60%"]))
OUT[1]=L
# 3 Nalar bilangan sampai 100
r=rng(103); L=[]
L.append(Q(r,"Pola: 10, 20, 30, 40, ... Bilangan berikutnya ...",50,[45,60,41]))
L.append(Q(r,"Pola: 3, 6, 9, 12, ... Bilangan berikutnya ...",15,[14,16,18]))
L.append(Q(r,"Pola: 90, 80, 70, 60, ... Bilangan berikutnya ...",50,[40,55,65]))
L.append(Q(r,"Bilangan yang kurang 7 dari 50 adalah ...",43,[57,47,53]))
L.append(Q(r,"Dua bilangan jumlahnya 100. Satu bilangan 65. Bilangan lainnya ...",35,[45,165,25]))
L.append(Q(r,"Ani mengumpulkan 45 kerang, Budi 38 kerang. Berapa jumlah kerang mereka?",83,[7,73,93]))
L.append(Q(r,"Bilangan genap terbesar kurang dari 100 adalah ...",98,[99,100,96]))
L.append(Q(r,"Ada 5 kantong berisi masing-masing 10 permen. Seluruhnya ... permen",50,[15,5,55]))
OUT[3]=L
# 7 Nalar penjumlahan pengurangan
r=rng(107); L=[]
L.append(Q(r,"Rudi punya 65 kelereng. Ia memberi 28 kelereng ke Toni. Sisa kelereng Rudi ...",37,[93,47,27]))
L.append(Q(r,"Di kebun ada 48 pohon mangga dan 37 pohon jambu. Jumlah pohon ...",85,[11,75,95]))
L.append(Q(r,"Bilangan yang ditambah 26 menjadi 70 adalah ...",44,[96,54,34]))
L.append(Q(r,"Bilangan yang dikurangi 15 menjadi 40 adalah ...",55,[25,45,65]))
L.append(Q(r,"Bilangan yang tepat: 46 + ... = 100",54,[64,46,44]))
L.append(Q(r,"Sari membaca 23 halaman pagi, 29 halaman sore. Jumlah halaman ...",52,[6,42,62]))
L.append(Q(r,"Toko punya 90 buku. Terjual 34, datang lagi 20. Buku sekarang ...",76,[56,144,36]))
L.append(Q(r,"Hasil 57 - 19 + 12 adalah ...",50,[26,88,38]))
OUT[7]=L
# 5 AC-01 komposisi/dekomposisi
r=rng(105); L=[]
L.append(Q(r,"Bilangan 56 dapat diuraikan menjadi ...","50 + 6",["5 + 6","500 + 6","40 + 16 + 6"]))
L.append(Q(r,"70 + 8 = ...",78,[708,87,15]))
L.append(Q(r,"Bilangan 83 terdiri atas ... puluhan dan ... satuan","8 puluhan dan 3 satuan",["3 puluhan dan 8 satuan","83 puluhan dan 0 satuan","8 satuan dan 3 ratusan"]))
L.append(Q(r,"60 + 25 = ...",85,[65,805,86]))
L.append(Q(r,"Penguraian lain dari 45 adalah ...","30 + 15",["40 + 4","50 + 5","35 + 5"]))
L.append(Q(r,"Bilangan sebelum 100 adalah ...",99,[101,90,98]))
L.append(Q(r,"Bilangan yang terdiri dari 9 puluhan dan 9 satuan adalah ...",99,[18,909,90]))
L.append(Q(r,"Bilangan 100 terdiri dari ... puluhan",10,[1,100,0]))
OUT[5]=L
# 6 Pembagian dasar & sisa bagi
r=rng(106); L=[]
for a,b in ((48,6),(56,7),(81,9)): L.append(Q(r,f"{a} : {b} = ...",a//b,[a//b+1,a//b-1,a//b+2]))
for a,b in ((17,5),(29,4),(50,7)): L.append(Q(r,f"{a} : {b} = {a//b} sisa ...",a%b,[a%b+1,b,a%b+2 if a%b+2<b else a%b+3]))
L.append(Q(r,"36 permen dibagi sama banyak untuk 4 anak. Tiap anak mendapat ... permen",9,[8,32,40]))
L.append(Q(r,"Sisa pembagian selalu lebih ... daripada pembagi","kecil",["besar","sama","tidak tentu"]))
OUT[6]=L
# 10 Bentuk baku kls8
r=rng(110); L=[]
L.append(Q(r,"Bentuk baku dari 3.500 adalah ...","3,5 × 10^3",["35 × 10^2","0,35 × 10^4","3,5 × 10^2"]))
L.append(Q(r,"Bentuk baku dari 0,0042 adalah ...","4,2 × 10^-3",["4,2 × 10^3","42 × 10^-4","4,2 × 10^-2"]))
L.append(Q(r,"Bentuk baku dari 720.000 adalah ...","7,2 × 10^5",["72 × 10^4","7,2 × 10^4","7,2 × 10^6"]))
L.append(Q(r,"Bentuk biasa dari 5 × 10^4 adalah ...","50.000",["5.000","500.000","54"]))
L.append(Q(r,"Bentuk biasa dari 2,5 × 10^-2 adalah ...","0,025",["0,25","250","0,0025"]))
L.append(Q(r,"Bentuk baku dari 150 juta (150.000.000) adalah ...","1,5 × 10^8",["15 × 10^7","1,5 × 10^7","1,5 × 10^9"]))
L.append(Q(r,"Bentuk baku harus berbentuk a × 10^n dengan ...","1 ≤ a < 10",["0 < a < 1","a ≥ 10","a bilangan bulat negatif"]))
L.append(Q(r,"Manakah yang merupakan bentuk baku?","6,1 × 10^5",["61 × 10^4","0,61 × 10^6","610 × 10^3"]))
OUT[10]=L
# 11 Fungsi invers & komposisi (masalah)
r=rng(111); L=[]
L.append(Q(r,"Jika f(x) = 2x + 3 dan g(x) = x - 1, maka (f∘g)(x) = ...","2x + 1",["2x + 2","2x - 1","2x + 4"]))
L.append(Q(r,"Jika f(x) = 2x + 3 dan g(x) = x - 1, maka (g∘f)(x) = ...","2x + 2",["2x + 1","2x - 4","x + 2"]))
L.append(Q(r,"Jika f(x) = 3x - 6, maka f^-1(x) = ...","(x + 6)/3",["(x - 6)/3","3x + 6","x/3 - 6"]))
L.append(Q(r,"Jika f(x) = x + 5 dan g(x) = 2x, maka (f∘g)(3) = ...",11,[16,8,21]))
L.append(Q(r,"Jika f(x) = x^2 dan g(x) = x + 1, maka (g∘f)(2) = ...",5,[9,4,6]))
L.append(Q(r,"Jika f(x) = 4x, maka f^-1(8) = ...",2,[32,12,4]))
L.append(Q(r,"Harga tiket Rp(x). Setelah diskon Rp5.000 lalu dikali 2 untuk dua orang. Fungsi yang tepat ...","2(x - 5.000)",["2x - 5.000","x - 10.000 saja","2x + 5.000"]))
L.append(Q(r,"Jika f(f^-1(x)) dihitung, hasilnya adalah ...","x",["f(x)","1","0"]))
OUT[11]=L
# 13 Pythagoras aplikasi
r=rng(113); L=[]
L.append(Q(r,"Tangga 5 m bersandar di dinding. Jarak kaki tangga ke dinding 3 m. Tinggi tangga mencapai dinding ... m",4,[2,8,5]))
L.append(Q(r,"Layang-layang tali 13 m, jarak mendatar 5 m. Tinggi layang-layang ... m",12,[8,18,10]))
L.append(Q(r,"Diagonal persegi panjang 6 cm × 8 cm adalah ... cm",10,[14,12,9]))
L.append(Q(r,"Jarak antara (0,0) dan (6,8) adalah ...",10,[14,7,2]))
L.append(Q(r,"Segitiga siku-siku sisi 9 dan 12. Sisi miringnya ...",15,[21,13,10]))
L.append(Q(r,"Sisi tegak 24 dan miring 25. Sisi alasnya ...",7,[1,49,17]))
L.append(Q(r,"Bagas jalan 30 m ke timur lalu 40 m ke utara. Jarak lurus dari titik awal ... m",50,[70,10,35]))
L.append(Q(r,"Panjang diagonal persegi sisi 10 cm adalah ...","10√2 cm",["20 cm","10 cm","5√2 cm"]))
OUT[13]=L
# 15 Sudut kls4
r=rng(115); L=[]
L.append(Q(r,"Sudut siku-siku besarnya ...","90°",["45°","180°","60°"]))
L.append(Q(r,"Sudut lancip besarnya ...","kurang dari 90°",["tepat 90°","lebih dari 90°","180°"]))
L.append(Q(r,"Sudut tumpul besarnya ...","antara 90° dan 180°",["kurang dari 90°","tepat 90°","360°"]))
L.append(Q(r,"Alat untuk mengukur sudut adalah ...","busur derajat",["penggaris","jangka","timbangan"]))
L.append(Q(r,"Sudut 120° termasuk sudut ...","tumpul",["lancip","siku-siku","lurus"]))
L.append(Q(r,"Sudut 35° termasuk sudut ...","lancip",["tumpul","siku-siku","lurus"]))
L.append(Q(r,"Sudut lurus besarnya ...","180°",["90°","360°","45°"]))
L.append(Q(r,"Sudut pada pojok buku tulis berbentuk sudut ...","siku-siku",["lancip","tumpul","lurus"]))
OUT[15]=L
# 16 Bilangan sampai 1000
r=rng(116); L=[]
L.append(Q(r,"Bilangan 436 terdiri dari ... ratusan, ... puluhan, ... satuan","4, 3, 6",["3, 4, 6","6, 3, 4","4, 6, 3"]))
L.append(Q(r,"Bilangan setelah 599 adalah ...",600,[598,590,609]))
L.append(Q(r,"Bilangan sebelum 700 adalah ...",699,[701,690,600]))
L.append(Q(r,"Tanda yang tepat: 458 ... 485","<",[">","=","+"]))
L.append(Q(r,"Bilangan terbesar dari 624, 642, 264, 246 adalah ...",642,[624,264,246]))
L.append(Q(r,"Urutan dari terkecil: 305, 350, 53, 503","53, 305, 350, 503",["305, 53, 350, 503","503, 350, 305, 53","53, 350, 305, 503"]))
L.append(Q(r,"Bilangan \"enam ratus dua puluh tiga\" ditulis ...",623,[632,6023,263]))
L.append(Q(r,"Ditulis dengan angka, 800 + 50 + 4 = ...",854,[8504,845,584]))
OUT[16]=L
# 19 Banding urut bilangan sampai 50
r=rng(119); L=[]
for a,b in ((23,32),(48,41),(19,29)): L.append(Q(r,f"Tanda yang tepat: {a} ... {b}","<" if a<b else ">",["=",">" if a<b else "<","+"]))
L.append(Q(r,"Bilangan terbesar dari 12, 21, 18, 28 adalah ...",28,[12,21,18]))
L.append(Q(r,"Bilangan terkecil dari 33, 13, 31, 23 adalah ...",13,[33,31,23]))
L.append(Q(r,"Urutan dari terkecil: 25, 15, 45, 35","15, 25, 35, 45",["45, 35, 25, 15","15, 35, 25, 45","25, 15, 35, 45"]))
L.append(Q(r,"Urutan dari terbesar: 9, 19, 49, 29","49, 29, 19, 9",["9, 19, 29, 49","49, 19, 29, 9","29, 49, 19, 9"]))
L.append(Q(r,"Bilangan di antara 24 dan 26 adalah ...",25,[23,27,24]))
OUT[19]=L
# 18 Perkalian bersusun
r=rng(118); L=[]
for a,b in ((23,12),(45,13),(36,24),(52,31),(124,12),(213,32)): L.append(Q(r,f"{a} × {b} = ...",N(a*b),[N(a*b+10),N(a*b-10),N(a*b+100)]))
L.append(Q(r,"Satu kotak berisi 24 pensil. Ada 15 kotak. Jumlah pensil ...",360,[39,260,350]))
L.append(Q(r,"Satu rak berisi 35 buku. Ada 12 rak. Jumlah buku ...",420,[47,410,320]))
OUT[18]=L
# 25 Perkalian 3x2 & pembagian
r=rng(125); L=[]
for a,b in ((125,12),(240,15),(312,21)): L.append(Q(r,f"{a} × {b} = ...",N(a*b),[N(a*b+10),N(a*b-10),N(a*b+100)]))
for a,b in ((624,12),(900,15),(756,21)): L.append(Q(r,f"{N(a)} : {b} = ...",a//b,[a//b+1,a//b-1,a//b+10]))
L.append(Q(r,"Sebuah pabrik membuat 125 botol tiap jam. Dalam 12 jam dibuat ... botol",N(1500),[N(137),N(1200),N(1250)]))
OUT[25]=L
# 26 Pecahan campuran & senilai (kls 5)
r=rng(126); L=[]
L.append(Q(r,"2 1/3 + 1 1/3 = ...","3 2/3",["3 1/3","3 2/6","4"]))
L.append(Q(r,"1 3/4 + 2 1/4 = ...","4",["3 4/8","3 1/2","4 1/4"]))
L.append(Q(r,"1/2 + 1/3 = ...","5/6",["2/5","2/6","1/5"]))
L.append(Q(r,"3/4 + 1/8 = ...","7/8",["4/12","4/8","1/2"]))
L.append(Q(r,"Pecahan senilai dengan 3/5 adalah ...","6/10",["3/10","5/3","6/5"]))
L.append(Q(r,"Pecahan senilai dengan 2/3 adalah ...","8/12",["2/6","3/2","8/9"]))
L.append(Q(r,"2 1/2 + 3 1/4 = ...","5 3/4",["5 2/6","6 1/4","5 1/2"]))
L.append(Q(r,"Doni minum 1 1/2 liter air pagi dan 1 1/2 liter siang. Total ...","3 liter",["2 liter","3 1/2 liter","2 1/2 liter"]))
OUT[26]=L
# 32 Pecahan kls6
r=rng(132); L=[]
L.append(Q(r,"3/4 × 2/5 = ...","3/10",["5/9","6/9","6/20 (belum sederhana, nilainya sama) salah"] if False else ["5/9","3/9","2/9"]))
L.append(Q(r,"2 1/2 × 2 = ...","5",["4 1/2","4","5 1/2"]))
L.append(Q(r,"1 1/2 × 1 1/2 = ...","2 1/4",["2","1 1/4","3"]))
L.append(Q(r,"Pecahan senilai 4/6 adalah ...","2/3",["3/2","4/8","6/4"]))
L.append(Q(r,"3/5 dari 40 adalah ...",24,[8,15,200]))
L.append(Q(r,"2/3 dari 18 adalah ...",12,[6,27,9]))
L.append(Q(r,"Bentuk campuran dari 11/4 adalah ...","2 3/4",["2 1/4","3 1/4","1 7/4"]))
L.append(Q(r,"1 2/3 + 2 2/3 = ...","4 1/3",["3 4/3","4 4/6","3 4/6"]))
OUT[32]=L
# 33 Pecahan senilai & penyederhanaan
r=rng(133); L=[]
for a,b in ((4,8),(6,9),(10,15),(12,16),(15,20),(18,24)):
    g=gcd(a,b); L.append(Q(r,f"Bentuk paling sederhana dari {a}/{b} adalah ...",f"{a//g}/{b//g}",[f"{a//g+1}/{b//g}",f"{a//g}/{b//g+1}",f"{a//g*2}/{b//g*2}"]))
L.append(Q(r,"Pecahan yang senilai dengan 1/2 adalah ...","3/6",["2/3","1/4","3/5"]))
L.append(Q(r,"Pecahan yang senilai dengan 3/4 adalah ...","9/12",["6/9","3/8","4/3"]))
OUT[33]=L
# 36 FPB KPK kls6
r=rng(136); L=[]
for a,b in ((18,24),(30,45),(16,40)): L.append(Q(r,f"FPB dari {a} dan {b} adalah ...",gcd(a,b),[gcd(a,b)*2,gcd(a,b)+1,a*b//gcd(a,b)]))
for a,b in ((9,12),(10,15),(14,21)): l=a*b//gcd(a,b); L.append(Q(r,f"KPK dari {a} dan {b} adalah ...",l,[a*b,gcd(a,b),l*2,l+a]))
L.append(Q(r,"Faktorisasi prima 60 adalah ...","2^2 × 3 × 5",["2 × 30","2^3 × 5","3 × 20"]))
L.append(Q(r,"Bus A berangkat tiap 15 menit, bus B tiap 20 menit. Berangkat bersama tiap ... menit",60,[5,30,300]))
OUT[36]=L
# 27 Operasi campuran dengan kurung
r=rng(127); L=[]
L.append(Q(r,"(12 + 8) × 3 = ...",60,[36,44,24]))
L.append(Q(r,"12 + 8 × 3 = ...",36,[60,44,26]))
L.append(Q(r,"50 - (10 + 15) = ...",25,[55,75,45]))
L.append(Q(r,"(40 - 10) : 5 = ...",6,[8,38,30]))
L.append(Q(r,"6 × (4 + 3) - 2 = ...",40,[44,28,26]))
L.append(Q(r,"100 : (5 × 4) + 7 = ...",12,[27,107,22]))
L.append(Q(r,"(18 : 3) + (4 × 5) = ...",26,[11,29,60]))
L.append(Q(r,"Urutan pengerjaan yang benar: ...","kurung, kali/bagi, tambah/kurang",["tambah, kali, kurung","kurang, bagi, kurung","kali, kurung, tambah"]))
OUT[27]=L
# 31 Penjumlahan & pengurangan sampai 1000
r=rng(131); L=[]
for a,b in ((356,245),(478,319),(264,537)): L.append(Q(r,f"{a} + {b} = ...",a+b,[a+b+10,a+b-10,a+b+100]))
for a,b in ((812,347),(500,276),(940,365)): L.append(Q(r,f"{a} - {b} = ...",a-b,[a-b+10,a-b-10,a-b+100]))
L.append(Q(r,"Ada 450 siswa putra dan 375 siswa putri. Jumlah siswa ...",825,[75,725,925]))
L.append(Q(r,"Toko punya 600 telur, terjual 285 telur. Sisa ...",315,[885,325,415]))
OUT[31]=L
# 29 Peluang kls4
r=rng(129); L=[]
L.append(Q(r,"Peluang muncul sisi gambar pada satu koin adalah ...","1/2",["1","1/4","2"]))
L.append(Q(r,"Satu dadu dilempar. Peluang muncul angka 6 adalah ...","1/6",["1/2","6","1/3"]))
L.append(Q(r,"Satu dadu dilempar. Peluang muncul angka genap adalah ...","1/2",["1/6","1/3","2/3"]))
L.append(Q(r,"Kantong berisi 3 bola merah dan 1 bola biru. Peluang terambil merah adalah ...","3/4",["1/4","3","1/3"]))
L.append(Q(r,"Peluang kejadian yang pasti terjadi adalah ...",1,[0,"1/2",2]))
L.append(Q(r,"Peluang kejadian yang mustahil adalah ...",0,[1,"1/2",-1]))
L.append(Q(r,"Satu dadu dilempar. Peluang muncul angka 7 adalah ...",0,[1,"1/6","7/6"]))
L.append(Q(r,"Dalam kotak ada 5 kelereng hijau dan 5 kelereng kuning. Peluang terambil hijau ...","1/2",["1/5","5","1/10"]))
OUT[29]=L
# 20 Penyajian data kls4
r=rng(120); L=[]
L.append(Q(r,"Tabel: apel 8, jeruk 5, mangga 12, pisang 7. Buah paling banyak adalah ...","mangga",["apel","jeruk","pisang"]))
L.append(Q(r,"Tabel: apel 8, jeruk 5, mangga 12, pisang 7. Jumlah seluruh buah ...",32,[27,12,35]))
L.append(Q(r,"Tabel: apel 8, jeruk 5, mangga 12, pisang 7. Selisih mangga dan jeruk ...",7,[17,5,12]))
L.append(Q(r,"Diagram batang digunakan untuk ...","membandingkan data",["menghitung luas","mengukur sudut","menggambar peta"]))
L.append(Q(r,"Frekuensi artinya ...","banyaknya data yang muncul",["nilai terbesar","jumlah semua data","nama data"]))
L.append(Q(r,"Data nilai: 7, 8, 8, 9, 8, 7. Nilai yang paling sering muncul adalah ...",8,[7,9,6]))
L.append(Q(r,"Data tinggi: 120, 125, 130. Selisih tertinggi dan terendah ...",10,[5,15,375]))
L.append(Q(r,"Tabel frekuensi menggunakan ... untuk menghitung data","turus (tally)",["rumus luas","jangka","busur"]))
OUT[20]=L
# 23 Klasifikasi bangun datar
r=rng(123); L=[]
L.append(Q(r,"Garis sejajar adalah garis yang ...","tidak pernah berpotongan",["berpotongan siku-siku","saling bersilang","melengkung"]))
L.append(Q(r,"Garis siku-siku membentuk sudut ...","90°",["45°","180°","60°"]))
L.append(Q(r,"Persegi panjang memiliki ... pasang sisi sejajar",2,[1,3,4]))
L.append(Q(r,"Bangun datar yang tidak memiliki sisi sejajar adalah ...","segitiga sembarang",["persegi","persegi panjang","jajar genjang"]))
L.append(Q(r,"Bangun yang semua sudutnya siku-siku adalah ...","persegi panjang",["jajar genjang","trapesium sembarang","layang-layang"]))
L.append(Q(r,"Trapesium memiliki ... pasang sisi sejajar",1,[0,2,3]))
L.append(Q(r,"Persegi memiliki ... sisi sama panjang",4,[2,3,1]))
L.append(Q(r,"Segitiga siku-siku memiliki ... sudut siku-siku",1,[0,2,3]))
OUT[23]=L
# 30 PtLSV kls9
r=rng(130); L=[]
L.append(Q(r,"Penyelesaian 2x + 3 > 11 adalah ...","x > 4",["x < 4","x > 7","x > 14"]))
L.append(Q(r,"Penyelesaian x - 5 ≤ 3 adalah ...","x ≤ 8",["x ≥ 8","x ≤ -2","x ≤ 2"]))
L.append(Q(r,"Penyelesaian -2x < 10 adalah ...","x > -5",["x < -5","x > 5","x < 5"]))
L.append(Q(r,"Penyelesaian 3x - 4 ≥ 8 adalah ...","x ≥ 4",["x ≤ 4","x ≥ 12","x ≥ 3"]))
L.append(Q(r,"Nilai x bulat terkecil yang memenuhi x > 3 adalah ...",4,[3,5,2]))
L.append(Q(r,"Bilangan bulat terbesar yang memenuhi x < 7 adalah ...",6,[7,8,5]))
L.append(Q(r,"Jika kedua ruas dikali bilangan negatif, tanda pertidaksamaan ...","berbalik",["tetap","hilang","menjadi sama dengan"]))
L.append(Q(r,"Umur Ali (x) lebih dari 12 tahun. Model yang tepat adalah ...","x > 12",["x < 12","x = 12","x ≤ 12"]))
OUT[30]=L
# 21 Tabel pelunasan anuitas ; 28 nilai anuitas
r=rng(121); L=[]
L.append(Q(r,"Anuitas terdiri dari ...","angsuran pokok + bunga",["bunga saja","pokok saja","pajak + bunga"]))
L.append(Q(r,"Pinjaman Rp2.000.000, bunga 10% per tahun, anuitas Rp500.000. Bunga tahun ke-1 adalah ...","Rp200.000",["Rp500.000","Rp300.000","Rp100.000"]))
L.append(Q(r,"Pinjaman Rp2.000.000, bunga 10%, anuitas Rp500.000. Angsuran pokok tahun ke-1 adalah ...","Rp300.000",["Rp200.000","Rp500.000","Rp700.000"]))
L.append(Q(r,"Pinjaman Rp2.000.000, bunga 10%, anuitas Rp500.000. Sisa pinjaman setelah tahun ke-1 adalah ...","Rp1.700.000",["Rp1.500.000","Rp1.800.000","Rp2.200.000"]))
L.append(Q(r,"Sisa pinjaman Rp1.700.000, bunga 10%. Bunga tahun ke-2 adalah ...","Rp170.000",["Rp200.000","Rp17.000","Rp340.000"]))
L.append(Q(r,"Pada anuitas, besar angsuran pokok dari tahun ke tahun cenderung ...","naik",["turun","tetap sama","sama dengan bunga"]))
L.append(Q(r,"Pada anuitas, besar bunga dari tahun ke tahun cenderung ...","turun",["naik","tetap sama","nol"]))
L.append(Q(r,"Jumlah angsuran pokok seluruh periode sama dengan ...","besar pinjaman",["total bunga","anuitas","sisa pinjaman"]))
OUT[21]=L
r=rng(128); L=[]
L.append(Q(r,"Rumus anuitas yang benar adalah ...","pinjaman × faktor anuitas",["pinjaman + bunga","pinjaman - bunga","bunga × n"]))
L.append(Q(r,"Pinjaman Rp10.000.000 dengan faktor anuitas 0,25. Anuitas tiap periode ...","Rp2.500.000",["Rp250.000","Rp25.000.000","Rp4.000.000"]))
L.append(Q(r,"Pinjaman Rp8.000.000 dengan faktor anuitas 0,5. Anuitas ...","Rp4.000.000",["Rp16.000.000","Rp400.000","Rp8.500.000"]))
L.append(Q(r,"Anuitas Rp1.000.000 selama 5 periode (tanpa bunga). Total pembayaran ...","Rp5.000.000",["Rp1.000.000","Rp500.000","Rp6.000.000"]))
L.append(Q(r,"Anuitas ditentukan oleh ...","besar pinjaman, bunga, dan jangka waktu",["jumlah anggota keluarga","jenis kelamin","warna uang"]))
L.append(Q(r,"Pada pembayaran anuitas, jumlah yang dibayar setiap periode adalah ...","sama besar",["makin besar","makin kecil","acak"]))
L.append(Q(r,"Semakin lama jangka waktu, anuitas tiap periode cenderung ...","lebih kecil",["lebih besar","tidak berubah","sama dengan pinjaman"]))
L.append(Q(r,"Semakin besar bunga, anuitas tiap periode ...","semakin besar",["semakin kecil","nol","tidak berubah"]))
OUT[28]=L
# 37 Objek geometri kls6
r=rng(137); L=[]
L.append(Q(r,"Jumlah sudut dalam segitiga adalah ...","180°",["90°","360°","270°"]))
L.append(Q(r,"Jumlah sudut dalam segiempat adalah ...","360°",["180°","270°","540°"]))
L.append(Q(r,"Luas persegi panjang p = 8 cm, l = 5 cm adalah ... cm²",40,[13,26,80]))
L.append(Q(r,"Keliling persegi sisi 9 cm adalah ... cm",36,[18,81,27]))
L.append(Q(r,"Luas segitiga alas 10 cm tinggi 6 cm adalah ... cm²",30,[60,16,32]))
L.append(Q(r,"Luas lingkaran jari-jari 7 cm (π = 22/7) adalah ... cm²",154,[44,308,49]))
L.append(Q(r,"Volume kubus rusuk 5 cm adalah ... cm³",125,[25,15,75]))
L.append(Q(r,"Volume balok 6 × 4 × 3 cm adalah ... cm³",72,[13,48,36]))
OUT[37]=L
