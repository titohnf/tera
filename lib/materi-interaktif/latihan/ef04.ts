import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { lingkaran, trig } from '../gambar'

/**
 * Bahan latihan EF-04 (Geometri: trigonometri segitiga siku-siku dan teorema
 * lingkaran).
 *
 * Konsep yang diuji bank soal topik ini: sin = depan/miring, cos =
 * samping/miring, tan = depan/samping (SOHCAHTOA), sisi depan dan samping
 * relatif terhadap sudut lancip yang dihitung; rasio hanya untuk segitiga
 * siku-siku; 0 < sin A < 1; sin^2 A + cos^2 A = 1 (bukan sin A + cos A = 1);
 * tan A = sin A / cos A; sin A = cos(90 - A); sudut pusat = 2 x sudut keliling
 * pada busur yang sama; sudut keliling pada diameter = 90 derajat (Teorema
 * Thales dan kebalikannya); sudut keliling pada busur sama dan sisi sama
 * besarnya sama, sisi berlawanan berjumlah 180; segiempat tali busur: sudut
 * berhadapan berjumlah 180 (bukan yang bersisian); merancang segitiga dari
 * triple Pythagoras (3-4-5, 5-12-13, 8-15-17, 20-21-29, 9-40-41). Salah
 * paham: tan = depan/miring, cos = sin, sudut keliling = sudut pusat atau
 * dikali 2, semua sudut keliling sama.
 *
 * Jawaban rasio diketik sebagai pecahan (mis. 3/5).
 * `GEN.rasioTrig`, `GEN.sisiDariRasio`, `GEN.cosDariSin`,
 * `GEN.pusatKeliling`, `GEN.thalesSisi`, `GEN.taliBusur`.
 */
const JS = String.raw`
function pcT(n,d){var g=gcdQ(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d}
var TRP=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41],[6,8,10],[9,12,15],[12,16,20],[15,20,25]];
GEN.rasioTrig=function(){
  var t=TRP[rnd(0,TRP.length-1)],j=rnd(0,2),swap=rnd(0,1),dep=swap?t[1]:t[0],sam=swap?t[0]:t[1],mir=t[2],ang=['A','B','C'][rnd(0,2)];
  var nm=['sin','cos','tan'][j],a=j===0?dep:(j===1?sam:dep),b=j===2?sam:mir,lab=['depan dibagi miring','samping dibagi miring','depan dibagi samping'][j];
  return {t:'isi',q:'Segitiga siku-siku: sisi di depan sudut '+ang+' = '+dep+' cm, sisi di samping sudut '+ang+' = '+sam+' cm, sisi miring = '+mir+' cm. Berapa '+nm+' '+ang+'? (pecahan paling sederhana)',a:[pcT(a,b)],e:nm+' '+ang+' = '+lab+' = '+a+'/'+b+(pcT(a,b)!==a+'/'+b?' = '+pcT(a,b):'')+'.',g:{k:'trig',dep:dep,sam:sam,mir:mir,ang:ang,sorot:j===0?['dep','mir']:(j===1?['sam','mir']:['dep','sam'])}};
};
GEN.sisiDariRasio=function(){
  var t=TRP.slice(0,6)[rnd(0,5)],j=rnd(0,2),nm=['sin','cos','tan'][j],a=j===0?t[0]:(j===1?t[1]:t[0]),b=j===2?t[1]:t[2],cari,jw,uraian;
  if(j===2){cari='sisi miring';jw=t[2];uraian='sisi miring = akar ('+t[0]+'^2 + '+t[1]+'^2) = '+t[2]}
  else if(j===0){cari='sisi samping sudut A';jw=t[1];uraian='sisi samping = akar ('+t[2]+'^2 - '+t[0]+'^2) = '+t[1]}
  else{cari='sisi depan sudut A';jw=t[0];uraian='sisi depan = akar ('+t[2]+'^2 - '+t[1]+'^2) = '+t[0]}
  return {t:'isi',q:'Pada segitiga siku-siku yang sisinya bilangan bulat terkecil, '+nm+' A = '+a+'/'+b+'. Berapa panjang '+cari+'?',a:[String(jw)],e:'Gunakan triple Pythagoras '+t.join('-')+': '+uraian+'.'};
};
GEN.cosDariSin=function(){
  var t=TRP.slice(0,6)[rnd(0,5)],sw=rnd(0,1),d=sw?t[1]:t[0],s=sw?t[0]:t[1],m=t[2];
  return {t:'isi',q:'Pada segitiga siku-siku, sin A = '+d+'/'+m+'. Dengan sin^2 A + cos^2 A = 1, berapa cos A? (pecahan paling sederhana)',a:[pcT(s,m)],e:'cos^2 A = 1 - ('+d+'/'+m+')^2 = '+(m*m-d*d)+'/'+(m*m)+', jadi cos A = '+s+'/'+m+(pcT(s,m)!==s+'/'+m?' = '+pcT(s,m):'')+'.'};
};
GEN.pusatKeliling=function(){
  var k=[20,25,30,35,40,45,50,55,60,65,70][rnd(0,10)],j=rnd(0,1);
  if(j===0)return {t:'isi',q:'Sudut pusat lingkaran '+(2*k)+' derajat menghadap busur AB. Berapa derajat sudut keliling yang menghadap busur AB yang sama?',a:[String(k)],e:'Sudut keliling = '+(2*k)+' : 2 = '+k+'.',g:{k:'lingkaran',jenis:'pusat',m:2*k,lab:{p:(2*k)+'°',k:'?'}}};
  return {t:'isi',q:'Sudut keliling lingkaran '+k+' derajat menghadap busur CD. Berapa derajat sudut pusat yang menghadap busur CD yang sama?',a:[String(2*k)],e:'Sudut pusat = 2 x '+k+' = '+(2*k)+'.',g:{k:'lingkaran',jenis:'pusat',m:2*k,lab:{p:'?',k:k+'°'}}};
};
GEN.thalesSisi=function(){
  var t=TRP.slice(0,6)[rnd(0,5)],sw=rnd(0,1),a=sw?t[1]:t[0],b=sw?t[0]:t[1],h=t[2];
  return {t:'isi',q:'Segitiga PQR terletak pada lingkaran dengan PR sebagai diameter. PR = '+h+' cm dan PQ = '+a+' cm. Berapa panjang QR (cm)?',a:[String(b)],e:'Sudut Q menghadap diameter, jadi 90 derajat (Thales). QR = akar ('+h+'^2 - '+a+'^2) = '+b+'.',g:{k:'lingkaran',jenis:'thales',nama:['P','R','Q'],lab:{ab:String(h),ac:String(a),bc:'?'}}};
};
GEN.taliBusur=function(){
  var A=rnd(5,17)*5,j=rnd(0,1);
  if(j===0)return {t:'isi',q:'ABCD segiempat tali busur. Jika sudut A = '+A+' derajat, berapa derajat sudut C?',a:[String(180-A)],e:'Sudut yang berhadapan berjumlah 180: 180 - '+A+' = '+(180-A)+'.',g:{k:'lingkaran',jenis:'tali',lab:{A:A+'°',C:'?'}}};
  var k=rnd(2,4),C=180/(k+1);
  return {t:'isi',q:'Rancang segiempat tali busur ABCD dengan sudut A = '+k+' kali sudut C (A dan C berhadapan). Berapa derajat sudut C?',a:[String(C)],e:'A + C = 180 dan A = '+k+'C, maka '+(k+1)+'C = 180 dan C = '+C+'.'};
};
`

export const DATA_EF04: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('sin A = sisi di depan sudut A dibagi sisi miring.', true, 'Misalnya 3/5 pada segitiga 3-4-5.', trig(3, 4, 5, { sorot: ['dep', 'mir'] })),
    bs('cos A = sisi di samping sudut A dibagi sisi miring.', true, 'Misalnya 4/5 pada segitiga 3-4-5.', trig(3, 4, 5, { sorot: ['sam', 'mir'] })),
    bs('tan A = sisi di depan sudut A dibagi sisi di samping sudut A.', true, 'Misalnya 3/4 pada segitiga 3-4-5.', trig(3, 4, 5, { sorot: ['dep', 'sam'] })),
    bs('tan A = sisi depan dibagi sisi miring.', false, 'Itu rumus sin A; tan A = depan/samping.'),
    bs('Sisi depan dan samping ditentukan relatif terhadap sudut lancip yang sedang dihitung.', true, 'Bukan relatif terhadap sudut siku-siku.'),
    bs('sin, cos, dan tan berlaku untuk sembarang segitiga.', false, 'Hanya untuk segitiga siku-siku.'),
    bs('Untuk sudut lancip, sin A selalu antara 0 dan 1.', true, 'Sisi depan lebih pendek daripada sisi miring.'),
    bs('Untuk sudut lancip A berlaku sin^2 A + cos^2 A = 1.', true, '(3/5)^2 + (4/5)^2 = 1.'),
    bs('Untuk sudut lancip A berlaku sin A + cos A = 1.', false, '3/5 + 4/5 = 7/5.'),
    bs('Untuk sudut lancip A berlaku sin A = cos A.', false, 'Yang berlaku sin A = cos(90 - A).'),
    bs('tan A = sin A : cos A.', true, 'Sisi miring saling membatalkan.'),
    bs('Sudut pusat adalah sudut yang titik sudutnya di titik pusat lingkaran.', true, 'Sudut keliling titik sudutnya pada lingkaran.'),
    bs('Pada busur yang sama, sudut pusat = 2 x sudut keliling.', true, 'Sudut pusat 80 derajat, sudut keliling 40 derajat.', lingkaran('pusat', { m: 80, lab: { p: '80°', k: '40°' } })),
    bs('Sudut pusat pada busur yang sama bisa lebih kecil daripada sudut keliling.', false, 'Pusat = 2 x keliling, tidak pernah lebih kecil.'),
    bs('Sudut keliling yang menghadap diameter selalu 90 derajat.', true, 'Teorema Thales.', lingkaran('thales')),
    bs('Setiap segitiga siku-siku dapat dimasukkan ke lingkaran dengan sisi miring sebagai diameter.', true, 'Kebalikan Teorema Thales.'),
    bs('Dua sudut keliling pada busur yang sama dan sisi yang sama selalu sama besar.', true, 'Keduanya setengah sudut pusat yang sama.'),
    bs('Semua sudut keliling pada satu lingkaran sama besar.', false, 'Hanya bila menghadap busur yang sama.'),
    bs('Pada segiempat tali busur, sudut yang berhadapan berjumlah 180 derajat.', true, 'A + C = 180 dan B + D = 180.', lingkaran('tali', { lab: { A: '80°', C: '100°' } })),
    bs('Pada segiempat tali busur, sudut yang bersisian berjumlah 180 derajat.', false, 'Yang berjumlah 180 adalah yang berhadapan.'),
    bs('Segitiga 5-12-13 dengan sisi depan B = 5 memberi sin B = 5/13.', true, 'Depan dibagi miring.'),
    bs('Triple Pythagoras 20-21-29 memberi sin A = 20/29 dengan sisi samping 21.', true, '29^2 - 20^2 = 441.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung tan A pada segitiga 3-4-5 (depan 3, samping 4).', ['Dedi: "tan A = 3/5."', 'Eka: "tan A = 3/4."'], 1, 'tan = depan/samping. 3/5 adalah sin A.', trig(3, 4, 5, { sorot: ['dep', 'sam'] })),
    debat('Gita dan Hadi menghitung sudut keliling dari sudut pusat 100 derajat.', ['Gita: "Sama, 100 derajat."', 'Hadi: "Setengahnya, 50 derajat."'], 1, 'Sudut pusat = 2 x sudut keliling.'),
    debat('Ira dan Joni menghitung sudut keliling dari sudut pusat 140 derajat.', ['Ira: "140 x 2 = 280."', 'Joni: "140 : 2 = 70."'], 1, 'Yang dikali 2 adalah sudut keliling menjadi sudut pusat.'),
    debat('Kiki dan Lani menilai sudut K = 65 dan L = 95 pada segiempat tali busur KLMN.', ['Kiki: "K + L = 160, jadi M = 20."', 'Lani: "K berhadapan dengan M, jadi M = 180 - 65 = 115."'], 1, 'Yang berjumlah 180 adalah sudut berhadapan.'),
    debat('Made dan Nia menghitung sin A jika cos A = 4/5.', ['Made: "sin A = 1 - 4/5 = 1/5."', 'Nia: "sin^2 A = 1 - 16/25 = 9/25, jadi sin A = 3/5."'], 1, 'Identitasnya memakai kuadrat.'),
    debat('Oka dan Putri menentukan QR pada lingkaran berdiameter PR = 13 dan PQ = 5.', ['Oka: "QR = 13 - 5 = 8."', 'Putri: "Sudut Q = 90 derajat, QR = akar (169 - 25) = 12."'], 1, 'Pakai teorema Pythagoras.', lingkaran('thales', { nama: ['P', 'R', 'Q'], lab: { ab: '13', ac: '5', bc: '?' } })),
  ],
  bank: [
    isi('Sudut keliling yang menghadap diameter selalu ... derajat.', '90', 'Teorema Thales.'),
    isi('Sudut pusat lingkaran 80 derajat. Berapa derajat sudut keliling pada busur yang sama?', '40', '80 : 2.'),
    isi('Sudut pusat lingkaran 120 derajat. Berapa derajat sudut keliling pada busur yang sama?', '60', '120 : 2.'),
    isi('Sudut keliling 35 derajat. Berapa derajat sudut pusat pada busur yang sama?', '70', '35 x 2.'),
    isi('Sudut keliling 50 derajat. Berapa derajat sudut pusat pada busur yang sama?', '100', '50 x 2.'),
    isi('Sudut keliling 65 derajat. Berapa derajat sudut pusat pada busur yang sama?', '130', '65 x 2.'),
    isi('Segitiga siku-siku: depan 3, samping 4, miring 5. Berapa sin A? (pecahan)', '3/5', 'Depan dibagi miring.', trig(3, 4, 5, { sorot: ['dep', 'mir'] })),
    isi('Segitiga siku-siku: depan 3, samping 4, miring 5. Berapa cos A? (pecahan)', '4/5', 'Samping dibagi miring.'),
    isi('Segitiga siku-siku: depan 3, samping 4, miring 5. Berapa tan A? (pecahan)', '3/4', 'Depan dibagi samping.'),
    isi('Segitiga siku-siku: depan 5, samping 12, miring 13. Berapa sin B? (pecahan)', '5/13', 'Depan dibagi miring.'),
    isi('Segitiga siku-siku: depan 5, samping 12, miring 13. Berapa tan B? (pecahan)', '5/12', 'Depan dibagi samping.'),
    isi('tan A = 5/12 pada segitiga 5-12-13. Berapa sin A? (pecahan)', '5/13', 'Sisi miring 13.'),
    isi('Segitiga siku-siku: depan 9, samping 12, miring 15. Berapa sin A? (pecahan paling sederhana)', '3/5', '9/15 = 3/5.'),
    isi('Segitiga siku-siku: depan 9, samping 12, miring 15. Berapa tan A? (pecahan paling sederhana)', '3/4', '9/12 = 3/4.'),
    isi('Segitiga siku-siku: depan B = 6, samping B = 8, miring 10. Berapa cos B? (pecahan paling sederhana)', '4/5', '8/10 = 4/5.'),
    isi('Segitiga siku-siku: depan C = 9, samping C = 40, miring 41. Berapa tan C? (pecahan)', '9/40', 'Depan dibagi samping.'),
    isi('sin A = 3/5. Dengan sin^2 A + cos^2 A = 1, berapa cos A? (pecahan)', '4/5', 'cos^2 A = 16/25.'),
    isi('Sisi depan B = 8 dan miring 17. Berapa cos B? (pecahan)', '15/17', 'cos^2 B = 225/289.'),
    isi('Rancang segitiga siku-siku bulat dengan tan A = 3/4. Berapa sisi miringnya?', '5', '3^2 + 4^2 = 25.'),
    isi('Segitiga siku-siku bulat terkecil dengan tan A = 8/15. Berapa sisi miringnya?', '17', '64 + 225 = 289.'),
    isi('Rancang segitiga bulat dengan sin A = 20/29. Berapa sisi samping sudut A?', '21', 'Triple 20-21-29.'),
    isi('Rancang segitiga bulat dengan cos A = 40/41. Berapa sisi depan sudut A?', '9', 'Triple 9-40-41.'),
    isi('PR diameter lingkaran, PR = 13 dan PQ = 5. Berapa QR?', '12', 'Q = 90 derajat; 169 - 25 = 144.', lingkaran('thales', { nama: ['P', 'R', 'Q'], lab: { ab: '13', ac: '5', bc: '?' } })),
    isi('AB = 25 diameter lingkaran, AC = 7, sudut C siku-siku. Berapa BC?', '24', '625 - 49 = 576.'),
    isi('XZ = 41 diameter lingkaran, XY = 9. Berapa YZ?', '40', '1681 - 81 = 1600.'),
    isi('Segiempat tali busur PQRS dengan P = 72 derajat. Berapa derajat sudut R?', '108', '180 - 72.'),
    isi('Rancang segiempat tali busur dengan A = 4 kali C. Berapa derajat C?', '36', '5C = 180.'),
    isi('Rancang segiempat tali busur dengan P = 3 kali R. Berapa derajat R?', '45', '4R = 180.'),
    pg('sin A pada segitiga siku-siku didefinisikan sebagai ...', ['sisi depan dibagi sisi miring', 'sisi samping dibagi sisi miring', 'sisi depan dibagi sisi samping', 'sisi miring dibagi sisi depan'], 0, 'SOH: Sin = Opposite/Hypotenuse.'),
    pg('cos A pada segitiga siku-siku didefinisikan sebagai ...', ['sisi samping dibagi sisi miring', 'sisi depan dibagi sisi miring', 'sisi depan dibagi sisi samping', 'sisi samping dibagi sisi depan'], 0, 'CAH: Cos = Adjacent/Hypotenuse.'),
    pg('tan A pada segitiga siku-siku didefinisikan sebagai ...', ['sisi depan dibagi sisi samping', 'sisi depan dibagi sisi miring', 'sisi samping dibagi sisi miring', 'sisi miring dibagi sisi samping'], 0, 'TOA: Tan = Opposite/Adjacent.'),
    pg('Andi menghitung tan A dengan depan dibagi miring. Kekeliruannya ...', ['Menyamakan tan A dengan sin A; tan A = depan/samping', 'Tidak ada kekeliruan', 'Seharusnya samping/miring', 'Seharusnya miring/depan'], 0, 'Tiga rasio berbeda.'),
    pg('Eka menghitung cos A dengan depan dibagi miring. Kekeliruannya ...', ['Menyamakan cos A dengan sin A; cos A = samping/miring', 'Tidak ada kekeliruan', 'Seharusnya depan/samping', 'Seharusnya miring/samping'], 0, 'Cos memakai sisi samping.'),
    pg('Wati menghitung sin A dengan samping dibagi miring. Kekeliruannya ...', ['Menyamakan sin A dengan cos A; sin A = depan/miring', 'Tidak ada kekeliruan', 'Seharusnya depan/samping', 'Seharusnya samping/depan'], 0, 'Sin memakai sisi depan.'),
    pg('Zaki: "tan A sama saja dengan sin A." Kekeliruannya ...', ['sin = depan/miring, tan = depan/samping', 'Tidak ada kekeliruan', 'tan = samping/miring', 'sin = samping/depan'], 0, 'Rasio berbeda.'),
    pg('Cara mengenali sisi depan dan samping ...', ['Depan berhadapan dengan sudut itu; samping bersisian dengannya selain miring', 'Depan selalu sisi terpanjang', 'Samping selalu sisi mendatar', 'Depan selalu sisi miring'], 0, 'Relatif terhadap sudut yang dihitung.'),
    pg('Hubungan sudut pusat dan sudut keliling pada busur yang sama ...', ['sudut pusat = 2 x sudut keliling', 'sudut pusat = sudut keliling', 'sudut keliling = 2 x sudut pusat', 'jumlahnya 180 derajat'], 0, 'Pusat dua kali keliling.', lingkaran('pusat', { m: 100, lab: { p: '100°', k: '50°' } })),
    pg('Citra: "sudut keliling = sudut pusat = 100 derajat." Kekeliruannya ...', ['Sudut pusat dua kali sudut keliling, jadi kelilingnya 50', 'Tidak ada kekeliruan', 'Seharusnya 200', 'Seharusnya 100 x 2'], 0, 'Keliling = setengah pusat.'),
    pg('Yusuf: sudut pusat 140 derajat, sudut keliling = 140 x 2 = 280. Kekeliruannya ...', ['Terbalik; sudut keliling = 140 : 2 = 70', 'Tidak ada kekeliruan', 'Seharusnya 140 x 3', 'Seharusnya 140'], 0, 'Dibagi 2, bukan dikali.'),
    pg('Dedi: "Semua sudut keliling pada satu lingkaran sama besar." Penilaian ...', ['Salah; hanya sama bila menghadap busur yang sama', 'Benar', 'Benar bila lingkaran besar', 'Salah; semua 90 derajat'], 0, 'Busur berbeda memberi sudut berbeda.'),
    pg('Dua sudut keliling menghadap tali busur yang sama tetapi berlainan sisi ...', ['berjumlah 180 derajat dan belum tentu sama', 'selalu sama', 'selalu 90 derajat', 'selalu 45 derajat'], 0, 'Keduanya menghadap busur mayor dan minor.'),
    pg('Pada segiempat tali busur KLMN, K = 65 dan L = 95 (bersisian). Pernyataan yang benar tentang M ...', ['M = 115 karena berhadapan dengan K', 'M = 85', 'M = 20', 'M = 180'], 0, 'K + M = 180.'),
    pg('Kebalikan Teorema Thales: setiap segitiga siku-siku ...', ['dapat dimasukkan ke lingkaran dengan sisi miring sebagai diameter', 'tidak dapat dimasukkan ke lingkaran', 'berdiameter sisi terpendek', 'berdiameter sisi samping'], 0, 'Titik sudut siku-siku di lingkaran.'),
    pg('Identitas yang benar untuk sudut lancip A ...', ['sin^2 A + cos^2 A = 1', 'sin A + cos A = 1', 'sin A = cos A', 'tan A = sin A x cos A'], 0, 'Pythagoras pada rasio.'),
    pg('Nilai sin A untuk sudut lancip A selalu ...', ['antara 0 dan 1', 'lebih dari 1', 'negatif', 'sama dengan 1'], 0, 'Sisi depan lebih pendek daripada miring.'),
    pg('Seorang siswa merancang segitiga bertan A = 5/12 dengan sisi bulat. Rancangan valid ...', ['sisi 5, 12, 13 atau kelipatannya', 'sisi 5, 12, 12', 'sisi 5, 12, 14', 'sisi 5, 12, 15'], 0, '5^2 + 12^2 = 13^2.'),
    pg('Dengan tan A = 8/15 dan bilangan bulat sekecil mungkin, sisi miring ...', ['17', '23', '15', '8'], 0, '8^2 + 15^2 = 17^2.'),
    pg('sin A = cos(90 - A) disebut identitas ...', ['komplementer (ko-fungsi)', 'Pythagoras', 'kebalikan', 'refleksi'], 0, 'Berlaku untuk semua sudut lancip.'),
    pg('Pada segitiga siku-siku, rasio sin, cos, tan ... ', ['hanya didefinisikan dengan sisi depan, samping, dan miring', 'berlaku untuk segitiga sembarang', 'tidak bergantung pada sudut', 'memakai sisi miring sebagai samping'], 0, 'Syarat: segitiga siku-siku.'),
    gen('rasioTrig'),
    gen('sisiDariRasio'),
    gen('cosDariSin'),
    gen('pusatKeliling'),
    gen('thalesSisi'),
    gen('taliBusur'),
  ],
}
