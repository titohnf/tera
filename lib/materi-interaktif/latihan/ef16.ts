import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { dadu, kantong, tabel, venn } from '../gambar'

/**
 * Bahan latihan EF-16 (Peluang kejadian majemuk: saling lepas, saling bebas,
 * "atau", "dan", tanpa pengembalian, tabel silang).
 *
 * Konsep yang diuji bank soal topik ini: saling lepas = tidak dapat terjadi
 * bersamaan (P(A dan B) = 0) sehingga P(A atau B) = P(A) + P(B); rumus umum
 * P(A atau B) = P(A) + P(B) - P(A dan B); saling bebas = kejadian pertama
 * tidak memengaruhi peluang kedua, P(A dan B) = P(A) x P(B) (hanya untuk
 * saling bebas); dua dadu, koin dan dadu, dua kotak berbeda saling bebas;
 * pengambilan tanpa pengembalian TIDAK saling bebas (peluang kedua berubah);
 * tabel silang: peluang gabungan dibaca dari sel : total, sel harapan bila
 * bebas = baris x kolom : total; mencari nilai tak diketahui (banyak bola,
 * sel x, irisan, total kotak). Salah paham: saling bebas berarti saling
 * lepas, P(A dan B) = 0 untuk saling bebas, peluang dua koin gambar = 1/2,
 * acak berarti bebas, kedua rumus berlaku untuk semua pasangan.
 *
 * Jawaban pecahan diketik dengan garis miring.
 * `GEN.lepasDadu`, `GEN.atauUmum`, `GEN.bebasDan`, `GEN.tanpaKembali`,
 * `GEN.denganKembali`, `GEN.selTabel`, `GEN.selHarapan`, `GEN.totalKotak`,
 * `GEN.irisanDicari`.
 */
const JS = String.raw`
function pcS(n,d){var a=n,b=d;while(b){var t=a%b;a=b;b=t}n/=a;d/=a;return d===1?String(n):n+'/'+d}
function gcdE(a,b){return b?gcdE(b,a%b):a}
GEN.lepasDadu=function(){
  var s=[1,2,3,4,5,6],i,a=[],b=[],k;
  for(i=s.length-1;i>0;i--){var j=rnd(0,i),t=s[i];s[i]=s[j];s[j]=t}
  var na=rnd(1,3),nb=rnd(1,6-na);
  a=s.slice(0,na).sort(function(x,y){return x-y});b=s.slice(na,na+nb).sort(function(x,y){return x-y});
  return {t:'isi',q:'Satu dadu dilempar. A = mata {'+a.join(', ')+'} dan B = mata {'+b.join(', ')+'}. A dan B saling lepas. Berapa peluang A ATAU B? (pecahan paling sederhana)',a:[pcS(na+nb,6)],e:'Tidak ada mata yang sama, jadi P(A atau B) = '+na+'/6 + '+nb+'/6 = '+(na+nb)+'/6'+(pcS(na+nb,6)!==(na+nb)+'/6'?' = '+pcS(na+nb,6):'')+'.',g:{k:'venn',a:a,b:b,sorot:'gabungan'}};
};
GEN.atauUmum=function(){
  var N=[20,24,30,40,50,60][rnd(0,5)],nA=rnd(5,Math.floor(N/2)),nB=rnd(5,Math.floor(N/2)),nI=rnd(1,Math.min(nA,nB)-1),u=nA+nB-nI;
  return {t:'isi',q:'Dari '+N+' siswa, '+nA+' siswa suka bola (A), '+nB+' siswa suka renang (B), dan '+nI+' siswa suka keduanya. Seorang siswa dipilih acak. Berapa peluang ia suka bola ATAU renang? (pecahan paling sederhana)',a:[pcS(u,N)],e:'n(A atau B) = '+nA+' + '+nB+' - '+nI+' = '+u+'. Peluang = '+u+'/'+N+(pcS(u,N)!==u+'/'+N?' = '+pcS(u,N):'')+'.'};
};
GEN.bebasDan=function(){
  var P=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[1,6]],p=P[rnd(0,8)],q=P[rnd(0,8)];
  return {t:'isi',q:'A dan B saling bebas dengan P(A) = '+p[0]+'/'+p[1]+' dan P(B) = '+q[0]+'/'+q[1]+'. Berapa P(A dan B)? (pecahan paling sederhana)',a:[pcS(p[0]*q[0],p[1]*q[1])],e:'Saling bebas: P(A dan B) = '+p[0]+'/'+p[1]+' x '+q[0]+'/'+q[1]+' = '+(p[0]*q[0])+'/'+(p[1]*q[1])+(pcS(p[0]*q[0],p[1]*q[1])!==(p[0]*q[0])+'/'+(p[1]*q[1])?' = '+pcS(p[0]*q[0],p[1]*q[1]):'')+'.'};
};
GEN.tanpaKembali=function(){
  var m=rnd(3,8),b=rnd(2,6),T=m+b,w=rnd(0,1),n1=w?b:m,n2=w?m:b,nm=w?'biru':'merah';
  return {t:'isi',q:'Kotak berisi '+m+' kelereng merah dan '+b+' biru. Dua kelereng diambil berurutan TANPA pengembalian. Berapa peluang keduanya '+nm+'? (pecahan paling sederhana)',a:[pcS(n1*(n1-1),T*(T-1))],e:'Pertama: '+n1+'/'+T+'. Kedua (tersisa '+(T-1)+', '+(n1-1)+' '+nm+'): '+(n1-1)+'/'+(T-1)+'. Hasil kali = '+(n1*(n1-1))+'/'+(T*(T-1))+(pcS(n1*(n1-1),T*(T-1))!==(n1*(n1-1))+'/'+(T*(T-1))?' = '+pcS(n1*(n1-1),T*(T-1)):'')+'.',g:{k:'kantong',isi:[{n:m,w:'merah',l:'merah'},{n:b,w:'biru',l:'biru'}]}};
};
GEN.denganKembali=function(){
  var m=rnd(2,8),b=rnd(2,6),T=m+b,w=rnd(0,1),n1=w?b:m,nm=w?'biru':'merah';
  return {t:'isi',q:'Kotak berisi '+m+' kelereng merah dan '+b+' biru. Dua kelereng diambil berurutan DENGAN pengembalian. Berapa peluang keduanya '+nm+'? (pecahan paling sederhana)',a:[pcS(n1*n1,T*T)],e:'Dikembalikan, jadi saling bebas: '+n1+'/'+T+' x '+n1+'/'+T+' = '+(n1*n1)+'/'+(T*T)+(pcS(n1*n1,T*T)!==(n1*n1)+'/'+(T*T)?' = '+pcS(n1*n1,T*T):'')+'.',g:{k:'kantong',isi:[{n:m,w:'merah',l:'merah'},{n:b,w:'biru',l:'biru'}]}};
};
GEN.selTabel=function(){
  var a=rnd(8,40),b=rnd(5,30),c=rnd(6,30),d=rnd(8,40),N=a+b+c+d;
  return {t:'isi',q:'Survei '+N+' orang: Pria dan Wanita dengan Suka atau Tidak suka. Pria suka = '+a+', pria tidak suka = '+b+', wanita suka = '+c+', wanita tidak suka = '+d+'. Berapa peluang seorang yang dipilih acak adalah wanita DAN suka? (pecahan paling sederhana)',a:[pcS(c,N)],e:'Sel wanita dan suka = '+c+'. Peluang = '+c+'/'+N+(pcS(c,N)!==c+'/'+N?' = '+pcS(c,N):'')+'.',g:{k:'tabel',baris:[['','Suka','Tidak','Total'],['Pria',String(a),String(b),String(a+b)],['Wanita',String(c),String(d),String(c+d)],['Total',String(a+c),String(b+d),String(N)]]}};
};
GEN.selHarapan=function(){
  var N=[100,200,300,400][rnd(0,3)],x=rnd(2,8),y=rnd(2,8),r=N/10*x,c=N/10*y,s=x*y*N/100;
  return {t:'isi',q:'Tabel '+N+' orang: jumlah baris pertama '+r+' dan jumlah kolom pertama '+c+'. Jika kedua kejadian saling bebas, berapa nilai yang diharapkan pada sel baris pertama dan kolom pertama?',a:[String(s)],e:'Sel harapan = baris x kolom : total = '+r+' x '+c+' : '+N+' = '+s+'.',g:{k:'tabel',baris:[['','Kol 1','Kol 2','Total'],['Baris 1','?','',String(r)],['Baris 2','','',String(N-r)],['Total',String(c),String(N-c),String(N)]]}};
};
GEN.totalKotak=function(){
  var a=rnd(1,4),b=rnd(a+1,7),c=rnd(1,5),t=rnd(c+1,12);
  return {t:'isi',q:'Kotak I berisi '+b+' bola dengan '+a+' merah. Kotak II berisi t bola dengan '+c+' kuning. Satu bola diambil dari tiap kotak (saling bebas). Peluang merah dari I dan kuning dari II adalah '+pcS(a*c,b*t)+'. Berapa t?',a:[String(t)],e:'P = '+a+'/'+b+' x '+c+'/t = '+pcS(a*c,b*t)+'. Maka '+c+'/t = '+pcS(a*c,b*t)+' : '+a+'/'+b+' = '+c+'/'+t+', jadi t = '+t+'.'};
};
GEN.irisanDicari=function(){
  var N=[40,50,60,80][rnd(0,3)],nA=rnd(8,20),nB=rnd(8,20),nI=rnd(1,Math.min(nA,nB)-2),u=nA+nB-nI;
  return {t:'isi',q:'Dari '+N+' kartu bernomor, kejadian A memuat '+nA+' kartu dan B memuat '+nB+' kartu. Diketahui P(A atau B) = '+pcS(u,N)+'. Berapa kartu yang termasuk A dan B sekaligus?',a:[String(nI)],e:'n(A atau B) = '+pcS(u,N)+' x '+N+' = '+u+'. Irisan = '+nA+' + '+nB+' - '+u+' = '+nI+'.'};
};
`

export const DATA_EF16: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Dua kejadian saling lepas bila tidak dapat terjadi bersamaan.', true, 'Mata 1 dan mata 2 pada satu dadu.', venn([1], [2])),
    bs('Jika A dan B saling lepas, maka P(A dan B) = 0.', true, 'Tidak ada hasil bersama.'),
    bs('Untuk A dan B saling lepas, P(A atau B) = P(A) + P(B).', true, '1/6 + 1/6 = 1/3.', dadu([1, 2])),
    bs('Kejadian "mata genap" dan "mata lebih dari 4" pada satu dadu saling lepas.', false, 'Mata 6 termasuk keduanya.', venn([2, 4, 6], [5, 6])),
    bs('Rumus umum: P(A atau B) = P(A) + P(B) - P(A dan B).', true, 'Berlaku untuk semua pasangan kejadian.'),
    bs('P(A) + P(B) tanpa pengurangan benar untuk semua pasangan kejadian.', false, 'Hanya bila saling lepas.'),
    bs('Dua kejadian saling bebas bila terjadinya yang pertama tidak memengaruhi peluang yang kedua.', true, 'Misalnya koin dan dadu.'),
    bs('Untuk A dan B saling bebas, P(A dan B) = P(A) x P(B).', true, '1/2 x 1/2 = 1/4.'),
    bs('Rumus P(A dan B) = P(A) x P(B) berlaku untuk semua pasangan kejadian.', false, 'Hanya untuk saling bebas.'),
    bs('Pada dua dadu, dadu pertama mata 6 dan dadu kedua mata 6 saling bebas.', true, 'Peluang keduanya 1/36.'),
    bs('Hasil dua dadu yang saling bebas pasti tidak bisa terjadi bersamaan.', false, 'Saling bebas berbeda dari saling lepas.'),
    bs('Koin dan dadu yang dilempar bersama saling bebas.', true, 'Hasil koin tidak memengaruhi dadu.'),
    bs('Peluang dua koin sama-sama gambar adalah 1/2 karena satu koin 1/2.', false, 'Dikalikan: 1/2 x 1/2 = 1/4.'),
    bs('Pengambilan dua kelereng tanpa pengembalian saling bebas.', false, 'Peluang kedua berubah mengikuti hasil pertama.', kantong([{ n: 5, w: 'merah', l: 'merah' }, { n: 3, w: 'biru', l: 'biru' }])),
    bs('Pengambilan dua kelereng dengan pengembalian saling bebas.', true, 'Isi kotak kembali semula.'),
    bs('Jika P(A) > 0 dan P(B) > 0, A dan B tidak mungkin sekaligus saling lepas dan saling bebas.', true, 'Saling lepas memberi 0, saling bebas memberi hasil kali positif.'),
    bs('Pada tabel silang, peluang "baris dan kolom" dibaca dari sel gabungan dibagi total.', true, 'Sel 24 dari 100 memberi 6/25.', tabel([['', 'Ya', 'Tidak', 'Total'], ['Pria', 24, 16, 40], ['Wanita', 36, 24, 60], ['Total', 60, 40, 100]])),
    bs('Bila baris dan kolom saling bebas, sel yang diharapkan = baris x kolom : total.', true, '40 x 60 : 100 = 24.'),
    bs('Saling bebas berarti sel tabel sama dengan nilai harapannya.', true, 'Sel 24 sama dengan harapan 24.'),
    bs('Kejadian "kartu As" dan "kartu King" dari satu set kartu remi saling lepas.', true, 'Satu kartu tidak mungkin keduanya.'),
    bs('Kartu "As" dan "kartu merah" saling lepas.', false, 'As hati dan as wajik berwarna merah.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung P(genap atau lebih dari 4) pada satu dadu.', ['Dedi: "3/6 + 2/6 = 5/6."', 'Eka: "Mata 6 terhitung dua kali: 3/6 + 2/6 - 1/6 = 4/6."'], 1, 'Kejadian itu tidak saling lepas.', venn([2, 4, 6], [5, 6], { sorot: 'gabungan' })),
    debat('Gita dan Hadi menghitung peluang dua koin sama-sama gambar.', ['Gita: "1/2, karena peluang gambar 1/2."', 'Hadi: "1/2 x 1/2 = 1/4."'], 1, 'Peluang "dan" pada kejadian bebas dikalikan.'),
    debat('Ira dan Joni mengambil dua kelereng dari 7 merah dan 3 biru tanpa pengembalian.', ['Ira: "P(kedua merah) tetap 7/10."', 'Joni: "Kedua menjadi 6/9, karena sudah ada yang terambil."'], 1, 'Tanpa pengembalian, isi kotak berubah.', kantong([{ n: 7, w: 'merah', l: 'merah' }, { n: 3, w: 'biru', l: 'biru' }])),
    debat('Kiki dan Lani membahas dua dadu bermata 6.', ['Kiki: "Saling bebas, jadi tidak mungkin terjadi bersamaan."', 'Lani: "Saling bebas, tetapi tetap bisa terjadi bersamaan: 1/36."'], 1, 'Saling bebas tidak sama dengan saling lepas.'),
    debat('Made dan Nia menilai A dan B yang saling lepas dengan P(A) = 0,3 dan P(B) = 0,4.', ['Made: "P(A dan B) = 0,12."', 'Nia: "P(A dan B) = 0, karena tidak bisa bersamaan."'], 1, 'Perkalian hanya untuk saling bebas.'),
    debat('Oka dan Putri menilai tabel: sel Pria-Sepeda 30, harapan 18.', ['Oka: "30 berbeda dari 18, jadi tidak saling bebas."', 'Putri: "Pasti saling bebas, karena tabelnya lengkap."'], 0, 'Sel tidak sama dengan harapan.', tabel([['', 'Sepeda', 'Motor', 'Total'], ['Pria', 30, 10, 40], ['Wanita', 15, 45, 60], ['Total', 45, 55, 100]])),
  ],
  bank: [
    isi('Dua kejadian yang tidak dapat terjadi bersamaan disebut saling ...', ['lepas'], 'Saling lepas.'),
    isi('Dua kejadian yang tidak saling memengaruhi disebut saling ...', ['bebas'], 'Saling bebas.'),
    isi('Satu dadu: A = mata 1 atau 2 ({1, 2}), B = mata 5 atau 6 ({5, 6}), saling lepas. P(A atau B)? (pecahan paling sederhana)', '2/3', '2/6 + 2/6 = 4/6.', venn([1, 2], [5, 6], { sorot: 'gabungan' })),
    isi('Satu dadu: A = {1, 3, 5} dan B = {3, 6}. Berapa P(A dan B)? (pecahan)', '1/6', 'Irisannya {3}.', venn([1, 3, 5], [3, 6], { sorot: 'irisan' })),
    isi('Satu dadu: A = {1, 3, 5} dan B = {3, 6}. Berapa P(A atau B)? (pecahan paling sederhana)', '2/3', '3/6 + 2/6 - 1/6 = 4/6.', venn([1, 3, 5], [3, 6], { sorot: 'gabungan' })),
    isi('P(A) = 0,4 dan P(B) = 0,3 dengan P(A dan B) = 0,1. Berapa P(A atau B)? (koma)', ['0,6'], '0,4 + 0,3 - 0,1.'),
    isi('P(A) = 1/2 dan P(B) = 1/3 saling bebas. P(A dan B)? (pecahan)', '1/6', '1/2 x 1/3.'),
    isi('Koin dan dadu bersama. Peluang angka dan mata 5? (pecahan)', '1/12', '1/2 x 1/6.'),
    isi('Koin dilempar tiga kali. Peluang ketiganya angka? (pecahan)', '1/8', '1/2 x 1/2 x 1/2.'),
    isi('Dua dadu. Peluang dadu pertama genap dan dadu kedua mata 1? (pecahan)', '1/12', '1/2 x 1/6.'),
    isi('Kotak I: 2 merah dari 5 bola. Kotak II: 3 kuning dari 4 bola. Peluang merah dan kuning? (pecahan paling sederhana)', '3/10', '2/5 x 3/4 = 6/20.'),
    isi('Kotak 6 bola merah dan 4 biru, dua bola tanpa pengembalian. P(pertama merah)? (pecahan paling sederhana)', '3/5', '6/10.', kantong([{ n: 6, w: 'merah', l: 'merah' }, { n: 4, w: 'biru', l: 'biru' }])),
    isi('Kotak 6 bola merah dan 4 biru. Setelah satu merah diambil, P(kedua merah)? (pecahan)', '5/9', 'Tersisa 5 merah dari 9.'),
    isi('Kotak 6 bola merah dan 4 biru, tanpa pengembalian. P(keduanya merah)? (pecahan paling sederhana)', '1/3', '6/10 x 5/9 = 30/90.'),
    isi('Kotak 6 bola merah dan 4 biru, dengan pengembalian. P(keduanya merah)? (pecahan paling sederhana)', '9/25', '3/5 x 3/5.'),
    isi('Tabel 100 orang, sel Pria dan Ya = 35. Peluang pria dan ya? (pecahan paling sederhana)', '7/20', '35/100.', tabel([['', 'Ya', 'Tidak', 'Total'], ['Pria', 35, 15, 50], ['Wanita', 25, 25, 50], ['Total', 60, 40, 100]])),
    isi('Tabel 100 orang, baris Pria 50, kolom Ya 60. Sel harapan bila bebas?', '30', '50 x 60 : 100.'),
    isi('Tabel 100 orang: sel Pria-Ya sebenarnya 35, harapan 30. Apakah saling bebas? (ya/tidak)', ['tidak'], '35 berbeda dari 30.'),
    isi('Tabel 200 orang, baris 100, kolom 120. Jika bebas, sel gabungan?', '60', '100 x 120 : 200.'),
    isi('Tabel 150 orang, merokok 30 dan sakit 50, saling bebas. Sel merokok dan sakit?', '10', '30 x 50 : 150.'),
    isi('Kotak I: 5 merah dari 10; kotak II: 4 kuning dari 10. Peluang merah dan kuning? (pecahan paling sederhana)', '1/5', '1/2 x 2/5.'),
    isi('Kotak I: 5 merah dan sisanya biru, total 10; P(merah I dan kuning II) = 1/5 dengan kuning II = 4/10. Berapa bola biru di I?', '5', 'P(merah I) = 1/2.'),
    isi('Kartu 1 sampai 40: A 10 kartu, B 8 kartu, P(A atau B) = 2/5. Berapa kartu A dan B sekaligus?', '2', '16 = 10 + 8 - irisan.'),
    pg('Rumus untuk A dan B saling lepas ...', ['P(A atau B) = P(A) + P(B)', 'P(A atau B) = P(A) x P(B)', 'P(A dan B) = P(A) + P(B)', 'P(A atau B) = 1'], 0, 'Dijumlahkan.'),
    pg('Rumus untuk A dan B saling bebas ...', ['P(A dan B) = P(A) x P(B)', 'P(A dan B) = P(A) + P(B)', 'P(A dan B) = 0', 'P(A atau B) = P(A) x P(B)'], 0, 'Dikalikan.'),
    pg('Pasangan yang saling lepas pada satu dadu ...', ['mata 1 dan mata 2', 'genap dan lebih dari 4', 'lebih dari 3 dan genap', 'ganjil dan kelipatan 3'], 0, 'Tidak ada mata yang sama.'),
    pg('Pasangan yang TIDAK saling lepas pada satu dadu ...', ['lebih dari 3 dan genap', 'mata 1 dan mata 2', 'mata 2 dan mata 5', 'mata 3 dan mata 4'], 0, 'Mata 4 dan 6 termasuk keduanya.'),
    pg('Koin dan dadu dilempar bersama. Kejadian angka dan genap ...', ['saling bebas', 'saling lepas', 'tidak mungkin terjadi', 'bergantung'], 0, 'Tidak saling memengaruhi.'),
    pg('Pengambilan dua kartu remi tanpa pengembalian ...', ['tidak saling bebas', 'saling bebas', 'saling lepas', 'selalu peluang 1'], 0, 'Komposisi berubah.'),
    pg('Pernyataan yang benar tentang saling lepas dan saling bebas ...', ['Jika P(A), P(B) > 0, keduanya tidak mungkin sekaligus benar', 'Saling bebas selalu saling lepas', 'Saling lepas selalu saling bebas', 'Keduanya sama'], 0, 'Lepas memberi 0, bebas memberi hasil kali positif.'),
    pg('Siswa menghitung P(genap atau lebih dari 4) = 3/6 + 2/6 = 5/6. Kekeliruannya ...', ['mata 6 terhitung dua kali', 'mata 1 terlewat', 'tidak keliru', 'harus dikalikan'], 0, 'Seharusnya 4/6.'),
    pg('Siswa menyatakan P(dua koin gambar) = 1/2. Kekeliruannya ...', ['seharusnya dikalikan: 1/4', 'seharusnya dijumlahkan', 'tidak keliru', 'seharusnya 1'], 0, '1/2 x 1/2.'),
    pg('Siswa: "P(A dan B) = 0 karena A dan B saling bebas". Penilaian ...', ['salah; itu untuk saling lepas', 'benar', 'benar untuk dadu', 'benar untuk koin'], 0, 'Bebas: hasil kali.'),
    pg('Pada tabel silang, bila sel sama dengan baris x kolom : total, kedua kejadian ...', ['saling bebas', 'saling lepas', 'tidak mungkin', 'bergantung'], 0, 'Itulah uji saling bebas.'),
    pg('Pada pengambilan dengan pengembalian, peluang pengambilan kedua ...', ['tidak berubah', 'berubah', 'selalu 0', 'selalu 1'], 0, 'Isi kotak kembali.'),
    gen('lepasDadu'),
    gen('atauUmum'),
    gen('bebasDan'),
    gen('tanpaKembali'),
    gen('denganKembali'),
    gen('selTabel'),
    gen('selHarapan'),
    gen('totalKotak'),
    gen('irisanDicari'),
  ],
}
