import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { akarBlok, tabel } from '../gambar'

/**
 * Bahan latihan EF-06 (Bilangan: sifat operasi bilangan real pada bentuk
 * akar dan pangkat).
 *
 * Konsep yang diuji bank soal topik ini: akar(a) x akar(b) = akar(a x b),
 * akar(a)/akar(b) = akar(a/b), tetapi akar(a) + akar(b) tidak sama dengan
 * akar(a + b); menyederhanakan akar dengan faktor kuadrat sempurna terbesar
 * (akar 12 = 2 akar 3, akar 18 = 3 akar 2, akar 50 = 5 akar 2, akar 45 =
 * 3 akar 5, akar 72 = 6 akar 2); akar sejenis (radikan sama) boleh
 * dijumlahkan, yang tidak sejenis disederhanakan dulu atau dibiarkan;
 * merasionalkan penyebut (1/akar 7 = akar 7 / 7, pembilang dan penyebut
 * sama-sama dikalikan) dan dengan sekawan ((a + akar b)(a - akar b) = a^2 - b);
 * akar(a^2) = |a| (bukan a); a^(1/n) = akar pangkat n dari a (bukan a dibagi
 * n); a^(m/n) = (a^(1/n))^m; a^m x a^n = a^(m+n), (a^m)^n = a^(m x n),
 * a^m / a^n = a^(m-n), a^0 = 1; (a + akar b)^2 tidak rasional walau hasil
 * kali sekawannya rasional. Salah paham: akar dijumlahkan di dalam, 2 akar 3
 * + 5 akar 7 = 7 akar 10, hanya penyebut yang dikalikan, 49^(1/2) = 24,5.
 *
 * Jawaban akar diketik 'a akar b' (mis. 3 akar 2) dan 'akar a / b'.
 * `GEN.sederhanakanAkar`, `GEN.jumlahAkar`, `GEN.kaliAkar`,
 * `GEN.pangkatPecahan`, `GEN.rasionalkan`, `GEN.sekawanKali`.
 */
const JS = String.raw`
var KUAD=[4,9,16,25,36,49];
function fa(s,m){return (s>1?s+' ':'')+'akar '+m}
GEN.sederhanakanAkar=function(){
  var s=rnd(2,7),m=[2,3,5,6,7,10,11][rnd(0,6)],n=s*s*m;
  return {t:'isi',q:'Sederhanakan bentuk akar '+n+'. (ketik: a akar b, mis. 3 akar 2)',a:[s+' akar '+m],e:n+' = '+(s*s)+' x '+m+', jadi akar '+n+' = '+s+' akar '+m+'.',g:{k:'akarblok',s:s,m:m,lab:{luas:'luas '+n}}};
};
GEN.jumlahAkar=function(){
  var m=[2,3,5,6,7][rnd(0,4)],a=rnd(2,9),b=rnd(2,9),j=rnd(0,2);
  if(j===0)return {t:'isi',q:'Hitung '+a+' akar '+m+' + '+b+' akar '+m+'. (ketik: a akar b)',a:[(a+b)+' akar '+m],e:'Akar sejenis: ('+a+' + '+b+') akar '+m+' = '+(a+b)+' akar '+m+'.'};
  if(j===1){var d=rnd(2,5),c=d+rnd(2,5);return {t:'isi',q:'Hitung '+c+' akar '+m+' - '+d+' akar '+m+'. (ketik: a akar b)',a:[(c-d)+' akar '+m],e:'('+c+' - '+d+') akar '+m+' = '+(c-d)+' akar '+m+'.'}}
  var s=rnd(2,5);return {t:'isi',q:'Hitung '+a+' akar '+m+' + akar '+(s*s*m)+'. Sederhanakan akar '+(s*s*m)+' dahulu. (ketik: a akar b)',a:[(a+s)+' akar '+m],e:'akar '+(s*s*m)+' = '+s+' akar '+m+'. Lalu '+a+' akar '+m+' + '+s+' akar '+m+' = '+(a+s)+' akar '+m+'.'};
};
GEN.kaliAkar=function(){
  var P=[[2,8],[3,12],[5,20],[3,27],[2,18],[7,28],[5,45],[6,24],[8,18],[12,27]],p=P[rnd(0,P.length-1)],h=Math.round(Math.sqrt(p[0]*p[1]));
  return {t:'isi',q:'Hitung akar '+p[0]+' x akar '+p[1]+'. Hasilnya bilangan bulat berapa?',a:[String(h)],e:'akar '+p[0]+' x akar '+p[1]+' = akar '+(p[0]*p[1])+' = '+h+'.'};
};
GEN.pangkatPecahan=function(){
  var j=rnd(0,2);
  if(j===0){var n=[2,3,4][rnd(0,2)],r=n===2?rnd(3,12):(n===3?rnd(2,6):rnd(2,4)),v=Math.pow(r,n);return {t:'isi',q:'Hitung '+v+'^(1/'+n+').',a:[String(r)],e:v+'^(1/'+n+') adalah akar pangkat '+n+' dari '+v+', yaitu '+r+' (karena '+r+'^'+n+' = '+v+').'}}
  if(j===1){var r2=rnd(2,5),v2=Math.pow(r2,3);return {t:'isi',q:'Hitung '+v2+'^(2/3). (petunjuk: ('+v2+'^(1/3))^2)',a:[String(r2*r2)],e:v2+'^(1/3) = '+r2+', lalu '+r2+'^2 = '+(r2*r2)+'.'}}
  var r3=rnd(2,3),v3=Math.pow(r3,4);return {t:'isi',q:'Hitung '+v3+'^(3/4). (petunjuk: ('+v3+'^(1/4))^3)',a:[String(r3*r3*r3)],e:v3+'^(1/4) = '+r3+', lalu '+r3+'^3 = '+(r3*r3*r3)+'.'};
};
GEN.rasionalkan=function(){
  var n=[2,3,5,6,7,10,11][rnd(0,6)];
  return {t:'isi',q:'Rasionalkan penyebut 1/akar '+n+'. (ketik: akar a / b, mis. akar 7 / 7)',a:['akar '+n+' / '+n],e:'Kalikan pembilang dan penyebut dengan akar '+n+': (1 x akar '+n+') / (akar '+n+' x akar '+n+') = akar '+n+' / '+n+'.'};
};
GEN.sekawanKali=function(){
  var a=rnd(2,9),b=[2,3,5,6,7,10][rnd(0,5)];
  return {t:'isi',q:'Hitung ('+a+' + akar '+b+')('+a+' - akar '+b+').',a:[String(a*a-b)],e:'Hasil kali sekawan = '+a+'^2 - '+b+' = '+(a*a)+' - '+b+' = '+(a*a-b)+'.'};
};
`

export const DATA_EF06: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('akar a x akar b = akar (a x b) untuk a, b tidak negatif.', true, 'akar 5 x akar 20 = akar 100 = 10.'),
    bs('akar a / akar b = akar (a / b) untuk a tidak negatif dan b positif.', true, 'Akar distributif pada pembagian.'),
    bs('akar a + akar b = akar (a + b) berlaku secara umum.', false, 'akar 16 + akar 9 = 7, tetapi akar 25 = 5.'),
    bs('akar (16 + 9) = akar 16 + akar 9 = 7.', false, 'akar 25 = 5; akar tidak bisa didistribusikan ke penjumlahan.'),
    bs('akar 12 dapat disederhanakan menjadi 2 akar 3.', true, '12 = 4 x 3 dan akar 4 = 2.', akarBlok(2, 3, { lab: { luas: 'luas 12' } })),
    bs('akar 18 = 3 akar 2.', true, '18 = 9 x 2.'),
    bs('akar 72 = 3 akar 8 adalah bentuk paling sederhana.', false, 'akar 8 masih dapat disederhanakan; akar 72 = 6 akar 2.'),
    bs('Dua bentuk akar sejenis bila radikannya sama.', true, 'Koefisien di depan boleh berbeda.'),
    bs('3 akar 7 dan 5 akar 2 dapat dijumlahkan menjadi satu suku.', false, 'Radikan 7 dan 2 berbeda.'),
    bs('4 akar 3 + 7 akar 3 = 11 akar 3.', true, 'Koefisien dijumlahkan.'),
    bs('2 akar 3 + 5 akar 7 = 7 akar 10.', false, 'Bukan akar sejenis.'),
    bs('3 akar 2 + akar 8 = 5 akar 2.', true, 'akar 8 = 2 akar 2, lalu 3 + 2 = 5.'),
    bs('Merasionalkan 1 / akar 6 dilakukan dengan mengalikan pembilang dan penyebut dengan akar 6.', true, 'Hasilnya akar 6 / 6.'),
    bs('Merasionalkan 1 / akar 5 cukup dengan mengalikan penyebut dengan akar 5.', false, 'Pembilang juga harus dikalikan; hasilnya akar 5 / 5.'),
    bs('Sekawan dari (3 + akar 2) adalah (3 - akar 2).', true, 'Hasil kalinya 9 - 2 = 7.', tabel([['Bentuk', 'Sekawan'], ['3 + akar 2', '3 - akar 2']])),
    bs('(a + akar b)(a - akar b) = a^2 - b untuk a, b rasional.', true, 'Hasilnya selalu rasional.'),
    bs('(6 + akar 5)^2 selalu rasional karena hasil kali sekawannya rasional.', false, '(6 + akar 5)^2 = 41 + 12 akar 5.'),
    bs('akar (a^2) = |a| untuk semua bilangan real a.', true, 'akar ((-5)^2) = 5.'),
    bs('akar (a^2) = a untuk semua bilangan real a.', false, 'Salah bila a negatif.'),
    bs('49^(1/2) = 49 dibagi 2.', false, '49^(1/2) = akar 49 = 7.'),
    bs('27^(1/3) = 3.', true, '3^3 = 27.'),
    bs('a^m x a^n = a^(m+n), sedangkan (a^m)^n = a^(m x n).', true, 'Dua hukum yang berbeda.'),
    bs('a^0 = 1 untuk a tidak nol.', true, 'Berlaku untuk bilangan apa pun selain 0.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung akar (9 + 16).', ['Dedi: "akar 9 + akar 16 = 7."', 'Eka: "akar 25 = 5."'], 1, 'Akar tidak bisa didistribusikan ke penjumlahan.'),
    debat('Gita dan Hadi menyederhanakan akar 72.', ['Gita: "3 akar 8."', 'Hadi: "6 akar 2."'], 1, 'Pakai faktor kuadrat terbesar: 36.', akarBlok(6, 2, { lab: { luas: 'luas 72' } })),
    debat('Ira dan Joni menghitung 3 akar 2 + akar 8.', ['Ira: "4 akar 10."', 'Joni: "5 akar 2."'], 1, 'Sederhanakan akar 8 menjadi 2 akar 2.'),
    debat('Kiki dan Lani menghitung 16^(1/2).', ['Kiki: "16 : 2 = 8."', 'Lani: "akar 16 = 4."'], 1, 'Pangkat 1/2 adalah akar kuadrat.'),
    debat('Made dan Nia merasionalkan 1 / akar 5.', ['Made: "Kalikan penyebut saja: 1/5."', 'Nia: "Kalikan pembilang dan penyebut: akar 5 / 5."'], 1, 'Nilai pecahan harus tetap.'),
    debat('Oka dan Putri menghitung akar ((-7)^2).', ['Oka: "-7."', 'Putri: "7."'], 1, 'akar (a^2) = |a|.'),
  ],
  bank: [
    isi('Dua bentuk akar disebut sejenis bila ... di dalam akarnya sama. (radikan / koefisien)', ['radikan'], 'Radikan yang sama.'),
    isi('akar (a^2) = ... (ketik: |a| atau mutlak)', ['|a|', 'mutlak'], 'Selalu tidak negatif.'),
    isi('Sederhanakan akar 18. (a akar b)', ['3 akar 2'], '18 = 9 x 2.', akarBlok(3, 2, { lab: { luas: 'luas 18' } })),
    isi('Sederhanakan akar 45. (a akar b)', ['3 akar 5'], '45 = 9 x 5.'),
    isi('Sederhanakan akar 50. (a akar b)', ['5 akar 2'], '50 = 25 x 2.'),
    isi('Sederhanakan akar 72. (a akar b)', ['6 akar 2'], '72 = 36 x 2.'),
    isi('Hitung 4 akar 3 + 7 akar 3. (a akar b)', ['11 akar 3'], '4 + 7.'),
    isi('Hitung 5 akar 6 - 2 akar 6. (a akar b)', ['3 akar 6'], '5 - 2.'),
    isi('Hitung 6 akar 2 - 2 akar 2. (a akar b)', ['4 akar 2'], '6 - 2.'),
    isi('Hitung 2 akar 3 + akar 27. (a akar b)', ['5 akar 3'], 'akar 27 = 3 akar 3.'),
    isi('Hitung 3 akar 2 + akar 8. (a akar b)', ['5 akar 2'], 'akar 8 = 2 akar 2.'),
    isi('Hitung akar 5 x akar 20.', '10', 'akar 100 = 10.'),
    isi('Hitung akar 3 x akar 12.', '6', 'akar 36 = 6.'),
    isi('Hitung akar 3 x akar 27.', '9', 'akar 81 = 9.'),
    isi('Rasionalkan 1 / akar 7. (akar a / b)', ['akar 7 / 7'], 'Kalikan akar 7 pada pembilang dan penyebut.'),
    isi('Rasionalkan 1 / akar 6. (akar a / b)', ['akar 6 / 6'], 'Kalikan akar 6.'),
    isi('Hitung (2 + akar 3)(2 - akar 3).', '1', '4 - 3.'),
    isi('Hitung (6 + akar 5)(6 - akar 5).', '31', '36 - 5.'),
    isi('Hitung (4 - akar 2)(4 + akar 2).', '14', '16 - 2.'),
    isi('Hitung 25^(1/2).', '5', 'akar 25.'),
    isi('Hitung 64^(1/3).', '4', '4^3 = 64.'),
    isi('Hitung 81^(1/4).', '3', '3^4 = 81.'),
    isi('Hitung 8^(2/3). (petunjuk: (8^(1/3))^2)', '4', '2^2.'),
    isi('Rancang a agar a^(1/3) = 5. Berapa a?', '125', '5^3.'),
    isi('Rancang a agar a^(1/3) = 4. Berapa a?', '64', '4^3.'),
    pg('Sifat perkalian bentuk akar yang benar ...', ['akar a x akar b = akar (a x b)', 'akar a x akar b = akar (a + b)', 'akar a x akar b = akar a + akar b', 'akar a x akar b = a x b'], 0, 'Untuk a, b tidak negatif.'),
    pg('Gita menghitung akar (16 + 9) = akar 16 + akar 9 = 7. Kekeliruannya ...', ['akar (16 + 9) = akar 25 = 5; akar tidak didistribusikan ke penjumlahan', 'Tidak ada kekeliruan', 'Hasilnya 25', 'Hasilnya 12'], 0, 'Akar hanya distributif pada kali dan bagi.'),
    pg('Fajar menghitung akar 4 x akar 9 = akar (4 + 9) = akar 13. Kekeliruannya ...', ['Menjumlahkan di dalam akar; seharusnya akar 36 = 6', 'Tidak ada kekeliruan', 'Seharusnya akar 49', 'Seharusnya akar 5'], 0, 'Kali, bukan tambah.'),
    pg('Budi menjumlahkan 2 akar 3 + 5 akar 7 = 7 akar 10. Kekeliruannya ...', ['Radikan berbeda, bukan akar sejenis', 'Tidak ada kekeliruan', 'Seharusnya 10 akar 21', 'Seharusnya 7 akar 3'], 0, 'Hanya akar sejenis yang digabung.'),
    pg('Joko menjumlahkan 3 akar 5 + 4 akar 11 = 7 akar 16. Kekeliruannya ...', ['5 tidak sama dengan 11, tidak sejenis', 'Tidak ada kekeliruan', 'Seharusnya 7 akar 55', 'Seharusnya 12 akar 16'], 0, 'Tidak bisa digabung.'),
    pg('Andi: "akar (9 + 16) = akar 9 + akar 16 = 3 + 4 = 7." Kekeliruannya ...', ['Akar tidak bisa didistribusikan ke penjumlahan; hasilnya 5', 'Tidak ada kekeliruan', 'Hasilnya 25', 'Hasilnya 12'], 0, 'akar 25 = 5.'),
    pg('Hadi menghitung 49^(1/2) = 49 : 2 = 24,5. Kekeliruannya ...', ['Pangkat 1/2 adalah akar kuadrat; hasilnya 7', 'Tidak ada kekeliruan', 'Hasilnya 98', 'Hasilnya 47'], 0, 'akar 49 = 7.'),
    pg('Citra menghitung 16^(1/2) = 8. Kekeliruannya ...', ['Pangkat 1/2 adalah akar kuadrat; hasilnya 4', 'Tidak ada kekeliruan', 'Hasilnya 32', 'Hasilnya 14'], 0, 'akar 16 = 4.'),
    pg('Dedi merasionalkan 1 / akar 5 dengan mengalikan penyebut saja (1/5). Kekeliruannya ...', ['Pembilang juga harus dikalikan akar 5; hasilnya akar 5 / 5', 'Tidak ada kekeliruan', 'Seharusnya dibagi akar 5', 'Seharusnya dikalikan 5'], 0, 'Nilai pecahan harus tetap.'),
    pg('Eka: "(akar 7)^2 = 49, jadi akar 7 sama dengan 7." Kekeliruannya ...', ['(akar 7)^2 = 7 langsung, bukan 49', 'Tidak ada kekeliruan', 'akar 7 = 49', 'akar 7 = 3,5'], 0, 'Kuadrat dan akar saling meniadakan.'),
    pg('Indra: "akar ((-5)^2) = -5." Kekeliruannya ...', ['akar selalu tidak negatif; hasilnya 5', 'Tidak ada kekeliruan', 'Hasilnya 25', 'Hasilnya -25'], 0, 'akar (a^2) = |a|.'),
    pg('Mengapa 1 / (3 + akar 2) dikalikan sekawan (3 - akar 2), bukan akar 2 saja? ...', ['(3 + akar 2)(3 - akar 2) = 7, rasional', 'Karena sekawan lebih besar', 'Karena 3 ganjil', 'Karena akar 2 irasional'], 0, 'Akar hilang pada hasil kali sekawan.'),
    pg('Hasil merasionalkan 1 / (3 + akar 2) ...', ['(3 - akar 2) / 7', '(3 + akar 2) / 7', '(3 - akar 2) / 11', '(3 - akar 2) / 5'], 0, '1 x (3 - akar 2) : 7.'),
    pg('Hasil merasionalkan 5 / (2 + akar 3) ...', ['10 - 5 akar 3', '10 + 5 akar 3', '5 - akar 3', '2 - 5 akar 3'], 0, 'Penyebut menjadi 1.'),
    pg('Sekawan dari (5 + akar 7) dan hasil kalinya ...', ['(5 - akar 7), hasil kali 18', '(5 + akar 7), hasil kali 32', '(akar 7 - 5), hasil kali 18', '(5 - akar 7), hasil kali 32'], 0, '25 - 7 = 18.'),
    pg('Klaim: "karena (6 + akar 5)(6 - akar 5) rasional, (6 + akar 5)^2 juga rasional." Penilaian ...', ['Salah; (6 + akar 5)^2 = 41 + 12 akar 5', 'Benar', 'Benar untuk a > 0', 'Tidak dapat diuji'], 0, 'Hanya hasil kali sekawan.'),
    pg('Penjelasan (a^m)^n dan a^m x a^n ...', ['(a^m)^n = a^(m x n); a^m x a^n = a^(m+n)', 'keduanya a^(m x n)', 'keduanya a^(m+n)', '(a^m)^n = a^(m+n)'], 0, 'Pangkat dari pangkat dikalikan.'),
    pg('a^(1/n) didefinisikan sebagai ...', ['akar pangkat n dari a', 'a dibagi n', 'a dikali n', 'n dipangkatkan a'], 0, 'Misalnya 27^(1/3) = 3.'),
    pg('27^(1/3) ...', ['sama dengan 3', 'sama dengan 9', 'sama dengan 81', 'sama dengan 13,5'], 0, '3^3 = 27.'),
    pg('Penyederhanaan akar 50 ...', ['5 akar 2', '2 akar 5', '25 akar 2', '10 akar 5'], 0, '50 = 25 x 2.'),
    pg('Hasil akar 5 x akar 20 ...', ['10', '25', '5', '100'], 0, 'akar 100 = 10.'),
    pg('Hasil akar 3 x akar 12 ...', ['6', '15', '36', '9'], 0, 'akar 36 = 6.'),
    pg('Rancang dua akar tak sejenis yang menjadi sejenis setelah disederhanakan (dengan akar 18) ...', ['akar 8', 'akar 9', 'akar 5', 'akar 7'], 0, '3 akar 2 dan 2 akar 2.'),
    pg('akar (a^2) = a tidak selalu benar karena ...', ['akar tidak pernah negatif, sedangkan a bisa negatif', 'akar selalu positif', 'a selalu positif', 'akar sama dengan a^2'], 0, 'akar ((-5)^2) = 5.'),
    gen('sederhanakanAkar'),
    gen('jumlahAkar'),
    gen('kaliAkar'),
    gen('pangkatPecahan'),
    gen('rasionalkan'),
    gen('sekawanKali'),
  ],
}
