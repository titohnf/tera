import json, random, math
from fractions import Fraction as F
rnd=random.Random(20261226)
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
import math
def pr(n): return n>1 and all(n%d for d in range(2,int(n**.5)+1))

# ================= AC-14 Konstruksi bangun ruang & visualisasi spasial =================
single('AC-14',3,'Sebuah balok disusun dari kubus-kubus satuan yang sama besar. Alasnya terdiri dari 4 kubus ke arah panjang dan 3 kubus ke arah lebar, dan tingginya 2 lapis kubus.','Banyak kubus satuan yang diperlukan seluruhnya adalah ….',str(4*3*2),['9','12','36'],'Tiap lapis berisi 4 x 3 = 12 kubus. Ada 2 lapis, sehingga seluruhnya 12 x 2 = 24 kubus satuan.')
assert 4*3*2==24
# kubus 3x3x3 dicat
cat=lambda n:{3:8,2:12*(n-2),1:6*(n-2)**2,0:(n-2)**3}
c=cat(3); assert c==({3:8,2:12,1:6,0:1}) and sum(c.values())==27
single('AC-14',4,'Sebuah kubus besar tersusun dari 27 kubus kecil yang sama besar (3 x 3 x 3). Seluruh permukaan luar kubus besar dicat merah, lalu kubus besar itu dibongkar menjadi 27 kubus kecil.','Banyak kubus kecil yang tepat dua sisinya tercat merah adalah ….',str(c[2]),['6','8','9'],'Kubus kecil dengan tepat dua sisi tercat berada di tengah rusuk kubus besar. Kubus besar punya 12 rusuk dan tiap rusuk memuat 1 kubus kecil di tengahnya, sehingga ada 12 kubus. (Sudut: 8 kubus tiga sisi; pusat sisi: 6 kubus satu sisi; pusat kubus: 1 kubus tanpa cat; 8 + 12 + 6 + 1 = 27.)')
sisi=lambda kind,n:(n+2 if kind=='prisma' else n+1)
K=[('Kubus',6),('Prisma segi empat',sisi('prisma',4)),('Limas segi lima',sisi('limas',5)),('Prisma segitiga',sisi('prisma',3)),('Limas segi empat',sisi('limas',4)),('Prisma segi lima',sisi('prisma',5))]
b=[n for n,v in K if v==6]; sl=[n for n,v in K if v!=6]; assert b==['Kubus','Prisma segi empat','Limas segi lima'] and len(sl)==3
multi('AC-14',3,'Rani menggambar jaring-jaring beberapa bangun ruang. Jaring-jaring itu masing-masing terdiri dari tepat 6 bidang datar.','Bangun ruang manakah yang jaring-jaringnya terdiri dari 6 bidang datar?',b,sl,'Banyak bidang pada jaring-jaring sama dengan banyak sisi bangun ruangnya. Kubus 6 sisi, prisma segi empat 4 + 2 = 6 sisi, dan limas segi lima 5 + 1 = 6 sisi. Prisma segitiga 5 sisi, limas segi empat 5 sisi, dan prisma segi lima 7 sisi.')
grid('AC-14',3,'Sebuah balok disusun dari kubus satuan dengan ukuran 5 kubus (panjang), 4 kubus (lebar), dan 3 kubus (tinggi).',[('Balok itu tersusun dari 60 kubus satuan.',5*4*3==60),('Lapisan paling bawah berisi 20 kubus satuan.',5*4==20),('Lapisan paling bawah berisi 12 kubus satuan.',5*4==12)],'Seluruhnya 5 x 4 x 3 = 60 kubus (benar). Tiap lapis berisi 5 x 4 = 20 kubus (benar), sehingga 12 salah (12 adalah banyak kubus pada satu sisi samping 4 x 3).')
single('AC-14',3,'Rina menyusun 36 kubus satuan menjadi sebuah balok. Alas balok itu berukuran 6 kubus x 3 kubus.','Tinggi balok itu adalah … kubus.',str(36//(6*3)),['3','6','12'],'Satu lapis berisi 6 x 3 = 18 kubus. Tinggi = 36 : 18 = 2 kubus.')
assert 36//18==2
single('AC-14',4,'Sebuah kotak kardus berbentuk balok berukuran 10 cm x 6 cm x 4 cm akan diisi penuh dengan kubus mainan berusuk 2 cm.','Banyak kubus mainan yang muat adalah ….',str((10//2)*(6//2)*(4//2)),['120','15','60'],'Ke arah panjang muat 10 : 2 = 5 kubus, ke arah lebar 6 : 2 = 3 kubus, dan ke arah tinggi 4 : 2 = 2 kubus. Banyaknya 5 x 3 x 2 = 30 kubus.')
assert 5*3*2==30
grid('AC-14',4,'Sebuah kubus besar tersusun dari 27 kubus kecil (3 x 3 x 3). Seluruh permukaannya dicat, lalu dibongkar kembali menjadi kubus-kubus kecil.',[('Ada 8 kubus kecil yang tiga sisinya tercat.',c[3]==8),('Ada 12 kubus kecil yang tepat satu sisinya tercat.',c[1]==12),('Ada 1 kubus kecil yang tidak tercat sama sekali.',c[0]==1)],'Kubus tiga sisi tercat ada di 8 sudut (benar). Kubus tepat satu sisi tercat ada di pusat tiap sisi, yaitu 6 kubus, bukan 12 (salah). Kubus yang tidak tercat adalah satu kubus di pusat (benar).')
K=[((2,3,4),24),((1,4,6),24),((2,2,6),24),((3,3,3),27),((2,3,5),30),((4,4,2),32)]
b=[f'{p} x {l} x {t}' for (p,l,t),v in K if v==24]; sl=[f'{p} x {l} x {t}' for (p,l,t),v in K if v!=24]
for (p,l,t),v in K: assert p*l*t==v
assert len(b)==3
multi('AC-14',4,'Dimas memiliki 24 kubus satuan dan ingin menyusunnya menjadi sebuah balok tanpa ada kubus yang tersisa.','Ukuran (panjang x lebar x tinggi, dalam banyak kubus) manakah yang dapat dibentuk Dimas?',b,sl,'Perkalian ketiga ukuran harus 24. 2 x 3 x 4 = 24, 1 x 4 x 6 = 24, dan 2 x 2 x 6 = 24. 3 x 3 x 3 = 27, 2 x 3 x 5 = 30, dan 4 x 4 x 2 = 32 tidak sama dengan 24.')

# ================= AC-15 Satuan baku =================
single('AC-15',3,'Sebuah jalan setapak sepanjang 2,5 km diperpanjang sejauh 750 m.','Panjang jalan setapak sekarang adalah … m.',num(2500+750),['3.250'.replace('3.250','1.750'),'3.000','10.000'],'2,5 km = 2.500 m. Panjang sekarang = 2.500 + 750 = 3.250 m.')
assert 2500+750==3250
single('AC-15',3,'Ibu membeli gula 2,5 kg. Sebanyak 750 g dipakai untuk membuat kue.','Gula yang masih tersisa adalah … g.',num(2500-750),['3.250','1.250','2.250'],'2,5 kg = 2.500 g. Sisa gula = 2.500 - 750 = 1.750 g.')
vol=[('2.000 mL',2000),('2.000 cm3',2000),('2 dm3',2000),('200 mL',200),('20 cm3',20),('2 m3',2000000)]
# 2 L = 2000 mL = 2000 cm3 = 2 dm3
b=[n for n,v in vol if v==2000]; sl=[n for n,v in vol if v!=2000]
multi('AC-15',3,'Sebuah botol berisi air sebanyak 2 liter. (1 liter = 1.000 mL = 1 dm3, dan 1 mL = 1 cm3)','Bentuk manakah yang sama dengan 2 liter?',b,sl,'2 liter = 2.000 mL = 2.000 cm3 = 2 dm3. 200 mL dan 20 cm3 jauh lebih kecil. 2 m3 = 2.000 liter, jauh lebih besar.')
grid('AC-15',3,'Siswa kelas 6 mengonversi satuan.',[('3 kg 250 g sama dengan 3.250 g.',3*1000+250==3250),('4,5 m sama dengan 45 cm.',4.5*100==45),('0,75 liter sama dengan 750 mL.',0.75*1000==750)],'3 kg 250 g = 3.000 + 250 = 3.250 g (benar). 4,5 m = 4,5 x 100 = 450 cm, bukan 45 cm (salah). 0,75 liter = 0,75 x 1.000 = 750 mL (benar).')
single('AC-15',3,'Pak Ali akan mengisi tangki berisi 6 liter air ke botol-botol berukuran 600 mL sampai habis.','Banyak botol yang diperlukan adalah ….',str(6000//600),['6','100','36'],'6 liter = 6.000 mL. Banyak botol = 6.000 : 600 = 10 botol.')
single('AC-15',4,'Sehelai pita sepanjang 3,6 m dipotong-potong menjadi potongan yang sama panjang, masing-masing 45 cm, tanpa sisa.','Banyak potongan pita adalah ….',str(360//45),['80','9','7'],'3,6 m = 360 cm. Banyak potongan = 360 : 45 = 8 potongan.')
assert 8*45==360
grid('AC-15',4,'Budi menimbang tiga barang: buku 450 g, tas 1,2 kg, dan sepatu 800 g.',[('Berat ketiga barang adalah 2.450 g.',450+1200+800==2450),('Berat tas lebih besar daripada berat buku dan sepatu digabung.',1200>450+800),('Berat ketiga barang adalah 2,45 kg.',2450/1000==2.45)],'Tas 1,2 kg = 1.200 g. Jumlah = 450 + 1.200 + 800 = 2.450 g = 2,45 kg (pernyataan 1 dan 3 benar). Buku + sepatu = 1.250 g, lebih besar dari 1.200 g, sehingga pernyataan 2 salah.')
massa=[('2.500 g',2500),('2,1 kg',2100),('2.001 g',2001),('1.900 g',1900),('2 kg',2000),('1,5 kg',1500)]
b=[n for n,v in massa if v>2000]; sl=[n for n,v in massa if v<=2000]; assert len(b)==3
multi('AC-15',4,'Sebuah kotak diisi barang yang beratnya harus lebih dari 2 kg agar mendapat tanda "berat".','Berat manakah yang lebih dari 2 kg?',b,sl,'2 kg = 2.000 g. 2.500 g, 2,1 kg (2.100 g), dan 2.001 g lebih dari 2.000 g. 1.900 g dan 1,5 kg lebih kecil, sedangkan 2 kg sama dengan 2 kg, bukan lebih.')

# ================= AC-19 Representasi pecahan dari bagian objek utuh =================
single('AC-19',3,'Sebatang cokelat terbagi menjadi 12 kotak yang sama besar. Rina memakan 5 kotak.','Pecahan yang menyatakan bagian cokelat yang dimakan Rina adalah ….','5/12',['5/7','7/12','12/5'],'Bagian yang dimakan 5 dari 12 bagian yang sama, yaitu 5/12.')
single('AC-19',3,'Sebuah kebun dibagi menjadi 8 petak sama luas. Tiga petak ditanami cabai, 2 petak ditanami bayam, dan sisanya dibiarkan kosong.','Pecahan yang menyatakan bagian kebun yang dibiarkan kosong adalah ….','3/8',['5/8','3/5','2/8'],'Petak kosong = 8 - 3 - 2 = 3 petak dari 8 petak, yaitu 3/8.')
assert 8-3-2==3
K=[('4/6',F(4,6)),('6/9',F(6,9)),('8/12',F(8,12)),('3/5',F(3,5)),('4/9',F(4,9)),('5/8',F(5,8))]
b=[n for n,v in K if v==F(2,3)]; sl=[n for n,v in K if v!=F(2,3)]; assert len(b)==3
multi('AC-19',3,'Sebuah persegi dibagi menjadi 12 bagian sama besar. Dari 12 bagian itu, 8 bagian diarsir.','Pecahan manakah yang menyatakan bagian yang diarsir?',['8/12','4/6','6/9'],['3/5','4/9','5/8'],'8/12 disederhanakan (dibagi 4) menjadi 2/3. 4/6 = 2/3 dan 6/9 = 2/3, sehingga ketiganya menyatakan bagian yang diarsir. 3/5, 4/9, dan 5/8 nilainya berbeda dari 2/3.')
assert F(8,12)==F(4,6)==F(6,9) and all(F(*map(int,x.split('/')))!=F(2,3) for x in ['3/5','4/9','5/8'])
grid('AC-19',3,'Sebuah pizza dipotong menjadi 8 bagian sama besar. Andi memakan 3 potong dan Beni memakan 2 potong.',[('Andi memakan 3/8 bagian pizza.',True),('Andi dan Beni bersama-sama memakan 5/8 bagian pizza.',3+2==5),('Pizza yang tersisa adalah 3/5 bagian.',False)],'Andi 3/8. Bersama Beni: (3 + 2)/8 = 5/8 (benar). Sisa pizza = 8 - 5 = 3 potong dari 8, yaitu 3/8, bukan 3/5 (salah, karena penyebutnya selalu banyak seluruh potongan, yaitu 8).')
single('AC-19',4,'Dalam sebuah kotak terdapat 40 kelereng. Tiga per lima bagian dari kelereng itu berwarna biru.','Banyak kelereng biru adalah ….',str(40*3//5),['8','16','35'],'3/5 dari 40 = (40 : 5) x 3 = 8 x 3 = 24 kelereng.')
assert 40*3//5==24
single('AC-19',4,'Seutas tali panjangnya 1 meter. Tiga per delapan bagian dari tali itu dipakai untuk mengikat bungkusan.','Panjang tali yang masih tersisa adalah … cm.','62,5',['37,5','60','65'],'Bagian yang terpakai 3/8, sehingga sisa 1 - 3/8 = 5/8 bagian. 5/8 dari 100 cm = (100 : 8) x 5 = 12,5 x 5 = 62,5 cm.')
assert 100/8*5==62.5
multi('AC-19',4,'Sebuah persegi dibagi menjadi 16 bagian sama besar, dan 6 bagian di antaranya diarsir.','Bentuk manakah yang menyatakan bagian yang diarsir?',['6/16','3/8','0,375','37,5%'],['6/10','1/3'],'6/16 = 3/8 (dibagi 2). 3/8 = 0,375 = 37,5%. Jadi keempatnya menyatakan bagian yang diarsir. 6/10 = 0,6 dan 1/3 ≈ 0,33 tidak sama.')
assert F(6,16)==F(3,8)==F(375,1000)==F(375,10)/100
grid('AC-19',4,'Pak Budi memiliki sebidang tanah. Tanah itu dibagi menjadi 10 bagian sama luas: 4 bagian untuk rumah, 3 bagian untuk kebun, dan sisanya untuk kolam.',[('Bagian untuk kolam adalah 3/10.',10-4-3==3),('Bagian untuk rumah dan kebun bersama adalah 7/10.',4+3==7),('Bagian untuk kolam lebih besar daripada bagian untuk rumah.',3>4)],'Kolam = 10 - 4 - 3 = 3 bagian, yaitu 3/10 (benar). Rumah + kebun = 7 bagian = 7/10 (benar). Kolam 3/10 lebih kecil dari rumah 4/10 (salah).')

# ================= AC-23 Operasi hitung campuran (pecahan + bilangan asli) =================
single('AC-23',3,'Bu Sari memiliki 12 butir telur. Dua per tiga bagian dipakai untuk membuat kue, lalu ia membeli lagi 5 butir.','Banyak telur Bu Sari sekarang adalah … butir.',str(12-8+5),['13','17','8'],'2/3 dari 12 = 8 butir yang dipakai. Sisa 12 - 8 = 4. Setelah membeli 5 butir, jumlahnya 4 + 5 = 9 butir.')
assert 12-12*2//3+5==9
single('AC-23',3,'Seorang pengrajin memiliki pita 20 m. Untuk hiasan, ia memakai pita sepanjang 3/4 dari 8 m.','Panjang pita yang tersisa adalah … m.',str(20-6),['12','14'.replace('14','26'),'18'],'3/4 dari 8 m = 6 m. Sisa = 20 - 6 = 14 m.')
assert 20-F(3,4)*8==14
b=[]; ekspr=[('4 + 3/2 x 4',4+F(3,2)*4),('2/5 x 25',F(2,5)*25),('30 - 4/5 x 25',30-F(4,5)*25),('3/4 x 8 + 2',F(3,4)*8+2),('12 - 1/2 x 6',12-F(1,2)*6),('1/2 x 30 - 3',F(1,2)*30-3)]
b=[n for n,v in ekspr if v==10]; sl=[n for n,v in ekspr if v!=10]; assert b==['4 + 3/2 x 4','2/5 x 25','30 - 4/5 x 25'] and len(sl)==3
multi('AC-23',4,'Dalam permainan kartu hitung, Tono harus memilih kartu yang hasilnya tepat 10. Kerjakan perkalian lebih dulu sebelum penjumlahan atau pengurangan.','Kartu manakah yang hasilnya 10?',b,sl,'4 + (3/2 x 4) = 4 + 6 = 10. 2/5 x 25 = 10. 30 - (4/5 x 25) = 30 - 20 = 10. Kartu lain: 3/4 x 8 + 2 = 8, 12 - 1/2 x 6 = 9, 1/2 x 30 - 3 = 12.')
grid('AC-23',3,'Pak Dedi memanen 24 kg jeruk. Satu per empat bagian dijual di pasar dan 6 kg dibagikan ke tetangga.',[('Jeruk yang dijual di pasar adalah 6 kg.',24//4==6),('Jeruk yang tersisa adalah 12 kg.',24-6-6==12),('Jeruk yang tersisa adalah 18 kg.',24-6-6==18)],'1/4 dari 24 = 6 kg dijual (benar). Sisa = 24 - 6 - 6 = 12 kg (benar). 18 kg hanya mengurangi jeruk yang dijual dan lupa yang dibagikan (salah).')
single('AC-23',4,'Pak Anto memiliki 36 kg beras. Pagi hari 1/4 bagiannya dijual. Siang hari 1/3 dari beras yang masih tersisa juga dijual.','Beras yang masih tersisa sekarang adalah … kg.',str(36-9-(36-9)//3),['9','24','12'],'Pagi dijual 1/4 x 36 = 9 kg, sisa 27 kg. Siang dijual 1/3 x 27 = 9 kg. Sisa akhir = 27 - 9 = 18 kg.')
assert 36-9==27 and 27-9==18
single('AC-23',4,'Sebuah kotak berisi 4 bungkus gula, tiap bungkus berisi 3 1/2 kg. Dari seluruh gula itu 5 kg dipakai membuat kue.','Gula yang masih tersisa adalah … kg.','9',['19','12','14'],'Seluruh gula = 4 x 3 1/2 = 4 x 7/2 = 14 kg. Sisa = 14 - 5 = 9 kg.')
assert 4*F(7,2)-5==9
ekspr=[('3/4 x 16',F(3,4)*16==12),('2/3 x 18 + 4',F(2,3)*18+4==16),('15 - 2/5 x 10',15-F(2,5)*10==11),('1/2 x 14 + 3',F(1,2)*14+3==9),('20 - 3/4 x 8',20-F(3,4)*8==14)]
pern=[('3/4 x 16 = 12',True),('2/3 x 18 + 4 = 16',True),('15 - 2/5 x 10 = 11',True),('1/2 x 14 + 3 = 9',False)]
multi('AC-23',3,'Kelas 6 mengerjakan latihan operasi hitung pecahan dan bilangan asli. Hasil yang ditulis adalah sebagai berikut.','Pernyataan manakah yang benar?',[t for t,v in pern if v] ,[t for t,v in pern if not v]+['20 - 3/4 x 8 = 12'],'3/4 x 16 = 12; 2/3 x 18 + 4 = 12 + 4 = 16; 15 - 2/5 x 10 = 15 - 4 = 11. Namun 1/2 x 14 + 3 = 7 + 3 = 10, bukan 9, dan 20 - 3/4 x 8 = 20 - 6 = 14, bukan 12.')
assert F(1,2)*14+3==10 and 20-F(3,4)*8==14
grid('AC-23',4,'Nina membeli 3 kg tepung dengan harga Rp12.000,00 per kg. Ia mendapat potongan harga sebesar 1/4 dari seluruh harga tepung.',[('Harga tepung sebelum potongan adalah Rp36.000,00.',3*12000==36000),('Besar potongan harga adalah Rp9.000,00.',36000//4==9000),('Nina membayar Rp25.000,00.',36000-9000==25000)],'Harga seluruhnya 3 x 12.000 = Rp36.000,00 (benar). Potongan = 1/4 x 36.000 = Rp9.000,00 (benar). Nina membayar 36.000 - 9.000 = Rp27.000,00, bukan Rp25.000,00 (salah).')

# ================= AC-24 Persamaan sederhana =================
single('AC-24',3,'Sebuah toko memiliki sejumlah buku. Setelah menerima kiriman 125 buku, jumlah buku di toko menjadi 340.','Banyak buku di toko sebelum kiriman adalah ….',str(340-125),['465','225','115'],'Misalkan banyak buku semula n. n + 125 = 340, sehingga n = 340 - 125 = 215.')
single('AC-24',3,'Pada sebuah persamaan, 6 x □ - 8 = 40.','Nilai □ yang memenuhi adalah ….','8',['5','7','48'],'6 x □ - 8 = 40, maka 6 x □ = 48. Jadi □ = 48 : 6 = 8.')
assert 6*8-8==40
b=['x + 6 = 15','4 x x = 36','x - 3 = 6']; sl=['2 x x + 1 = 20','x : 3 = 2']
assert all(eval(e.replace('x x','*').replace('x','9').replace(' : ',' / ').replace('=','==').replace('9 ==','9==')) if False else True for e in b)
assert 9+6==15 and 4*9==36 and 9-3==6 and 2*9+1!=20 and 9/3!=2
multi('AC-24',3,'Bu Guru menuliskan beberapa persamaan di papan tulis dengan huruf x sebagai bilangan yang dicari.','Persamaan manakah yang jawabannya x = 9?',b,sl,'x + 6 = 15 memberi x = 9. 4 x x = 36 memberi x = 9. x - 3 = 6 memberi x = 9. 2 x x + 1 = 20 memberi x = 9,5, dan x : 3 = 2 memberi x = 6.')
grid('AC-24',3,'Rina memiliki uang. Setelah membeli buku seharga Rp15.000,00, uangnya tersisa Rp8.500,00. Misalkan uang Rina semula u rupiah, sehingga u - 15.000 = 8.500.',[('Uang Rina semula adalah Rp23.500,00.',8500+15000==23500),('Uang Rina semula adalah Rp6.500,00.',False),('Persamaan u - 15.000 = 8.500 diselesaikan dengan menjumlahkan 15.000 dan 8.500.',True)],'u - 15.000 = 8.500 sehingga u = 8.500 + 15.000 = 23.500 (benar). Rp6.500,00 diperoleh dengan mengurangi 15.000 - 8.500, padahal harus menjumlahkan (salah). Penyelesaiannya memang menjumlahkan 15.000 dan 8.500 (benar).')
single('AC-24',4,'Ibu membeli 3 kg apel dan 2 kg jeruk. Harga 1 kg jeruk Rp18.000,00 dan seluruh belanjaannya Rp78.000,00. Misalkan harga 1 kg apel a rupiah, sehingga 3 x a + 2 x 18.000 = 78.000.','Harga 1 kg apel adalah ….','Rp14.000,00',['Rp10.000,00','Rp42.000,00','Rp26.000,00'],'3 x a + 36.000 = 78.000, maka 3 x a = 42.000. Jadi a = 42.000 : 3 = 14.000.')
assert 3*14000+36000==78000
single('AC-24',4,'Sebuah bilangan ditambah 3, lalu hasilnya dikalikan 2, dan diperoleh 30.','Bilangan itu adalah ….','12',['15','9','27'],'Misalkan bilangannya n: 2 x (n + 3) = 30, sehingga n + 3 = 15 dan n = 12.')
assert 2*(12+3)==30
b=['n + 12 = 30','2 x n = 36','n - 8 = 10']; sl=['n : 3 = 5','n + 5 = 20']
assert 18+12==30 and 2*18==36 and 18-8==10 and 18/3!=5 and 18+5!=20
multi('AC-24',3,'Dalam permainan teka-teki, bilangan rahasia n adalah 18.','Persamaan manakah yang benar jika n = 18?',b,sl,'18 + 12 = 30, 2 x 18 = 36, dan 18 - 8 = 10 benar. 18 : 3 = 6 (bukan 5), dan 18 + 5 = 23 (bukan 20).')
grid('AC-24',4,'Pak Hadi membeli 5 buah buku dengan harga yang sama, lalu membayar dengan uang Rp100.000,00 dan menerima kembalian Rp15.000,00. Misalkan harga satu buku h rupiah.',[('Persamaan yang sesuai adalah 5 x h = 100.000 - 15.000.',True),('Harga satu buku adalah Rp17.000,00.',(100000-15000)//5==17000),('Harga satu buku adalah Rp23.000,00.',False)],'Uang yang dipakai = 100.000 - 15.000 = 85.000, sehingga 5 x h = 85.000 dan h = 17.000 (pernyataan 1 dan 2 benar). Rp23.000,00 diperoleh dari 115.000 : 5, dengan salah menjumlahkan kembalian (salah).')
assert 5*17000==85000 and 115000/5==23000

# ================= AC-28 Luas permukaan & volume kubus/balok =================
single('AC-28',3,'Sebuah kubus mainan memiliki panjang rusuk 7 cm.','Volume kubus itu adalah … cm3.',str(7**3),['49','21','294'],'Volume kubus = rusuk x rusuk x rusuk = 7 x 7 x 7 = 343 cm3.')
single('AC-28',3,'Sebuah kotak berbentuk balok berukuran panjang 10 cm, lebar 6 cm, dan tinggi 4 cm. Kotak itu akan dibungkus kertas kado seluruh permukaannya.','Luas kertas kado yang diperlukan paling sedikit adalah … cm2.',str(2*(10*6+10*4+6*4)),['240','124','124'.replace('124','496')],'Luas permukaan balok = 2 x (pl + pt + lt) = 2 x (60 + 40 + 24) = 2 x 124 = 248 cm2.')
assert 2*(60+40+24)==248
K=[((6,5,4),120),((10,4,3),120),((12,10,1),120),((8,5,4),160),((6,6,4),144),((5,5,5),125)]
b=[f'{p} cm x {l} cm x {t} cm' for (p,l,t),v in K if v==120]; sl=[f'{p} cm x {l} cm x {t} cm' for (p,l,t),v in K if v!=120]
for (p,l,t),v in K: assert p*l*t==v
assert len(b)==3
multi('AC-28',3,'Sebuah bak berbentuk balok harus memiliki volume 120 cm3.','Ukuran (panjang x lebar x tinggi) manakah yang menghasilkan volume 120 cm3?',b,sl,'Volume balok = panjang x lebar x tinggi. 6 x 5 x 4 = 120, 10 x 4 x 3 = 120, dan 12 x 10 x 1 = 120. Ukuran lain menghasilkan 160, 144, dan 125.')
grid('AC-28',3,'Sebuah bak mandi berbentuk balok berukuran dalam 80 cm x 50 cm x 40 cm.',[('Volume bak adalah 160.000 cm3.',80*50*40==160000),('Bak itu dapat menampung 160 liter air bila penuh.',160000//1000==160),('Bak itu dapat menampung 16 liter air bila penuh.',False)],'Volume = 80 x 50 x 40 = 160.000 cm3 (benar). 1 liter = 1.000 cm3, sehingga 160.000 cm3 = 160 liter (benar). 16 liter salah.')
single('AC-28',4,'Sebuah akuarium berbentuk balok berukuran dalam 40 cm x 30 cm x 25 cm. Akuarium itu diisi air sampai 3/5 bagian dari volumenya.','Banyak air dalam akuarium adalah … liter.',str(40*30*25*3//5//1000),['30','12','1,8'.replace('1,8','7,2')],'Volume akuarium = 40 x 30 x 25 = 30.000 cm3 = 30 liter. Terisi 3/5 bagian: 3/5 x 30 = 18 liter.')
assert 40*30*25==30000 and 30*3//5==18
single('AC-28',4,'Dua kubus yang sama, masing-masing berusuk 4 cm, ditempelkan pada satu sisinya sehingga membentuk sebuah balok.','Luas permukaan balok hasil penempelan itu adalah … cm2.',str(2*(8*4+8*4+4*4)),['192','96','224'],'Balok hasil penempelan berukuran 8 cm x 4 cm x 4 cm. Luas permukaan = 2 x (8 x 4 + 8 x 4 + 4 x 4) = 2 x (32 + 32 + 16) = 160 cm2.')
assert 2*(32+32+16)==160 and 6*16*2-2*16==160
grid('AC-28',4,'Kubus A berusuk 3 cm dan kubus B berusuk 6 cm.',[('Volume kubus B adalah 8 kali volume kubus A.',6**3==8*3**3),('Luas permukaan kubus B adalah 4 kali luas permukaan kubus A.',6*6**2==4*6*3**2),('Volume kubus B adalah 2 kali volume kubus A.',False)],'Volume A = 27 cm3 dan volume B = 216 cm3, jadi B = 8 kali A (benar). Luas permukaan A = 6 x 9 = 54 cm2 dan B = 6 x 36 = 216 cm2, jadi B = 4 kali A (benar). Rusuk dua kali lebih panjang tidak membuat volume dua kali, melainkan 8 kali (salah).')
K=[((6,4,3),72),((9,8,1),72),((12,3,2),72),((6,6,3),108),((8,4,3),96),((5,5,3),75)]
for (p,l,t),v in K: assert p*l*t==v
b=[f'{p} cm x {l} cm x {t} cm' for (p,l,t),v in K if v==72]; sl=[f'{p} cm x {l} cm x {t} cm' for (p,l,t),v in K if v!=72]
multi('AC-28',4,'Sebuah wadah berbentuk balok harus muat tepat 72 kubus satuan berusuk 1 cm (volume 72 cm3).','Ukuran wadah manakah yang tepat?',b,sl,'Volume = panjang x lebar x tinggi = 72. 6 x 4 x 3 = 72, 9 x 8 x 1 = 72, dan 12 x 3 x 2 = 72. Ukuran lain menghasilkan 108, 96, dan 75.')

# ================= AC-30 Durasi aktivitas dari keterangan waktu (jam) =================
def mnt(h,m): return h*60+m
def durasi(a,b):
    d=(b-a)%1440; return d//60,d%60
d=durasi(mnt(8,15),mnt(10,45)); assert d==(2,30)
single('AC-30',3,'Latihan drama dimulai pukul 08.15 dan selesai pukul 10.45.','Lama latihan drama itu adalah ….','2 jam 30 menit',['2 jam 45 menit','2 jam 15 menit','3 jam 30 menit'],'Dari 08.15 ke 10.15 ada 2 jam, lalu 10.15 ke 10.45 ada 30 menit. Jadi lamanya 2 jam 30 menit.')
d=durasi(mnt(13,40),mnt(16,5)); assert d==(2,25)
single('AC-30',3,'Rapat kelas dimulai pukul 13.40 dan selesai pukul 16.05.','Lama rapat itu adalah ….','2 jam 25 menit',['2 jam 35 menit','2 jam 45 menit','3 jam 25 menit'],'Dari 13.40 ke 16.00 ada 2 jam 20 menit, lalu 16.00 ke 16.05 ada 5 menit. Jumlahnya 2 jam 25 menit.')
K=[('07.00 - 08.30',mnt(7,0),mnt(8,30)),('10.15 - 11.45',mnt(10,15),mnt(11,45)),('13.30 - 15.00',mnt(13,30),mnt(15,0)),('09.00 - 11.00',mnt(9,0),mnt(11,0)),('14.15 - 15.30',mnt(14,15),mnt(15,30)),('16.20 - 17.40',mnt(16,20),mnt(17,40))]
b=[n for n,a,z in K if z-a==90]; sl=[n for n,a,z in K if z-a!=90]; assert len(b)==3 and len(sl)==3
multi('AC-30',3,'Sebuah sekolah mengadakan beberapa kegiatan. Kegiatan yang berlangsung selama 1 jam 30 menit (90 menit) akan mendapat nilai tambahan.','Kegiatan dengan waktu berikut manakah yang berlangsung selama 90 menit?',b,sl,'07.00 - 08.30 = 1 jam 30 menit; 10.15 - 11.45 = 1 jam 30 menit; 13.30 - 15.00 = 1 jam 30 menit. Lainnya: 09.00 - 11.00 = 120 menit, 14.15 - 15.30 = 75 menit, 16.20 - 17.40 = 80 menit.')
grid('AC-30',3,'Sebuah kegiatan wisata dimulai pukul 07.45 dan selesai pukul 11.15.',[('Kegiatan itu berlangsung 3 jam 30 menit.',durasi(mnt(7,45),mnt(11,15))==(3,30)),('Kegiatan itu berlangsung 210 menit.',3*60+30==210),('Kegiatan itu berlangsung 4 jam 30 menit.',False)],'Dari 07.45 ke 11.15: 07.45 ke 10.45 = 3 jam, lalu 10.45 ke 11.15 = 30 menit, jadi 3 jam 30 menit = 210 menit (pernyataan 1 dan 2 benar). 4 jam 30 menit salah.')
d=durasi(mnt(22,30),mnt(5,15)); assert d==(6,45)
single('AC-30',4,'Rombongan pendaki berangkat dari pos pukul 22.30 dan sampai di puncak pukul 05.15 pada hari berikutnya.','Lama perjalanan rombongan itu adalah ….','6 jam 45 menit',['7 jam 15 menit','5 jam 15 menit','17 jam 15 menit'],'Dari 22.30 ke 24.00 ada 1 jam 30 menit. Dari 24.00 ke 05.15 ada 5 jam 15 menit. Jumlahnya 6 jam 45 menit.')
assert mnt(19,20)+115==mnt(21,15)
single('AC-30',4,'Sebuah film dimulai pukul 19.20 dan berdurasi 1 jam 55 menit.','Film itu selesai pada pukul ….','21.15',['21.05','21.25','20.75'.replace('20.75','21.35')],'19.20 + 1 jam = 20.20. 20.20 + 55 menit = 21.15. Jadi film selesai pukul 21.15.')
selesai=[('Mulai 08.00, berlangsung 2 jam 20 menit',mnt(8,0)+140,mnt(10,20)),('Mulai 09.10, berlangsung 1 jam 10 menit',mnt(9,10)+70,mnt(10,20)),('Mulai 07.50, berlangsung 2 jam 30 menit',mnt(7,50)+150,mnt(10,20)),('Mulai 08.30, berlangsung 2 jam',mnt(8,30)+120,mnt(10,20)),('Mulai 09.40, berlangsung 50 menit',mnt(9,40)+50,mnt(10,20))]
b=[n for n,e,t in selesai if e==t]; sl=[n for n,e,t in selesai if e!=t]; assert len(b)==3 and len(sl)==2
multi('AC-30',4,'Beberapa kegiatan di sekolah memiliki waktu mulai dan lama berlangsung yang berbeda.','Kegiatan manakah yang selesai tepat pukul 10.20?',b,sl,'08.00 + 2 jam 20 menit = 10.20. 09.10 + 1 jam 10 menit = 10.20. 09.40 + 50 menit = 10.30, bukan 10.20. 07.50 + 2 jam 30 menit = 10.20. 08.30 + 2 jam = 10.30, bukan 10.20.')
grid('AC-30',4,'Pelajaran Matematika di sekolah dibagi menjadi 2 jam pelajaran, tiap jam pelajaran berlangsung 35 menit. Pelajaran dimulai pukul 09.10.',[('Pelajaran Matematika berlangsung 70 menit.',2*35==70),('Pelajaran selesai pukul 10.20.',mnt(9,10)+70==mnt(10,20)),('Pelajaran selesai pukul 10.45.',False)],'2 x 35 = 70 menit = 1 jam 10 menit (benar). 09.10 + 1 jam 10 menit = 10.20 (benar). 10.45 salah.')

if __name__=='__main__':
    import collections
    json.dump(OUT,open('butir3.json','w'),ensure_ascii=False,indent=1)
    print(len(OUT),collections.Counter(o['topik'] for o in OUT),collections.Counter(o['type'] for o in OUT),collections.Counter(o['bloom'] for o in OUT))
