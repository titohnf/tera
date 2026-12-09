from dasar import *
# ---- 0 Mengenal Bilangan Cacah sampai 100
r=rng(0); L=[]
for n in (47,69,83): L.append(Q(r,f"Bilangan setelah {n} adalah ...",n+1,[n-1,n+2,n+10]))
for n in (60,35): L.append(Q(r,f"Bilangan sebelum {n} adalah ...",n-1,[n+1,n-2,n-10]))
L.append(Q(r,"Angka puluhan pada bilangan 74 adalah ...",7,[4,74,11]))
L.append(Q(r,"Angka satuan pada bilangan 58 adalah ...",8,[5,58,13]))
L.append(Q(r,"Bilangan yang terdiri dari 6 puluhan dan 3 satuan adalah ...",63,[36,9,603]))
L.append(Q(r,"Ditulis dengan angka, \"empat puluh dua\" adalah ...",42,[24,402,40]))
L.append(Q(r,"Bilangan 95 dibaca ...","sembilan puluh lima",["sembilan puluh","lima puluh sembilan","sembilan lima"]))
L.append(Q(r,"Bilangan 100 adalah bilangan setelah ...",99,[90,101,10]))
OUT[0]=L
# ---- 3 Membandingkan dan mengurutkan sampai 100
r=rng(3); L=[]
for a,b in ((56,65),(82,28),(47,74)):
    L.append(Q(r,f"Tanda yang tepat untuk {a} ... {b} adalah ...","<" if a<b else ">",["=",">" if a<b else "<","+"]))
L.append(Q(r,"Bilangan terbesar dari 38, 83, 29, dan 92 adalah ...",92,[83,38,29]))
L.append(Q(r,"Bilangan terkecil dari 45, 54, 15, dan 51 adalah ...",15,[45,51,54]))
L.append(Q(r,"Urutan bilangan dari yang terkecil: 72, 27, 77, 17 adalah ...","17, 27, 72, 77",["17, 27, 77, 72","77, 72, 27, 17","27, 17, 72, 77"]))
L.append(Q(r,"Urutan bilangan dari yang terbesar: 31, 13, 33, 11 adalah ...","33, 31, 13, 11",["11, 13, 31, 33","33, 31, 11, 13","31, 33, 13, 11"]))
L.append(Q(r,"Bilangan yang lebih besar dari 59 dan lebih kecil dari 61 adalah ...",60,[59,61,58]))
L.append(Q(r,"Budi punya 48 kelereng, Sari punya 84 kelereng. Siapa yang punya kelereng lebih banyak?","Sari",["Budi","Sama banyak","Tidak bisa ditentukan"]))
OUT[3]=L
# ---- 16 Mengenal bilangan sampai 50
r=rng(16); L=[]
for n in (19,29,38): L.append(Q(r,f"Bilangan setelah {n} adalah ...",n+1,[n-1,n+2,n+10]))
L.append(Q(r,"Bilangan yang terdiri dari 3 puluhan dan 5 satuan adalah ...",35,[53,8,305]))
L.append(Q(r,"Angka puluhan pada bilangan 42 adalah ...",4,[2,42,6]))
L.append(Q(r,"Ditulis dengan angka, \"dua puluh tujuh\" adalah ...",27,[72,207,20]))
L.append(Q(r,"Bilangan 33 dibaca ...","tiga puluh tiga",["tiga tiga","tiga belas","tiga puluh"]))
L.append(Q(r,"Bilangan genap setelah 40 adalah ...",42,[41,43,44]))
L.append(Q(r,"Bilangan 50 adalah ... puluhan",5,[0,50,10]))
OUT[16]=L
# ---- 10 Penjumlahan bilangan (kls 2)
r=rng(10); L=[]
for a,b in ((25,13),(34,42),(46,27),(38,45),(19,56)):
    L.append(Q(r,f"{a} + {b} = ...",a+b,near(r,a+b,3,1,10)))
L.append(Q(r,"Ibu membeli 24 jeruk dan 15 apel. Jumlah buah yang dibeli ibu adalah ...",39,[9,38,49]))
L.append(Q(r,"Di kelas ada 18 siswa laki-laki dan 17 siswa perempuan. Jumlah siswa di kelas adalah ...",35,[1,34,25]))
L.append(Q(r,"Angka yang tepat pada 30 + ... = 75 adalah ...",45,[35,55,105]))
OUT[10]=L
# ---- 46 Operasi campuran / soal cerita
r=rng(46); L=[]
L.append(Q(r,"Ani punya 35 manik-manik. Ia diberi 20 manik-manik lagi, lalu dipakai 15. Sisa manik-manik Ani adalah ...",40,[30,70,50]))
L.append(Q(r,"Ayah membeli 50 bibit. Sebanyak 12 bibit mati dan 8 bibit baru ditanam. Banyak bibit sekarang adalah ...",46,[38,58,70]))
L.append(Q(r,"Di kandang ada 27 ayam. Dijual 9 ekor, lalu bertambah 6 ekor. Banyak ayam sekarang adalah ...",24,[12,30,42]))
L.append(Q(r,"40 + 25 - 30 = ...",35,[95,65,45]))
L.append(Q(r,"60 - 20 + 15 = ...",55,[25,95,45]))
L.append(Q(r,"Rina punya 45 stiker. Ia memberi 18 stiker kepada adik. Sisa stiker Rina adalah ...",27,[63,33,37]))
L.append(Q(r,"Dina membaca 24 halaman kemarin dan 31 halaman hari ini. Berapa halaman yang sudah Dina baca?",55,[7,45,65]))
L.append(Q(r,"Ada 70 kursi. 25 kursi dibawa ke aula, 10 kursi dikembalikan. Kursi sekarang ...",55,[35,45,95]))
OUT[46]=L
# ---- 45 Penguatan nalar bilangan sampai 50
r=rng(45); L=[]
L.append(Q(r,"Pola bilangan: 5, 10, 15, 20, ... Bilangan berikutnya adalah ...",25,[22,30,35]))
L.append(Q(r,"Pola bilangan: 2, 4, 6, 8, ... Bilangan berikutnya adalah ...",10,[9,12,11]))
L.append(Q(r,"Pola bilangan: 30, 27, 24, 21, ... Bilangan berikutnya adalah ...",18,[19,15,20]))
L.append(Q(r,"Bilangan manakah yang lebih besar dari 29 tetapi lebih kecil dari 32?",30,[28,32,33]))
L.append(Q(r,"Dua bilangan jumlahnya 20. Salah satunya 8. Bilangan yang lain adalah ...",12,[10,28,13]))
L.append(Q(r,"Bilangan genap di antara 21 dan 25 adalah ...","22 dan 24",["21 dan 23","22 dan 25","23 dan 25"]))
L.append(Q(r,"Ada 4 kotak berisi masing-masing 10 pensil. Jumlah pensil seluruhnya adalah ...",40,[14,4,10]))
L.append(Q(r,"Bilangan yang terdiri dari 2 puluhan dan 15 satuan sama dengan ...",35,[25,215,17]))
OUT[45]=L
# ---- 51 Pengukuran waktu
r=rng(51); L=[]
L.append(Q(r,"Satu hari ada ... jam",24,[12,60,7]))
L.append(Q(r,"Satu minggu ada ... hari",7,[5,30,24]))
L.append(Q(r,"Hari sesudah Selasa adalah ...","Rabu",["Senin","Kamis","Jumat"]))
L.append(Q(r,"Hari sebelum Minggu adalah ...","Sabtu",["Senin","Jumat","Kamis"]))
L.append(Q(r,"Satu tahun ada ... bulan",12,[7,24,30]))
L.append(Q(r,"Bulan setelah Maret adalah ...","April",["Februari","Mei","Juni"]))
L.append(Q(r,"Jarum pendek menunjuk angka 3 dan jarum panjang menunjuk angka 12. Jam menunjukkan pukul ...","03.00",["12.03","03.12","06.00"]))
L.append(Q(r,"Satu jam sama dengan ... menit",60,[30,100,24]))
L.append(Q(r,"Rani berangkat sekolah pukul 06.30 dan sampai pukul 07.00. Rani di perjalanan selama ... menit",30,[60,70,15]))
OUT[51]=L
# ---- 27 Pengukuran panjang (kls 2)
r=rng(27); L=[]
L.append(Q(r,"Alat yang tepat untuk mengukur panjang pensil adalah ...","penggaris",["timbangan","gelas ukur","jam"]))
L.append(Q(r,"Satuan baku untuk mengukur panjang adalah ...","sentimeter",["jengkal","depa","langkah"]))
L.append(Q(r,"Yang termasuk satuan tidak baku adalah ...","jengkal",["meter","sentimeter","kilometer"]))
L.append(Q(r,"Panjang meja kelas lebih tepat diukur dengan satuan ...","meter",["kilometer","milimeter","gram"]))
L.append(Q(r,"Panjang buku tulis kira-kira 20 ...","cm",["m","km","kg"]))
L.append(Q(r,"Jarak rumah ke kota yang jauh diukur dengan satuan ...","kilometer",["sentimeter","milimeter","jengkal"]))
L.append(Q(r,"Pita A panjangnya 15 cm, pita B 12 cm. Pita yang lebih panjang adalah ...","pita A",["pita B","sama panjang","tidak bisa dibandingkan"]))
L.append(Q(r,"Saat mengukur dengan penggaris, ujung benda harus diletakkan pada angka ...",0,[1,5,10]))
OUT[27]=L
# ---- 8 & 6 Pecahan kelas 2
for key,seed in ((6,6),(8,8)):
    r=rng(seed); L=[]
    L.append(Q(r,"Sebuah roti dibagi menjadi 2 bagian sama besar. Satu bagian disebut ...","setengah (1/2)",["seperempat (1/4)","sepertiga (1/3)","satu (1)"]))
    L.append(Q(r,"Sebuah pizza dipotong menjadi 4 bagian sama besar. Satu potong adalah ... bagian","1/4",["1/2","1/3","4/1"]))
    L.append(Q(r,"Pecahan 1/2 dibaca ...","setengah",["satu dua","dua perdua","seperempat"]))
    L.append(Q(r,"Pecahan 1/4 dibaca ...","seperempat",["setengah","empat satu","satu empat puluh"]))
    L.append(Q(r,"Pada pecahan 1/3, angka 3 menunjukkan ...","banyak bagian seluruhnya",["bagian yang diambil","bilangan genap","jumlah roti"]))
    L.append(Q(r,"Sebuah semangka dibelah menjadi 2 sama besar. Dua bagian itu jika digabung menjadi ...","1 semangka utuh",["1/2 semangka","1/4 semangka","3 semangka"]))
    L.append(Q(r,"Manakah yang lebih besar?","1/2",["1/4","sama besar","tidak bisa dibandingkan"],"Bagian pecahan 1/2 lebih besar dari 1/4"))
    L.append(Q(r,"Kue dibagi menjadi 4 bagian sama besar. Adi makan 1 bagian. Kue yang dimakan Adi adalah ...","1/4",["1/2","3/4","4/4"]))
    OUT[key]=L
# ---- 9 Kls 5 pecahan dasar
r=rng(9); L=[]
for a,b in ((Fraction(1,5),Fraction(2,5)),(Fraction(3,8),Fraction(2,8)),(Fraction(2,7),Fraction(4,7))):
    s=a+b; L.append(Q(r,f"{frac(a)} + {frac(b)} = ...",frac(s),[frac(Fraction(a.numerator+b.numerator,a.denominator+b.denominator)),frac(Fraction(a.numerator*b.numerator,a.denominator)),frac(s+Fraction(1,a.denominator))]))
for a,b in ((Fraction(1,2),Fraction(1,3)),(Fraction(1,4),Fraction(1,6))):
    s=a+b; L.append(Q(r,f"{frac(a)} + {frac(b)} = ...",frac(s),[frac(Fraction(a.numerator+b.numerator,a.denominator+b.denominator)),frac(s+Fraction(1,12)),frac(s-Fraction(1,12)) ]))
L.append(Q(r,"Bentuk paling sederhana dari 6/8 adalah ...","3/4",["2/3","6/4","1/2"]))
L.append(Q(r,"Bentuk paling sederhana dari 12/18 adalah ...","2/3",["3/4","6/9","4/6"]))
L.append(Q(r,"Pecahan yang senilai dengan 2/3 adalah ...","4/6",["3/4","2/6","4/9"]))
L.append(Q(r,"Pecahan yang paling besar adalah ...","3/4",["1/2","2/5","1/3"]))
L.append(Q(r,"7/8 - 3/8 = ...","1/2",["5/8","10/8","4/16"]))
L.append(Q(r,"Ibu memotong 3/4 bagian kue untuk tamu dan 1/4 bagian untuk keluarga. Jumlah kue yang dipotong adalah ...","1 kue utuh",["4/8 kue","1/2 kue","2/4 kue"]))
OUT[9]=L
# ---- 2 Desimal kelas 4
r=rng(2); L=[]
L.append(Q(r,"Pecahan 1/2 jika ditulis dalam bentuk desimal adalah ...","0,5",["0,2","1,2","2,1"]))
L.append(Q(r,"Pecahan 3/10 ditulis dalam bentuk desimal adalah ...","0,3",["3,10","0,03","30"]))
L.append(Q(r,"Bilangan 0,25 sama dengan pecahan ...","1/4",["1/2","2/5","25/10"]))
L.append(Q(r,"Bilangan 3,45 dibaca ...","tiga koma empat lima",["tiga puluh empat lima","tiga koma empat puluh lima","tiga empat lima"]))
L.append(Q(r,"Pada bilangan 7,86, angka 8 berada pada nilai tempat ...","persepuluhan",["satuan","perseratusan","puluhan"]))
L.append(Q(r,"2,5 + 1,3 = ...","3,8",["3,2","4,8","3,58"]))
L.append(Q(r,"4,7 - 2,2 = ...","2,5",["2,9","6,9","2,05"]))
L.append(Q(r,"Urutan dari yang terkecil: 0,6; 0,06; 6; 0,66","0,06; 0,6; 0,66; 6",["0,6; 0,06; 0,66; 6","6; 0,66; 0,6; 0,06","0,06; 0,66; 0,6; 6"]))
L.append(Q(r,"Bilangan desimal yang lebih besar dari 1,4 adalah ...","1,5",["1,04","1,39","0,9"]))
OUT[2]=L
# ---- 25 Nilai tempat dan pembulatan kelas 4
r=rng(25); L=[]
L.append(Q(r,"Nilai tempat angka 6 pada bilangan 4.628 adalah ...","ratusan",["puluhan","ribuan","satuan"]))
L.append(Q(r,"Nilai angka 7 pada bilangan 37.490 adalah ...","7.000",["70","700","70.000"]))
for n,p,h in ((4638,'puluhan',4640),(7265,'ratusan',7300),(8450,'ribuan',8000),(1999,'puluhan',2000)):
    L.append(Q(r,f"Pembulatan {n:,} ke {p} terdekat adalah ...".replace(',','.'),f"{h:,}".replace(',','.'),[f"{h+10**(['puluhan','ratusan','ribuan'].index(p)+1):,}".replace(',','.'),f"{h-10**(['puluhan','ratusan','ribuan'].index(p)+1):,}".replace(',','.'),f"{n:,}".replace(',','.')]))
L.append(Q(r,"Bentuk panjang dari 5.306 adalah ...","5.000 + 300 + 6",["5.000 + 30 + 6","500 + 300 + 6","5.000 + 3.000 + 6"]))
L.append(Q(r,"Bilangan sembilan ribu dua ratus lima ditulis ...","9.205",["9.250","9.025","92.005"]))
OUT[25]=L
# ---- 12 Kls 7 perkalian, pembagian, pangkat, prima
r=rng(12); L=[]
for a,b in ((-6,7),(-8,-5),(9,-4)): L.append(Q(r,f"({a}) × ({b}) = ...",a*b,[-(a*b),a+b,a*b+ (10 if a*b>0 else -10)]))
for a,b in ((-48,6),(-72,-9)): L.append(Q(r,f"({a}) : ({b}) = ...",a//b if a%b==0 else a/b,[-(a//b),a+b,abs(a//b)+1 if a//b>0 else a//b-1]))
L.append(Q(r,"Hasil dari 2^5 adalah ...",32,[10,25,16]))
L.append(Q(r,"Hasil dari (-3)^3 adalah ...",-27,[27,-9,9]))
L.append(Q(r,"Bilangan prima di antara berikut adalah ...",17,[15,21,27]))
L.append(Q(r,"Faktorisasi prima dari 36 adalah ...","2^2 × 3^2",["2 × 18","3 × 12","2^3 × 3"]))
L.append(Q(r,"Bilangan prima yang genap adalah ...",2,[4,0,1]))
OUT[12]=L
# ---- 13 Kls 7 pengertian, penjumlahan, pengurangan bulat
r=rng(13); L=[]
for a,b in ((-12,7),(-9,-6),(15,-23)): L.append(Q(r,f"({a}) + ({b}) = ...",a+b,[a-b,-(a+b),abs(a)+abs(b)+1]))
for a,b in ((8,-5),(-4,-9),(-10,6)): L.append(Q(r,f"({a}) - ({b}) = ...",a-b,[a+b,b-a,a-b+2]))
L.append(Q(r,"Letak bilangan -5 pada garis bilangan adalah ... dari nol","di kiri",["di kanan","tepat di nol","di atas"]))
L.append(Q(r,"Urutan dari terkecil: 3, -7, 0, -2","-7, -2, 0, 3",["-2, -7, 0, 3","3, 0, -2, -7","0, -2, -7, 3"]))
L.append(Q(r,"Suhu di dalam kulkas -4 °C, di luar 26 °C. Selisih suhunya adalah ... °C",30,[22,-22,26]))
OUT[13]=L
# ---- 29 FPB KPK
r=rng(29); L=[]
from math import gcd
for a,b in ((12,18),(24,36),(20,30)): L.append(Q(r,f"FPB dari {a} dan {b} adalah ...",gcd(a,b),[gcd(a,b)*2,gcd(a,b)+1,a*b//gcd(a,b),gcd(a,b)+2]))
for a,b in ((4,6),(6,8),(12,15)): l=a*b//gcd(a,b); L.append(Q(r,f"KPK dari {a} dan {b} adalah ...",l,[a*b,gcd(a,b),l*2,l+a,l+b]))
L.append(Q(r,"Lampu A menyala tiap 6 detik dan lampu B tiap 8 detik. Keduanya menyala bersamaan setiap ... detik",24,[12,48,2]))
L.append(Q(r,"Dua pita 24 cm dan 36 cm dipotong sama panjang tanpa sisa. Panjang terpanjang tiap potongan adalah ... cm",12,[6,72,4]))
OUT[29]=L
# ---- 19/20 Penjumlahan dan pengurangan 3-4 angka
r=rng(19); L=[]
for a,b in ((456,238),(1275,3648),(2834,1967),(5029,4783),(745,289)): L.append(Q(r,f"{a} + {b} = ...",a+b,[a+b+10,a+b-10,a+b+100]))
L.append(Q(r,"Pak Ali menjual 1.250 telur pagi dan 1.875 telur sore. Telur yang terjual seluruhnya ... butir",3125,[3025,2125,3225]))
L.append(Q(r,"Hasil 3.456 + 2.544 adalah ...",6000,[5990,6100,5900]))
OUT[19]=L
r=rng(20); L=[]
for a,b in ((835,267),(4012,1759),(7000,2345),(5623,2987),(1204,568)): L.append(Q(r,f"{a} - {b} = ...",a-b,[a-b+10,a-b-10,a-b+100]))
L.append(Q(r,"Toko memiliki 3.500 buku, terjual 1.275 buku. Sisa buku ... buah",2225,[2325,2125,4775]))
L.append(Q(r,"Hasil 9.000 - 4.123 adalah ...",4877,[5877,4887,5123]))
OUT[20]=L
# ---- 24 Eksponen kelas 10
r=rng(24); L=[]
L.append(Q(r,"Bentuk sederhana dari a^5 × a^3 adalah ...","a^8",["a^15","a^2","2a^8"]))
L.append(Q(r,"Bentuk sederhana dari a^9 : a^4 adalah ...","a^5",["a^13","a^36","a^2"]))
L.append(Q(r,"Bentuk sederhana dari (a^3)^4 adalah ...","a^12",["a^7","a^81","a^1"]))
L.append(Q(r,"Nilai dari 5^0 adalah ...",1,[0,5,"tak terdefinisi"]))
L.append(Q(r,"Bentuk positif dari 2^-3 adalah ...","1/8",["-8","-6","8"]))
L.append(Q(r,"Nilai dari 3^4 adalah ...",81,[12,64,27]))
L.append(Q(r,"Bentuk sederhana dari (2x)^3 adalah ...","8x^3",["6x^3","2x^3","8x"]))
L.append(Q(r,"Nilai dari 2^3 × 2^2 adalah ...",32,[10,64,16]))
L.append(Q(r,"Bentuk akar dari 5^(1/2) adalah ...","√5",["5/2","25","1/5"]))
OUT[24]=L
# ---- 11 SPtLDV: titik pada daerah penyelesaian
r=rng(11); L=[]
cases=[(1,1,6,'<=',[(2,3),(4,4),(5,2),(1,5)]),(2,1,8,'<=',[(1,2),(3,3),(4,1),(2,5)]),(1,2,10,'>=',[(5,3),(1,1),(2,2),(0,4)]),(1,-1,2,'<=',[(3,2),(5,1),(0,5),(2,0)]),(3,1,9,'<=',[(1,1),(3,1),(2,4),(4,0)])]
for a,b,c,op,pts in cases:
    f=lambda p:(a*p[0]+b*p[1]<=c) if op=='<=' else (a*p[0]+b*p[1]>=c)
    ok=[p for p in pts if f(p)]; bad=[p for p in pts if not f(p)]
    if len(ok)>=1 and len(bad)>=3: L.append(Q(r,f"Titik yang memenuhi pertidaksamaan {a}x + {b}y {'≤' if op=='<=' else '≥'} {c} adalah ...".replace('1x','x').replace('+ -1y','- y').replace('+ 1y','+ y'),f"({ok[0][0]}, {ok[0][1]})",[f"({p[0]}, {p[1]})" for p in bad]))
    elif len(bad)>=1 and len(ok)>=3: L.append(Q(r,f"Titik yang TIDAK memenuhi pertidaksamaan {a}x + {b}y {'≤' if op=='<=' else '≥'} {c} adalah ...".replace('1x','x').replace('+ -1y','- y').replace('+ 1y','+ y'),f"({bad[0][0]}, {bad[0][1]})",[f"({p[0]}, {p[1]})" for p in ok]))
L.append(Q(r,"Garis putus-putus pada grafik pertidaksamaan digunakan untuk tanda ...","< atau >",["≤ atau ≥","=","≠ saja"]))
L.append(Q(r,"Titik uji yang paling mudah digunakan untuk menentukan daerah penyelesaian jika garis tidak melalui titik asal adalah ...","(0, 0)",["(1, 1)","(0, 1)","(-1, 0)"]))
L.append(Q(r,"Garis x + y = 4 memotong sumbu-x di titik ...","(4, 0)",["(0, 4)","(4, 4)","(2, 2)"]))
L.append(Q(r,"Garis 2x + y = 6 memotong sumbu-y di titik ...","(0, 6)",["(6, 0)","(3, 0)","(0, 3)"]))
OUT[11]=L
# ---- 18 Pengayaan terpadu (bulat & rasional) kelas 7
r=rng(18); L=[]
L.append(Q(r,"Hasil dari -15 + 8 - (-4) adalah ...",-3,[-11,3,-27]))
L.append(Q(r,"Hasil dari 12 + (-3) × 4 adalah ...",0,[36,-12,24]))
L.append(Q(r,"Hasil dari 1/2 + 1/3 adalah ...","5/6",["2/5","1/5","2/6"]))
L.append(Q(r,"Hasil dari 3/4 × 2/3 adalah ...","1/2",["6/7","5/12","2/12"]))
L.append(Q(r,"Hasil dari 2/5 : 4/5 adalah ...","1/2",["8/25","2",  "6/5"]))
L.append(Q(r,"Bentuk persen dari 3/5 adalah ...","60%",["35%","53%","30%"]))
L.append(Q(r,"Bentuk baku dari 4.500.000 adalah ...","4,5 × 10^6",["45 × 10^5","4,5 × 10^5","0,45 × 10^7 (bentuk baku)"]))
L.append(Q(r,"KPK dari 8 dan 12 adalah ...",24,[4,96,48]))
L.append(Q(r,"Urutan dari terkecil: -3/4, 1/2, -1, 0","-1, -3/4, 0, 1/2",["-3/4, -1, 0, 1/2","0, 1/2, -3/4, -1","1/2, 0, -3/4, -1"]))
OUT[18]=L
