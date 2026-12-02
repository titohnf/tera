import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { balok, juring, lubang, ruangGab } from '../gambar'

/**
 * Bahan latihan D-17 (Geometri: luas/keliling kompleks, volume gabungan,
 * luas juring).
 *
 * Konsep yang diuji bank soal topik ini: luas dan panjang busur juring
 * ((sudut/360) x pi x r^2 dan (sudut/360) x 2 x pi x r, termasuk sudut refleks
 * lebih dari 180 derajat, mencari jari-jari dari luas juring, taman, pizza),
 * bangun datar gabungan (dijumlahkan bila menyatu, dikurangkan bila berupa
 * lubang atau potongan: papan berlubang, huruf L, kolam L, cincin), volume
 * gabungan (limas di atas balok atau kubus, kerucut di atas tabung, setengah
 * bola di atas tabung, balok berlubang tabung, pipa berongga), dan luas
 * permukaan gabungan (dua kubus direkatkan: dua bidang tempel hilang; balok
 * berlubang: dua lingkaran hilang, dinding dalam lubang muncul). Salah paham:
 * memakai luas lingkaran penuh untuk juring, menjumlahkan volume lubang,
 * menganggap luas permukaan gabungan sama dengan jumlah kedua bangun.
 *
 * Jawaban desimal diketik dengan koma (mis. 31,4); titik dibuang mesin.
 *
 * `GEN.juringLuas`, `GEN.busurPanjang`, `GEN.jariJari`, `GEN.volLimasBalok`,
 * `GEN.volKerucutTabung`, `GEN.lubangBalok`, `GEN.papanLubang`, `GEN.cincin`,
 * `GEN.kubusRekat`, `GEN.pizza`.
 */
const JS = String.raw`
function kom(x){return String(Math.round(x*100)/100).replace('.',',')}
function jawKom(x){var a=kom(x),b=(Math.round(x*100)/100).toFixed(2).replace('.',',');return a===b?[a]:[a,b]}
function pilihJuring(){
  var rs=[7,14,21,28,35],ds=[45,60,72,90,120,180,270],r,d,i;
  for(i=0;i<80;i++){r=rs[rnd(0,4)];d=ds[rnd(0,6)];if((d*22*r*r)%(7*360)===0)return [r,d]}
  return [14,90];
}
GEN.juringLuas=function(){
  var p=pilihJuring(),r=p[0],d=p[1],L=d*22*r*r/(7*360);
  return {t:'isi',q:'Sebuah juring berjari-jari '+r+' cm dan bersudut pusat '+d+' derajat. Dengan pi = 22/7, berapa luas juring itu (dalam cm persegi)?',a:[String(L)],e:'('+d+'/360) x 22/7 x '+r+' x '+r+' = '+L+'.',g:{k:'juring',sudut:d,lab:{sudut:d+'°',r:r+' cm',pecah:d+'/360'}}};
};
GEN.busurPanjang=function(){
  var rs=[7,14,21,28,35],ds=[45,60,72,90,120,180,270],r,d,i;
  for(i=0;i<80;i++){r=rs[rnd(0,4)];d=ds[rnd(0,6)];if((d*44*r)%(7*360)===0)break}
  if(i===80){r=14;d=90}
  var P=d*44*r/(7*360);
  return {t:'isi',q:'Sebuah busur lingkaran berjari-jari '+r+' cm dengan sudut pusat '+d+' derajat. Dengan pi = 22/7, berapa panjang busurnya (dalam cm)?',a:[String(P)],e:'('+d+'/360) x 2 x 22/7 x '+r+' = '+P+'.',g:{k:'juring',sudut:d,busur:true,lab:{sudut:d+'°',r:r+' cm',pecah:d+'/360'}}};
};
GEN.jariJari=function(){
  var rs=[7,14,21],ds=[90,120,180,270],r,d,i,L;
  for(i=0;i<80;i++){r=rs[rnd(0,2)];d=ds[rnd(0,3)];if((d*22*r*r)%(7*360)===0)break}
  if(i===80){r=14;d=90}
  L=d*22*r*r/(7*360);
  return {t:'isi',q:'Luas sebuah juring adalah '+L+' cm persegi dengan sudut pusat '+d+' derajat. Dengan pi = 22/7, berapa jari-jari lingkarannya (dalam cm)?',a:[String(r)],e:'Luas lingkaran penuh = '+L+' x 360/'+d+' = '+(L*360/d)+'. Jadi r kuadrat = '+(L*360/d*7/22)+' dan r = '+r+'.'};
};
GEN.volLimasBalok=function(){
  var p=rnd(4,10),l=rnd(4,10),t=rnd(3,9),tl=3*rnd(1,3),V=p*l*t+p*l*tl/3;
  return {t:'isi',q:'Sebuah balok berukuran '+p+' cm x '+l+' cm x '+t+' cm menyatu dengan limas di atasnya (alas limas sama dengan sisi atas balok, tinggi limas '+tl+' cm). Berapa volume bangun itu (dalam cm kubik)?',a:[String(V)],e:'Balok '+(p*l*t)+' + limas (1/3 x '+(p*l)+' x '+tl+') = '+(p*l*tl/3)+'. Jumlahnya '+V+'.',g:{k:'ruanggab',jenis:'limas',lab:{p:String(p),l:String(l),t:String(t),ta:String(tl)}}};
};
GEN.volKerucutTabung=function(){
  var t=rnd(4,12),tk=3*rnd(1,4),V=154*t+154*tk/3;
  return {t:'isi',q:'Sebuah tabung berjari-jari 7 cm dan tinggi '+t+' cm ditutup kerucut dengan alas yang sama dan tinggi '+tk+' cm. Dengan pi = 22/7, berapa volume bangun itu (dalam cm kubik)?',a:[String(V)],e:'Tabung 154 x '+t+' = '+(154*t)+'. Kerucut 1/3 x 154 x '+tk+' = '+(154*tk/3)+'. Jumlahnya '+V+'.',g:{k:'ruanggab',jenis:'kerucut',lab:{r:'7',t:String(t),ta:String(tk)}}};
};
GEN.lubangBalok=function(){
  var ps=[8,10,12,15],p=ps[rnd(0,3)],t=[5,10,12][rnd(0,2)],r=rnd(1,3),V=p*p*t-3.14*r*r*t;
  return {t:'isi',q:'Sebuah balok padat '+p+' cm x '+p+' cm x '+t+' cm dibor tembus vertikal sehingga berlubang tabung berjari-jari '+r+' cm. Dengan pi = 3,14, berapa volume balok yang tersisa (dalam cm kubik, tulis dengan koma)?',a:jawKom(V),e:'Balok '+(p*p*t)+' dikurangi lubang 3,14 x '+r+' x '+r+' x '+t+' = '+kom(3.14*r*r*t)+'. Sisa '+kom(V)+'.',g:{k:'lubang',jenis:'balok',lab:{p:String(p),l:String(p),t:String(t),r:String(r)}}};
};
GEN.papanLubang=function(){
  var p=[20,24,28,30][rnd(0,3)],l=[16,18,20,22][rnd(0,3)],V=p*l-154;
  return {t:'isi',q:'Sebuah papan persegi panjang '+p+' cm x '+l+' cm berlubang lingkaran berjari-jari 7 cm. Dengan pi = 22/7, berapa luas papan yang tersisa (dalam cm persegi)?',a:[String(V)],e:p+' x '+l+' = '+(p*l)+', dikurangi lubang 154. Sisa '+V+'.',g:{k:'lubang',jenis:'datar',lab:{p:p+' cm',l:l+' cm',r:'7 cm'}}};
};
GEN.cincin=function(){
  var R=rnd(6,12),r=rnd(2,R-3),V=3.14*(R*R-r*r);
  return {t:'isi',q:'Sebuah cincin logam datar berjari-jari luar '+R+' cm dan jari-jari dalam '+r+' cm. Dengan pi = 3,14, berapa luasnya (dalam cm persegi, tulis dengan koma bila perlu)?',a:jawKom(V),e:'3,14 x ('+(R*R)+' - '+(r*r)+') = 3,14 x '+(R*R-r*r)+' = '+kom(V)+'.',g:{k:'lubang',jenis:'cincin',lab:{r:r+' cm',R:R+' cm'}}};
};
GEN.kubusRekat=function(){
  var n=rnd(2,4),s=rnd(2,5),V=(4*n+2)*s*s;
  return {t:'isi',q:n+' kubus bersisi '+s+' cm direkatkan berjajar menjadi satu balok. Berapa luas permukaan luar bangun gabungan itu (dalam cm persegi)?',a:[String(V)],e:'Balok '+(n*s)+' x '+s+' x '+s+': 2 x ('+(n*s*s)+' + '+(n*s*s)+' + '+(s*s)+') = '+V+'.',g:{k:'balok',p:n*s,l:s,t:s}};
};
GEN.pizza=function(){
  var c=[[24,6],[20,4],[32,8],[40,8],[30,6]][rnd(0,4)],r=c[0]/2,V=3.14*r*r/c[1];
  return {t:'isi',q:'Sebuah pizza berdiameter '+c[0]+' cm dipotong menjadi '+c[1]+' juring sama besar. Dengan pi = 3,14, berapa luas satu potong (dalam cm persegi, tulis dengan koma bila perlu)?',a:jawKom(V),e:'Luas pizza 3,14 x '+r+' x '+r+' = '+kom(3.14*r*r)+', dibagi '+c[1]+' = '+kom(V)+'.',g:{k:'juring',sudut:Math.round(360/c[1]),lab:{sudut:Math.round(360/c[1])+'°',r:r+' cm'}}};
};
`

export const DATA_D17: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Luas juring dengan sudut pusat x derajat dihitung dengan (x/360) × π × r².', true, 'Juring adalah sebagian lingkaran sebesar x/360.', juring(90, { lab: { sudut: '90°', r: 'r', pecah: '90/360 = 1/4' } })),
    bs('Juring dengan sudut pusat 90° luasnya seperempat luas lingkaran.', true, '90/360 = 1/4.'),
    bs('Juring dengan sudut pusat 180° luasnya setengah luas lingkaran.', true, '180/360 = 1/2.'),
    bs('Juring dengan sudut pusat 45° luasnya seperdelapan luas lingkaran.', true, '45/360 = 1/8.'),
    bs('Luas juring 60° dapat dihitung langsung dengan π × r² tanpa dikali 60/360.', false, 'Juring 60° hanya 1/6 lingkaran.'),
    bs('Panjang busur dengan sudut pusat x derajat dihitung dengan (x/360) × 2 × π × r.', true, 'Busur adalah sebagian keliling lingkaran.', juring(120, { busur: true, lab: { sudut: '120°', r: 'r', pecah: '120/360 = 1/3' } })),
    bs('Panjang busur 180° sama dengan setengah keliling lingkaran.', true, '(180/360) × 2πr = πr.'),
    bs('Rumus luas juring tidak berlaku untuk sudut lebih dari 180°.', false, 'Proporsi sudut/360 tetap bisa dihitung, juga untuk sudut refleks seperti 270°.', juring(270, { lab: { sudut: '270°', r: 'r', pecah: '270/360 = 3/4' } })),
    bs('Proporsi sudut/360 pada luas juring hanya berlaku untuk jari-jari bilangan bulat.', false, 'Proporsinya hanya bergantung pada sudut, bukan nilai r.'),
    bs('Pada bangun gabungan, bagian yang menyatu menambah luas sehingga luasnya dijumlahkan.', true, 'Misalnya persegi panjang dengan segitiga di atasnya.'),
    bs('Pada papan berlubang, luas lubang dikurangkan dari luas papan utuh.', true, 'Lubang menghilangkan bagian papan.', lubang('datar', { p: '20 cm', l: '12 cm', r: '7 cm' })),
    bs('Pada bangun gabungan, semua bagian harus selalu dijumlahkan tanpa terkecuali.', false, 'Bagian yang berupa lubang atau potongan harus dikurangkan.'),
    bs('Untuk memutuskan tambah atau kurang, periksa dulu apakah bagian itu menambah atau menghilangkan material.', true, 'Itu langkah pertama sebelum menghitung.'),
    bs('Luas bangun huruf L dapat dihitung dengan luas persegi panjang besar dikurangi luas pojok yang dipotong.', true, 'Pojok yang hilang dikurangkan.'),
    bs('Luas cincin datar adalah luas lingkaran besar dikurangi luas lingkaran kecil.', true, 'π × (R² − r²).', lubang('cincin', { r: 'r', R: 'R' })),
    bs('Volume limas dengan alas persegi dan tinggi t adalah 1/3 × luas alas × t.', true, 'Sepertiga prisma yang alas dan tingginya sama.'),
    bs('Volume kerucut adalah 1/3 × π × r² × t.', true, 'Sepertiga tabung yang alas dan tingginya sama.'),
    bs('Volume bangun yang tersusun dari balok dan limas di atasnya adalah volume balok dikurangi volume limas.', false, 'Limas menyatu menambah ruang, jadi dijumlahkan.', ruangGab('limas', { p: '6', l: '6', t: '5', ta: '4' })),
    bs('Volume kerucut di atas tabung dijumlahkan dengan volume tabungnya.', true, 'Kerucut menambah isi.', ruangGab('kerucut', { r: '7', t: '8', ta: '6' })),
    bs('Balok yang dibor tembus oleh tabung volumenya dikurangi volume tabung.', true, 'Lubang menghilangkan bahan.', lubang('balok', { p: '10', l: '10', t: '12', r: '2' })),
    bs('Volume setengah bola berjari-jari r adalah 2/3 × π × r³.', true, 'Separuh dari 4/3 π r³.'),
    bs('Dua balok yang direkatkan pada satu sisi penuh: luas permukaannya sama dengan jumlah luas permukaan keduanya.', false, 'Dua bidang yang menempel tidak lagi menjadi permukaan luar.'),
    bs('Dua balok yang direkatkan: volume gabungan sama dengan jumlah volume keduanya.', true, 'Volume menjumlah, luas permukaan berkurang.'),
    bs('Melubangi balok dengan bor tembus menambah luas permukaan karena muncul dinding dalam lubang, walau dua lingkaran di luar hilang.', true, 'Selimut tabung lebih besar daripada dua lingkaran yang hilang.', balok(8, 4, 4)),
  ],
  debat: [
    debat('Dina dan Evan menghitung luas juring berjari-jari 10 cm dan sudut 90°.', ['Dina: "Pakai π × r² saja, hasilnya 314."', 'Evan: "Dikali 90/360 dulu, hasilnya 78,5."'], 1, 'Juring 90° hanya 1/4 lingkaran (π = 3,14).'),
    debat('Fira dan Galih menghitung volume kayu tersisa dari balok yang dibor tembus.', ['Fira: "Volume balok dikurangi volume lubang."', 'Galih: "Volume balok ditambah volume lubang."'], 0, 'Lubang menghilangkan bahan.'),
    debat('Hana dan Imam menghitung luas permukaan dua kubus sisi 5 cm yang direkatkan.', ['Hana: "2 × 150 = 300."', 'Imam: "300 dikurangi dua bidang tempel 2 × 25 = 250."'], 1, 'Dua bidang yang menempel tidak lagi menjadi permukaan luar.'),
    debat('Joko dan Kiki menghitung juring 300° berjari-jari 10 cm.', ['Joko: "300 lebih dari 180, jadi rumusnya tidak berlaku."', 'Kiki: "Tetap (300/360) × πr²; proporsinya 5/6."'], 1, 'Rumus berlaku untuk semua sudut.'),
    debat('Lia dan Made menghitung volume bangun: balok dengan limas yang menyatu di atasnya.', ['Lia: "Volume balok ditambah volume limas."', 'Made: "Volume balok dikurangi volume limas."'], 0, 'Limas menambah ruang.'),
    debat('Nia dan Oka menilai luas permukaan balok setelah dibor tembus.', ['Nia: "Luasnya tetap karena hanya ada lubang."', 'Oka: "Dua lingkaran hilang tetapi dinding dalam lubang muncul."'], 1, 'Luas permukaan berubah.'),
  ],
  bank: [
    isi('Luas juring: (x / ...) × π × r². Isi bagian yang hilang dengan angka.', ['360'], 'Satu putaran penuh 360°.', juring(60, { lab: { sudut: 'x', r: 'r' } })),
    isi('Juring bersudut 120° adalah 1/... bagian lingkaran. Isi dengan angka.', ['3'], '120/360 = 1/3.', juring(120, { lab: { sudut: '120°', pecah: '120/360' } })),
    isi('Limas beralas persegi sisi 6 cm dan tinggi 5 cm. Berapa volumenya (cm kubik)?', ['60'], '1/3 × 36 × 5 = 60.'),
    isi('Juring berjari-jari 35 cm dan sudut 72°, π = 22/7. Berapa luasnya (cm persegi)?', ['770'], '(72/360) × 22/7 × 35 × 35 = 1/5 × 3.850 = 770.', juring(72, { lab: { sudut: '72°', r: '35 cm' } })),
    isi('Busur berjari-jari 7 cm dengan sudut pusat 90°, π = 22/7. Berapa panjangnya (cm)?', ['11'], '(1/4) × 2 × 22/7 × 7 = 11.', juring(90, { busur: true, lab: { sudut: '90°', r: '7 cm' } })),
    isi('Busur berjari-jari 14 cm dengan sudut pusat 270°, π = 22/7. Berapa panjangnya (cm)?', ['66'], '(3/4) × 88 = 66.'),
    isi('Busur berjari-jari 5 cm dengan sudut pusat 72°, π = 3,14. Berapa panjangnya (cm, dengan koma)?', ['6,28'], '(1/5) × 2 × 3,14 × 5 = 6,28.'),
    isi('Juring berjari-jari 10 cm dan sudut 36°, π = 3,14. Berapa luasnya (cm persegi, dengan koma)?', ['31,4', '31,40'], '(1/10) × 314 = 31,4.'),
    isi('Juring berjari-jari 12 cm dan sudut 150°, π = 3,14. Berapa luasnya (cm persegi, dengan koma)?', ['188,4', '188,40'], '(5/12) × 452,16 = 188,4.'),
    isi('Luas juring 308 cm persegi dengan sudut 180°, π = 22/7. Berapa jari-jari lingkarannya (cm)?', ['14'], 'Luas lingkaran 616, r kuadrat = 196, r = 14.'),
    isi('Panjang busur 22 cm dengan sudut 90°, π = 22/7. Berapa jari-jari (cm)?', ['14'], 'Keliling 88, 2 × 22/7 × r = 88, r = 14.'),
    isi('Pizza berdiameter 30 cm dipotong 6 juring sama besar, π = 3,14. Berapa luas satu potong (cm persegi, dengan koma)?', ['117,75'], 'r = 15; 3,14 × 225 = 706,5; dibagi 6 = 117,75.'),
    isi('Taman berbentuk juring berjari-jari 14 m dan sudut 270°, π = 22/7. Berapa luasnya (m persegi)?', ['462'], '(3/4) × 616 = 462.'),
    isi('Papan 20 cm × 12 cm berlubang lingkaran berjari-jari 7 cm, π = 22/7. Berapa luas papan tersisa (cm persegi)?', ['86'], '240 − 154 = 86.', lubang('datar', { p: '20 cm', l: '12 cm', r: '7 cm' })),
    isi('Persegi panjang 14 cm × 8 cm dengan segitiga di atasnya (alas 14 cm, tinggi 5 cm). Berapa luas gabungannya (cm persegi)?', ['147'], '112 + 35 = 147.'),
    isi('Huruf L: persegi panjang 15 cm × 10 cm dipotong pojoknya 6 cm × 4 cm. Berapa luasnya (cm persegi)?', ['126'], '150 − 24 = 126.'),
    isi('Kolam L terdiri dari 10 m × 6 m menyatu dengan 7 m × 4 m. Berapa luas permukaan airnya (m persegi)?', ['88'], '60 + 28 = 88.'),
    isi('Cincin datar berjari-jari luar 10 cm dan dalam 6 cm, π = 3,14. Berapa luasnya (cm persegi, dengan koma)?', ['200,96'], '3,14 × (100 − 36) = 200,96.', lubang('cincin', { r: '6 cm', R: '10 cm' })),
    isi('Balok 6 × 6 × 5 cm dengan limas di atasnya setinggi 4 cm. Berapa volumenya (cm kubik)?', ['228'], '180 + 48 = 228.', ruangGab('limas', { p: '6', l: '6', t: '5', ta: '4' })),
    isi('Tabung berjari-jari 7 cm tinggi 8 cm ditutup kerucut tinggi 6 cm, π = 22/7. Berapa volumenya (cm kubik)?', ['1540'], '1.232 + 308 = 1.540.', ruangGab('kerucut', { r: '7', t: '8', ta: '6' })),
    isi('Tabung berjari-jari 3 cm tinggi 10 cm dengan setengah bola di atasnya, π = 3,14. Berapa volumenya (cm kubik, dengan koma)?', ['339,12'], '282,6 + 56,52 = 339,12.', ruangGab('bola', { r: '3', t: '10' })),
    isi('Balok padat 10 × 10 × 12 cm dibor tembus berlubang jari-jari 2 cm, π = 3,14. Berapa volume tersisa (cm kubik, dengan koma)?', ['1049,28'], '1.200 − 150,72 = 1.049,28.', lubang('balok', { p: '10', l: '10', t: '12', r: '2' })),
    isi('Pipa panjang 40 cm dengan jari-jari luar 5 cm dan dalam 3 cm, π = 3,14. Berapa volume bahan pipa (cm kubik, dengan koma)?', ['2009,6', '2009,60'], '3,14 × 16 × 40 = 2.009,6.'),
    isi('Es krim: kerucut berjari-jari 3 cm tinggi 12 cm dengan setengah bola di atasnya, π = 3,14. Berapa volumenya (cm kubik, dengan koma)?', ['169,56'], '113,04 + 56,52 = 169,56.'),
    isi('Dua kubus bersisi 4 cm direkatkan. Berapa luas permukaan luar bangun gabungan (cm persegi)?', ['160'], '2 × 96 − 2 × 16 = 160.', balok(8, 4, 4)),
    isi('Tiga kubus bersisi 3 cm direkatkan berjajar. Berapa luas permukaan luar (cm persegi)?', ['126'], 'Sama dengan balok 9 × 3 × 3: 2 × (27 + 27 + 9) = 126.', balok(9, 3, 3)),
    isi('Balok 10 × 10 × 10 cm dibor tembus berjari-jari 2 cm, π = 3,14. Berapa luas permukaannya sekarang (cm persegi, dengan koma)?', ['700,48'], 'Dua lingkaran hilang: 2 × 12,56 = 25,12. Dinding lubang muncul: 2 × 3,14 × 2 × 10 = 125,6. Jadi 600 − 25,12 + 125,6 = 700,48.', lubang('balok', { p: '10', l: '10', t: '10', r: '2' })),
    pg('Papan persegi panjang berlubang lingkaran di tengahnya. Luas papan tersisa dihitung dengan ...', ['luas persegi panjang dikurangi luas lingkaran', 'luas persegi panjang ditambah luas lingkaran', 'luas lingkaran saja', 'keliling persegi panjang ditambah keliling lingkaran'], 0, 'Lubang menghilangkan bagian papan.', lubang('datar', { p: 'p', l: 'l', r: 'r' })),
    pg('Limas berdiri menyatu di atas kubus. Volume total dihitung dengan ...', ['volume kubus ditambah volume limas', 'volume kubus dikurangi volume limas', 'volume limas saja', 'volume kubus dikali volume limas'], 0, 'Limas menambah ruang.'),
    pg('Siswa menghitung volume kayu tersisa dari balok berlubang dengan menjumlahkan volume lubang. Kesalahannya ...', ['lubang menghilangkan bahan sehingga harus dikurangkan', 'volume balok salah dihitung', 'tidak ada kesalahan', 'harus dikalikan'], 0, 'Dikurangkan, bukan dijumlahkan.'),
    pg('Dua balok direkatkan pada satu sisi penuh. Dibanding jumlah luas permukaan keduanya, luas permukaan gabungan ...', ['lebih kecil karena dua bidang tempel tidak lagi di luar', 'sama besar', 'lebih besar', 'dua kali lipat'], 0, 'Dua bidang yang menempel tertutup.'),
    pg('Balok dibor tembus oleh tabung kecil. Luas permukaan balok ...', ['bertambah karena dinding dalam lubang muncul, walau dua lingkaran di luar hilang', 'tetap', 'selalu berkurang', 'menjadi nol'], 0, 'Selimut tabung lebih besar daripada dua lingkaran yang hilang.'),
    pg('Juring bersudut 45° adalah ... bagian lingkaran.', ['1/8', '1/4', '1/6', '1/45'], 0, '45/360 = 1/8.'),
    pg('Luas juring bersudut 300° dihitung dengan ...', ['(300/360) × π × r²', '(360/300) × π × r²', '300 × π × r²', 'π × r² saja'], 0, 'Proporsi sudut/360.'),
    pg('Panjang busur dengan sudut pusat x dan jari-jari r adalah ...', ['(x/360) × 2 × π × r', '(x/360) × π × r²', 'x × 2 × π × r', '2 × π × r saja'], 0, 'Busur adalah bagian dari keliling.'),
    pg('Siswa: "Juring 60° luasnya sama dengan luas lingkaran penuh karena rumusnya π r²." Penilaian ...', ['Salah; harus dikali 60/360', 'Benar', 'Benar bila r bulat'], 0, 'Juring 60° hanya 1/6 lingkaran.'),
    pg('Tabung pejal dipahat kerucut dengan alas dan tinggi sama. Volume yang tersisa adalah ... volume tabung.', ['2/3', '1/3', '1/2', '3/4'], 0, 'Kerucut 1/3 tabung, sisa 2/3.'),
    pg('Siswa: "Rumus luas juring hanya berlaku bila sudutnya kurang dari 180°." Penilaian ...', ['Salah; berlaku untuk sudut berapa pun', 'Benar'], 0, 'Proporsi sudut/360 selalu bisa dihitung.'),
    pg('Rumus volume limas ...', ['1/3 × luas alas × tinggi', 'luas alas × tinggi', '1/2 × luas alas × tinggi', '3 × luas alas × tinggi'], 0, 'Sepertiga prisma.'),
    pg('Pada kolam berbentuk L yang terdiri dari dua persegi panjang menyatu, luas airnya ...', ['dijumlahkan', 'dikurangkan', 'dikalikan'], 0, 'Tidak ada bagian yang berlubang.'),
    gen('juringLuas'),
    gen('busurPanjang'),
    gen('jariJari'),
    gen('volLimasBalok'),
    gen('volKerucutTabung'),
    gen('lubangBalok'),
    gen('papanLubang'),
    gen('cincin'),
    gen('kubusRekat'),
    gen('pizza'),
  ],
}
