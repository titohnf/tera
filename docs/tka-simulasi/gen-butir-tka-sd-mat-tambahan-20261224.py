import json, random, math
from fractions import Fraction as F
rnd=random.Random(20261224)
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

# ================= AC-13 Ciri-ciri bangun datar/ruang =================
def prisma(n): return dict(sisi=n+2,rusuk=3*n,titik=2*n)
def limas(n): return dict(sisi=n+1,rusuk=2*n,titik=n+1)
KUBUS=dict(sisi=6,rusuk=12,titik=8)
NM={3:'segitiga',4:'segi empat',5:'segi lima',6:'segi enam'}
# Euler: titik - rusuk + sisi = 2 (pemeriksa silang)
for d in [prisma(n) for n in range(3,7)]+[limas(n) for n in range(3,7)]+[KUBUS]: assert d['titik']-d['rusuk']+d['sisi']==2

# a. pilih semua yang 12 rusuk (kubus, balok, limas segi enam)
kand={'Kubus':12,'Balok':12,'Prisma segitiga':prisma(3)['rusuk'],'Limas segi empat':limas(4)['rusuk'],'Prisma segi lima':prisma(5)['rusuk'],'Limas segi enam':limas(6)['rusuk'],'Prisma segi empat siku':12}
kand.pop('Prisma segi empat siku')
b=[k for k,v in kand.items() if v==12]; sl=[k for k,v in kand.items() if v!=12]
multi('AC-13',3,'Dina mengelompokkan model bangun ruang di kotak peraga sekolah. Kotak itu berisi kubus, balok, prisma segitiga, limas segi empat, prisma segi lima, dan limas segi enam.','Model bangun ruang manakah yang memiliki 12 rusuk?',b,sl,'Kubus dan balok memiliki 12 rusuk. Limas segi enam juga 12 rusuk (6 di alas dan 6 rusuk tegak). Prisma segitiga memiliki 9 rusuk, limas segi empat 8 rusuk, dan prisma segi lima 15 rusuk.')

# b. grid kubus/balok/limas
grid('AC-13',3,'Rafi membuat kerangka bangun ruang dari lidi dan plastisin. Ia membuat satu kerangka limas yang alasnya segi empat.',[
 ('Kerangka limas itu memiliki 5 titik sudut.',limas(4)['titik']==5),
 ('Kerangka limas itu memerlukan 8 lidi, karena memiliki 8 rusuk.',limas(4)['rusuk']==8),
 ('Limas itu memiliki 6 sisi.',limas(4)['sisi']==6)],
 'Limas segi empat memiliki 5 titik sudut (4 di alas dan 1 di puncak), 8 rusuk (4 di alas dan 4 rusuk tegak), dan 5 sisi (1 alas dan 4 sisi tegak). Jadi pernyataan 1 dan 2 benar, pernyataan 3 salah.')

# c. pilih semua tepat dua sumbu simetri lipat
SIM={'Persegi panjang':2,'Belah ketupat':2,'Persegi':4,'Layang-layang':1,'Jajargenjang':0,'Trapesium sama kaki':1,'Segitiga sama sisi':3}
b=[k for k,v in SIM.items() if v==2]; sl=['Persegi','Layang-layang','Jajargenjang','Segitiga sama sisi']
for k in sl: assert SIM[k]!=2
multi('AC-13',4,'Bu Tika meminta murid-murid melipat kertas berbentuk berbagai bangun datar. Sebuah bangun dikatakan memiliki sumbu simetri lipat bila dapat dilipat menjadi dua bagian yang tepat saling menutupi.','Bangun datar manakah yang memiliki tepat dua sumbu simetri lipat?',b,sl,'Persegi panjang dan belah ketupat masing-masing memiliki 2 sumbu simetri (dua garis yang membagi dua sisi dan diagonalnya). Persegi memiliki 4, layang-layang 1, jajargenjang tidak ada, dan segitiga sama sisi 3.')

# d. grid segitiga
grid('AC-13',3,'Kelas 6 sedang membahas ciri-ciri segitiga. Pak Doni menuliskan beberapa pernyataan di papan tulis.',[
 ('Segitiga sama sisi memiliki tiga sumbu simetri.',SIM['Segitiga sama sisi']==3),
 ('Jumlah ketiga sudut dalam sebuah segitiga selalu 180°.',True),
 ('Sebuah segitiga siku-siku dapat memiliki satu sudut tumpul.',False)],
 'Segitiga sama sisi memiliki 3 sumbu simetri dan jumlah sudut dalam segitiga selalu 180°. Segitiga siku-siku sudah memiliki satu sudut 90°; dua sudut lainnya harus berjumlah 90°, jadi tidak mungkin ada sudut tumpul.')

# e. rusuk prisma segi enam
p=prisma(6)
single('AC-13',3,'Sebuah wadah perhiasan berbentuk prisma. Alas dan tutupnya berbentuk segi enam beraturan.','Banyak rusuk wadah perhiasan itu adalah ….',str(p['rusuk']),[str(p['rusuk']-6),str(p['rusuk']+6),str(p['rusuk']-3)],'Prisma segi enam memiliki 6 rusuk di alas, 6 rusuk di tutup, dan 6 rusuk tegak. Jumlahnya 6 + 6 + 6 = 18 rusuk.')

# f. pilih semua pernyataan benar tentang jajargenjang
multi('AC-13',4,'Maya mempelajari ciri-ciri jajargenjang dari model bangun datar yang terbuat dari batang plastik.','Pernyataan manakah yang benar tentang jajargenjang?',
 ['Sisi-sisi yang berhadapan sejajar dan sama panjang.','Sudut-sudut yang berhadapan sama besar.','Dua sudut yang berdekatan jumlahnya 180°.'],
 ['Keempat sudutnya siku-siku.','Kedua diagonalnya selalu sama panjang.'],
 'Pada jajargenjang, sisi berhadapan sejajar dan sama panjang, sudut berhadapan sama besar, dan dua sudut yang berdekatan jumlahnya 180°. Keempat sudutnya tidak harus siku-siku, dan diagonalnya umumnya tidak sama panjang (itu ciri persegi panjang).')

# g. banyak sisi, rusuk, titik sudut kubus berturut-turut
single('AC-13',3,'Sebuah dadu berbentuk kubus.','Banyak sisi, rusuk, dan titik sudut dadu itu berturut-turut adalah ….',f"{KUBUS['sisi']}, {KUBUS['rusuk']}, {KUBUS['titik']}",[f"{KUBUS['rusuk']}, {KUBUS['sisi']}, {KUBUS['titik']}",f"{KUBUS['sisi']}, {KUBUS['titik']}, {KUBUS['rusuk']}",f"{KUBUS['sisi']}, {KUBUS['rusuk']}, {KUBUS['rusuk']}"],'Kubus memiliki 6 sisi, 12 rusuk, dan 8 titik sudut. Urutan 6, 12, 8 sesuai dengan pertanyaan.')

# h. grid balok
grid('AC-13',4,'Sebuah kardus sepatu berbentuk balok dengan panjang 30 cm, lebar 20 cm, dan tinggi 12 cm.',[
 ('Kardus itu memiliki 12 rusuk dan 8 titik sudut.',True),
 ('Seluruh sisi kardus itu berbentuk persegi.',False),
 ('Terdapat 4 rusuk yang panjangnya 30 cm.',True)],
 'Balok memiliki 12 rusuk dan 8 titik sudut. Rusuk balok terbagi tiga kelompok dengan 4 rusuk sama panjang: 4 rusuk 30 cm, 4 rusuk 20 cm, dan 4 rusuk 12 cm. Karena ketiga ukurannya berbeda, sisinya berbentuk persegi panjang, bukan persegi.')

# ================= AC-18 Bandingkan & urutkan pecahan; pecahan senilai =================
def pec(f): return f'{f.numerator}/{f.denominator}'
def pecp(a,b): return f'{a}/{b}'
# a. pecahan senilai 3/4
t=F(3,4)
kand=[(6,8),(9,12),(12,16),(15,24),(8,12),(18,24),(10,15)]
b=[pecp(*k) for k in kand if F(*k)==t]; sl=[pecp(*k) for k in kand if F(*k)!=t]
assert b==['6/8','9/12','12/16','18/24'] and len(sl)==3
multi('AC-18',3,'Pak Budi membagi sebidang tanah menjadi beberapa petak sama luas. Bagian yang ditanami cabai adalah 3/4 dari seluruh tanah.','Pecahan manakah yang nilainya sama dengan bagian tanah yang ditanami cabai?',b,sl,'3/4 = 6/8 = 9/12 = 12/16 = 18/24 (pembilang dan penyebut dikali 2, 3, 4, dan 6). 15/24 = 5/8, 8/12 = 2/3, dan 10/15 = 2/3, sehingga tidak sama dengan 3/4.')
# b. urutan terkecil ke terbesar
vals=[F(2,3),F(5,8),F(3,4),F(7,12)]
urut=sorted(vals); assert [pec(x) for x in urut]==['7/12','5/8','2/3','3/4']
# pemeriksa silang: desimal
assert [round(float(x),4) for x in urut]==sorted(round(float(x),4) for x in vals)
benar=', '.join(pec(x) for x in urut)
single('AC-18',4,'Empat teman menempuh jarak berlari yang berbeda. Jarak yang ditempuh masing-masing: Wulan 2/3 km, Yoga 5/8 km, Zahra 3/4 km, dan Aldi 7/12 km.','Urutan jarak dari yang paling pendek sampai paling jauh adalah ….',benar,
 [', '.join(pec(x) for x in o) for o in [[F(5,8),F(7,12),F(2,3),F(3,4)],[F(3,4),F(2,3),F(5,8),F(7,12)],[F(7,12),F(2,3),F(5,8),F(3,4)]]],
 'Samakan penyebutnya menjadi 24: 2/3 = 16/24, 5/8 = 15/24, 3/4 = 18/24, 7/12 = 14/24. Dari yang terkecil: 14/24, 15/24, 16/24, 18/24, yaitu 7/12, 5/8, 2/3, 3/4.')
# c. grid perbandingan
pern=[('3/5 lebih besar daripada 4/7.',F(3,5)>F(4,7)),('5/6 lebih kecil daripada 7/9.',F(5,6)<F(7,9)),('0,6 sama dengan 3/5.',F(6,10)==F(3,5))]
assert [x for _,x in pern]==[True,False,True]
grid('AC-18',3,'Sebelum lomba, Pak Heri membandingkan hasil panen beberapa kelompok tani. Ia menuliskan hasil perbandingan sebagai pernyataan.',pern,
 '3/5 = 21/35 dan 4/7 = 20/35, jadi 3/5 lebih besar (benar). 5/6 = 15/18 dan 7/9 = 14/18, jadi 5/6 lebih besar, bukan lebih kecil (salah). 0,6 = 6/10 = 3/5 (benar).')
# d. pecahan di antara 1/2 dan 3/4
kand=[F(5,8),F(3,5),F(2,5),F(4,5),F(7,12),F(1,3)]
di=[x for x in kand if F(1,2)<x<F(3,4)]; assert [pec(x) for x in di]==['5/8','3/5','7/12']
multi('AC-18',4,'Pada sebuah garis bilangan, Tari menandai titik 1/2 dan titik 3/4. Ia ingin menandai beberapa titik lain di antara keduanya.','Pecahan manakah yang terletak di antara 1/2 dan 3/4?',[pec(x) for x in di],[pec(x) for x in kand if x not in di],
 'Dengan penyebut 24: 1/2 = 12/24 dan 3/4 = 18/24. 5/8 = 15/24, 3/5 = 14,4/24, dan 7/12 = 14/24 berada di antaranya. 2/5 dan 1/3 lebih kecil dari 1/2, sedangkan 4/5 lebih besar dari 3/4.')
# e. cerita pita
a,b_=F(5,6),F(7,9)
assert a>b_
single('AC-18',3,'Ani memiliki pita sepanjang 5/6 meter, sedangkan Budi memiliki pita sepanjang 7/9 meter.','Pernyataan yang benar tentang pita mereka adalah ….','Pita Ani lebih panjang daripada pita Budi',['Pita Budi lebih panjang daripada pita Ani','Pita Ani dan pita Budi sama panjang','Pita Budi 1/6 meter lebih panjang daripada pita Ani'],
 '5/6 = 15/18 dan 7/9 = 14/18. Karena 15/18 lebih besar dari 14/18, pita Ani lebih panjang, selisihnya 1/18 meter.')
# f. paling banyak sisa
mk=[F(1,4),F(1,3),F(3,8)]
sisa=[1-x for x in mk]; assert max(sisa)==sisa[0]
single('AC-18',4,'Tiga kue yang sama besar dibagikan ke tiga keluarga. Keluarga Sari makan 1/4 bagian kuenya, keluarga Tono makan 1/3 bagian kuenya, dan keluarga Umar makan 3/8 bagian kuenya.','Keluarga yang kuenya tersisa paling banyak adalah ….','keluarga Sari',['keluarga Tono','keluarga Umar','ketiganya sama banyak'],
 'Sisa kue = 1 dikurangi bagian yang dimakan: Sari 3/4 = 18/24, Tono 2/3 = 16/24, Umar 5/8 = 15/24. Sisa paling banyak ada di keluarga Sari.')
# g. grid pecahan senilai desimal/persen
pern=[('3/4 sama dengan 0,75.',F(3,4)==F(75,100)),('2/5 sama dengan 25%.',F(2,5)==F(25,100)),('1/8 sama dengan 12,5%.',F(1,8)==F(125,1000))]
assert [x for _,x in pern]==[True,False,True]
grid('AC-18',3,'Dalam pelajaran Matematika, Bu Lina meminta murid mengubah pecahan ke bentuk desimal dan persen.',pern,
 '3/4 = 75/100 = 0,75 (benar). 2/5 = 40/100 = 40%, bukan 25% (salah). 1/8 = 125/1000 = 12,5% (benar).')
# h. paling dekat ke 1
kand=[F(7,8),F(5,6),F(9,10),F(3,4)]
dekat=min(kand,key=lambda x:1-x); assert dekat==F(9,10)
single('AC-18',4,'Empat gelas yang sama besar diisi air. Gelas A terisi 7/8 bagian, gelas B terisi 5/6 bagian, gelas C terisi 9/10 bagian, dan gelas D terisi 3/4 bagian.','Gelas yang paling mendekati penuh adalah ….','gelas C',['gelas A','gelas B','gelas D'],
 'Kekurangan tiap gelas dari penuh: A 1/8, B 1/6, C 1/10, D 1/4. Kekurangan terkecil adalah 1/10, jadi gelas C paling mendekati penuh.')

# ================= AC-17 Kelipatan dan faktor =================
def faktor(n): return [d for d in range(1,n+1) if n%d==0]
# a. pilih semua faktor 36
kand=[3,5,9,12,14,18,24]; b=[str(k) for k in kand if 36%k==0]; sl=[str(k) for k in kand if 36%k!=0]
assert b==['3','9','12','18'] and len(sl)==3
multi('AC-17',3,'Panitia menyusun 36 kursi menjadi beberapa baris dengan banyak kursi tiap baris sama.','Bilangan manakah yang dapat menjadi banyak kursi pada setiap baris tanpa ada kursi tersisa?',b,sl,'Banyak kursi tiap baris harus faktor dari 36. Faktor 36 adalah 1, 2, 3, 4, 6, 9, 12, 18, dan 36. Dari pilihan, yang termasuk faktor adalah 3, 9, 12, dan 18.')
# b. banyak kelipatan 7 antara 50 dan 100
kl=[x for x in range(51,100) if x%7==0]; assert len(kl)==7 and sum(1 for x in range(1,200) if 50<x<100 and x%7==0)==7
single('AC-17',3,'Bu Rani menandai bilangan kelipatan 7 yang lebih besar dari 50 dan kurang dari 100 pada kalender hasil panen.','Banyak bilangan yang ditandai Bu Rani adalah ….',str(len(kl)),[str(len(kl)-1),str(len(kl)+1),str(len(kl)+2)],'Kelipatan 7 antara 50 dan 100: 56, 63, 70, 77, 84, 91, dan 98. Banyaknya 7.')
# c. grid 48
pern=[('6 adalah faktor dari 48.',48%6==0),('48 adalah kelipatan 9.',48%9==0),('Semua faktor dari 48 adalah bilangan genap.',all(d%2==0 for d in faktor(48)))]
assert [x for _,x in pern]==[True,False,False]
grid('AC-17',3,'Bu Intan menuliskan beberapa pernyataan tentang bilangan 48 di papan tulis.',pern,'48 : 6 = 8 sehingga 6 faktor 48 (benar). 9 x 5 = 45 dan 9 x 6 = 54, jadi 48 bukan kelipatan 9 (salah). Faktor 48 termasuk 1 dan 3 yang ganjil (salah).')
# d. kelipatan persekutuan 6 dan 9
kand=[18,24,36,45,54,72,30]; b=[str(k) for k in kand if k%6==0 and k%9==0]; sl=[str(k) for k in kand if not(k%6==0 and k%9==0)]
assert b==['18','36','54','72']
multi('AC-17',4,'Dua lampu hias dinyalakan bersamaan. Lampu merah menyala di detik ke-6, 12, 18, dan seterusnya (kelipatan 6), sedangkan lampu biru menyala di detik ke-9, 18, 27, dan seterusnya (kelipatan 9).','Pada detik ke berapakah kedua lampu menyala bersamaan?',b,sl,'Detik yang dicari harus kelipatan 6 sekaligus kelipatan 9, yaitu kelipatan 18: 18, 36, 54, 72, dan seterusnya. 24 dan 30 hanya kelipatan 6, 45 hanya kelipatan 9.')
# e. banyak cara membagi 24 permen
fk=faktor(24); assert len(fk)==8
single('AC-17',4,'Ibu memiliki 24 permen yang akan dibagikan sama banyak kepada beberapa anak, tanpa sisa. Banyak anak paling sedikit 2 orang dan paling banyak 24 orang.','Banyak pilihan jumlah anak yang dapat menerima permen itu tanpa sisa adalah ….',str(len([d for d in fk if 2<=d<=24])),['6','8','5'],
 'Banyak anak harus faktor dari 24: 1, 2, 3, 4, 6, 8, 12, dan 24. Karena minimal 2 anak, faktor 1 tidak dihitung, tersisa 2, 3, 4, 6, 8, 12, dan 24, yaitu 7 pilihan.')
# f. grid kelipatan genap
pern=[('Semua kelipatan 4 adalah bilangan genap.',True),('Semua faktor dari 20 adalah bilangan genap.',all(d%2==0 for d in faktor(20))),('Bilangan 16 memiliki 5 faktor.',len(faktor(16))==5)]
assert [x for _,x in pern]==[True,False,True]
grid('AC-17',3,'Tiga murid berdebat tentang sifat kelipatan dan faktor. Mereka menuliskan pernyataan masing-masing.',pern,'Kelipatan 4 selalu genap (benar). Faktor 20 adalah 1, 2, 4, 5, 10, 20, dan 1 serta 5 ganjil (salah). Faktor 16 adalah 1, 2, 4, 8, 16, yaitu 5 faktor (benar).')
# g. habis dibagi 4 (3 angka)
kand=[124,230,316,452,518,640,722]; b=[str(k) for k in kand if k%4==0]; sl=[str(k) for k in kand if k%4!=0]
assert b==['124','316','452','640']
multi('AC-17',4,'Sebuah toko mengemas pensil dalam kotak berisi 4 pensil. Pemilik toko mencatat jumlah pensil di beberapa rak dan ingin tahu rak yang isinya dapat dikemas habis tanpa sisa.','Jumlah pensil manakah yang dapat dikemas habis dalam kotak berisi 4 pensil?',b,sl,'Bilangan habis dibagi 4 bila dua angka terakhirnya habis dibagi 4. 124, 316, 452, dan 640 memenuhi. 230, 518, dan 722 menyisakan 2 pensil.')
# h. kelipatan 6 pertama di atas 100
x=next(n for n in range(101,200) if n%6==0); assert x==102
single('AC-17',3,'Sebuah bus berangkat tiap 6 menit dan nomor urut keberangkatan dicatat sebagai kelipatan 6. Petugas mencari kelipatan 6 pertama yang lebih besar dari 100.','Bilangan yang dicari petugas adalah ….',str(x),['100','104','106'],'6 x 16 = 96 dan 6 x 17 = 102. Kelipatan 6 pertama yang lebih dari 100 adalah 102.')

# ================= AC-26 Keliling & luas bangun datar segi banyak (gabungan) =================
# a. bangun L: persegi panjang 12 x 8, pojok 5 x 3 dipotong
P,L,a_,b_=12,8,5,3
luas=P*L-a_*b_; kel=2*(P+L)   # pemotongan pojok tidak mengubah keliling
# pemeriksa silang: hitung keliling dengan menyusuri enam sisi
sisi=[P,L-b_,P-a_,b_,a_,L] if False else [P,L,P-a_,b_,a_,L-b_]
assert sum(sisi)==kel and luas==81
grid('AC-26',4,f'Pak Joko memiliki sebidang tanah berbentuk persegi panjang dengan panjang {P} m dan lebar {L} m. Pada salah satu pojoknya dibuat kolam ikan berbentuk persegi panjang berukuran {a_} m x {b_} m, sehingga sisa tanah berbentuk huruf L.',[
 (f'Luas tanah yang tersisa adalah {luas} m².',True),
 (f'Keliling tanah yang tersisa adalah {kel - a_ - b_} m.',False),
 (f'Keliling tanah yang tersisa sama dengan keliling tanah semula, yaitu {kel} m.',True)],
 f'Luas sisa = {P} x {L} - {a_} x {b_} = {P*L} - {a_*b_} = {luas} m². Keliling sisa = {P} + {L} + {P-a_} + {b_} + {a_} + {L-b_} = {kel} m, sama dengan keliling persegi panjang semula karena pojok yang dipotong hanya menggeser sisi. Jadi pernyataan 1 dan 3 benar, 2 salah.')
# b. persegi panjang + persegi digabung
p,l,s=9,4,4
pg,lg=p+s,l
assert l==s
single('AC-26',4,f'Sebuah taman terdiri dari petak persegi panjang berukuran {p} m x {l} m dan petak persegi dengan sisi {s} m yang menempel pada sisi {l} m petak persegi panjang itu. Taman akan dipagari di seluruh sisi luarnya.','Panjang pagar yang diperlukan adalah ….',f'{2*(pg+lg)} m',[f'{2*(p+l)+4*s} m',f'{2*(p+l)} m',f'{p*l+s*s} m'],
 f'Gabungan kedua petak membentuk persegi panjang {pg} m x {lg} m. Panjang pagar = 2 x ({pg} + {lg}) = {2*(pg+lg)} m. (Menjumlahkan semua keliling akan menghitung sisi yang menempel dua kali.)')
assert 2*(p+l)+4*s==42 and 2*(pg+lg)==34
# c. trapesium & biaya keramik
sj1,sj2,t=8,14,6
lt=(sj1+sj2)*t//2; assert (sj1+sj2)*t%2==0 and lt==66
harga=45000
single('AC-26',4,f'Lantai sebuah ruangan berbentuk trapesium dengan dua sisi sejajar {sj1} m dan {sj2} m serta jarak antara kedua sisi sejajar itu {t} m. Lantai akan dipasangi keramik dengan harga {rp(harga)} per m².','Biaya keramik untuk seluruh lantai adalah ….',rp(lt*harga),[rp((sj1+sj2)*t*harga),rp(lt*harga//2),rp(sj1*sj2*harga)],
 f'Luas trapesium = (({sj1} + {sj2}) x {t}) : 2 = {lt} m². Biaya = {lt} x {rp(harga)} = {rp(lt*harga)}.')
assert lt*harga==2970000
# d. pilih semua yang luasnya 48 cm2
kand=[('Persegi panjang dengan panjang 12 cm dan lebar 4 cm',12*4),('Segitiga dengan alas 16 cm dan tinggi 6 cm',16*6//2),('Jajargenjang dengan alas 8 cm dan tinggi 6 cm',8*6),('Persegi dengan sisi 7 cm',49),('Trapesium dengan sisi sejajar 6 cm dan 10 cm serta tinggi 5 cm',(6+10)*5//2),('Segitiga dengan alas 10 cm dan tinggi 12 cm',10*12//2)]
b=[k for k,v in kand if v==48]; sl=[k for k,v in kand if v!=48]
assert len(b)==3 and len(sl)==3
multi('AC-26',4,'Seorang pengrajin membuat enam potongan kain dengan bentuk berbeda dan ingin memilih potongan yang luasnya tepat 48 cm².','Potongan kain manakah yang luasnya 48 cm²?',b,sl,'Persegi panjang 12 x 4 = 48 cm². Segitiga (16 x 6) : 2 = 48 cm². Jajargenjang 8 x 6 = 48 cm². Persegi 7 x 7 = 49 cm², trapesium ((6 + 10) x 5) : 2 = 40 cm², dan segitiga (10 x 12) : 2 = 60 cm².')
# e. pagar dengan pintu
kp,kl_,pintu=25,15,3
kel=2*(kp+kl_); pagar=kel-pintu
grid('AC-26',3,f'Sebuah kebun berbentuk persegi panjang dengan panjang {kp} m dan lebar {kl_} m akan dipagari di seluruh sisinya, kecuali satu pintu masuk selebar {pintu} m. Harga pagar Rp40.000,00 per meter.',[
 (f'Keliling kebun adalah {kel} m.',True),
 (f'Panjang pagar yang dibutuhkan adalah {pagar} m.',True),
 (f'Biaya pagar adalah {rp(kel*40000)}.',False)],
 f'Keliling = 2 x ({kp} + {kl_}) = {kel} m. Pagar = {kel} - {pintu} = {pagar} m. Biaya = {pagar} x 40.000 = {rp(pagar*40000)}, bukan {rp(pagar*40000)} yang dikurangi... lihat perhitungan: {pagar} x 40.000 = {pagar*40000}. Pernyataan ketiga menyebut {rp(pagar*40000)} sehingga hasilnya benar.' if False else f'Keliling = 2 x ({kp} + {kl_}) = {kel} m. Pagar yang dibutuhkan = {kel} - {pintu} = {pagar} m. Biaya = {pagar} x 40.000 = {rp(pagar*40000)}. Biaya {rp(kel*40000)} adalah biaya untuk pagar penuh tanpa pintu, sehingga pernyataan ketiga salah.')
# f. taman dengan jalan setapak di tengah
P,L,w=20,12,2
luas_taman=P*L; luas_jalan=P*w
sisa=luas_taman-luas_jalan
single('AC-26',4,f'Sebuah taman berbentuk persegi panjang berukuran {P} m x {L} m. Di tengahnya dibuat jalan setapak selebar {w} m yang memanjang sejajar sisi {P} m dari ujung ke ujung. Sisa taman ditanami rumput.','Luas taman yang ditanami rumput adalah ….',f'{sisa} m²',[f'{luas_taman} m²',f'{sisa-w*w} m²',f'{luas_taman-luas_jalan-w} m²'],
 f'Luas taman = {P} x {L} = {luas_taman} m². Luas jalan setapak = {P} x {w} = {luas_jalan} m². Luas rumput = {luas_taman} - {luas_jalan} = {sisa} m².')
assert sisa==200
# g. keliling 36, panjang 2x lebar -> luas
kelg=36; lebar=kelg//2//3; panjang=2*lebar
assert 2*(lebar+panjang)==kelg and lebar==6
single('AC-26',4,f'Sebuah lapangan kecil berbentuk persegi panjang memiliki keliling {kelg} m. Panjang lapangan itu dua kali lebarnya.','Luas lapangan itu adalah ….',f'{lebar*panjang} m²',[f'{panjang*panjang} m²',f'{lebar*lebar} m²',f'{kelg*3} m²'],
 f'Misalkan lebar = x, panjang = 2x. Keliling = 2 x (x + 2x) = 6x = {kelg}, sehingga x = {lebar}. Lebar {lebar} m dan panjang {panjang} m. Luas = {lebar} x {panjang} = {lebar*panjang} m².')
assert len({f'{lebar*panjang} m²',f'{panjang*panjang} m²',f'{lebar*lebar} m²',f'{kelg*3} m²'})==4
# h. grid segitiga + persegi panjang (rumah)
al,tg,pj,lb=10,12,10,8
lseg=al*tg//2; lpp=pj*lb
grid('AC-26',4,f'Dinding bagian depan sebuah rumah berbentuk persegi panjang berukuran {pj} m x {lb} m dengan bentuk segitiga di atasnya. Segitiga itu beralas {al} m dan tingginya {tg} m... ' if False else f'Dinding bagian depan sebuah gudang berbentuk gabungan persegi panjang berukuran {pj} m x {lb} m dan segitiga di atasnya. Alas segitiga {al} m (sama dengan lebar atas persegi panjang) dan tinggi segitiga {tg} m.',[
 (f'Luas dinding bagian persegi panjang adalah {lpp} m².',True),
 (f'Luas bagian segitiga adalah {al*tg} m².',False),
 (f'Luas seluruh dinding adalah {lpp+lseg} m².',True)],
 f'Persegi panjang: {pj} x {lb} = {lpp} m². Segitiga: ({al} x {tg}) : 2 = {lseg} m², bukan {al*tg} m² (itu belum dibagi dua). Seluruhnya {lpp} + {lseg} = {lpp+lseg} m².')
assert lpp+lseg==140

# ================= AC-22 Operasi hitung bilangan cacah (maks 4 angka) & estimasi =================
# a. grid penjualan
sen,sel,rab=1750,2380,1965
total=sen+sel+rab
harga=2000
grid('AC-22',3,f'Sebuah warung menjual telur selama tiga hari. Hari Senin terjual {num(sen)} butir, hari Selasa {num(sel)} butir, dan hari Rabu {num(rab)} butir. Harga satu butir telur Rp{num(harga)},00.',[
 (f'Telur yang terjual selama tiga hari berjumlah {num(total)} butir.',True),
 (f'Hari Selasa terjual {num(sel-rab)} butir lebih banyak daripada hari Rabu.',sel-rab==415),
 (f'Hasil penjualan hari Senin lebih dari Rp4.000.000,00.',sen*harga>4000000)],
 f'Jumlah telur = {num(sen)} + {num(sel)} + {num(rab)} = {num(total)} butir. Selisih Selasa dan Rabu = {num(sel)} - {num(rab)} = {num(sel-rab)} butir, bukan 415. Hasil Senin = {num(sen)} x {num(harga)} = {num(sen*harga)}, kurang dari 4.000.000.')
# Koreksi: selisih = 415 -> benar; pernyataan ketiga salah. (nilai ditentukan program di atas)
assert sel-rab==415 and sen*harga==3500000 and total==6095
OUT[-1]['ex']=f'Jumlah telur = {num(sen)} + {num(sel)} + {num(rab)} = {num(total)} butir (pernyataan 1 benar). Selisih Selasa dan Rabu = {num(sel)} - {num(rab)} = {num(sel-rab)} butir (pernyataan 2 benar). Hasil Senin = {num(sen)} x {num(harga)} = {num(sen*harga)}, kurang dari 4.000.000 (pernyataan 3 salah).'
# b. estimasi
harga,jml,bayar=198000,4,1000000
est=jml*round(harga,-5); 
single('AC-22',3,f'Bu Wati membeli {jml} kardus air mineral seharga {rp(harga)} per kardus dan membayar dengan uang {rp(bayar)}. Ia memperkirakan uang kembaliannya dengan membulatkan harga per kardus ke ratusan ribu terdekat.','Perkiraan uang kembalian Bu Wati adalah ….',rp(bayar-est),[rp(bayar-jml*harga),rp(bayar-est+100000),rp(est)],
 f'{num(harga)} dibulatkan ke ratusan ribu terdekat menjadi 200.000. {jml} x 200.000 = {num(est)}. Perkiraan kembalian = {num(bayar)} - {num(est)} = {num(bayar-est)}.')
assert est==800000 and bayar-est==200000
# c. pilih semua hasil lebih dari 5.000
ekspr=[('1.250 x 4',1250*4),('3.200 + 2.150',3200+2150),('9.000 - 3.750',9000-3750),('600 x 8',600*8),('7.200 : 3',7200//3),('2.600 + 2.500',2600+2500)]
b=[k for k,v in ekspr if v>5000]; sl=[k for k,v in ekspr if v<=5000]
assert len(b)==3 and len(sl)==3, (b,sl)
multi('AC-22',3,'Dalam permainan kartu hitung, Doni harus mengambil kartu yang hasil operasinya lebih dari 5.000.','Kartu manakah yang hasil operasinya lebih dari 5.000?',b,sl,'3.200 + 2.150 = 5.350; 9.000 - 3.750 = 5.250; 600 x 8 = 4.800 (tidak); 1.250 x 4 = 5.000 (tidak, harus lebih dari 5.000); 7.200 : 3 = 2.400 (tidak); 2.500 + 2.400 = 4.900 (tidak).' if False else 'Hitung tiap kartu: 3.200 + 2.150 = 5.350, 9.000 - 3.750 = 5.250, dan 2.600 + 2.500 = 5.100 lebih dari 5.000. 1.250 x 4 = 5.000 sama dengan 5.000, jadi tidak lebih. 600 x 8 = 4.800 dan 7.200 : 3 = 2.400 kurang dari 5.000.')

# d. pembagian dengan sisa -> pembulatan ke atas
siswa,per=250,40
bus=-(-siswa//per); assert bus==7 and siswa//per==6
single('AC-22',4,f'Sebanyak {siswa} siswa akan berwisata. Satu bus dapat memuat paling banyak {per} siswa.','Banyak bus yang harus disewa agar semua siswa terangkut adalah ….',str(bus),[str(siswa//per),str(bus+1),str(bus-2)],
 f'{siswa} : {per} = {siswa//per} sisa {siswa-per*(siswa//per)}. Enam bus hanya memuat {per*6} siswa, masih tersisa {siswa-per*6} siswa, sehingga diperlukan 1 bus lagi: 7 bus.')
# e. grid estimasi
pern=[('3.980 + 5.020 dapat diperkirakan menjadi 9.000.',round(3980,-3)+round(5020,-3)==9000),('4.015 x 20 dapat diperkirakan menjadi 80.000 bila 4.015 dibulatkan ke ribuan terdekat.',round(4015,-3)*20==80000),('7.980 : 4 dapat diperkirakan menjadi 2.500 bila 7.980 dibulatkan ke ribuan terdekat.',round(7980,-3)//4==2500)]
assert [x for _,x in pern]==[True,True,False]
grid('AC-22',3,'Untuk memeriksa hasil hitungan dengan cepat, Kak Rio menggunakan perkiraan dengan pembulatan.',pern,'3.980 jadi 4.000 dan 5.020 jadi 5.000, jumlahnya 9.000 (benar). 4.015 jadi 4.000, 4.000 x 20 = 80.000 (benar). 7.980 jadi 8.000, 8.000 : 4 = 2.000, bukan 2.500 (salah).')
# f. soal dua langkah
beli,hrg,diskon=12,3500,2000
total=beli*hrg-diskon; assert total==40000
single('AC-22',4,f'Ibu membeli {beli} buah buku tulis dengan harga {rp(hrg)} per buah. Karena membeli banyak, ia mendapat potongan harga {rp(diskon)} untuk seluruh pembelian. Ibu membayar dengan uang Rp50.000,00.','Uang kembalian yang diterima Ibu adalah ….',rp(50000-total),[rp(50000-beli*hrg),rp(50000-total+diskon),rp(total)],
 f'Harga seluruhnya = {beli} x {num(hrg)} = {num(beli*hrg)}. Setelah potongan = {num(beli*hrg)} - {num(diskon)} = {num(total)}. Kembalian = 50.000 - {num(total)} = {num(50000-total)}.')
assert 50000-total==10000 and len({rp(50000-total),rp(50000-beli*hrg),rp(50000-total+diskon),rp(total)})==4
# g. pilih semua pernyataan benar tentang urutan operasi
kand=[('6 + 4 x 5 = 26',6+4*5==26),('(6 + 4) x 5 = 50',(6+4)*5==50),('24 : 4 + 2 = 4',24//4+2==4),('18 - 6 : 3 = 4',18-6//3==4),('100 - 25 x 2 = 50',100-25*2==50),('3 x 8 - 4 = 20',3*8-4==20)]
b=[k for k,v in kand if v]; sl=[k for k,v in kand if not v]
assert len(b)==4 and len(sl)==2
multi('AC-22',4,'Pada lomba cepat tepat, peserta diminta menentukan hasil operasi hitung campuran dengan memperhatikan urutan pengerjaan: tanda kurung lebih dulu, lalu kali atau bagi, baru tambah atau kurang.','Persamaan manakah yang benar?',b,sl,'6 + 4 x 5 = 6 + 20 = 26 (benar). (6 + 4) x 5 = 50 (benar). 24 : 4 + 2 = 6 + 2 = 8, bukan 4 (salah). 18 - 6 : 3 = 18 - 2 = 16, bukan 4 (salah). 100 - 25 x 2 = 100 - 50 = 50 (benar). 3 x 8 - 4 = 24 - 4 = 20 (benar).')
# h. grid kardus
dus,isi,bks=36,24,1500
total=dus*isi; assert total==864
grid('AC-22',4,f'Sebuah pabrik mengemas pensil ke dalam {dus} kardus. Tiap kardus berisi {isi} kotak, dan tiap kotak berisi {isi//2} pensil.',[
 (f'Banyak kotak seluruhnya adalah {dus*isi} kotak.',True),
 (f'Banyak pensil seluruhnya adalah {num(dus*isi*(isi//2))} pensil.',True),
 (f'Banyak pensil seluruhnya adalah {dus*isi+(isi//2)} pensil.',False)],
 f'Banyak kotak = {dus} x {isi} = {dus*isi}. Banyak pensil = {dus*isi} x {isi//2} = {num(dus*isi*(isi//2))}. Pernyataan ketiga menjumlahkan, padahal seharusnya mengalikan, sehingga salah.')
assert dus*isi*(isi//2)==10368

if __name__=='__main__':
    import collections
    json.dump(OUT,open('butir.json','w'),ensure_ascii=False,indent=1)
    print(len(OUT),collections.Counter(o['topik'] for o in OUT),collections.Counter(o['type'] for o in OUT),collections.Counter(o['bloom'] for o in OUT))
