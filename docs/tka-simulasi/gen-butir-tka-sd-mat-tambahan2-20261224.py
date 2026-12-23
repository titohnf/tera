import json, random, math
from fractions import Fraction as F
rnd=random.Random(20261225)
OUT=[]
def rp(n): return 'Rp'+f'{n:,}'.replace(',','.')+',00'
def num(n): return f'{n:,}'.replace(',','.')
def acak(l):
    l=list(l); rnd.shuffle(l); return l
def single(topik,bloom,cerita,tanya,benar,salah,ex):
    assert len(set([benar]+salah))==4, (cerita,benar,salah)
    pil=acak([benar]+salah)
    OUT.append(dict(topik=topik,type='mcq_single',bloom=bloom,prompt=f'{cerita}\n\n[pertanyaan]\n\n{tanya}',options={'choices':pil},ans=benar,ex=ex))
def multi(topik,bloom,cerita,tanya,benar,salah,ex):
    assert len(set(benar+salah))==len(benar)+len(salah) and len(benar)>=2
    pil=acak(benar+salah)
    OUT.append(dict(topik=topik,type='mcq_multi',bloom=bloom,prompt=f'{cerita}\n\n[pertanyaan]\n\n{tanya}\nPilih semua jawaban benar! Jawaban benar lebih dari satu.',options={'choices':pil},ans=sorted(benar,key=pil.index),ex=ex))
def grid(topik,bloom,cerita,pern,ex):
    # pern: list of (teks, bool)
    assert any(b for _,b in pern) and any(not b for _,b in pern), 'grid harus campuran'
    OUT.append(dict(topik=topik,type='statement_grid',bloom=bloom,prompt=f'{cerita}\n\n[pertanyaan]\n\nTentukan benar atau salah setiap pernyataan berikut.',options={'statements':[t for t,_ in pern],'answer_labels':['Benar','Salah']},ans={'answers':[b for _,b in pern],'grading_mode':'proportional'},ex=ex))

def fr(x): return f'{x.numerator}/{x.denominator}' if x.denominator!=1 else str(x.numerator)
def dec(x): return f'{float(x):.2f}'.rstrip('0').rstrip('.').replace('.',',')
def pers(x): return f'{float(x*100):g}'.replace('.',',')+'%'

# ================= AC-16 Interpretasi diagram batang =================
H=['Senin','Selasa','Rabu','Kamis','Jumat']
jual=[24,18,30,36,12]  # botol air mineral terjual di kantin
tabel=', '.join(f'{h} {v}' for h,v in zip(H,jual))
cer=f'Sebuah diagram batang menunjukkan banyak botol air mineral yang terjual di kantin sekolah selama lima hari: {tabel} botol.'
tot=sum(jual); rata=F(tot,5); assert tot==120 and rata==24
# a
single('AC-16',3,cer,'Selisih penjualan hari tertinggi dan hari terendah adalah … botol.',str(max(jual)-min(jual)),[str(max(jual)-18),str(max(jual)+min(jual)),str(max(jual)-24)],'Penjualan tertinggi 36 botol (Kamis) dan terendah 12 botol (Jumat). Selisihnya 36 - 12 = 24 botol.')
# b
kand=[('Penjualan hari Rabu lebih banyak daripada hari Selasa.',jual[2]>jual[1]),('Penjualan hari Kamis dua kali penjualan hari Selasa.',jual[3]==2*jual[1]),('Penjualan hari Jumat paling sedikit.',jual[4]==min(jual)),('Penjualan hari Senin sama dengan hari Rabu.',jual[0]==jual[2]),('Jumlah penjualan lima hari adalah 100 botol.',tot==100)]
b=[k for k,v in kand if v]; sl=[k for k,v in kand if not v]; assert len(b)==3
multi('AC-16',3,cer,'Pernyataan manakah yang benar?',b,sl,'Rabu (30) lebih banyak dari Selasa (18): benar. Kamis (36) = 2 x Selasa (18): benar. Jumat (12) paling sedikit: benar. Senin (24) tidak sama dengan Rabu (30). Jumlah seluruhnya 24 + 18 + 30 + 36 + 12 = 120, bukan 100.')
# c
single('AC-16',3,cer,'Rata-rata penjualan botol per hari adalah ….',str(rata),['25','22','30'],'Jumlah seluruhnya 120 botol selama 5 hari. Rata-rata = 120 : 5 = 24 botol per hari.')
assert str(rata) not in ['25','22','30']
# d
di=[h for h,v in zip(H,jual) if v>rata]; assert di==['Rabu','Kamis']
multi('AC-16',4,cer,'Pada hari apa saja penjualan lebih banyak daripada rata-rata?',['Rabu','Kamis'],['Senin','Selasa','Jumat'],'Rata-rata 24 botol per hari. Hari dengan penjualan lebih dari 24 adalah Rabu (30) dan Kamis (36). Senin tepat 24, sama dengan rata-rata sehingga tidak lebih banyak. Selasa (18) dan Jumat (12) di bawah rata-rata.')
# e: penurunan terbesar antar hari berturut
sel=[(H[i],H[i+1],jual[i+1]-jual[i]) for i in range(4)]; turun=min(sel,key=lambda x:x[2]); assert turun==('Kamis','Jumat',-24)
single('AC-16',4,cer,'Penurunan penjualan terbesar dari satu hari ke hari berikutnya terjadi dari ….','Kamis ke Jumat',['Senin ke Selasa','Selasa ke Rabu','Rabu ke Kamis'],'Perubahan antarhari: Senin ke Selasa turun 6, Selasa ke Rabu naik 12, Rabu ke Kamis naik 6, Kamis ke Jumat turun 24. Penurunan terbesar 24 botol, dari Kamis ke Jumat.')
# f: kesalahan diagram (sumbu tidak mulai dari nol)
grid('AC-16',4,'Seorang pedagang membuat diagram batang untuk membandingkan penjualan dua toko bulan ini: Toko A 60 pesanan dan Toko B 40 pesanan. Pada diagram itu, garis angka di sisi kiri dimulai dari 30 (bukan dari 0), sehingga batang Toko A tampak tiga kali setinggi batang Toko B.',[
 ('Pesanan Toko A sebenarnya tiga kali pesanan Toko B.',60==3*40),
 ('Diagram itu dapat menyesatkan pembaca karena garis angkanya tidak dimulai dari 0.',True),
 ('Pesanan Toko A sebenarnya 20 lebih banyak daripada Toko B.',60-40==20)],
 'Tinggi batang dihitung dari 30: Toko A 60 - 30 = 30 dan Toko B 40 - 30 = 10, sehingga tampak tiga kali. Padahal 60 bukan tiga kali 40 (tiga kali 40 adalah 120). Garis angka yang tidak dimulai dari 0 membuat diagram menyesatkan. Selisih sebenarnya 60 - 40 = 20 pesanan.')
# g
single('AC-16',3,cer,'Banyak botol yang terjual pada hari Rabu dan Kamis bersama adalah ….',str(jual[2]+jual[3]),[str(jual[2]+jual[3]-6),str(jual[1]+jual[3]),str(jual[2]+jual[3]+6)],'Rabu 30 botol dan Kamis 36 botol. Jumlahnya 30 + 36 = 66 botol.')
# h: grid hitungan dari data
grid('AC-16',4,cer,[('Penjualan hari Kamis adalah tiga kali penjualan hari Jumat.',jual[3]==3*jual[4]),('Penjualan hari Senin dan Selasa jika digabung sama dengan penjualan hari Kamis.',jual[0]+jual[1]==jual[3]),('Penjualan hari Selasa setengah dari penjualan hari Kamis.',jual[1]*2==jual[3])],'Kamis 36 = 3 x 12 (Jumat): benar. Senin + Selasa = 24 + 18 = 42, tidak sama dengan 36: salah. Selasa 18 adalah setengah dari Kamis 36: benar. Jadi pernyataan 1 dan 3 benar, pernyataan 2 salah.')

# ================= AC-20 Mengurutkan bilangan bentuk berbeda =================
def semuaBeda(vals): assert len(set(vals))==len(vals)
bil=[('0,6',F(3,5)),('3/5',F(3,5))]  # hanya sebagai catatan
# a. urutan terkecil ke terbesar: 2/5, 0,45, 48%, 1/2 -> 0,4;0,45;0,48;0,5
L=[('2/5',F(2,5)),('0,45',F(45,100)),('48%',F(48,100)),('1/2',F(1,2))]; semuaBeda([v for _,v in L])
urut=[n for n,v in sorted(L,key=lambda x:x[1])]; assert urut==['2/5','0,45','48%','1/2']
single('AC-20',3,'Bu Nila menuliskan empat bilangan di papan tulis: 1/2, 48%, 2/5, dan 0,45.','Urutan bilangan dari yang terkecil sampai terbesar adalah ….',', '.join(urut),['2/5, 48%, 0,45, 1/2','0,45, 2/5, 48%, 1/2','2/5, 0,45, 1/2, 48%'],'Ubah semuanya ke desimal: 2/5 = 0,40; 0,45; 48% = 0,48; 1/2 = 0,50. Urutan terkecil ke terbesar: 2/5, 0,45, 48%, 1/2.')
# b. multi: lebih besar dari 0,6
K=[('3/4',F(3,4)),('55%',F(55,100)),('0,65',F(65,100)),('5/8',F(5,8)),('0,6',F(6,10)),('3/5',F(3,5))]
b=[n for n,v in K if v>F(6,10)]; sl=[n for n,v in K if v<=F(6,10)]; assert b==['3/4','0,65','5/8'] and len(sl)==3
multi('AC-20',3,'Dalam permainan kartu bilangan, Rio harus memilih semua kartu yang nilainya lebih besar dari 0,6.','Kartu manakah yang harus dipilih Rio?',b,sl,'0,6 = 3/5. Nilai kartu: 3/4 = 0,75; 55% = 0,55; 0,65; 5/8 = 0,625; 0,6; 3/5 = 0,6. Yang lebih besar dari 0,6 adalah 3/4, 0,65, dan 5/8. Kartu 55% lebih kecil, sedangkan 0,6 dan 3/5 sama dengan 0,6.')
# c. grid perbandingan
grid('AC-20',3,'Tiga murid membandingkan bilangan yang mereka dapat dari undian.',[('0,35 lebih kecil daripada 3/8.',F(35,100)<F(3,8)),('1/4 sama dengan 25%.',F(1,4)==F(25,100)),('0,7 lebih besar daripada 3/4.',F(7,10)>F(3,4))],'3/8 = 0,375 sehingga 0,35 lebih kecil: benar. 1/4 = 0,25 = 25%: benar. 3/4 = 0,75 sehingga 0,7 lebih kecil dari 3/4: salah.')
# d. terbesar
L=[('0,7',F(7,10)),('2/3',F(2,3)),('68%',F(68,100)),('5/8',F(5,8))]; assert max(L,key=lambda x:x[1])[0]=='0,7'
single('AC-20',4,'Empat siswa melaporkan bagian tugas yang sudah mereka selesaikan: Adi 0,7 bagian, Beni 2/3 bagian, Cici 68% bagian, dan Dewi 5/8 bagian.','Siswa yang paling banyak menyelesaikan tugasnya adalah ….','Adi',['Beni','Cici','Dewi'],'Ubah ke desimal: Adi 0,70; Beni 2/3 = 0,667; Cici 0,68; Dewi 5/8 = 0,625. Nilai terbesar 0,70 milik Adi.')
# e. multi sama dengan 3/4
K=[('0,75',F(75,100)),('75%',F(75,100)),('6/8',F(6,8)),('0,7',F(7,10)),('4/3',F(4,3)),('34%',F(34,100))]
b=[n for n,v in K if v==F(3,4)]; sl=[n for n,v in K if v!=F(3,4)]; assert len(b)==3
multi('AC-20',3,'Pak Dodi membagi sebuah kebun. Bagian yang ditanami jagung adalah 3/4 dari seluruh kebun.','Bentuk manakah yang menyatakan bagian yang sama dengan 3/4?',b,sl,'3/4 = 0,75 = 75%. 6/8 juga sama dengan 3/4 (dibagi 2). 0,7 lebih kecil, 4/3 lebih dari satu, dan 34% jauh lebih kecil.')
# f. satu bilangan di antara
single('AC-20',4,'Pada garis bilangan, Sari menandai titik 0,4 dan titik 3/5.','Bilangan yang terletak di antara 0,4 dan 3/5 adalah ….','55%',['35%','0,65','7/10'],'0,4 = 40% dan 3/5 = 60%. Bilangan di antaranya harus lebih dari 40% dan kurang dari 60%. 55% memenuhi. 35% kurang dari 40%, sedangkan 0,65 dan 7/10 (70%) lebih dari 60%.')
# g. grid urutan
L=[('1/5',F(1,5)),('0,25',F(25,100)),('30%',F(30,100))]
grid('AC-20',3,'Tiga bilangan ditulis dalam bentuk berbeda: 1/5, 0,25, dan 30%.',[('Bilangan terkecil adalah 1/5.',min(L,key=lambda x:x[1])[0]=='1/5'),('Bilangan terbesar adalah 0,25.',max(L,key=lambda x:x[1])[0]=='0,25'),('Urutan dari terbesar adalah 30%, 0,25, 1/5.',[n for n,v in sorted(L,key=lambda x:-x[1])]==['30%','0,25','1/5'])],'1/5 = 0,20; 0,25; 30% = 0,30. Terkecil 1/5 (benar). Terbesar 30%, bukan 0,25 (salah). Urutan dari terbesar: 30%, 0,25, 1/5 (benar).')
# h. cerita memilih paling sedikit
single('AC-20',4,'Empat gelas yang sama besar berisi sirup: gelas P terisi 0,4 bagian, gelas Q terisi 3/8 bagian, gelas R terisi 35%, dan gelas S terisi 2/5 bagian.','Gelas yang isinya paling sedikit adalah ….','gelas R',['gelas P','gelas Q','gelas S'],'Ubah ke desimal: P = 0,40; Q = 3/8 = 0,375; R = 35% = 0,35; S = 2/5 = 0,40. Nilai terkecil 0,35, yaitu gelas R.')

# ================= AC-21 Faktor, prima, KPK dan FPB =================
from math import gcd
def kpk(a,b): return a*b//gcd(a,b)
# a. multi prima
K=[11,15,17,21,23,27]; pr=lambda n: n>1 and all(n%d for d in range(2,int(n**.5)+1))
b=[str(n) for n in K if pr(n)]; sl=[str(n) for n in K if not pr(n)]; assert b==['11','17','23']
multi('AC-21',3,'Dalam permainan kartu, Nina hanya boleh mengambil kartu bertuliskan bilangan prima.','Kartu manakah yang boleh diambil Nina?',b,sl,'Bilangan prima hanya punya dua faktor, yaitu 1 dan bilangan itu sendiri. 11, 17, dan 23 prima. 15 = 3 x 5, 21 = 3 x 7, dan 27 = 3 x 9 bukan prima.')
# b. KPK 12 dan 18
single('AC-21',3,'Lampu merah menyala setiap 12 detik dan lampu kuning menyala setiap 18 detik. Keduanya baru saja menyala bersamaan.','Keduanya akan menyala bersamaan lagi setelah … detik.',str(kpk(12,18)),['6','72','54'],'Waktu menyala bersamaan adalah KPK dari 12 dan 18. 12 = 2 x 2 x 3 dan 18 = 2 x 3 x 3, sehingga KPK = 2 x 2 x 3 x 3 = 36 detik.')
assert kpk(12,18)==36
# c. FPB 24 dan 36
single('AC-21',3,'Ibu memiliki 24 kue cokelat dan 36 kue keju. Ibu ingin membuat bingkisan yang isinya sama persis, dan semua kue habis terpakai.','Banyak bingkisan paling banyak yang dapat dibuat Ibu adalah ….',str(gcd(24,36)),['6','24','72'],'Banyak bingkisan paling banyak adalah FPB dari 24 dan 36. Faktor 24: 1, 2, 3, 4, 6, 8, 12, 24. Faktor 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. Faktor persekutuan terbesar adalah 12.')
assert gcd(24,36)==12
# d. grid bilangan 28
f28=[d for d in range(1,29) if 28%d==0]; assert f28==[1,2,4,7,14,28]
grid('AC-21',3,'Pak Eko menuliskan beberapa pernyataan tentang bilangan 28.',[('28 memiliki 6 faktor.',len(f28)==6),('7 adalah faktor prima dari 28.',28%7==0 and pr(7)),('28 adalah bilangan prima.',pr(28))],'Faktor 28 adalah 1, 2, 4, 7, 14, dan 28 (6 faktor): benar. 28 : 7 = 4 sehingga 7 faktor 28 dan 7 prima: benar. 28 punya lebih dari dua faktor sehingga bukan prima: salah.')
# e. multi faktor persekutuan 24 dan 36
fp=[d for d in range(1,37) if 24%d==0 and 36%d==0]; assert fp==[1,2,3,4,6,12]
multi('AC-21',4,'Bu Mina mencari bilangan yang dapat membagi 24 dan 36 tanpa sisa.','Bilangan manakah yang merupakan faktor persekutuan dari 24 dan 36?',['4','6','12'],['8','9','18'],'Faktor persekutuan 24 dan 36 adalah 1, 2, 3, 4, 6, dan 12. Maka 4, 6, dan 12 benar. 8 faktor 24 tetapi bukan faktor 36. 9 dan 18 faktor 36 tetapi bukan faktor 24.')
assert all(24%d==0 and 36%d==0 for d in (4,6,12)) and not any(24%d==0 and 36%d==0 for d in (8,9,18))
# f. FPB tiga bilangan
single('AC-21',4,'Seorang pedagang memiliki 48 apel, 72 jeruk, dan 60 salak. Ia ingin menata ketiganya ke dalam keranjang yang isinya sama, tanpa sisa.','Banyak keranjang paling banyak yang dapat dibuat adalah ….',str(gcd(gcd(48,72),60)),['6','24','8'],'Banyak keranjang adalah FPB dari 48, 72, dan 60. FPB 48 dan 72 adalah 24, lalu FPB 24 dan 60 adalah 12. Jadi paling banyak 12 keranjang.')
assert gcd(gcd(48,72),60)==12
# g. grid KPK FPB
grid('AC-21',3,'Dua bilangan yang dibahas di kelas adalah 8 dan 12.',[('KPK dari 8 dan 12 adalah 24.',kpk(8,12)==24),('FPB dari 8 dan 12 adalah 2.',gcd(8,12)==2),('FPB dari 8 dan 12 adalah 4.',gcd(8,12)==4)],'Kelipatan 8: 8, 16, 24; kelipatan 12: 12, 24. KPK = 24 (benar). Faktor persekutuan 8 dan 12 adalah 1, 2, 4, sehingga FPB = 4. Pernyataan FPB = 2 salah dan FPB = 4 benar.')
# h. bus berangkat
single('AC-21',4,'Bus A berangkat dari terminal setiap 8 menit dan bus B setiap 12 menit. Pada pukul 06.00 keduanya berangkat bersamaan.','Keduanya berangkat bersamaan lagi pada pukul ….','06.24',['06.20','06.36','06.48'],'Waktu berangkat bersama adalah KPK dari 8 dan 12, yaitu 24 menit. Jadi bus berangkat bersamaan lagi pada pukul 06.00 + 24 menit = 06.24.')
assert kpk(8,12)==24

# ================= AC-25 Pangkat dua/tiga, akar =================
# a
v=12**2+5**3; assert v==269
single('AC-25',3,'Dalam sebuah teka-teki, Wawan harus menghitung 12 pangkat dua ditambah 5 pangkat tiga.','Hasil perhitungan Wawan adalah ….',str(v),['174','159','149'],'12 pangkat dua = 12 x 12 = 144. 5 pangkat tiga = 5 x 5 x 5 = 125. Jumlahnya 144 + 125 = 269.')
assert 144+125==269 and 12*2+5*3!=269
# b. multi kuadrat sempurna
K=[36,48,64,81,90,121]; import math
b=[str(n) for n in K if math.isqrt(n)**2==n]; sl=[str(n) for n in K if math.isqrt(n)**2!=n]; assert b==['36','64','81','121']
multi('AC-25',3,'Dalam permainan kartu, Eka harus memilih kartu yang bilangannya merupakan kuadrat dari suatu bilangan bulat.','Kartu manakah yang harus dipilih Eka?',b,sl,'36 = 6 x 6, 64 = 8 x 8, 81 = 9 x 9, dan 121 = 11 x 11. 48 dan 90 tidak dapat ditulis sebagai bilangan bulat dikali dirinya sendiri.')
# c. grid akar
grid('AC-25',3,'Dalam pelajaran akar, Bu Tuti menuliskan beberapa pernyataan di papan.',[('Akar pangkat dua dari 144 adalah 12.',12*12==144),('Akar pangkat tiga dari 27 adalah 9.',9**3==27),('Akar pangkat dua dari 49 ditambah akar pangkat dua dari 25 adalah 12.',7+5==12)],'12 x 12 = 144 sehingga akarnya 12: benar. 9 pangkat tiga = 729, bukan 27, karena 3 x 3 x 3 = 27 sehingga akar pangkat tiganya 3: salah. Akar 49 = 7 dan akar 25 = 5, jumlahnya 12: benar.')
# d. keliling kebun persegi luas 196
s=math.isqrt(196); assert s*s==196
single('AC-25',4,'Sebuah kebun berbentuk persegi memiliki luas 196 m2. Kebun itu akan dipagari kawat di seluruh sisinya.','Panjang kawat yang diperlukan adalah … m.',str(4*s),[str(s),str(2*s),str(196//4)],'Luas persegi = sisi x sisi = 196, sehingga sisi = akar pangkat dua dari 196 = 14 m. Keliling = 4 x 14 = 56 m.')
assert 4*s==56 and len({str(4*s),str(s),str(2*s),str(196//4)})==4
# e. kubus volume 512
r=round(512**(1/3)); assert r**3==512
single('AC-25',3,'Sebuah bak air berbentuk kubus berisi penuh 512 liter air. Satu liter sama dengan 1 dm3.','Panjang rusuk bak itu adalah … dm.',str(r),['16','64','12'],'Volume kubus = rusuk x rusuk x rusuk = 512 dm3. Karena 8 x 8 x 8 = 512, panjang rusuknya 8 dm (akar pangkat tiga dari 512).')
# f. multi pernyataan pangkat
kand=[('2 pangkat tiga sama dengan 8.',2**3==8),('3 pangkat dua sama dengan 6.',3**2==6),('10 pangkat dua sama dengan 100.',10**2==100),('4 pangkat tiga sama dengan 64.',4**3==64),('5 pangkat dua sama dengan 10.',5**2==10)]
b=[k for k,v in kand if v]; sl=[k for k,v in kand if not v]; assert len(b)==3
multi('AC-25',3,'Dina mengerjakan latihan bilangan berpangkat dan menuliskan beberapa hasil.','Pernyataan manakah yang benar?',b,sl,'2 x 2 x 2 = 8 (benar), 10 x 10 = 100 (benar), 4 x 4 x 4 = 64 (benar). 3 pangkat dua = 9, bukan 6, dan 5 pangkat dua = 25, bukan 10.')
# g. grid campuran
grid('AC-25',4,'Pak Rudi menghitung beberapa bilangan berpangkat dan akar untuk soal ujian.',[('Akar pangkat tiga dari 1.000 ditambah akar pangkat dua dari 144 hasilnya 22.',10+12==22),('Kuadrat dari 15 adalah 225.',15*15==225),('Akar pangkat dua dari 100 sama dengan akar pangkat tiga dari 125.',10==5)],'Akar pangkat tiga 1.000 = 10 dan akar pangkat dua 144 = 12, jumlahnya 22: benar. 15 x 15 = 225: benar. Akar pangkat dua dari 100 adalah 10, sedangkan akar pangkat tiga dari 125 adalah 5 (karena 5 x 5 x 5 = 125), sehingga keduanya tidak sama: salah.')
assert 5**3==125
# h. selisih luas persegi
single('AC-25',4,'Dua kebun berbentuk persegi. Kebun pertama bersisi 15 m dan kebun kedua bersisi 12 m.','Selisih luas kedua kebun itu adalah … m2.',str(15**2-12**2),['3','9','27'],'Luas kebun pertama = 15 x 15 = 225 m2. Luas kebun kedua = 12 x 12 = 144 m2. Selisihnya 225 - 144 = 81 m2.')
assert 15**2-12**2==81

# ================= AC-27 Panjang dari luas =================
# a
single('AC-27',3,'Sebuah lapangan berbentuk persegi panjang memiliki luas 168 m2 dan lebar 12 m.','Panjang lapangan itu adalah … m.',str(168//12),['156','21','12'],'Luas = panjang x lebar, sehingga panjang = luas : lebar = 168 : 12 = 14 m.')
assert 14*12==168
# b. segitiga
single('AC-27',3,'Sebuah segitiga memiliki luas 90 cm2 dan panjang alas 15 cm.','Tinggi segitiga itu adalah … cm.','12',['6','24','3'],'Luas segitiga = 1/2 x alas x tinggi. 90 = 1/2 x 15 x tinggi, sehingga tinggi = (2 x 90) : 15 = 180 : 15 = 12 cm.')
assert F(1,2)*15*12==90
# c. grid
grid('AC-27',3,'Sebuah kolam renang berbentuk persegi panjang memiliki luas 300 m2 dan panjang 25 m.',[('Lebar kolam adalah 12 m.',300//25==12),('Keliling kolam adalah 74 m.',2*(25+12)==74),('Lebar kolam adalah 275 m.',False)],'Lebar = luas : panjang = 300 : 25 = 12 m (benar). Keliling = 2 x (25 + 12) = 74 m (benar). Lebar 275 m diperoleh dengan mengurangi, padahal harus membagi (salah).')
assert 25*12==300
# d. multi pasangan luas 48
K=[(6,8),(4,12),(5,10),(3,16),(7,7),(2,25)]
b=[f'{p} m x {l} m' for p,l in K if p*l==48]; sl=[f'{p} m x {l} m' for p,l in K if p*l!=48]; assert len(b)==3
multi('AC-27',3,'Sebuah petak sawah berbentuk persegi panjang memiliki luas 48 m2.','Pasangan panjang dan lebar manakah yang mungkin untuk petak itu?',b,sl,'Luas = panjang x lebar. 6 x 8 = 48, 4 x 12 = 48, dan 3 x 16 = 48. 5 x 10 = 50, 7 x 7 = 49, dan 2 x 25 = 50 tidak sama dengan 48.')
# e. satuan hektare
single('AC-27',4,'Sebuah lahan berbentuk persegi panjang luasnya 1,5 hektare dan lebarnya 100 m. (1 hektare = 10.000 m2)','Panjang lahan itu adalah … m.',str(15000//100),['15','1.500','50'],'Luas = 1,5 x 10.000 = 15.000 m2. Panjang = luas : lebar = 15.000 : 100 = 150 m.')
assert 150*100==15000
# f. keliling dan luas
single('AC-27',4,'Sebuah halaman berbentuk persegi panjang memiliki luas 360 m2 dan keliling 78 m. Panjangnya lebih dari lebarnya.','Panjang halaman itu adalah … m.','24',['15','18','39'],'Setengah keliling = 78 : 2 = 39 m, yaitu panjang ditambah lebar. Cari dua bilangan berjumlah 39 dan berhasil kali 360: 24 + 15 = 39 dan 24 x 15 = 360. Jadi panjangnya 24 m dan lebarnya 15 m.')
assert 24+15==39 and 24*15==360
# g. grid jajar genjang
grid('AC-27',4,'Sebuah jajargenjang memiliki luas 84 cm2 dan panjang alas 12 cm.',[('Tinggi jajargenjang itu adalah 7 cm.',84//12==7),('Tinggi jajargenjang itu adalah 72 cm.',False),('Jika alasnya diperpanjang menjadi 14 cm dengan luas tetap, tingginya menjadi 6 cm.',84//14==6)],'Luas jajargenjang = alas x tinggi, sehingga tinggi = 84 : 12 = 7 cm (benar). 72 diperoleh dengan mengurangi 84 - 12, padahal harus membagi (salah). Dengan alas 14 cm, tinggi = 84 : 14 = 6 cm (benar).')
assert 12*7==84 and 14*6==84
# h. multi jajargenjang alas tinggi
K=[(12,7),(14,6),(21,4),(10,8),(8,9),(7,13)]
b=[f'alas {a} cm, tinggi {t} cm' for a,t in K if a*t==84]; sl=[f'alas {a} cm, tinggi {t} cm' for a,t in K if a*t!=84]; assert len(b)==3
multi('AC-27',4,'Sebuah jajargenjang dari kertas karton akan dibuat dengan luas 84 cm2.','Ukuran alas dan tinggi manakah yang menghasilkan luas 84 cm2?',b,sl,'Luas jajargenjang = alas x tinggi. 12 x 7 = 84, 14 x 6 = 84, dan 21 x 4 = 84. 10 x 8 = 80, 8 x 9 = 72, dan 7 x 13 = 91.')

# ================= AC-29 Besar sudut dari masalah kontekstual =================
# a
single('AC-29',3,'Pada pukul 04.00 tepat, jarum pendek dan jarum panjang sebuah jam membentuk sudut. Satu putaran penuh jam adalah 360 derajat dan jarak antarangka adalah 30 derajat.','Besar sudut terkecil yang dibentuk kedua jarum adalah ….','120°',['90°','60°','240°'],'Pukul 04.00, jarum panjang di angka 12 dan jarum pendek di angka 4. Jarak 4 angka x 30° = 120°.')
# b. multi jam 90°
b=['03.00','09.00']; sl=['02.00','04.00','06.00']
multi('AC-29',3,'Ani mengamati jam dinding. Pada jam tepat tertentu kedua jarum membentuk sudut siku-siku (90 derajat). Jarak antarangka pada jam adalah 30 derajat.','Pukul berapakah kedua jarum membentuk sudut siku-siku?',b,sl,'Sudut 90° berarti jarak 3 angka. Pukul 03.00 dan 09.00 memberi jarak 3 angka (pukul 09.00: dari angka 9 ke angka 12 juga 3 angka). Pukul 02.00 = 60°, 04.00 = 120°, dan 06.00 = 180°.')
# c. pelurus
single('AC-29',3,'Sebatang kayu disandarkan pada sebuah tongkat lurus sehingga terbentuk dua sudut pada satu sisi tongkat. Salah satu sudutnya 125 derajat.','Besar sudut yang satunya lagi adalah ….',f'{180-125}°',['235°','65°','45°'],'Dua sudut yang berpelurus jumlahnya 180°. Sudut lainnya = 180° - 125° = 55°.')
assert 180-125==55
# d. segitiga atap
single('AC-29',4,'Atap sebuah rumah mainan berbentuk segitiga. Dua sudut pada kaki atap besarnya 65 derajat dan 50 derajat.','Besar sudut puncak atap itu adalah ….',f'{180-65-50}°',['115°','75°','45°'],'Jumlah sudut dalam segitiga 180°. Sudut puncak = 180° - 65° - 50° = 65°.')
assert 180-65-50==65
# e. grid jam
grid('AC-29',3,'Jarak antarangka pada jam adalah 30 derajat. Seorang murid mengamati posisi jarum jam pada beberapa pukul.',[('Pukul 06.00 kedua jarum membentuk sudut 180°.',6*30==180),('Pukul 05.00 kedua jarum membentuk sudut 120°.',5*30==120),('Pukul 01.00 kedua jarum membentuk sudut 60°.',1*30==60)],'Sudut = jarak angka x 30°. Pukul 06.00: 6 x 30 = 180° (benar). Pukul 05.00: 5 x 30 = 150°, bukan 120° (salah). Pukul 01.00: 1 x 30 = 30°, bukan 60° (salah).')
# f. pergeseran jarum
single('AC-29',4,'Jarum pendek sebuah jam bergerak dari angka 2 ke angka 7. Jarak antarangka pada jam adalah 30 derajat.','Besar sudut yang ditempuh jarum pendek adalah ….',f'{5*30}°',['120°','180°','210°'],'Dari angka 2 ke angka 7 berjarak 5 angka. Sudutnya 5 x 30° = 150°.')
assert 5*30==150
# g. multi jenis sudut
kand=[('Sudut 45° adalah sudut lancip.',45<90),('Sudut 90° adalah sudut siku-siku.',True),('Sudut 120° adalah sudut lancip.',120<90),('Sudut 100° adalah sudut tumpul.',90<100<180),('Sudut 180° adalah sudut siku-siku.',180==90)]
b=[k for k,v in kand if v]; sl=[k for k,v in kand if not v]; assert len(b)==3
multi('AC-29',3,'Bu Wati menunjukkan berbagai sudut pada model bangun kepada murid kelas 6.','Pernyataan manakah yang benar?',b,sl,'Sudut kurang dari 90° adalah lancip, tepat 90° siku-siku, antara 90° dan 180° tumpul. Jadi 45° lancip, 90° siku-siku, dan 100° tumpul benar. 120° tumpul (bukan lancip) dan 180° adalah sudut lurus (bukan siku-siku).')
# h. persimpangan jalan
grid('AC-29',4,'Dua jalan lurus berpotongan di sebuah persimpangan. Salah satu sudut yang terbentuk besarnya 70 derajat.',[('Sudut yang berhadapan dengan sudut 70° juga 70°.',True),('Sudut di sebelah sudut 70° (berpelurus) besarnya 110°.',180-70==110),('Sudut di sebelah sudut 70° (berpelurus) besarnya 290°.',False)],'Dua garis lurus berpotongan membentuk sudut berhadapan yang sama besar, sehingga 70° benar. Sudut di sebelahnya berpelurus dengan 70°: 180° - 70° = 110° (benar). 290° salah karena sudut berpelurus jumlahnya 180°.')

if __name__=='__main__':
    import collections
    json.dump(OUT,open('butir2.json','w'),ensure_ascii=False,indent=1)
    print(len(OUT),collections.Counter(o['topik'] for o in OUT),collections.Counter(o['type'] for o in OUT),collections.Counter(o['bloom'] for o in OUT))
