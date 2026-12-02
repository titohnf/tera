import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { kartesius } from '../gambar'

/**
 * Bahan latihan EF-11 (Geometri: komposisi transformasi geometri).
 *
 * Konsep yang diuji bank soal topik ini: komposisi = dua transformasi atau
 * lebih diterapkan berurutan; (T2 o T1)(P) berarti T1 dahulu lalu T2;
 * refleksi sumbu-x (x, -y), sumbu-y (-x, y), garis y = x (y, x); rotasi 90
 * derajat berlawanan jarum jam (-y, x), rotasi 180 derajat (-x, -y);
 * dilatasi pusat O faktor k (kx, ky); translasi (x + a, y + b); komposisi
 * umumnya TIDAK komutatif (dasar: perkalian matriks tidak komutatif);
 * pengecualian yang selalu komutatif: dua translasi, dua rotasi sepusat
 * (sudut dijumlahkan), dua dilatasi sepusat (faktor dikalikan); dua refleksi
 * pada garis yang berpotongan di O = rotasi 2 x sudut antar garis, menukar
 * urutan membalik arah rotasi; hasil sama pada satu titik hanyalah
 * kebetulan, bukan bukti komutatif; kesimpulan komutatif harus berdasar
 * bukti umum. Salah paham: urutan tidak penting, refleksi dan translasi
 * selalu komutatif, rotasi berpusat beda komutatif, hasil sama satu kali
 * berarti komutatif.
 *
 * Jawaban koordinat diketik (x,y), mis. (-7,3).
 * `GEN.komposisiDua`, `GEN.urutanSama`, `GEN.rotasiTunggal`,
 * `GEN.dilatasiGabung`, `GEN.duaRefleksi`, `GEN.sudutRotasi`.
 */
const JS = String.raw`
function pilihT(){var j=rnd(0,6);return [tTr(rnd(-5,5),rnd(-5,5)),tSx(),tSy(),tYx(),tR90(),tR180(),tDil(rnd(2,3))][j]}
GEN.komposisiDua=function(){
  var t1=pilihT(),t2=pilihT(),p=[rnd(-6,6),rnd(-6,6)];
  while(t1.n.indexOf('dilatasi')===0&&t2.n.indexOf('dilatasi')===0)t2=pilihT();
  var a=t1.f(p),b=t2.f(a),x=b[0]+0,y=b[1]+0;
  return {t:'isi',q:'Titik P('+p[0]+','+p[1]+') '+t1.ph+', kemudian hasilnya '+t2.ph+'. Tentukan koordinat bayangan akhir. (ketik (x,y), mis. (-7,3))',a:['('+x+','+y+')'],e:'Langkah 1: ('+p[0]+','+p[1]+') menjadi ('+a[0]+','+a[1]+'). Langkah 2: ('+a[0]+','+a[1]+') menjadi ('+x+','+y+').',g:{k:'kartesius',r:skalaR([p,a,b]),titik:[{x:p[0],y:p[1],l:'P',w:'biru'},{x:a[0],y:a[1],l:"P'",w:'kuning'},{x:x,y:y,l:"P''",w:'merah'}],garis:[[p[0],p[1],a[0],a[1],'biru'],[a[0],a[1],x,y,'merah']]}};
};
GEN.urutanSama=function(){
  var t1=pilihT(),t2=pilihT(),p=[rnd(-6,6),rnd(-6,6)];
  var a=t2.f(t1.f(p)),b=t1.f(t2.f(p)),sama=(a[0]===b[0]&&a[1]===b[1]);
  return {t:'pg',q:'Titik P('+p[0]+','+p[1]+'). Hasil "'+t1.n+', lalu '+t2.n+'" dibanding hasil "'+t2.n+', lalu '+t1.n+'" ...',o:['berbeda','sama'],a:sama?1:0,e:t1.n+' lalu '+t2.n+': ('+a[0]+','+a[1]+'). '+t2.n+' lalu '+t1.n+': ('+b[0]+','+b[1]+'). '+(sama?'Sama pada titik ini, tetapi itu belum bukti komutatif umum.':'Berbeda, jadi urutan penting.')};
};
GEN.rotasiTunggal=function(){
  var n=rnd(2,3),A=[],i,s=0;
  for(i=0;i<n;i++){var v=rnd(2,16)*5;A.push(v);s+=v}
  while(s>=360){A[0]-=5;s-=5}
  return {t:'isi',q:'Dua atau lebih rotasi berpusat sama diterapkan berurutan: '+A.join(', ')+' derajat. Berapa derajat rotasi tunggal yang setara?',a:[String(s)],e:'Rotasi sepusat: sudutnya dijumlahkan, '+A.join(' + ')+' = '+s+'.'};
};
GEN.dilatasiGabung=function(){
  var k1=rnd(2,6),k2=rnd(2,6);
  return {t:'isi',q:'Dua dilatasi berpusat O yang sama diterapkan berurutan, faktor '+k1+' lalu faktor '+k2+'. Dilatasi tunggal yang setara berfaktor berapa?',a:[String(k1*k2)],e:'Faktor dikalikan: '+k1+' x '+k2+' = '+(k1*k2)+'.'};
};
GEN.duaRefleksi=function(){
  var th=[20,30,40,45,50,60,75,80][rnd(0,7)];
  return {t:'isi',q:'Dua refleksi berturut-turut terhadap dua garis yang berpotongan di O dengan sudut antar garis '+th+' derajat setara dengan rotasi berapa derajat?',a:[String(2*th)],e:'Rotasi = 2 x sudut antar garis = 2 x '+th+' = '+(2*th)+' derajat.'};
};
GEN.sudutRotasi=function(){
  var R=[60,80,90,100,120,140,150,160,180,200,240][rnd(0,10)];
  return {t:'isi',q:'Rancang dua garis yang berpotongan di O sehingga dua refleksi berturut-turut setara dengan rotasi '+R+' derajat. Berapa derajat sudut antar kedua garis?',a:[String(R/2)],e:'Sudut antar garis = rotasi : 2 = '+R+' : 2 = '+(R/2)+' derajat.'};
};
`

export const DATA_EF11: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Komposisi transformasi adalah penerapan dua transformasi atau lebih secara berurutan.', true, 'Hasil yang pertama menjadi masukan yang kedua.'),
    bs('Pada (T2 o T1)(P), transformasi T1 diterapkan lebih dahulu.', true, 'Dibaca dari kanan ke kiri.'),
    bs('Refleksi terhadap sumbu-x mengubah (x, y) menjadi (x, -y).', true, 'y berganti tanda.'),
    bs('Refleksi terhadap sumbu-y mengubah (x, y) menjadi (-x, y).', true, 'x berganti tanda.'),
    bs('Refleksi terhadap garis y = x mengubah (x, y) menjadi (y, x).', true, 'Koordinat bertukar.'),
    bs('Rotasi 90 derajat berlawanan arah jarum jam terhadap O mengubah (x, y) menjadi (-y, x).', true, '(6, -2) menjadi (2, 6).'),
    bs('Rotasi 180 derajat terhadap O mengubah (x, y) menjadi (-x, -y).', true, 'Sama dengan refleksi terhadap titik asal.'),
    bs('Dilatasi pusat O faktor k mengubah (x, y) menjadi (kx, ky).', true, 'Setiap koordinat dikali k.'),
    bs('Translasi (a, b) mengubah (x, y) menjadi (x + a, y + b).', true, 'Menggeser semua titik sama jauh.'),
    bs('Komposisi transformasi umumnya komutatif.', false, 'Umumnya tidak; urutan penting.'),
    bs('Menukar urutan translasi dan refleksi selalu memberi hasil yang sama.', false, 'R(1, 1): (3, -4) dan (3, 2).', kartesius(6, { titik: [{ x: 1, y: 1, l: 'R', w: 'biru' }, { x: 3, y: -4, l: '(3,-4)', w: 'hijau' }, { x: 3, y: 2, l: '(3,2)', w: 'merah' }], garis: [[1, 1, 3, 4, 'hijau'], [3, 4, 3, -4, 'hijau'], [1, 1, 1, -1, 'merah'], [1, -1, 3, 2, 'merah']] })),
    bs('Dua translasi berurutan selalu komutatif.', true, 'Penjumlahan vektor komutatif.'),
    bs('Dua rotasi berpusat sama selalu komutatif.', true, 'Sudutnya dijumlahkan.'),
    bs('Dua rotasi berpusat berbeda selalu komutatif.', false, 'Syarat pusat sama penting.'),
    bs('Dua dilatasi berpusat sama selalu komutatif.', true, 'Faktor dikalikan.'),
    bs('Dua rotasi 50 derajat dan 70 derajat berpusat sama setara rotasi 120 derajat.', true, 'Sudut dijumlahkan.'),
    bs('Dilatasi faktor 2 lalu faktor 5 berpusat sama setara dilatasi faktor 10.', true, 'Faktor dikalikan.'),
    bs('Dua refleksi pada garis yang berpotongan di O setara rotasi sebesar dua kali sudut antar garis.', true, 'Sudut 60 derajat memberi rotasi 120 derajat.', kartesius(6, { garis: [[-6, 0, 6, 0, 'biru'], [-3, -5.196, 3, 5.196, 'merah']] })),
    bs('Menukar urutan dua refleksi pada garis berbeda tidak mengubah hasil.', false, 'Arah rotasinya terbalik.'),
    bs('Hasil sama pada satu titik membuktikan dua transformasi komutatif.', false, 'Itu hanya kebetulan; perlu bukti umum.'),
    bs('Perkalian matriks umumnya tidak komutatif, dasar aljabar mengapa urutan komposisi penting.', true, 'M1 M2 tidak sama dengan M2 M1.'),
    bs('Kesimpulan komutatif harus didasarkan pada bukti yang berlaku umum.', true, 'Bukan pada satu contoh.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung translasi (1, 5) lalu refleksi sumbu-y pada M(6, -2).', ['Dedi: "(-7, 3)."', 'Eka: "(7, -3)."'], 0, '(7, 3) lalu x berganti tanda.', kartesius(8, { titik: [{ x: 6, y: -2, l: 'M', w: 'biru' }, { x: 7, y: 3, l: "M'", w: 'kuning' }, { x: -7, y: 3, l: "M''", w: 'merah' }], garis: [[6, -2, 7, 3, 'biru'], [7, 3, -7, 3, 'merah']] })),
    debat('Gita dan Hadi membahas urutan translasi (2, 3) dan refleksi sumbu-x.', ['Gita: "Urutan tidak penting."', 'Hadi: "Penting; hasilnya berbeda."'], 1, 'Hasil (3, -4) dan (3, 2).'),
    debat('Ira dan Joni melihat hasil sama pada Q(2, 7) untuk refleksi y = x dan rotasi 180 derajat.', ['Ira: "Pasti komutatif."', 'Joni: "Belum tentu; hanya satu titik."'], 1, 'Perlu bukti umum.'),
    debat('Kiki dan Lani membahas dua rotasi berpusat berbeda.', ['Kiki: "Pasti komutatif seperti pusat sama."', 'Lani: "Tidak, pusat berbeda umumnya tidak komutatif."'], 1, 'Syarat pusat sama.'),
    debat('Made dan Nia mencari rotasi tunggal untuk dua refleksi pada garis berselisih 60 derajat.', ['Made: "60 derajat."', 'Nia: "120 derajat."'], 1, 'Dua kali sudut antar garis.'),
    debat('Oka dan Putri membahas dua dilatasi berpusat sama, faktor 2 dan 5.', ['Oka: "Faktor 7."', 'Putri: "Faktor 10."'], 1, 'Faktor dikalikan.'),
  ],
  bank: [
    isi('Notasi (T2 o T1)(P): transformasi ... diterapkan lebih dahulu. (T1 / T2)', ['T1'], 'T1 dahulu.'),
    isi('Bayangan (x, y) oleh dilatasi pusat O faktor k adalah (kx, ky). Isi koordinat pertama: ...', ['kx'], 'Dikali k.'),
    isi('Titik M(6,-2) ditranslasikan oleh (1,5), kemudian direfleksikan terhadap sumbu-y. Bayangan akhir? (ketik (x,y))', ['(-7,3)'], '(7, 3) lalu (-7, 3).'),
    isi('Titik M(6,-2) dirotasi 90 derajat berlawanan jarum jam terhadap O, kemudian ditranslasikan oleh (-3,2). Bayangan akhir?', ['(-1,8)'], '(2, 6) lalu (-1, 8).'),
    isi('Titik M(6,-2) direfleksikan terhadap y = x, kemudian didilatasi pusat O faktor 3. Bayangan akhir?', ['(-6,18)'], '(-2, 6) lalu (-6, 18).'),
    isi('Titik A(4,2) ditranslasikan oleh (3,-1), kemudian direfleksikan terhadap sumbu-x. Bayangan akhir?', ['(7,-1)'], '(7, 1) lalu (7, -1).'),
    isi('Titik B(5,-3) dirotasi 90 derajat berlawanan jarum jam, kemudian ditranslasikan oleh (2,4). Bayangan akhir?', ['(5,9)'], '(3, 5) lalu (5, 9).'),
    isi('Titik C(-2,6) direfleksikan terhadap y = x, kemudian terhadap sumbu-y. Bayangan akhir?', ['(-6,-2)'], '(6, -2) lalu (-6, -2).'),
    isi('Titik D(3,3) didilatasi pusat O faktor 2, kemudian dirotasi 180 derajat. Bayangan akhir?', ['(-6,-6)'], '(6, 6) lalu (-6, -6).'),
    isi('Titik F(-1,-4) direfleksikan terhadap sumbu-y, kemudian ditranslasikan oleh (5,2). Bayangan akhir?', ['(6,-2)'], '(1, -4) lalu (6, -2).'),
    isi('Titik G(0,5) dirotasi 180 derajat, kemudian direfleksikan terhadap y = x. Bayangan akhir?', ['(-5,0)'], '(0, -5) lalu (-5, 0).'),
    isi('Titik H(2,-6) ditranslasikan oleh (-3,4), kemudian didilatasi pusat O faktor 3. Bayangan akhir?', ['(-3,-6)'], '(-1, -2) lalu (-3, -6).'),
    isi('Titik (5,-4) ditranslasikan oleh (2,6), kemudian direfleksikan terhadap sumbu-x. Bayangan akhir?', ['(7,-2)'], '(7, 2) lalu (7, -2).'),
    isi('Dua rotasi berpusat sama, 50 derajat dan 70 derajat. Rotasi tunggal setara (derajat)?', '120', '50 + 70.'),
    isi('Tiga rotasi berpusat sama, 40, 90, dan 110 derajat. Rotasi tunggal setara (derajat)?', '240', '40 + 90 + 110.'),
    isi('Rotasi 60 derajat lalu 45 derajat berpusat sama. Rotasi tunggal (derajat)?', '105', '60 + 45.'),
    isi('Dilatasi faktor 2 lalu faktor 5 berpusat sama. Dilatasi tunggal berfaktor?', '10', '2 x 5.'),
    isi('Rancang k1 dan k2 agar dua dilatasi menjadi satu dilatasi faktor 12. Jika k1 = 3, k2 = ?', '4', '3 x 4 = 12.'),
    isi('Refleksi sumbu-x lalu refleksi y = x setara rotasi berapa derajat?', '90', '2 x 45.'),
    isi('Rancang dua garis berpotongan di O agar dua refleksi setara rotasi 120 derajat. Sudut antar garis (derajat)?', '60', '120 : 2.'),
    isi('Rancang sudut antar dua garis agar dua refleksi setara rotasi 240 derajat. Sudutnya (derajat)?', '120', '240 : 2.'),
    pg('Komposisi transformasi geometri adalah ...', ['penerapan dua transformasi atau lebih secara berurutan', 'penerapan satu transformasi dua kali saja', 'transformasi tanpa urutan', 'pencerminan saja'], 0, 'Berurutan.'),
    pg('Bayangan (x, y) oleh refleksi terhadap sumbu-x ...', ['(x, -y)', '(-x, y)', '(y, x)', '(-x, -y)'], 0, 'y berganti tanda.'),
    pg('Bayangan (x, y) oleh refleksi terhadap sumbu-y ...', ['(-x, y)', '(x, -y)', '(y, x)', '(-x, -y)'], 0, 'x berganti tanda.'),
    pg('Bayangan (x, y) oleh rotasi 90 derajat berlawanan jarum jam terhadap O ...', ['(-y, x)', '(y, -x)', '(-x, -y)', '(x, y)'], 0, 'Putaran seperempat.'),
    pg('Bayangan (x, y) oleh rotasi 180 derajat terhadap O ...', ['(-x, -y)', '(y, x)', '(-y, x)', '(x, -y)'], 0, 'Kedua koordinat berganti tanda.'),
    pg('Hana: "merotasi lalu merefleksikan pasti sama dengan sebaliknya." Penilaian ...', ['Salah; umumnya tidak komutatif', 'Benar', 'Benar untuk semua sudut', 'Benar untuk titik asal saja'], 0, 'Urutan penting.'),
    pg('Jeni: "translasi (2, 3) lalu refleksi sumbu-x pada R(1, 1) pasti sama dengan sebaliknya." Penilaian ...', ['Salah; hasilnya (3, -4) dan (3, 2)', 'Benar', 'Benar untuk x positif', 'Salah; hasilnya sama (3, 2)'], 0, 'Berbeda.'),
    pg('Ivan: refleksi y = x lalu rotasi 180 derajat sama dengan sebaliknya untuk Q(2, 7). Kesimpulan yang tepat ...', ['Belum cukup; satu titik bukan bukti umum', 'Pasti komutatif', 'Pasti tidak komutatif', 'Berlaku untuk semua titik'], 0, 'Kebetulan.'),
    pg('Karin menyimpulkan semua pasangan transformasi komutatif dari satu kasus. Kekeliruannya ...', ['Menggeneralisasi dari satu contoh', 'Tidak ada kekeliruan', 'Seharusnya semua tidak komutatif', 'Seharusnya dua kasus'], 0, 'Perlu bukti umum.'),
    pg('Pasangan yang SELALU komutatif untuk semua titik ...', ['dua translasi', 'translasi dan refleksi', 'rotasi dan refleksi', 'rotasi berpusat berbeda'], 0, 'Penjumlahan vektor.'),
    pg('Alasan dua rotasi berpusat sama komutatif ...', ['sudutnya dijumlahkan', 'pusatnya berbeda', 'sudutnya dikurangkan', 'rotasinya ditukar tanda'], 0, 'Penjumlahan komutatif.'),
    pg('Klaim: "dua rotasi pusat sama komutatif, maka dua rotasi pusat berbeda juga." Penilaian ...', ['Salah; syarat pusat sama penting', 'Benar', 'Benar untuk sudut kecil', 'Salah; keduanya tak pernah komutatif'], 0, 'Pusat berbeda umumnya tidak komutatif.'),
    pg('Klaim: "karena dua translasi dan dua rotasi sepusat komutatif, semua pasangan komutatif." Penilaian ...', ['Salah; hanya pengecualian tertentu', 'Benar', 'Benar untuk semua refleksi', 'Salah; tidak ada yang komutatif'], 0, 'Rotasi-refleksi umumnya tidak.'),
    pg('Feri: "urutan dua refleksi tidak penting." Kekeliruannya ...', ['Menukar urutan membalik arah rotasi hasilnya', 'Tidak ada kekeliruan', 'Dua refleksi selalu translasi', 'Dua refleksi selalu identitas'], 0, 'Rotasi 2 teta menjadi -2 teta.'),
    pg('Dua refleksi terhadap garis yang berpotongan di O, sudut antar garis 45 derajat, setara ...', ['rotasi 90 derajat', 'rotasi 45 derajat', 'translasi', 'refleksi'], 0, '2 x 45.'),
    pg('Refleksi sumbu-x lalu sumbu-y setara ...', ['rotasi 180 derajat', 'rotasi 90 derajat', 'translasi', 'dilatasi faktor -1 saja'], 0, '(x, y) menjadi (-x, -y).'),
    pg('Hubungan non-komutatif perkalian matriks dengan komposisi transformasi ...', ['memberi dasar aljabar mengapa urutan komposisi penting', 'tidak berhubungan', 'membuat semua komposisi komutatif', 'berlaku hanya untuk translasi'], 0, 'Komposisi setara perkalian matriks.'),
    pg('Komposisi dua rotasi 50 dan 70 derajat berpusat sama setara rotasi ...', ['120 derajat', '20 derajat', '3.500 derajat', '60 derajat'], 0, 'Dijumlahkan.'),
    pg('Rancang tiga transformasi yang mengembalikan (2, 3) ke (2, 3) ...', ['refleksi sumbu-x, refleksi sumbu-x, rotasi 360 derajat', 'translasi (1, 1), translasi (1, 1), rotasi 90 derajat', 'dilatasi 2, dilatasi 3, rotasi 180 derajat', 'refleksi sumbu-y, dilatasi 2, translasi (1, 0)'], 0, 'Dua refleksi sama saling membatalkan.'),
    gen('komposisiDua'),
    gen('urutanSama'),
    gen('rotasiTunggal'),
    gen('dilatasiGabung'),
    gen('duaRefleksi'),
    gen('sudutRotasi'),
  ],
}
