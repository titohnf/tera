import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { daerah } from '../gambar'

/**
 * Bahan latihan EF-07 (Aljabar: sistem persamaan dan pertidaksamaan linear,
 * paling banyak tiga variabel).
 *
 * Konsep yang diuji bank soal topik ini: SPLDV = dua persamaan, dua variabel,
 * dipenuhi sekaligus; eliminasi (koefisien sama tanda DIKURANGKAN, berlawanan
 * tanda DIJUMLAHKAN, setelah menyamakan koefisien), substitusi; titik potong
 * garis = penyelesaian; banyak penyelesaian lewat rasio a1/a2, b1/b2, c1/c2
 * (a dan b tidak sebanding: tepat satu tanpa memeriksa c; a dan b sebanding
 * tetapi c tidak: sejajar, tidak ada; semua sebanding: berimpit, tak hingga);
 * SPLTV dikurangi bertahap menjadi SPLDV, kontradiksi 0 = 5 berarti tidak
 * ada, identitas 0 = 0 tidak berarti tidak ada; pertidaksamaan satu variabel
 * (kali atau bagi bilangan negatif membalik tanda); pertidaksamaan dua
 * variabel berupa daerah, titik uji (0, 0) menentukan sisi yang diarsir;
 * sistem pertidaksamaan = irisan daerah dan bisa kosong; menambah
 * pertidaksamaan tidak memperbesar daerah. Salah paham: menjumlahkan padahal
 * sama tanda, tidak membalik tanda, sejajar berarti tak hingga, 0 = 0 berarti
 * tidak ada, mengarsir sisi yang salah.
 *
 * Jawaban diketik sebagai angka. `GEN.eliminasiSpldv`, `GEN.nilaiK`,
 * `GEN.pertidaksamaan`, `GEN.titikMemenuhi`, `GEN.banyakPenyelesaian`,
 * `GEN.nilaiSpltv`.
 */
const JS = String.raw`
function pEq(a,b,c){return (a===1?'':a)+'x '+(b<0?'- ':'+ ')+(Math.abs(b)===1?'':Math.abs(b))+'y = '+c}
GEN.eliminasiSpldv=function(){
  var x=rnd(1,6),y=rnd(1,6),b=rnd(1,4),a1=rnd(1,4),sama=rnd(0,1),a2=a1+rnd(1,3);
  var b2=sama?b:-b,c1=a1*x+b*y,c2=a2*x+b2*y,cari=rnd(0,1);
  var jenis=sama?'sama tanda, kurangkan':'berlawanan tanda, jumlahkan';
  return {t:'isi',q:'Selesaikan '+pEq(a1,b,c1)+' dan '+pEq(a2,b2,c2)+' dengan eliminasi. Berapa nilai '+(cari?'y':'x')+'?',a:[String(cari?y:x)],e:'Koefisien y: '+b+' dan '+b2+' ('+jenis+'). Hasilnya x = '+x+' dan y = '+y+'.',g:{k:'daerah',r:6,garis:[{a:a1,b:b,c:c1,op:'=',w:'biru'},{a:a2,b:b2,c:c2,op:'=',w:'merah'}],titik:[{x:x,y:y,l:'('+x+', '+y+')',w:'hijau'}]}};
};
GEN.nilaiK=function(){
  var m=rnd(2,4),a=rnd(1,3),b=rnd(1,3),k=rnd(2,6);
  return {t:'isi',q:'Rancang k agar sistem '+pEq(m*a,m*b,m*k)+' dan '+pEq(a,b,'k')+' memiliki TAK HINGGA penyelesaian (garis berimpit). Berapa k?',a:[String(k)],e:'Persamaan kedua dikali '+m+' harus sama dengan persamaan pertama: '+m+'k = '+(m*k)+', maka k = '+k+'. Bila k lain, garisnya sejajar.'};
};
GEN.pertidaksamaan=function(){
  var p=[-5,-4,-3,-2,2,3,4,5][rnd(0,7)],v=rnd(-6,6),op=['>','<','>=','<='][rnd(0,3)],bal={'>':'<','<':'>','>=':'<=','<=':'>='},hasil=p<0?bal[op]:op,ops=op.replace('>=','>=').replace('<=','<=');
  var q=p+'x '+op+' '+(p*v),benar='x '+hasil+' '+v,lain=['x '+op+' '+v,'x '+hasil+' '+(-v),'x '+op+' '+(-v)];
  var o=[benar];lain.forEach(function(s){if(o.indexOf(s)<0)o.push(s)});
  var t=0;while(o.length<4){var s2='x '+hasil+' '+(v+(++t));if(o.indexOf(s2)<0)o.push(s2)}
  return {t:'pg',q:'Selesaikan pertidaksamaan '+q+'. Manakah himpunan penyelesaian yang benar?',o:o,a:0,e:'Bagi kedua ruas dengan '+p+(p<0?' (negatif), jadi tanda dibalik':' (positif), tanda tetap')+': '+benar+'.'};
};
GEN.titikMemenuhi=function(){
  var a=rnd(1,3),b=rnd(1,3),c=rnd(6,12),ok=[],no=[],x,y;
  for(x=0;x<=9;x++)for(y=0;y<=9;y++){if(a*x+b*y<=c-1)ok.push([x,y]);else if(a*x+b*y>=c+2)no.push([x,y])}
  var g=ok[rnd(0,ok.length-1)],n1=no[rnd(0,no.length-1)],n2=no[rnd(0,no.length-1)];
  while(n2[0]===n1[0]&&n2[1]===n1[1])n2=no[rnd(0,no.length-1)];
  var f=function(p){return '('+p[0]+', '+p[1]+')'};
  return {t:'pg',q:'Manakah titik yang MEMENUHI pertidaksamaan '+(a===1?'':a)+'x + '+(b===1?'':b)+'y <= '+c+'?',o:[f(g),f(n1),f(n2)],a:0,e:'Substitusikan: '+a+'('+g[0]+') + '+b+'('+g[1]+') = '+(a*g[0]+b*g[1])+', tidak lebih dari '+c+'. Titik lain menghasilkan nilai lebih besar dari '+c+'.',g:{k:'daerah',r:6,garis:[{a:a,b:b,c:c,op:'<=',w:'biru'}]}};
};
GEN.banyakPenyelesaian=function(){
  var a=rnd(1,4),b=rnd(1,4),c=rnd(2,9),j=rnd(0,2),m=rnd(2,3),a2,b2,c2;
  if(j===0){a2=a+rnd(1,2);b2=b;c2=c+rnd(0,3)}
  else if(j===1){a2=m*a;b2=m*b;c2=m*c+rnd(1,3)}
  else{a2=m*a;b2=m*b;c2=m*c}
  var jw=['tepat satu penyelesaian','tidak ada penyelesaian','tak hingga penyelesaian'][j],kata=['rasio koefisien x dan y tidak sama','koefisien sebanding tetapi konstanta tidak','semua koefisien dan konstanta sebanding'][j];
  return {t:'pg',q:'Sistem '+pEq(a,b,c)+' dan '+pEq(a2,b2,c2)+' memiliki ...',o:['tepat satu penyelesaian','tidak ada penyelesaian','tak hingga penyelesaian'],a:j,e:'Bandingkan rasio: '+pcrT(a,a2)+', '+pcrT(b,b2)+', '+pcrT(c,c2)+' ('+kata+'), jadi '+jw+'.',g:{k:'daerah',r:12,garis:[{a:a,b:b,c:c,op:'=',w:'biru'},{a:a2,b:b2,c:c2,op:'=',w:'merah'}]}};
};
GEN.nilaiSpltv=function(){
  var x=rnd(1,4),y=rnd(1,4),z=rnd(1,4),s1=x+y+z,s2=x-y+z,s3=x+y-z,cari=rnd(0,2);
  return {t:'isi',q:'SPLTV: x + y + z = '+s1+', x - y + z = '+s2+', x + y - z = '+s3+'. Berapa nilai '+['x','y','z'][cari]+'?',a:[String([x,y,z][cari])],e:'(1) - (2): 2y = '+(s1-s2)+', y = '+y+'. (1) + (3): 2x + 2y = '+(s1+s3)+', x = '+x+'. Lalu z = '+s1+' - '+x+' - '+y+' = '+z+'.'};
};
function pcrT(a,b){var g=gcdQ(Math.abs(a),Math.abs(b));return g?(a/g)+'/'+(b/g):a+'/'+b}
`

export const DATA_EF07: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('SPLDV terdiri dari dua persamaan linear dua variabel yang harus dipenuhi sekaligus.', true, 'Penyelesaiannya pasangan (x, y) yang memenuhi keduanya.'),
    bs('Penyelesaian SPLDV adalah titik potong kedua garis.', true, 'Misalnya x + y = 7 dan x - y = 1 berpotongan di (4, 3).', daerah(6, { garis: [{ a: 1, b: 1, c: 7, op: '=', w: 'biru' }, { a: 1, b: -1, c: 1, op: '=', w: 'merah' }], titik: [{ x: 4, y: 3, l: '(4, 3)', w: 'hijau' }] })),
    bs('Pada eliminasi, koefisien yang sama tanda dikurangkan.', true, '(2x + y) - (x + y) menghilangkan y.'),
    bs('Pada eliminasi, koefisien yang berlawanan tanda dijumlahkan.', true, '+y dan -y saling meniadakan.'),
    bs('Koefisien yang sama tanda boleh langsung dijumlahkan untuk menghilangkan variabel.', false, 'Menjumlahkan +3y dan +3y menghasilkan 6y, bukan 0.'),
    bs('Metode substitusi menyatakan satu variabel dengan variabel lain lalu memasukkannya ke persamaan lain.', true, 'Misalnya x = 2y pada x + 2y = 8.'),
    bs('Dua garis dengan gradien sama tetapi titik potong y berbeda adalah sejajar dan sistemnya tidak punya penyelesaian.', true, 'Tidak pernah berpotongan.', daerah(6, { garis: [{ a: 3, b: 2, c: 8, op: '=', w: 'biru' }, { a: 6, b: 4, c: 10, op: '=', w: 'merah' }] })),
    bs('Dua garis yang berimpit memiliki tak hingga penyelesaian.', true, 'Setiap titik pada garis memenuhi kedua persamaan.'),
    bs('Garis sejajar dan garis berimpit sama-sama tidak punya penyelesaian.', false, 'Berimpit: tak hingga penyelesaian.'),
    bs('Jika a1/a2 tidak sama dengan b1/b2, SPLDV pasti punya tepat satu penyelesaian, tanpa memeriksa c.', true, 'Gradien berbeda pasti berpotongan.'),
    bs('Jika a1/a2 sama dengan b1/b2, sistem pasti tidak punya penyelesaian.', false, 'Bisa berimpit (tak hingga) bila c1/c2 juga sama.'),
    bs('Pertidaksamaan linear dua variabel memiliki penyelesaian berupa daerah pada bidang koordinat.', true, 'Banyak titik memenuhi.'),
    bs('Titik uji digunakan untuk menentukan sisi garis yang menjadi daerah penyelesaian.', true, 'Biasanya (0, 0).', daerah(6, { garis: [{ a: 1, b: 1, c: 6, op: '<=', w: 'biru' }], titik: [{ x: 0, y: 0, l: 'uji', w: 'hijau' }] })),
    bs('Mengalikan atau membagi kedua ruas dengan bilangan negatif membalik tanda pertidaksamaan.', true, '-3x > 12 menjadi x < -4.'),
    bs('Mengalikan kedua ruas dengan bilangan positif membalik tanda pertidaksamaan.', false, 'Tanda tetap.'),
    bs('Penyelesaian -4x < 20 adalah x < -5.', false, 'Dibagi -4 tanda dibalik: x > -5.'),
    bs('Penyelesaian 3x - 5 > 10 adalah x > 5.', true, '3x > 15.'),
    bs('Daerah penyelesaian sistem pertidaksamaan adalah irisan daerah masing-masing.', true, 'Titik harus memenuhi semuanya.'),
    bs('Sistem pertidaksamaan x <= 3 dan x >= 5 memiliki daerah penyelesaian yang kosong.', true, 'Tidak ada titik di kedua daerah.', daerah(6, { garis: [{ a: 1, b: 0, c: 3, op: '<=', w: 'biru' }, { a: 1, b: 0, c: 5, op: '>=', w: 'merah' }] })),
    bs('Menambahkan satu pertidaksamaan ke sistem dapat memperbesar daerah penyelesaian.', false, 'Daerah tetap atau mengecil.'),
    bs('SPLTV umumnya membutuhkan minimal tiga persamaan untuk penyelesaian tunggal.', true, 'Tiga variabel, tiga persamaan independen.'),
    bs('Pernyataan 0 = 5 saat mengeliminasi menunjukkan sistem tidak punya penyelesaian.', true, 'Kontradiksi.'),
    bs('Pernyataan 0 = 0 saat mengeliminasi berarti sistem pasti tidak punya penyelesaian.', false, 'Identitas; bisa tak hingga penyelesaian.'),
  ],
  debat: [
    debat('Dedi dan Eka mengeliminasi y dari 3x + 2y = 16 dan x + 2y = 8.', ['Dedi: "Jumlahkan: 4x + 4y = 24."', 'Eka: "Kurangkan, karena +2y dan +2y sama tanda: 2x = 8."'], 1, 'Sama tanda harus dikurangkan.'),
    debat('Gita dan Hadi menyelesaikan -3x > 12.', ['Gita: "x > -4."', 'Hadi: "x < -4, tanda dibalik."'], 1, 'Dibagi bilangan negatif membalik tanda.'),
    debat('Ira dan Joni melihat dua garis sejajar pada 3x + 2y = 8 dan 6x + 4y = 10.', ['Ira: "Tak hingga penyelesaian."', 'Joni: "Tidak ada penyelesaian."'], 1, 'Sejajar tidak berpotongan.', daerah(6, { garis: [{ a: 3, b: 2, c: 8, op: '=', w: 'biru' }, { a: 6, b: 4, c: 10, op: '=', w: 'merah' }] })),
    debat('Kiki dan Lani melihat dua garis berimpit.', ['Kiki: "Sejajar, jadi tidak ada penyelesaian."', 'Lani: "Berimpit, jadi tak hingga penyelesaian."'], 1, 'Garisnya sama persis.'),
    debat('Made dan Nia menguji (0, 0) pada x + y <= 6 (0 <= 6 benar).', ['Made: "Arsir sisi yang tidak memuat (0, 0)."', 'Nia: "Arsir sisi yang memuat (0, 0)."'], 1, 'Titik uji yang benar menentukan sisi.', daerah(6, { garis: [{ a: 1, b: 1, c: 6, op: '<=', w: 'biru' }], titik: [{ x: 0, y: 0, l: 'uji', w: 'hijau' }] })),
    debat('Oka dan Putri melihat 0 = 0 saat mengeliminasi SPLTV.', ['Oka: "Tidak ada penyelesaian, seperti 0 = 5."', 'Putri: "Bukan kontradiksi; bisa tak hingga penyelesaian."'], 1, 'Identitas berbeda dari kontradiksi.'),
  ],
  bank: [
    isi('Eliminasi: koefisien yang SAMA tanda ... (dijumlahkan / dikurangkan)', ['dikurangkan'], 'Sama tanda dikurangkan.'),
    isi('Eliminasi: koefisien yang BERLAWANAN tanda ... (dijumlahkan / dikurangkan)', ['dijumlahkan'], 'Berlawanan tanda dijumlahkan.'),
    isi('Selesaikan x + y = 7 dan x - y = 1. Berapa x?', '4', '2x = 8.', daerah(6, { garis: [{ a: 1, b: 1, c: 7, op: '=', w: 'biru' }, { a: 1, b: -1, c: 1, op: '=', w: 'merah' }], titik: [{ x: 4, y: 3, l: '(4, 3)', w: 'hijau' }] })),
    isi('Selesaikan x + y = 7 dan x - y = 1. Berapa y?', '3', '7 - 4.'),
    isi('Selesaikan 2x + y = 10 dan x + y = 7. Berapa x?', '3', 'Kurangkan.'),
    isi('Selesaikan 2x + y = 10 dan x + y = 7. Berapa y?', '4', '7 - 3.'),
    isi('Selesaikan x + y = 9 dan x - y = 3. Berapa x?', '6', '2x = 12.'),
    isi('Selesaikan 2x + y = 8 dan 2x - y = 4. Berapa y?', '2', 'Jumlahkan: 4x = 12, x = 3, lalu y = 2.'),
    isi('Selesaikan 3x + y = 11 dan x + y = 5. Berapa x?', '3', '2x = 6.'),
    isi('Selesaikan x + 2y = 8 dan x = 2y (substitusi). Berapa x?', '4', '2y + 2y = 8, y = 2, x = 4.'),
    isi('Selesaikan 5x + 2y = 19 dan 3x + 2y = 13. Berapa x?', '3', '2x = 6.'),
    isi('Sistem 4x + 2y = 8 dan 2x + y = k berimpit. Berapa k?', '4', '2x + y = 4 dikali 2 memberi 4x + 2y = 8.'),
    isi('SPLTV x + y + z = 6, x - y + z = 2, x + y - z = 0. Berapa x?', '1', 'y = 2, x = 1, z = 3.'),
    isi('SPLTV x + y + z = 6, x - y + z = 2, x + y - z = 0. Berapa y?', '2', '(1) - (2): 2y = 4.'),
    isi('SPLTV x + y + z = 6, x - y + z = 2, x + y - z = 0. Berapa z?', '3', '6 - 1 - 2.'),
    pg('SPLDV adalah ...', ['kumpulan dua persamaan linear dua variabel yang dipenuhi sekaligus', 'satu persamaan dua variabel', 'dua persamaan satu variabel yang berbeda', 'persamaan kuadrat'], 0, 'Dipenuhi bersamaan.'),
    pg('Metode eliminasi bekerja dengan ...', ['menjumlahkan atau mengurangkan persamaan untuk menghilangkan satu variabel', 'menyatakan satu variabel lalu memasukkannya', 'menggambar tanpa menghitung', 'mengalikan semua persamaan'], 0, 'Setelah koefisien disamakan.'),
    pg('Metode substitusi bekerja dengan ...', ['menyatakan satu variabel dari satu persamaan lalu memasukkannya ke persamaan lain', 'menjumlahkan persamaan', 'mengurangkan persamaan', 'menebak penyelesaian'], 0, 'Memasukkan ekspresi.'),
    pg('Andi mengurangkan 2x + 3y = 12 dan 4x + 3y = 18 tanpa menyamakan koefisien x sehingga x tidak hilang. Penjelasan ...', ['Eliminasi y: koefisien y sama, kurangkan; x tidak perlu hilang', 'Tidak ada yang keliru', 'Seharusnya dijumlahkan', 'Seharusnya dikalikan 3'], 0, 'Kurangkan menghilangkan y.'),
    pg('Wati menjumlahkan x + y = 7 dan x - y = 1 langsung. Penilaian ...', ['Benar, +y dan -y saling meniadakan (2x = 8)', 'Salah, harus dikurangkan', 'Salah, harus dikalikan', 'Benar tetapi x tidak hilang'], 0, 'Berlawanan tanda.'),
    pg('Sinta menjumlahkan x + 3y = 10 dan 2x + 3y = 14 menjadi 3x + 6y = 24. Kekeliruannya ...', ['Koefisien y sama tanda, seharusnya dikurangkan', 'Tidak ada kekeliruan', 'Seharusnya dikalikan', 'Seharusnya dibagi 3'], 0, 'x = 4.'),
    pg('Budi menjumlahkan 3x + 2y = 16 dan x + 2y = 8 untuk mengeliminasi x. Kekeliruannya ...', ['Koefisien sama tanda; seharusnya dikurangkan', 'Tidak ada kekeliruan', 'Seharusnya x dikalikan 3', 'Seharusnya dibagi 2'], 0, 'Kurangkan.'),
    pg('Dua persamaan dengan rasio a1/a2 = b1/b2 tetapi c1/c2 berbeda ...', ['tidak punya penyelesaian (sejajar)', 'punya tepat satu penyelesaian', 'punya tak hingga penyelesaian', 'berpotongan di (0, 0)'], 0, 'Garis sejajar.'),
    pg('Sistem 2x + 3y = 6 dan 4x + 6y = 15: rasio 1/2, 1/2, 2/5. Kesimpulan ...', ['sejajar, tidak ada penyelesaian', 'tepat satu penyelesaian', 'tak hingga penyelesaian', 'berpotongan di sumbu y'], 0, 'c berbeda.'),
    pg('Sistem 5x + 2y = 7 dan 10x + 4y = 14 ...', ['berimpit, tak hingga penyelesaian', 'sejajar', 'tepat satu penyelesaian', 'tidak dapat dianalisis'], 0, 'Semua rasio 1/2.'),
    pg('Fajar: "gradien sama dan titik potong y berbeda berarti tak hingga penyelesaian." Penilaian ...', ['Salah; sejajar, tidak ada penyelesaian', 'Benar', 'Benar untuk gradien negatif', 'Salah; tepat satu penyelesaian'], 0, 'Tak hingga hanya untuk berimpit.'),
    pg('Rian: "y = 2x + 3 dan y = 2x + 3 sejajar, tidak ada penyelesaian." Kekeliruannya ...', ['Keduanya berimpit, tak hingga penyelesaian', 'Tidak ada kekeliruan', 'Keduanya berpotongan di satu titik', 'Keduanya tegak lurus'], 0, 'Garis yang sama.'),
    pg('Penyelesaian pertidaksamaan 3x - 5 > 10 ...', ['x > 5', 'x < 5', 'x > 15', 'x < 15'], 0, '3x > 15.'),
    pg('Penyelesaian -4x < 20 ...', ['x > -5', 'x < -5', 'x > 5', 'x < 5'], 0, 'Dibagi -4, tanda dibalik.'),
    pg('Penyelesaian -2x + 4 <= 0 ...', ['x >= 2', 'x <= 2', 'x >= -2', 'x <= -2'], 0, '-2x <= -4, dibalik.'),
    pg('Citra menyelesaikan -3x > 12 menjadi x > -4. Kekeliruannya ...', ['Membagi bilangan negatif harus membalik tanda', 'Tidak ada kekeliruan', 'Seharusnya x > 4', 'Seharusnya x < 4'], 0, 'x < -4.'),
    pg('Bila kedua ruas pertidaksamaan dikali bilangan negatif ...', ['tanda harus dibalik', 'tanda tetap', 'tanda dihapus', 'pertidaksamaan menjadi persamaan'], 0, 'Aturan tanda.'),
    pg('Titik yang memenuhi 2x + y <= 10 ...', ['(2, 3)', '(5, 3)', '(4, 4)', '(6, 1)'], 0, '2(2) + 3 = 7.'),
    pg('Titik uji (0, 0) pada 2x + y <= 8 menghasilkan 0 <= 8 (benar). Artinya ...', ['daerah yang memuat (0, 0) adalah penyelesaian', 'daerah yang tidak memuat (0, 0) adalah penyelesaian', 'tidak ada penyelesaian', 'garis saja'], 0, 'Sisi dengan titik uji.'),
    pg('Dedi mengarsir sisi yang tidak memuat (0, 0) pada x + y <= 6. Kekeliruannya ...', ['Titik uji benar, jadi sisi yang memuatnya yang diarsir', 'Tidak ada kekeliruan', 'Seharusnya tidak diarsir', 'Seharusnya garis putus-putus'], 0, '0 <= 6 benar.'),
    pg('Pertidaksamaan 2x + y > 6 digambar dengan garis batas ...', ['putus-putus', 'tebal penuh', 'tanpa garis', 'berwarna hijau'], 0, 'Tanda > tidak memuat garisnya.'),
    pg('Penyelesaian sistem pertidaksamaan adalah ...', ['irisan daerah penyelesaian tiap pertidaksamaan', 'gabungan daerah', 'daerah pertidaksamaan pertama saja', 'satu titik'], 0, 'Memenuhi semuanya.'),
    pg('Titik (3, 3) pada sistem x + y <= 10, x - y <= 2, x >= 0, y >= 0 ...', ['memenuhi semuanya', 'tidak memenuhi x + y <= 10', 'tidak memenuhi x - y <= 2', 'tidak memenuhi y >= 0'], 0, '6, 0, 3, 3.'),
    pg('Sistem pertidaksamaan membentuk daerah yang lebih sempit karena ...', ['daerahnya irisan sehingga hanya bisa tetap atau mengecil', 'daerahnya gabungan', 'garisnya bertambah', 'tandanya dibalik'], 0, 'Irisan.'),
    pg('Rancang sistem pertidaksamaan beririsan kosong dengan x <= 3 ...', ['x >= 5', 'x <= 5', 'x >= 1', 'y >= 0'], 0, 'Tidak ada x yang <= 3 dan >= 5.'),
    pg('Pernyataan 0 = 5 muncul saat mengeliminasi SPLTV, artinya ...', ['tidak ada penyelesaian', 'tak hingga penyelesaian', 'x = 5', 'y = 0'], 0, 'Kontradiksi.'),
    pg('Klaim: "0 = 0 berarti tidak ada penyelesaian seperti 0 = 5." Penilaian ...', ['Salah; identitas, bisa tak hingga penyelesaian', 'Benar', 'Benar bila tiga persamaan', 'Salah; tepat satu penyelesaian'], 0, 'Berbeda dari kontradiksi.'),
    pg('Klaim: "setiap SPLTV dengan 3 persamaan pasti tepat satu penyelesaian." Penilaian ...', ['Salah; hanya bila persamaannya independen', 'Benar', 'Benar bila koefisien bulat', 'Salah; selalu tak hingga'], 0, 'Bisa tidak ada atau tak hingga.'),
    pg('Eka mensubstitusi langsung pada SPLTV tanpa mengurangi variabel. Penjelasan ...', ['Sebaiknya kurangi menjadi SPLDV dahulu', 'Itu cara terbaik', 'Seharusnya menebak', 'Seharusnya menjumlahkan semua persamaan'], 0, 'Eliminasi bertahap.'),
    pg('Rancang SPLDV tanpa penyelesaian dengan persamaan pertama x + 2y = 5 ...', ['x + 2y = 9', '2x + 4y = 10', '2x - y = 0', 'x - 2y = 5'], 0, 'Koefisien sama, konstanta beda.'),
    pg('Rancang SPLDV tak hingga penyelesaian dengan persamaan pertama 3x + y = 9 ...', ['6x + 2y = 18', '3x + y = 10', 'x - y = 1', '3x - y = 9'], 0, 'Kelipatan.'),
    pg('Rancang SPLDV tepat satu penyelesaian dengan persamaan pertama 2x + y = 7 ...', ['x - y = 2', '4x + 2y = 14', '2x + y = 9', '4x + 2y = 10'], 0, 'Rasio a dan b tidak sama.'),
    gen('eliminasiSpldv'),
    gen('nilaiK'),
    gen('pertidaksamaan'),
    gen('titikMemenuhi'),
    gen('banyakPenyelesaian'),
    gen('nilaiSpltv'),
  ],
}
