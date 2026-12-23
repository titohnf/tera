# Latihan indikator 7 (program/langkah kerja, AC-22) dan 18 (neraca/hubungan berat, AC-15)
import json, random
from fractions import Fraction as F
rnd=random.Random(20261229)
OUT=[]
def acak(l):
    l=list(l); rnd.shuffle(l); return l
def single(topik,bloom,cerita,tanya,benar,salah,ex):
    assert len(set([benar]+salah))==4,(cerita,benar,salah)
    OUT.append(dict(topik=topik,type='mcq_single',bloom=bloom,prompt=f'{cerita}\n\n[pertanyaan]\n\n{tanya}',options={'choices':acak([benar]+salah)},ans=benar,ex=ex))
def multi(topik,bloom,cerita,tanya,benar,salah,ex):
    assert len(set(benar+salah))==len(benar)+len(salah) and len(benar)>=2 and salah
    pil=acak(benar+salah)
    OUT.append(dict(topik=topik,type='mcq_multi',bloom=bloom,prompt=f'{cerita}\n\n[pertanyaan]\n\n{tanya}\nPilih semua jawaban benar! Jawaban benar lebih dari satu.',options={'choices':pil},ans=sorted(benar,key=pil.index),ex=ex))
def grid(topik,bloom,cerita,pern,ex):
    assert any(b for _,b in pern) and any(not b for _,b in pern)
    OUT.append(dict(topik=topik,type='statement_grid',bloom=bloom,prompt=f'{cerita}\n\n[pertanyaan]\n\nTentukan benar atau salah setiap pernyataan berikut.',options={'statements':[t for t,_ in pern],'answer_labels':['Benar','Salah']},ans={'answers':[b for _,b in pern],'grading_mode':'proportional'},ex=ex))
# ---------- program: kali a; jika hasil > t kurangi b, jika tidak tambah c
def prog(n,a,t,b,c):
    h=n*a; return h-b if h>t else h+c
def teks(a,t,b,c,nama):
    return (f'{nama} bekerja dengan langkah-langkah berikut.\n\nLangkah 1: Masukkan sebuah bilangan bulat.\nLangkah 2: Kalikan bilangan itu dengan {a}.\n'
            f'Langkah 3: Jika hasilnya lebih dari {t}, kurangi hasil itu dengan {b}. Jika tidak, tambahkan {c} pada hasil itu.\nLangkah 4: Tampilkan hasilnya.')
def ex_prog(n,a,t,b,c):
    h=n*a
    return f'{n} × {a} = {h}, ' + (f'lebih dari {t}, jadi {h} − {b} = {h-b}.' if h>t else f'tidak lebih dari {t}, jadi {h} + {c} = {h+c}.')
for (a,t,b,c,nama,ns) in [(4,30,6,5,'Sebuah kalkulator mainan',(5,9,12)),(2,50,10,7,'Sebuah program pembuat kode loker',(20,30,25)),(5,40,8,3,'Sebuah mesin penghitung tiket',(6,8,10))]:
    st=[]
    n1,n2,n3=ns
    r=[prog(n,a,t,b,c) for n in ns]
    # pernyataan: 1 benar, 1 salah (hasil dari cabang yang keliru), 1 benar/salah
    h2=n2*a
    st=[(f'Jika bilangan yang dimasukkan {n1}, hasil yang ditampilkan adalah {r[0]}.',True),
        (f'Jika bilangan yang dimasukkan {n2}, hasil yang ditampilkan adalah {(h2+c) if h2>t else (h2-b)}.',False),
        (f'Jika bilangan yang dimasukkan {n3}, hasil yang ditampilkan adalah {r[2]}.',True)]
    grid('AC-22',4,teks(a,t,b,c,nama),st,'; '.join(ex_prog(n,a,t,b,c) for n in ns)+' Pernyataan kedua memakai cabang yang keliru, jadi salah.')
for (a,t,b,c,nama,n) in [(3,25,4,6,'Sebuah aplikasi pengubah angka',9),(6,35,9,2,'Sebuah program penghitung skor',7),(4,40,5,8,'Sebuah mesin penukar poin',12),(7,30,10,4,'Sebuah program permainan',3)]:
    ben=prog(n,a,t,b,c); h=n*a
    salah=[h-b if h<=t else h+c, h, ben+ (c if h>t else b) ]
    salah=[s for s in dict.fromkeys(salah) if s!=ben]
    k=1
    while len(salah)<3: salah.append(ben+k); k+=1
    single('AC-22',3,teks(a,t,b,c,nama),f'Jika bilangan yang dimasukkan {n}, hasil yang ditampilkan adalah ….',str(ben),[str(s) for s in salah[:3]],ex_prog(n,a,t,b,c))
# mcq_multi: bilangan masukan yang memberi hasil tertentu
a,t,b,c=3,20,5,4
tiap={n:prog(n,a,t,b,c) for n in range(1,13)}
ben=[n for n in (2,5,8,9) if tiap[n]%2==0]
cand=[2,5,8,9,10,11]
genap=[n for n in cand if tiap[n]%2==0]; ganjil=[n for n in cand if tiap[n]%2==1]
assert len(genap)>=2 and ganjil
multi('AC-22',4,teks(a,t,b,c,'Sebuah program pemberi nomor antrean'),'Bilangan masukan manakah yang menghasilkan bilangan genap?',[str(n) for n in genap],[str(n) for n in ganjil],'Hasil tiap bilangan: '+', '.join(f'{n} → {tiap[n]}' for n in cand)+'. Yang berhasil genap: '+', '.join(map(str,genap))+'.')
# ---------- neraca: X = p Y ; q Y = r Z   (satuan Z)
def neraca(buah,p,q,r):
    X,Y,Z=buah
    Yz=F(r,q); Xz=p*Yz
    return X,Y,Z,Yz,Xz
def teksn(X,Y,Z,p,q,r,nama):
    return f'{nama} menimbang buah dengan neraca dua lengan. Hasil penimbangan:\n\n- 1 {X} seimbang dengan {p} {Y}.\n- {q} {Y} seimbang dengan {r} {Z}.'
def f(x): return str(x.numerator) if x.denominator==1 else (f'{x.numerator}/{x.denominator}')
for (buah,p,q,r,nama,cands) in [(('melon','nanas','jambu'),2,3,12,'Bu Tini',(7,8,9)),(('semangka','melon','salak'),3,2,10,'Pak Rudi',(14,15,16)),(('nangka','durian','kelapa'),2,2,6,'Pak Ahmad',(2,3,4))]:
    X,Y,Z,Yz,Xz=neraca(buah,p,q,r)
    assert Xz.denominator==1 and Yz.denominator in (1,)
    kandidat=[Xz-1,Xz,Xz+1]
    st=[(f'1 {X} seimbang dengan {int(Xz)} {Z}.',True),
        (f'1 {X} seimbang dengan {int(Xz)+1} {Z}.',False),
        (f'1 {Y} seimbang dengan {int(Yz)} {Z}.',True)]
    grid('AC-15',4,teksn(X,Y,Z,p,q,r,nama)+'\n\nBagaimana hubungan berat buah-buah tersebut?',st,f'{q} {Y} = {r} {Z}, jadi 1 {Y} = {r} : {q} = {int(Yz)} {Z}. 1 {X} = {p} {Y} = {p} × {int(Yz)} = {int(Xz)} {Z}.')
for (buah,p,q,r,nama) in [(('pepaya','mangga','leci'),3,2,8,'Bu Sari'),(('kelapa','jeruk','kiwi'),4,3,9,'Pak Hendra'),(('durian','apel','plum'),2,5,10,'Bu Lina')]:
    X,Y,Z,Yz,Xz=neraca(buah,p,q,r)
    assert Xz.denominator==1
    ben=str(int(Xz))
    salah=[str(int(Xz)+p),str(int(Xz)-1),str(int(Yz)+p),str(int(Xz)+1),str(r),str(p*q)]
    single('AC-15',3,teksn(X,Y,Z,p,q,r,nama),f'1 {X} seimbang dengan berapa {Z}?',ben,[s for s in dict.fromkeys(salah) if s!=ben][:3],f'{q} {Y} = {r} {Z}, jadi 1 {Y} = {int(Yz)} {Z}. 1 {X} = {p} {Y} = {int(Xz)} {Z}.')
X,Y,Z,Yz,Xz=neraca(('semangka','melon','jeruk'),2,3,15)
ben=[f'2 {X} seimbang dengan {int(2*Xz)} {Z}.',f'1 {Y} lebih ringan daripada 1 {X}.']
salah=[f'1 {X} lebih ringan daripada 1 {Y}.',f'1 {Y} seimbang dengan {int(Yz)+2} {Z}.']
assert 2*Xz==2*2*Yz and Xz>Yz
multi('AC-15',4,teksn(X,Y,Z,2,3,15,'Bu Yati'),'Pernyataan manakah yang benar?',ben,salah,f'3 {Y} = 15 {Z}, jadi 1 {Y} = {int(Yz)} {Z}; 1 {X} = 2 {Y} = {int(Xz)} {Z}; 2 {X} = {int(2*Xz)} {Z}. {X} lebih berat dari {Y}.')
if __name__=='__main__':
    import collections
    json.dump(OUT,open('butir5.json','w'),ensure_ascii=False,indent=1)
    print(len(OUT),collections.Counter((o['topik'],o['type']) for o in OUT))
    for o in OUT[:2]+OUT[-4:]: print(json.dumps(o,ensure_ascii=False)[:400])
