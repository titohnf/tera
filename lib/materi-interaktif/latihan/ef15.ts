import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { dadu, kantong, kartuNomor, roda } from '../gambar'

/**
 * Bahan latihan EF-15 (Peluang kejadian tunggal: ruang sampel, komplemen,
 * kejadian "atau", frekuensi relatif, harapan, odds).
 *
 * Konsep yang diuji bank soal topik ini: ruang sampel = semua hasil yang
 * mungkin; P(A) = n(A) : n(S), 0 <= P <= 1 (mustahil 0, pasti 1) dan berlaku
 * bila hasil-hasilnya equally likely (dadu atau roda tak simetris perlu
 * diperiksa); komplemen A' = tidak terjadinya A dengan P(A) + P(A') = 1;
 * kejadian "A atau B" pada bilangan: yang memenuhi kedua syarat tidak boleh
 * dihitung dua kali; frekuensi relatif = muncul : percobaan (hasil
 * percobaan nyata) dan baru mendekati peluang teoretis bila percobaan
 * banyak (hukum bilangan besar); harapan frekuensi = P x banyak percobaan;
 * mencari banyak bola dari peluang dan jumlah; odds menang:kalah dan peluang
 * saling dikonversi (odds a:b berarti peluang a/(a+b)). Salah paham: setelah
 * beberapa kali gambar maka angka lebih mungkin (lemparan independen), dua
 * hasil berarti 1/2, tiga wilayah berarti 1/3, odds 3:2 berarti peluang 3/2,
 * 10 percobaan pasti sama persis dengan peluang teoretis, jumlah dua
 * kelipatan tanpa mengurangi yang kembar.
 *
 * Jawaban pecahan diketik dengan garis miring (7/15).
 * `GEN.peluangAtau`, `GEN.peluangKomplemen`, `GEN.harapanFrek`,
 * `GEN.cariPercobaan`, `GEN.oddsKePeluang`, `GEN.peluangKeOdds`,
 * `GEN.banyakBola`, `GEN.kodeLoker`, `GEN.bandingFrek`.
 */
const JS = String.raw`
function pcS(n,d){var a=n,b=d;while(b){var t=a%b;a=b;b=t}n/=a;d/=a;return d===1?String(n):n+'/'+d}
function gcdE(a,b){return b?gcdE(b,a%b):a}
GEN.peluangAtau=function(){
  var P=[[2,3],[3,5],[2,5],[3,4],[4,6],[2,7],[3,7],[4,5]],p=P[rnd(0,P.length-1)],N=[20,24,30,36,40,45][rnd(0,5)],s=[],a=0,b=0,dua=0,i;
  for(i=1;i<=N;i++){var x=i%p[0]===0,y=i%p[1]===0;if(x)a++;if(y)b++;if(x&&y)dua++;if(x||y)s.push(i)}
  var u=a+b-dua;
  return {t:'isi',q:'Kartu bernomor 1 sampai '+N+' diaduk, lalu diambil satu. Berapa peluang terambil kartu kelipatan '+p[0]+' ATAU kelipatan '+p[1]+'? (pecahan paling sederhana)',a:[pcS(u,N)],e:'Kelipatan '+p[0]+': '+a+' kartu; kelipatan '+p[1]+': '+b+' kartu; kelipatan keduanya: '+dua+' kartu (jangan dihitung dua kali). n(A) = '+a+' + '+b+' - '+dua+' = '+u+'. Peluang = '+u+'/'+N+(pcS(u,N)!==u+'/'+N?' = '+pcS(u,N):'')+'.',g:{k:'kartunomor',n:N,sorot:s}};
};
GEN.peluangKomplemen=function(){
  var W=['merah','biru','hijau'],n=[rnd(2,6),rnd(2,6),rnd(1,5)],tot=n[0]+n[1]+n[2],k=rnd(0,2);
  return {t:'isi',q:'Sebuah kotak berisi '+n[0]+' bola merah, '+n[1]+' biru, dan '+n[2]+' hijau. Satu bola diambil secara acak. Berapa peluang terambil bola BUKAN '+W[k]+'? (pecahan paling sederhana)',a:[pcS(tot-n[k],tot)],e:'Komplemen "'+W[k]+'" adalah bukan '+W[k]+'. P('+W[k]+') = '+n[k]+'/'+tot+', jadi P(bukan '+W[k]+') = 1 - '+n[k]+'/'+tot+' = '+(tot-n[k])+'/'+tot+(pcS(tot-n[k],tot)!==(tot-n[k])+'/'+tot?' = '+pcS(tot-n[k],tot):'')+'.',g:{k:'kantong',isi:[{n:n[0],w:'merah',l:'merah'},{n:n[1],w:'biru',l:'biru'},{n:n[2],w:'hijau',l:'hijau'}]}};
};
GEN.harapanFrek=function(){
  var D=[[1,6],[1,4],[1,5],[2,5],[3,8],[2,9],[3,10]],d=D[rnd(0,D.length-1)],n=d[1]*rnd(3,12);
  return {t:'isi',q:'Peluang suatu kejadian A adalah '+d[0]+'/'+d[1]+'. Jika percobaan dilakukan '+n+' kali (dengan pengembalian), berapa banyak kemunculan A yang diharapkan?',a:[String(n*d[0]/d[1])],e:'Harapan = peluang x banyak percobaan = '+d[0]+'/'+d[1]+' x '+n+' = '+(n*d[0]/d[1])+'.'};
};
GEN.cariPercobaan=function(){
  var D=[[1,6],[1,4],[2,5],[3,8],[2,9],[3,10],[5,12]],d=D[rnd(0,D.length-1)],H=d[0]*rnd(3,14);
  return {t:'isi',q:'Peluang kejadian A adalah '+d[0]+'/'+d[1]+'. Berapa banyak percobaan (dengan pengembalian) agar harapan kemunculan A tepat '+H+' kali?',a:[String(H*d[1]/d[0])],e:'Harapan = P x n, jadi n = '+H+' : '+d[0]+'/'+d[1]+' = '+H+' x '+d[1]+'/'+d[0]+' = '+(H*d[1]/d[0])+'.'};
};
GEN.oddsKePeluang=function(){
  var m,k;do{m=rnd(1,9);k=rnd(1,9)}while(m===k||gcdE(m,k)!==1);
  return {t:'isi',q:'Odds menang berbanding kalah suatu tim adalah '+m+':'+k+'. Berapa peluang tim itu menang? (pecahan)',a:[m+'/'+(m+k)],e:'Odds '+m+':'+k+' berarti '+m+' bagian menang dari '+m+' + '+k+' = '+(m+k)+' bagian. Peluang menang = '+m+'/'+(m+k)+'.',g:{k:'kantong',isi:[{n:m,w:'hijau',l:'menang'},{n:k,w:'merah',l:'kalah'}]}};
};
GEN.peluangKeOdds=function(){
  var tot=[5,7,8,9,10,11,12,15][rnd(0,7)],a=rnd(1,tot-1),g=gcdE(a,tot-a),o=(a/g)+':'+((tot-a)/g);
  return {t:'isi',q:'Peluang suatu tim menang adalah '+a+'/'+tot+'. Tulis odds menang berbanding kalah dalam bentuk paling sederhana (mis. 3:2).',a:[o],e:'Peluang kalah = 1 - '+a+'/'+tot+' = '+(tot-a)+'/'+tot+'. Odds menang:kalah = '+a+':'+(tot-a)+(g>1?' = '+o:'')+'.'};
};
GEN.banyakBola=function(){
  var D=[[2,5],[3,5],[1,4],[3,4],[2,3],[5,8],[3,8]],d=D[rnd(0,D.length-1)],T=d[1]*rnd(3,8),W=[['merah','putih'],['biru','kuning']][rnd(0,1)],c=T*d[0]/d[1];
  return {t:'isi',q:'Kotak berisi '+T+' bola, hanya berwarna '+W[0]+' dan '+W[1]+'. Peluang terambil bola '+W[0]+' adalah '+d[0]+'/'+d[1]+'. Berapa banyak bola '+W[1]+'?',a:[String(T-c)],e:'Bola '+W[0]+' = '+d[0]+'/'+d[1]+' x '+T+' = '+c+'. Bola '+W[1]+' = '+T+' - '+c+' = '+(T-c)+'.',g:{k:'kantong',isi:[{n:c,w:'merah',l:W[0]},{n:T-c,w:'abu',l:W[1]}]}};
};
GEN.kodeLoker=function(){
  var d=[2,4,5,10,20,25][rnd(0,5)];
  return {t:'isi',q:'Kode loker terdiri dari dua angka, 00 sampai 99 (100 kemungkinan). Satu kode dipilih acak. Berapa peluang kode itu habis dibagi '+d+'? (pecahan paling sederhana)',a:[pcS(100/d,100)],e:'Kode yang habis dibagi '+d+': 00, '+d+', '+(2*d)+', ... ada '+(100/d)+' kode (00 ikut dihitung). Peluang = '+(100/d)+'/100 = '+pcS(100/d,100)+'.'};
};
GEN.bandingFrek=function(){
  var n=[30,36,42,48,60,90][rnd(0,5)],t=n/6,c;
  do{c=rnd(1,Math.floor(n/2))}while(c===t);
  var hasil=c>t?0:1,O=['frekuensi relatif lebih besar daripada peluang teoretis','frekuensi relatif lebih kecil daripada peluang teoretis','keduanya pasti sama persis'];
  return {t:'pg',q:'Sebuah dadu dilempar '+n+' kali dan mata 6 muncul '+c+' kali. Peluang teoretis mata 6 adalah 1/6. Bagaimana frekuensi relatif ('+c+'/'+n+') dibanding 1/6?',o:O,a:hasil,e:'Frekuensi relatif = '+c+'/'+n+'. Peluang teoretis 1/6 setara '+t+'/'+n+'. Karena '+c+(c>t?' > ':' < ')+t+', frekuensi relatif '+(c>t?'lebih besar':'lebih kecil')+'. Keduanya tidak harus sama pada percobaan terbatas.'};
};
`

export const DATA_EF15: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Ruang sampel adalah himpunan semua hasil yang mungkin dari suatu percobaan.', true, 'Satu dadu: {1, 2, 3, 4, 5, 6}.', dadu([])),
    bs('Peluang kejadian A = banyak anggota A dibagi banyak anggota ruang sampel.', true, 'P(A) = n(A) : n(S).', dadu([2, 3, 5])),
    bs('Peluang suatu kejadian selalu berada antara 0 dan 1, termasuk 0 dan 1.', true, 'Mustahil 0, pasti 1.'),
    bs('Peluang suatu kejadian dapat bernilai 3/2.', false, 'Peluang tidak pernah lebih dari 1.'),
    bs('Kejadian yang mustahil terjadi memiliki peluang 0.', true, 'Tidak ada hasil yang memenuhi.'),
    bs('Rumus n(A) : n(S) benar bila setiap hasil sama mungkinnya.', true, 'Syarat ini disebut equally likely.'),
    bs('Roda putar berbagian tiga pasti memberi peluang 1/3 untuk tiap bagian.', false, 'Bagian yang tidak sama besar peluangnya berbeda.', roda([{ p: 50, w: 'merah', l: 'A' }, { p: 30, w: 'biru', l: 'B' }, { p: 20, w: 'hijau', l: 'C' }])),
    bs('Komplemen kejadian A adalah kejadian A tidak terjadi.', true, 'Ditulis A\'.', dadu([5, 6])),
    bs('P(A) + P(A\') = 1.', true, 'Kalau A = {5, 6}: 2/6 + 4/6 = 1.', dadu([5, 6])),
    bs('Pada pengambilan satu bola dari kotak berisi merah, biru, hijau, komplemen "merah" adalah "biru atau hijau".', true, 'Semua hasil selain merah.', kantong([{ n: 3, w: 'merah', l: 'merah' }, { n: 4, w: 'biru', l: 'biru' }, { n: 2, w: 'hijau', l: 'hijau' }])),
    bs('Kejadian "kelipatan 3 atau kelipatan 4" pada kartu 1 sampai 24 memiliki 8 + 6 = 14 anggota.', false, 'Kartu 12 dan 24 terhitung dua kali; yang benar 8 + 6 - 2 = 12.', kartuNomor(24, [3, 4, 6, 8, 9, 12, 15, 16, 18, 20, 21, 24])),
    bs('Pada kejadian "A atau B", hasil yang memenuhi keduanya dihitung satu kali.', true, 'Kurangi irisan agar tidak dihitung dua kali.'),
    bs('Frekuensi relatif = banyak kejadian muncul dibagi banyak percobaan.', true, '10 muncul dari 40 percobaan: 1/4.'),
    bs('Frekuensi relatif dihitung dari percobaan nyata, peluang teoretis dari ruang sampel.', true, 'Yang pertama butuh percobaan, yang kedua tidak.'),
    bs('Frekuensi relatif dari sedikit percobaan pasti sama persis dengan peluang teoretis.', false, 'Baru cenderung mendekati bila percobaan banyak.'),
    bs('Makin banyak percobaan, frekuensi relatif cenderung makin mendekati peluang teoretis.', true, 'Inilah hukum bilangan besar.'),
    bs('Koin yang muncul gambar 5 kali berturut-turut lebih mungkin muncul angka pada lemparan berikutnya.', false, 'Tiap lemparan independen; peluangnya tetap 1/2.'),
    bs('Peluang 1/2 pada lemparan keenam tidak terpengaruh lima lemparan sebelumnya.', true, 'Koin tidak mengingat hasil lama.'),
    bs('Karena paku payung hanya punya dua kemungkinan jatuh, peluang tiap posisi pasti 1/2.', false, 'Paku payung tidak simetris; kedua hasil belum tentu sama mungkin.'),
    bs('Peluang 3/5 setara dengan odds menang berbanding kalah 3:2.', true, 'Menang 3 bagian, kalah 5 - 3 = 2 bagian.', kantong([{ n: 3, w: 'hijau', l: 'menang' }, { n: 2, w: 'merah', l: 'kalah' }])),
    bs('Odds 3:2 berarti peluang menang 3/2.', false, 'Peluang = 3/(3 + 2) = 3/5.'),
    bs('Harapan kemunculan = peluang x banyak percobaan.', true, 'Peluang 1/4 pada 80 percobaan: 20 kali.'),
    bs('Peluang 2/7 setara odds 2:5.', true, 'Terjadi 2 bagian, tidak terjadi 5 bagian.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung kartu kelipatan 3 ATAU 5 pada nomor 1 sampai 15.', ['Dedi: "5 + 3 = 8 kartu."', 'Eka: "Kartu 15 terhitung dua kali, jadi 7 kartu."'], 1, 'Kelipatan 3: 5 kartu; kelipatan 5: 3 kartu; kartu 15 ada di keduanya. 5 + 3 - 1 = 7.', kartuNomor(15, [3, 5, 6, 9, 10, 12, 15])),
    debat('Gita dan Hadi membahas koin yang sudah muncul gambar 6 kali berturut-turut.', ['Gita: "Sekarang angka pasti lebih mungkin."', 'Hadi: "Tetap 1/2, lemparan tidak saling memengaruhi."'], 1, 'Lemparan koin independen.'),
    debat('Ira dan Joni membahas roda putar bagian A setengah, B seperempat, C seperempat.', ['Ira: "Ada 3 bagian, jadi P(A) = 1/3."', 'Joni: "Bagian A paling besar, jadi P(A) = 1/2."'], 1, 'Peluang mengikuti besar bagian.', roda([{ p: 50, w: 'merah', l: 'A' }, { p: 25, w: 'biru', l: 'B' }, { p: 25, w: 'hijau', l: 'C' }])),
    debat('Kiki dan Lani mengubah odds menang:kalah 2:3 menjadi peluang menang.', ['Kiki: "Peluangnya 2/3."', 'Lani: "Peluangnya 2/5."'], 1, 'Peluang = 2/(2 + 3).', kantong([{ n: 2, w: 'hijau', l: 'menang' }, { n: 3, w: 'merah', l: 'kalah' }])),
    debat('Made dan Nia menghitung P(bukan hijau) bila P(hijau) = 1/4.', ['Made: "1/4, sama saja."', 'Nia: "1 - 1/4 = 3/4."'], 1, 'Peluang komplemen = 1 - P(A).'),
    debat('Oka dan Putri menilai hasil 12 dari 60 lemparan dadu untuk mata 6.', ['Oka: "12/60 = 1/5 tidak sama dengan 1/6, jadi dadunya pasti curang."', 'Putri: "Selisih kecil pada percobaan terbatas itu wajar."'], 1, 'Frekuensi relatif baru mendekati peluang teoretis bila percobaan sangat banyak.'),
  ],
  bank: [
    isi('Himpunan semua hasil yang mungkin dari suatu percobaan disebut ruang ... ', ['sampel'], 'Ruang sampel.'),
    isi('Komplemen kejadian A memenuhi P(A) + P(A\') = ... ', '1', 'Jumlahnya 1.'),
    isi('Satu dadu dilempar. Berapa n(S)?', '6', 'Enam mata dadu.', dadu([])),
    isi('Satu dadu dilempar. Peluang mata kurang dari 3? (pecahan paling sederhana)', '1/3', '2/6 = 1/3.', dadu([1, 2])),
    isi('Satu dadu dilempar. Peluang mata BUKAN kurang dari 3 (komplemen)? (pecahan paling sederhana)', '2/3', '1 - 1/3 = 2/3.', dadu([3, 4, 5, 6])),
    isi('Kotak berisi 3 merah, 4 biru, 2 hijau. Berapa n(S)?', '9', '3 + 4 + 2.', kantong([{ n: 3, w: 'merah', l: 'merah' }, { n: 4, w: 'biru', l: 'biru' }, { n: 2, w: 'hijau', l: 'hijau' }])),
    isi('Kotak berisi 3 merah, 4 biru, 2 hijau. Peluang terambil biru? (pecahan)', '4/9', '4 dari 9.', kantong([{ n: 3, w: 'merah', l: 'merah' }, { n: 4, w: 'biru', l: 'biru' }, { n: 2, w: 'hijau', l: 'hijau' }])),
    isi('Kotak berisi 3 merah, 4 biru, 2 hijau. Peluang terambil BUKAN biru? (pecahan)', '5/9', '1 - 4/9.'),
    isi('Kartu 1 sampai 12 (kelipatan 3 atau 4): kelipatan 3 ada 4, kelipatan 4 ada 3, keduanya ada 1. Berapa n(A)?', '6', '4 + 3 - 1.', kartuNomor(12, [3, 4, 6, 8, 9, 12])),
    isi('Kartu 1 sampai 12, kelipatan 3 atau 4. Peluangnya? (pecahan paling sederhana)', '1/2', '6/12.', kartuNomor(12, [3, 4, 6, 8, 9, 12])),
    isi('Kartu 1 sampai 15, kelipatan 3 atau 5. Berapa n(A)?', '7', '5 + 3 - 1.', kartuNomor(15, [3, 5, 6, 9, 10, 12, 15])),
    isi('Kartu 1 sampai 10, kelipatan 2 atau 5. Berapa n(A)?', '6', '5 + 2 - 1 (nomor 10 sekali).', kartuNomor(10, [2, 4, 5, 6, 8, 10])),
    isi('Kartu 1 sampai 10, kelipatan 2 atau 5. Peluangnya? (pecahan paling sederhana)', '3/5', '6/10.'),
    isi('Koin dilempar 20 kali dan gambar muncul 8 kali. Frekuensi relatif gambar? (pecahan paling sederhana)', '2/5', '8/20 = 2/5.'),
    isi('Dadu dilempar 30 kali dan mata 6 muncul 5 kali. Frekuensi relatif? (pecahan paling sederhana)', '1/6', '5/30 = 1/6.'),
    isi('Peluang A adalah 1/5. Dalam 100 percobaan, berapa kali A diharapkan muncul?', '20', '1/5 x 100.'),
    isi('Peluang A adalah 3/8. Dalam 200 percobaan, berapa kali A diharapkan muncul?', '75', '3/8 x 200.'),
    isi('Peluang A adalah 1/6 dan harapan A muncul 25 kali. Berapa banyak percobaan?', '150', '25 x 6.'),
    isi('Peluang A adalah 2/5 dan harapan A muncul 30 kali. Berapa banyak percobaan?', '75', '30 : 2/5 = 75.'),
    isi('Kotak 24 bola merah dan putih; peluang merah 3/4. Berapa bola merah?', '18', '3/4 x 24.', kantong([{ n: 18, w: 'merah', l: 'merah' }, { n: 6, w: 'abu', l: 'putih' }])),
    isi('Kotak 24 bola merah dan putih; peluang merah 3/4. Berapa bola putih?', '6', '24 - 18.'),
    isi('Kotak 20 bola biru dan kuning; peluang biru 1/4. Berapa bola kuning?', '15', '20 - 5.'),
    isi('Peluang menang 3/5. Tulis odds menang:kalah. (mis. 3:2)', ['3:2'], 'Menang 3, kalah 2.', kantong([{ n: 3, w: 'hijau', l: 'menang' }, { n: 2, w: 'merah', l: 'kalah' }])),
    isi('Odds menang:kalah 2:3. Peluang menang? (pecahan)', '2/5', '2/(2 + 3).'),
    isi('Peluang menang 4/7. Tulis odds menang:kalah.', ['4:3'], 'Kalah = 3/7.'),
    isi('Odds menang:kalah 7:1. Peluang menang? (pecahan)', '7/8', '7/(7 + 1).'),
    isi('Kode loker 00 sampai 99. Peluang kode habis dibagi 5? (pecahan paling sederhana)', '1/5', '20 kode dari 100.'),
    isi('Dadu dilempar. Berapa peluang mata lebih dari 6?', '0', 'Mustahil: peluang 0.'),
    isi('Dadu dilempar. Berapa peluang mata kurang dari 7?', '1', 'Pasti: peluang 1.'),
    isi('Peluang hujan besok 0,3. Berapa peluang tidak hujan? (koma)', ['0,7'], '1 - 0,3.'),
    isi('Peluang lulus 4/5. Berapa peluang tidak lulus? (pecahan)', '1/5', '1 - 4/5.'),
    pg('Rumus peluang klasik P(A) = n(A) : n(S) berlaku dengan benar bila ...', ['setiap hasil sama mungkinnya', 'ruang sampelnya selalu enam', 'A selalu satu anggota', 'percobaan dilakukan 100 kali'], 0, 'Equally likely.'),
    pg('Manakah pasangan komplemen pada satu dadu?', ['{1, 2, 3} dan {4, 5, 6}', '{1, 2} dan {2, 3}', '{1, 3, 5} dan {1, 2}', '{6} dan {5}'], 0, 'Gabungannya seluruh ruang sampel dan tidak beririsan.'),
    pg('Kejadian A = {5, 6} pada satu dadu. Komplemennya ...', ['{1, 2, 3, 4}', '{1, 2, 3}', '{4}', '{5, 6}'], 0, 'Semua hasil selain A.'),
    pg('Kartu 1 sampai 24, kelipatan 3 atau 4. Menjumlah 8 + 6 = 14 keliru karena ...', ['kartu 12 dan 24 terhitung dua kali', 'kartu 1 terlewat', 'kartu 24 tidak boleh dihitung', 'tidak keliru'], 0, 'Kurangi irisan: 14 - 2 = 12.', kartuNomor(24, [3, 4, 6, 8, 9, 12, 15, 16, 18, 20, 21, 24])),
    pg('Koin sudah muncul angka 4 kali berturut-turut. Peluang angka pada lemparan kelima ...', ['tetap 1/2', 'lebih kecil dari 1/2', 'lebih besar dari 1/2', 'pasti 1'], 0, 'Lemparan saling bebas.'),
    pg('Dadu sudah muncul genap 3 kali berturut-turut. Peluang ganjil pada lemparan keempat ...', ['tetap 1/2', 'lebih besar dari 1/2', 'lebih kecil dari 1/2', 'sama dengan 0'], 0, 'Hasil lama tidak memengaruhi.'),
    pg('Siswa menilai peluang paku payung jatuh "kepala" adalah 1/2 karena ada dua hasil. Kekeliruannya ...', ['hasilnya belum tentu sama mungkin', 'ruang sampelnya satu', 'peluang tidak boleh pecahan', 'tidak keliru'], 0, 'Paku payung tidak simetris.'),
    pg('Roda tiga bagian dengan ukuran tidak sama. Mengapa P(tiap bagian) = 1/3 tidak langsung benar?', ['bagian yang besar lebih mungkin dihasilkan', 'karena rodanya bulat', 'tiga tidak habis dibagi 1', 'karena ada angka'], 0, 'Tidak equally likely.', roda([{ p: 50, w: 'merah', l: 'A' }, { p: 30, w: 'biru', l: 'B' }, { p: 20, w: 'hijau', l: 'C' }])),
    pg('Frekuensi relatif dari BANYAK percobaan cenderung ...', ['mendekati peluang teoretis', 'menjauh dari peluang teoretis', 'selalu 0', 'selalu 1'], 0, 'Hukum bilangan besar.'),
    pg('Frekuensi relatif dari 8 percobaan sama persis dengan peluang teoretis. Pernyataan "pasti begitu" ...', ['salah; hanya cenderung mendekat bila percobaan banyak', 'benar', 'benar untuk koin', 'benar untuk dadu'], 0, 'Sedikit percobaan bisa menyimpang.'),
    pg('Rumus frekuensi relatif ...', ['banyak kemunculan : banyak percobaan', 'banyak percobaan : banyak kemunculan', 'n(A) : n(S) tanpa percobaan', 'banyak kemunculan x banyak percobaan'], 0, 'Dari hasil percobaan nyata.'),
    pg('Odds menang:kalah 4:3 berarti peluang menang ...', ['4/7', '4/3', '3/7', '3/4'], 0, '4/(4 + 3).'),
    pg('Peluang menang 2/9. Odds menang:kalah ...', ['2:7', '2:9', '7:2', '9:2'], 0, 'Kalah = 7/9.'),
    pg('Klaim "odds 5:2 berarti peluang 5/2". Penilaian ...', ['salah; peluang = 5/7', 'benar', 'benar bila menang', 'benar untuk dadu'], 0, 'Peluang tidak lebih dari 1.'),
    pg('Pasangan "kelipatan 2" dan "kelipatan 3" pada kartu 1 sampai 12 ...', ['beririsan (6 dan 12), tidak boleh dijumlah begitu saja', 'saling lepas', 'komplemen', 'sama persis'], 0, 'Irisan {6, 12}.'),
    pg('Peluang kejadian yang pasti terjadi ...', ['1', '0', '1/2', 'tak terhingga'], 0, 'Pasti: 1.'),
    gen('peluangAtau'),
    gen('peluangKomplemen'),
    gen('harapanFrek'),
    gen('cariPercobaan'),
    gen('oddsKePeluang'),
    gen('peluangKeOdds'),
    gen('banyakBola'),
    gen('kodeLoker'),
    gen('bandingFrek'),
  ],
}
