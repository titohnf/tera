import json, random, math
from fractions import Fraction as F
rnd=random.Random(20261227)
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
import statistics as st
# ================= AC-31 Menyajikan, menganalisis, menginterpretasi data =================
d=[7,8,6,8,9,8,7]; assert st.mode(d)==8
single('AC-31',3,'Nilai ulangan tujuh siswa adalah 7, 8, 6, 8, 9, 8, dan 7.','Modus (nilai yang paling sering muncul) dari data itu adalah ….','8',['7','9','6'],'Nilai 8 muncul tiga kali, nilai 7 dua kali, dan nilai lainnya satu kali. Jadi modusnya 8.')
d=[70,80,90,60,100]; assert st.mean(d)==80
single('AC-31',3,'Nilai ulangan lima siswa adalah 70, 80, 90, 60, dan 100.','Rata-rata nilai kelima siswa itu adalah ….','80',['70','90','400'],'Jumlah nilai = 70 + 80 + 90 + 60 + 100 = 400. Rata-rata = 400 : 5 = 80.')
buah={'Apel':12,'Jeruk':9,'Mangga':15,'Pisang':6,'Anggur':18}; tot=sum(buah.values()); assert tot==60
cer='Hasil survei buah kesukaan 60 siswa ditampilkan dalam tabel: Apel 12 siswa, Jeruk 9 siswa, Mangga 15 siswa, Pisang 6 siswa, dan Anggur 18 siswa.'
kand=[('Buah yang paling disukai adalah anggur.',max(buah,key=buah.get)=='Anggur'),('Banyak siswa yang menyukai mangga dan pisang bersama adalah 21 siswa.',buah['Mangga']+buah['Pisang']==21),('Siswa yang menyukai apel dua kali lebih banyak daripada yang menyukai pisang.',buah['Apel']==2*buah['Pisang']),('Siswa yang menyukai jeruk lebih banyak daripada yang menyukai mangga.',buah['Jeruk']>buah['Mangga']),('Seperempat dari seluruh siswa menyukai mangga.',buah['Mangga']*4==tot)]
b=[k for k,v in kand if v]; sl=[k for k,v in kand if not v]; assert len(b)==4 and len(sl)==1
multi('AC-31',3,cer,'Pernyataan manakah yang benar?',b,sl+[],'Anggur 18 adalah yang terbanyak (benar). Mangga + pisang = 15 + 6 = 21 (benar). Apel 12 = 2 x pisang 6 (benar). Mangga 15 = 1/4 dari 60 (benar). Jeruk 9 lebih sedikit dari mangga 15, sehingga pernyataan jeruk salah.')
d=[12,15,9,20,15,11,18]; ds=sorted(d); assert ds==[9,11,12,15,15,18,20] and st.median(d)==15
grid('AC-31',3,'Banyak buku yang dipinjam tujuh siswa dalam sebulan adalah 12, 15, 9, 20, 15, 11, dan 18.',[('Median data itu adalah 15.',st.median(d)==15),('Modus data itu adalah 15.',st.mode(d)==15),('Jangkauan (selisih terbesar dan terkecil) data itu adalah 9.',max(d)-min(d)==9)],'Data terurut: 9, 11, 12, 15, 15, 18, 20. Nilai tengahnya (median) 15 (benar). Nilai 15 muncul dua kali sehingga modus 15 (benar). Jangkauan = 20 - 9 = 11, bukan 9 (salah).')
ni=[('50',3),('60',5),('70',9),('80',7),('90',4),('100',2)]; N=sum(f for _,f in ni); assert N==30
single('AC-31',3,'Tabel nilai ulangan 30 siswa: nilai 50 diperoleh 3 siswa, nilai 60 diperoleh 5 siswa, nilai 70 diperoleh 9 siswa, nilai 80 diperoleh 7 siswa, nilai 90 diperoleh 4 siswa, dan nilai 100 diperoleh 2 siswa.','Banyak siswa yang mendapat nilai paling sedikit 80 adalah … siswa.',str(7+4+2),['11','13'.replace('13','20'),'9'],'Siswa dengan nilai 80 atau lebih: 7 + 4 + 2 = 13 siswa.')
assert 7+4+2==13
tot5=70*5; assert (tot5+100)/6==75
single('AC-31',4,'Rata-rata nilai ulangan lima siswa adalah 70. Kemudian seorang siswa susulan mengerjakan ulangan dan mendapat nilai 100.','Rata-rata nilai keenam siswa itu sekarang adalah ….','75',['85','80','72'],'Jumlah nilai lima siswa = 5 x 70 = 350. Setelah ditambah 100, jumlahnya 450. Rata-rata = 450 : 6 = 75.')
persen=[('Sepak bola',40),('Basket',25),('Renang',20),('Voli',15)]; assert sum(p for _,p in persen)==100
cer2='Sebuah diagram lingkaran menunjukkan olahraga kesukaan 200 siswa: sepak bola 40%, basket 25%, renang 20%, dan voli 15%.'
b=['Sepak bola: 80 siswa','Basket: 50 siswa','Voli: 30 siswa']; sl=['Renang: 50 siswa','Voli: 40 siswa']
assert 200*40//100==80 and 200*25//100==50 and 200*15//100==30 and 200*20//100!=50 and 200*15//100!=40
multi('AC-31',4,cer2,'Pernyataan manakah yang benar tentang banyak siswa?',b,sl,'40% x 200 = 80 siswa sepak bola, 25% x 200 = 50 siswa basket, dan 15% x 200 = 30 siswa voli. Renang 20% x 200 = 40 siswa (bukan 50), dan voli 30 siswa (bukan 40).')
grid('AC-31',4,cer2,[('Siswa yang menyukai sepak bola dan basket bersama berjumlah 130 siswa.',80+50==130),('Siswa yang menyukai renang lebih banyak daripada siswa yang menyukai voli.',40>30),('Siswa yang menyukai basket dan voli bersama berjumlah 60 siswa.',50+30==60)],'Sepak bola 80 + basket 50 = 130 siswa (benar). Renang 40 siswa lebih banyak dari voli 30 siswa (benar). Basket 50 + voli 30 = 80 siswa, bukan 60 (salah).')
if __name__=='__main__':
    import collections
    json.dump(OUT,open('butir4.json','w'),ensure_ascii=False,indent=1)
    print(len(OUT),collections.Counter(o['type'] for o in OUT))
