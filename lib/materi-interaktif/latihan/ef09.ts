import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { barisanGeo } from '../gambar'

/**
 * Bahan latihan EF-09 (Aljabar: barisan dan deret geometri).
 *
 * Konsep yang diuji bank soal topik ini: rasio r = Un / U(n - 1) (dibagi,
 * bukan dikurangi); Un = a x r^(n - 1) (bukan rumus aritmatika); Sn = a (r^n
 * - 1) / (r - 1) = a (1 - r^n) / (1 - r) untuk r tidak 1 (r = 1 membuat
 * penyebut 0, Sn = n a); deret tak hingga konvergen hanya bila |r| < 1 dengan
 * S tak hingga = a / (1 - r); rasio negatif membuat tanda berselang-seling
 * tetapi tetap barisan geometri sah (magnitudo membesar bila |r| > 1);
 * 0 < r < 1 barisan turun; hasil kali pasangan suku simetris konstan
 * (U1 x Un = U2 x U(n - 1)), jumlahnya tidak; Sn berlaku untuk semua r tidak
 * 1 sedangkan S tak hingga hanya |r| < 1; jumlah parsial mendekati S tak
 * hingga walau suku menuju 0. Salah paham: rasio dengan pengurangan, rumus
 * Un aritmatika, rumus S tak hingga untuk |r| >= 1, jumlah pasangan simetris
 * konstan, Sn menuju 0 bila 0 < r < 1.
 *
 * Jawaban rasio pecahan diketik 1/4 atau 0,25.
 * `GEN.sukuKeGeo`, `GEN.rasioDuaSuku`, `GEN.jumlahSnGeo`,
 * `GEN.jumlahTakHingga`, `GEN.konvergen`, `GEN.sukuRasioNegatif`,
 * `GEN.bakteri`.
 */
const JS = String.raw`
function gcdG(a,b){return b?gcdG(b,a%b):a}
GEN.sukuKeGeo=function(){
  var a=rnd(2,6),r=rnd(2,4),n=rnd(4,7),s=[0,1,2].map(function(i){return a*Math.pow(r,i)});
  return {t:'isi',q:'Diketahui barisan geometri '+s.join(', ')+', ... Tentukan suku ke-'+n+' (U'+n+').',a:[String(a*Math.pow(r,n-1))],e:'r = '+s[1]+' : '+s[0]+' = '+r+'. U'+n+' = '+a+' x '+r+'^'+(n-1)+' = '+(a*Math.pow(r,n-1))+'.',g:{k:'barisangeo',a:a,r:r,n:Math.min(n,6),sorot:[Math.min(n,6)],nilai:false}};
};
GEN.rasioDuaSuku=function(){
  var a=rnd(1,6),r=rnd(2,4),i=rnd(1,3),j=i+rnd(2,3);
  return {t:'isi',q:'Pada barisan geometri positif, U'+i+' = '+(a*Math.pow(r,i-1))+' dan U'+j+' = '+(a*Math.pow(r,j-1))+'. Tentukan rasio.',a:[String(r)],e:'U'+j+' : U'+i+' = r^'+(j-i)+' = '+Math.pow(r,j-i)+', jadi r = '+r+'.'};
};
GEN.jumlahSnGeo=function(){
  var a=rnd(1,5),r=rnd(2,3),n=rnd(4,7),s=[0,1,2].map(function(i){return a*Math.pow(r,i)});
  return {t:'isi',q:'Hitung S'+n+' deret geometri '+s.join(' + ')+' + ...',a:[String(a*(Math.pow(r,n)-1)/(r-1))],e:'S'+n+' = '+a+' ('+r+'^'+n+' - 1) / ('+r+' - 1) = '+(a*(Math.pow(r,n)-1)/(r-1))+'.',g:{k:'barisangeo',a:a,r:r,n:Math.min(n,6),jumlah:true,nilai:false}};
};
GEN.jumlahTakHingga=function(){
  var jj=rnd(0,2),den=[2,3,4][jj],a=[4,18,48][jj]*rnd(1,3),S=a*den/(den-1),s=[a,a/den,a/(den*den)];
  return {t:'isi',q:'Hitung jumlah tak hingga deret geometri '+s.join(' + ')+' + ... (rasio 1/'+den+').',a:[String(S)],e:'|r| = 1/'+den+' kurang dari 1, jadi konvergen: S = a / (1 - r) = '+a+' / (1 - 1/'+den+') = '+S+'.',g:{k:'barisangeo',a:a,r:1/den,n:6,jumlah:true,nilai:false}};
};
GEN.konvergen=function(){
  var K=[['a = 10, r = 1/4',true],['a = 6, r = 1/2',true],['a = 12, r = 2/3',true],['a = 5, r = -1/2',true],['a = 5, r = 4',false],['a = 8, r = 2',false],['a = 3, r = -3',false],['a = 6, r = 1',false],['a = 7, r = 3/2',false]];
  var ya=sampel(K.filter(function(x){return x[1]}),1)[0],tdk=sampel(K.filter(function(x){return !x[1]}),3);
  var pilihTak=rnd(0,1);
  if(pilihTak===0)return {t:'pg',q:'Manakah deret geometri berikut yang MEMILIKI jumlah tak hingga (konvergen)?',o:[ya[0]].concat(tdk.map(function(x){return x[0]})),a:0,e:'Konvergen bila |r| < 1. '+ya[0]+' memenuhi; yang lain |r| lebih dari atau sama dengan 1.'};
  var ya3=sampel(K.filter(function(x){return x[1]}),3),tk=sampel(K.filter(function(x){return !x[1]}),1)[0];
  return {t:'pg',q:'Manakah deret geometri berikut yang TIDAK memiliki jumlah tak hingga (divergen)?',o:[tk[0]].concat(ya3.map(function(x){return x[0]})),a:0,e:tk[0]+' memiliki |r| lebih dari atau sama dengan 1, jadi divergen. Yang lain |r| kurang dari 1.'};
};
GEN.sukuRasioNegatif=function(){
  var a=rnd(2,7),r=-rnd(2,3),n=rnd(4,6),v=a*Math.pow(r,n-1);
  return {t:'isi',q:'Barisan geometri dengan suku pertama '+a+' dan rasio '+r+'. Tentukan suku ke-'+n+'.',a:[String(v)],e:'U'+n+' = '+a+' x ('+r+')^'+(n-1)+' = '+v+(v<0?' (suku genap negatif)':' (pangkat genap menghasilkan positif)')+'.',g:{k:'barisangeo',a:a,r:r,n:n,sorot:[n],nilai:false}};
};
GEN.bakteri=function(){
  var aw=rnd(2,12)*5,k=rnd(3,6);
  return {t:'isi',q:'Sejenis bakteri membelah menjadi dua setiap 20 menit. Mula-mula ada '+aw+' bakteri. Berapa banyaknya setelah '+k+' kali pembelahan?',a:[String(aw*Math.pow(2,k))],e:aw+' x 2^'+k+' = '+aw+' x '+Math.pow(2,k)+' = '+(aw*Math.pow(2,k))+'.'};
};
`

export const DATA_EF09: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Rasio barisan geometri dicari dengan membagi suku dengan suku sebelumnya.', true, 'r = Un : U(n - 1).', barisanGeo(5, 2, 5, { nilai: true })),
    bs('Rasio barisan 4, 12, 36, 108 dicari dengan 12 - 4 = 8.', false, 'Pengurangan untuk beda aritmatika; r = 12 : 4 = 3.'),
    bs('Rumus suku ke-n barisan geometri adalah Un = a x r^(n - 1).', true, 'U5 untuk a = 5, r = 2 adalah 80.'),
    bs('U4 barisan geometri a = 2, r = 3 dapat dihitung dengan U4 = a + (n - 1) r.', false, 'Itu rumus aritmatika; U4 = 2 x 27 = 54.'),
    bs('Pada barisan geometri, dua suku berurutan mana pun memiliki rasio yang sama.', true, 'Itu ciri barisan geometri.'),
    bs('Barisan geometri dengan rasio pecahan, mis. 1/3, rasionya tetap dicari dengan pembagian.', true, '100, 20, 4: 20 : 100 = 1/5.'),
    bs('Barisan geometri dengan rasio negatif tetap barisan geometri yang sah.', true, 'Tandanya berselang-seling.', barisanGeo(3, -2, 6, { nilai: true })),
    bs('Rasio negatif membuat tanda suku berselang-seling.', true, 'Dikalikan bilangan negatif membalik tanda.'),
    bs('Barisan dengan r = -2 selalu meluruh (magnitudo mengecil).', false, '|r| = 2 membuat magnitudo membesar.'),
    bs('Barisan dengan a > 0 dan r > 1 disebut barisan geometri naik.', true, 'Suku makin besar.'),
    bs('Barisan dengan a > 0 dan 0 < r < 1 disebut barisan geometri turun.', true, 'Suku mendekati 0.'),
    bs('Rumus Sn = a (r^n - 1) / (r - 1) ekuivalen dengan a (1 - r^n) / (1 - r).', true, 'Hanya tanda pembilang dan penyebut dibalik.'),
    bs('Rumus Sn deret geometri dapat dipakai untuk r = 1.', false, 'Penyebut r - 1 menjadi 0; untuk r = 1, Sn = n a.'),
    bs('Sn pada deret geometri berlaku untuk semua r selain 1, termasuk |r| > 1.', true, 'Jumlah terbatas selalu ada.', barisanGeo(2, 3, 6, { jumlah: true, nilai: true })),
    bs('Deret geometri tak hingga punya jumlah hanya jika |r| < 1.', true, 'Suku harus menuju 0.'),
    bs('Jumlah tak hingga deret geometri dengan |r| < 1 adalah S = a / (1 - r).', true, '24 + 12 + 6 + ... = 48.', barisanGeo(24, 0.5, 7, { jumlah: true, nilai: false })),
    bs('Deret dengan a = 5 dan r = 2 punya jumlah tak hingga 5 / (1 - 2) = -5.', false, '|r| > 1: deret divergen, tidak punya jumlah tak hingga.'),
    bs('Deret dengan a = 6 dan r = 1 punya jumlah tak hingga 6/0.', false, 'Divergen; rumus tidak berlaku.'),
    bs('Hasil kali dua suku yang berjarak sama dari ujung barisan geometri selalu konstan.', true, 'U1 x Un = U2 x U(n - 1).', barisanGeo(3, 2, 7, { pasang: true, nilai: true })),
    bs('Jumlah dua suku yang berjarak sama dari ujung barisan geometri selalu konstan.', false, 'Yang konstan pada geometri adalah hasil kali.'),
    bs('Jumlah parsial deret dengan 0 < r < 1 menuju 0 karena sukunya menuju 0.', false, 'Jumlah parsial justru mendekati a / (1 - r).'),
    bs('U5 barisan geometri 7, -14, 28, ... adalah 112.', true, '7 x (-2)^4.'),
  ],
  debat: [
    debat('Dedi dan Eka mencari rasio barisan 9, 27, 81, 243.', ['Dedi: "27 - 9 = 18."', 'Eka: "27 : 9 = 3."'], 1, 'Rasio dicari dengan pembagian.'),
    debat('Gita dan Hadi mencari U5 barisan geometri a = 3, r = 4.', ['Gita: "3 + 4 x 4 = 19."', 'Hadi: "3 x 4^4 = 768."'], 1, 'Rumus geometri memakai pangkat.'),
    debat('Ira dan Joni menghitung jumlah tak hingga a = 10 dan r = 3.', ['Ira: "10 / (1 - 3) = -5."', 'Joni: "Tidak ada; |r| > 1 divergen."'], 1, 'Rumusnya hanya untuk |r| < 1.'),
    debat('Kiki dan Lani membahas pasangan simetris barisan geometri.', ['Kiki: "Hasil kalinya konstan."', 'Lani: "Jumlahnya konstan."'], 0, 'Pada geometri yang konstan hasil kali.', barisanGeo(4, 2, 9, { pasang: true, nilai: false })),
    debat('Made dan Nia menilai barisan dengan r = -3.', ['Made: "Bukan barisan geometri karena rasionya negatif."', 'Nia: "Tetap barisan geometri, tandanya berselang-seling."'], 1, 'Rasio boleh negatif.'),
    debat('Oka dan Putri menilai rumus Sn untuk r = 3.', ['Oka: "Tidak bisa karena |r| > 1."', 'Putri: "Bisa; Sn berlaku untuk r selain 1."'], 1, 'Yang punya syarat |r| < 1 adalah S tak hingga.'),
  ],
  bank: [
    isi('Rasio barisan geometri dihitung dengan ... suku dengan suku sebelumnya. (membagi / mengurangi)', ['membagi', 'bagi', 'dibagi'], 'r = Un : U(n - 1).'),
    isi('Deret geometri tak hingga konvergen bila nilai mutlak rasio ... 1. (< atau >)', ['<', 'kurang dari'], '|r| < 1.'),
    isi('Pada barisan geometri, dua suku berurutan mana pun memiliki rasio yang ... (sama / berbeda)', ['sama'], 'Ciri barisan geometri.'),
    isi('Barisan geometri 5, 10, 20, 40, ... Tentukan U7.', '320', '5 x 2^6.', barisanGeo(5, 2, 5, { nilai: true })),
    isi('Barisan geometri a = 5 dan r = 2. Tentukan U8.', '640', '5 x 2^7.'),
    isi('Barisan geometri 6, 18, 54, ... Tentukan U6.', '1458', '6 x 3^5.'),
    isi('Barisan geometri a = 7, r = -2. Tentukan U5.', '112', '7 x 16.'),
    isi('Barisan geometri U2 = 6 dan U4 = 54 (r positif). Berapa r?', '3', 'r^2 = 9.'),
    isi('Barisan geometri U3 = 18 dan U6 = 486 (r positif). Berapa r?', '3', 'r^3 = 27.'),
    isi('Deret geometri a = 4, r = 5, Un = 500. Berapa n?', '4', '4 x 5^3 = 500.'),
    isi('Hitung S6 deret geometri 2 + 6 + 18 + 54 + ...', '728', '2 (729 - 1) : 2.', barisanGeo(2, 3, 6, { jumlah: true, nilai: true })),
    isi('Hitung S6 deret geometri 4 + 12 + 36 + ...', '1456', '4 (729 - 1) : 2.'),
    isi('Hitung jumlah tak hingga 16 + 8 + 4 + 2 + ...', '32', '16 : (1 - 1/2).'),
    isi('Hitung jumlah tak hingga 24 + 12 + 6 + 3 + ...', '48', '24 : (1/2).'),
    isi('Hitung jumlah tak hingga 18 + 6 + 2 + 2/3 + ...', '27', '18 : (2/3).'),
    isi('Deret tak hingga a = 12 dan jumlahnya 16. Berapa rasio? (pecahan)', ['1/4', '0,25'], '12 / (1 - r) = 16, jadi r = 1/4.'),
    isi('Barisan geometri a = 2 dan S3 = 26. Berapa r?', '3', '2 + 6 + 18 = 26.'),
    isi('Barisan geometri 5 suku dengan r = 3 dan U5 = 162. Berapa a?', '2', 'a x 81 = 162.'),
    isi('Barisan 7 suku geometri U1 = 3 dan U7 = 192. Berapa U2 x U6?', '576', 'Sama dengan U1 x U7.'),
    isi('Barisan 9 suku geometri U1 = 4 dan U9 = 1024. Berapa U2 x U8?', '4096', 'Sama dengan U1 x U9.'),
    isi('Bakteri membelah dua setiap 20 menit, awal 50 bakteri. Setelah 5 pembelahan?', '1600', '50 x 32.'),
    isi('Virus: hari pertama 10 orang, tiap hari 3 kali lipat. Hari ke-4?', '270', '10 x 27.'),
    pg('Rumus suku ke-n barisan geometri ...', ['Un = a x r^(n - 1)', 'Un = a + (n - 1) r', 'Un = a x r x n', 'Un = a r + n'], 0, 'Pangkat (n - 1).'),
    pg('Rumus jumlah n suku pertama deret geometri (r tidak 1) ...', ['Sn = a (r^n - 1) / (r - 1)', 'Sn = n/2 (2a + (n - 1) b)', 'Sn = a / (1 - r)', 'Sn = a r^n'], 0, 'Setara a (1 - r^n) / (1 - r).'),
    pg('Rumus jumlah tak hingga (|r| < 1) ...', ['S = a / (1 - r)', 'S = a (r^n - 1) / (r - 1)', 'S = a / (r - 1)', 'S = a x r'], 0, 'Dari Sn dengan r^n menuju 0.'),
    pg('Andi mencari rasio 4, 12, 36, 108 dengan 12 - 4 = 8. Kekeliruannya ...', ['Memakai pengurangan; seharusnya 12 : 4 = 3', 'Tidak ada kekeliruan', 'Seharusnya 12 + 4', 'Seharusnya 36 - 12'], 0, 'Pembagian untuk rasio.'),
    pg('Farhan mencari rasio 100, 20, 4, 4/5 dengan 100 - 20 = 80. Kekeliruannya ...', ['Memakai pengurangan; seharusnya 20 : 100 = 1/5', 'Tidak ada kekeliruan', 'Seharusnya 100 : 20', 'Seharusnya 4 - 20'], 0, 'Rasio pecahan tetap pembagian.'),
    pg('Hana mencari rasio 7, 14, 28, 56 dengan 14 - 7 = 7. Kekeliruannya ...', ['Memakai pengurangan; seharusnya 14 : 7 = 2', 'Tidak ada kekeliruan', 'Seharusnya 7 + 14', 'Seharusnya 28 - 14'], 0, 'r = 2.'),
    pg('Lukman mencari rasio 9, 27, 81, 243 dengan 27 - 9 = 18. Kekeliruannya ...', ['Seharusnya pembagian: 27 : 9 = 3', 'Tidak ada kekeliruan', 'Seharusnya 81 - 27', 'Seharusnya 243 : 27'], 0, 'r = 3.'),
    pg('Dewi menghitung U4 dari a = 2, r = 3 dengan 2 + (3)(3) = 11. Kekeliruannya ...', ['Memakai rumus aritmatika; seharusnya 2 x 3^3 = 54', 'Tidak ada kekeliruan', 'Seharusnya 2 x 4', 'Seharusnya 2 + 3 x 4'], 0, 'Geometri: a x r^(n - 1).'),
    pg('Kirana menghitung U5 dari a = 3, r = 4 dengan 3 + (4)(4) = 19. Kekeliruannya ...', ['Memakai rumus aritmatika; seharusnya 3 x 4^4 = 768', 'Tidak ada kekeliruan', 'Seharusnya 3 x 5', 'Seharusnya 3 + 4^4'], 0, 'U5 = 768.'),
    pg('Candra menghitung jumlah tak hingga a = 5, r = 2 dengan 5 / (1 - 2) = -5. Kekeliruannya ...', ['Deret divergen karena |r| > 1', 'Tidak ada kekeliruan', 'Seharusnya 5 / (2 - 1)', 'Seharusnya 5 x 2'], 0, 'Tidak ada jumlah tak hingga.'),
    pg('Gading menghitung jumlah tak hingga a = 6, r = 1 dengan 6 / 0. Kekeliruannya ...', ['Untuk r = 1 deret divergen; rumus tidak berlaku', 'Tidak ada kekeliruan', 'Hasilnya 6', 'Hasilnya 0'], 0, 'Setiap suku 6.'),
    pg('Irfan menghitung jumlah tak hingga a = 10, r = 3 dengan 10 / (1 - 3) = -5. Kekeliruannya ...', ['Deret divergen karena |r| > 1', 'Tidak ada kekeliruan', 'Seharusnya 10 / 4', 'Seharusnya 10 x 3'], 0, 'Tidak punya jumlah tak hingga.'),
    pg('Deret yang MEMILIKI jumlah tak hingga ...', ['a = 10, r = 1/4', 'a = 5, r = 4', 'a = 6, r = 1', 'a = 3, r = -3'], 0, '|r| < 1.'),
    pg('Deret yang TIDAK memiliki jumlah tak hingga ...', ['a = 5, r = 4', 'a = 10, r = 1/4', 'a = 12, r = 1/2', 'a = 9, r = -1/3'], 0, '|r| > 1.'),
    pg('Barisan dengan rasio negatif ...', ['tandanya berselang-seling', 'selalu positif', 'bukan barisan geometri', 'selalu menurun'], 0, 'Tanda berganti.'),
    pg('Klaim: "rasio negatif selalu membuat barisan meluruh." Penilaian ...', ['Salah; bila |r| > 1 magnitudo tetap membesar', 'Benar', 'Benar bila a > 0', 'Salah; tandanya tetap'], 0, 'Tanda dan besar berbeda.'),
    pg('Pada barisan geometri, yang konstan pada pasangan simetris ...', ['hasil kalinya', 'jumlahnya', 'selisihnya', 'hasil baginya'], 0, 'U1 x Un = U2 x U(n - 1).'),
    pg('Klaim: "jumlah pasangan simetris juga konstan pada geometri." Penilaian ...', ['Salah; yang konstan hasil kali', 'Benar', 'Benar untuk r = 2', 'Salah; tidak ada yang konstan'], 0, 'Jumlah konstan hanya pada aritmatika.'),
    pg('Klaim: "karena S tak hingga hanya untuk |r| < 1, Sn juga hanya untuk |r| < 1." Penilaian ...', ['Salah; Sn berlaku untuk semua r selain 1', 'Benar', 'Benar untuk r > 0', 'Salah; Sn hanya untuk r = 1'], 0, 'Jumlah terbatas selalu ada.'),
    pg('Klaim: "karena 0 < r < 1 menuju 0, jumlahnya Sn juga menuju 0." Penilaian ...', ['Salah; Sn mendekati a / (1 - r)', 'Benar', 'Benar untuk r kecil', 'Salah; Sn menuju tak hingga'], 0, 'Jumlah bertambah terus.'),
    pg('Rancang barisan geometri dengan U4 = 40 ...', ['a = 5, r = 2', 'a = 5, r = 3', 'a = 10, r = 2', 'a = 8, r = 2'], 0, '5 x 8 = 40.'),
    pg('Rancang deret tak hingga dengan jumlah 20 ...', ['a = 10, r = 1/2', 'a = 10, r = 2', 'a = 20, r = 1', 'a = 5, r = 3/4'], 0, '10 : (1/2).'),
    pg('Rancang dua deret, satu konvergen dan satu divergen ...', ['a = 8, r = 1/2 dan a = 8, r = 2', 'a = 8, r = 1/2 dan a = 8, r = 1/3', 'a = 8, r = 2 dan a = 8, r = 3', 'a = 8, r = 1 dan a = 8, r = 2'], 0, 'Hanya |r| < 1 konvergen.'),
    gen('sukuKeGeo'),
    gen('rasioDuaSuku'),
    gen('jumlahSnGeo'),
    gen('jumlahTakHingga'),
    gen('konvergen'),
    gen('sukuRasioNegatif'),
    gen('bakteri'),
  ],
}
