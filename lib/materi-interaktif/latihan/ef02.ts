import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { kartesius, rantai } from '../gambar'

/**
 * Bahan latihan EF-02 (Aljabar: fungsi invers dan komposisi fungsi).
 *
 * Konsep yang diuji bank soal topik ini: (f o g)(x) = f(g(x)), g dikerjakan
 * lebih dulu; komposisi pada umumnya tidak komutatif ((f o g) tidak sama dengan
 * (g o f)) tetapi asosiatif; komposisi dua fungsi linear tetap linear;
 * f^-1 membalik arah pemetaan (f(a) = b maka f^-1(b) = a), BUKAN 1/f(x);
 * mencari invers: y = f(x), tukar x dan y, selesaikan untuk y; syarat invers:
 * korespondensi satu-satu (kuadrat tanpa batas domain tidak punya invers);
 * f(f^-1(x)) = x; domain dan range tertukar; grafik f^-1 adalah cermin grafik
 * f terhadap y = x; (f o g)^-1 = g^-1 o f^-1 (urutan terbalik); merancang g
 * untuk (f o g) tertentu; fungsi yang sama dengan inversnya (f(x) = a - x)
 * tidak hanya identitas. Salah paham: f^-1 = 1/f, komposisi komutatif,
 * invers komposisi berurutan sama.
 *
 * Jawaban bentuk aljabar diketik tanpa spasi (mis. (x-6)/2).
 * `GEN.nilaiKomposisi`, `GEN.nilaiKomposisiBalik`, `GEN.nilaiInvers`,
 * `GEN.nilaiInversKomposisi`, `GEN.bentukInvers`, `GEN.rancangInvers`.
 */
const JS = String.raw`
function sgn(b){return b<0?' - '+(-b):' + '+b}
function fx(a,b){return (a===1?'x':a+'x')+sgn(b)}
function nz(b){return b===0?1:b}
GEN.nilaiKomposisi=function(){
  var a=rnd(2,5),b=nz(rnd(-4,5)),c=rnd(1,3),d=rnd(1,5),x=rnd(1,4),gv=c*x+d,v=a*gv+b;
  return {t:'isi',q:'Diberikan f(x) = '+fx(a,b)+' dan g(x) = '+fx(c,d)+'. Hitung (f o g)('+x+').',a:[String(v)],e:'g('+x+') = '+gv+', lalu f('+gv+') = '+a+' x '+gv+sgn(b)+' = '+v+'.',g:{k:'rantai',item:[{t:String(x)},{t:'g',f:true},{t:String(gv)},{t:'f',f:true},{t:String(v),w:'hijau'}]}};
};
GEN.nilaiKomposisiBalik=function(){
  var a=rnd(2,5),b=nz(rnd(-4,5)),c=rnd(1,3),d=rnd(1,5),x=rnd(2,5),fv=a*x+b,v=c*fv+d;
  while(fv<1){x++;fv=a*x+b;v=c*fv+d}
  return {t:'isi',q:'Diberikan f(x) = '+fx(a,b)+' dan g(x) = '+fx(c,d)+'. Hitung (g o f)('+x+').',a:[String(v)],e:'f('+x+') = '+fv+', lalu g('+fv+') = '+c+' x '+fv+sgn(d)+' = '+v+'.',g:{k:'rantai',item:[{t:String(x)},{t:'f',f:true},{t:String(fv)},{t:'g',f:true},{t:String(v),w:'hijau'}]}};
};
GEN.nilaiInvers=function(){
  var a=rnd(2,5),b=nz(rnd(-6,6)),m=rnd(1,6),k=a*m+b;
  return {t:'isi',q:'Diberikan f(x) = '+fx(a,b)+'. Hitung f^-1('+k+').',a:[String(m)],e:'f^-1('+k+') adalah x yang memenuhi f(x) = '+k+': '+a+'x'+sgn(b)+' = '+k+', maka x = '+m+'.',g:{k:'rantai',item:[{t:String(m)},{t:'f',f:true},{t:String(k)},{t:'f^-1',f:true},{t:String(m),w:'hijau'}]}};
};
GEN.nilaiInversKomposisi=function(){
  var a=rnd(2,4),b=rnd(1,5),c=1,d=rnd(1,5),x=rnd(1,5),gv=x+d,v=a*gv+b;
  return {t:'isi',q:'Diberikan f(x) = '+fx(a,b)+' dan g(x) = x + '+d+'. Hitung (f o g)^-1('+v+').',a:[String(x)],e:'(f o g)^-1 = g^-1 o f^-1. f^-1('+v+') = '+gv+', lalu g^-1('+gv+') = '+gv+' - '+d+' = '+x+'.'};
};
GEN.bentukInvers=function(){
  var a=rnd(2,6),b=rnd(1,9),pl=rnd(0,1),B=pl?b:-b,fxs=fx(a,B),ben='(x '+(pl?'-':'+')+' '+b+')/'+a;
  var salah1='(x '+(pl?'+':'-')+' '+b+')/'+a,salah2='1/('+a+'x'+sgn(B)+')',salah3=a+'x '+(pl?'-':'+')+' '+b;
  return {t:'pg',q:'Diberikan f(x) = '+fxs+'. Tentukan f^-1(x).',o:[ben,salah1,salah2,salah3],a:0,e:'y = '+fxs+'. Tukar: x = '+a+'y'+sgn(B)+'. Maka y = '+ben+'. Bukan kebalikan nilai, 1/f(x).'};
};
GEN.rancangInvers=function(){
  var a=rnd(2,8),b=rnd(2,15),pl=rnd(0,1),B=pl?b:-b,jaw='(x'+(pl?'-':'+')+b+')/'+a;
  return {t:'isi',q:'Rancang g sebagai invers f(x) = '+fx(a,B)+', sehingga (f o g)(x) = x. Ketik g(x) tanpa spasi, contoh (x-3)/2.',a:[jaw],e:'f(g(x)) = '+a+'(g(x))'+sgn(B)+' = x, maka g(x) = '+jaw+'.'};
};
`

export const DATA_EF02: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Notasi (f o g)(x) berarti f(g(x)).', true, 'g dikerjakan lebih dahulu, hasilnya dimasukkan ke f.', rantai([{ t: '2' }, { t: 'g', f: true }, { t: '6' }, { t: 'f', f: true }, { t: '16', w: 'hijau' }])),
    bs('Pada (f o g)(x), fungsi f dikerjakan terlebih dahulu.', false, 'Yang dikerjakan pertama adalah g.'),
    bs('(f o g)(x) selalu sama dengan (g o f)(x).', false, 'Urutan penting; f(x) = x + 2 dan g(x) = 3x memberi 3x + 2 dan 3x + 6.'),
    bs('Dengan f(x) = 3x - 2 dan g(x) = x + 4, (f o g)(2) = 16.', true, 'g(2) = 6, f(6) = 16.'),
    bs('Dengan f(x) = 3x - 2 dan g(x) = x + 4, (g o f)(2) = 8.', true, 'f(2) = 4, g(4) = 8.'),
    bs('Komposisi dua fungsi linear menghasilkan fungsi linear.', true, 'a(cx + d) + b = (ac)x + (ad + b).'),
    bs('Komposisi dua fungsi kuadrat selalu berbentuk kuadrat.', false, 'Hasilnya berderajat 4.'),
    bs('f^-1 adalah fungsi invers dari f.', true, 'Pangkat -1 pada fungsi berarti invers.'),
    bs('f^-1(x) sama dengan 1/f(x).', false, 'Invers membalik arah pemetaan, bukan kebalikan nilai.'),
    bs('Jika f(a) = b, maka f^-1(b) = a.', true, 'Pemetaannya dibalik.'),
    bs('Agar f punya invers yang juga fungsi, f harus berkorespondensi satu-satu.', true, 'Setiap output berasal dari tepat satu input.'),
    bs('f(x) = x^2 + 1 dengan domain semua bilangan real memiliki fungsi invers.', false, 'f(2) = f(-2) = 5, bukan satu-satu.', kartesius(6, { garis: [[-2, 5, -1.5, 3.25, 'merah'], [-1.5, 3.25, -1, 2, 'merah'], [-1, 2, -0.5, 1.25, 'merah'], [-0.5, 1.25, 0, 1, 'merah'], [0, 1, 0.5, 1.25, 'merah'], [0.5, 1.25, 1, 2, 'merah'], [1, 2, 1.5, 3.25, 'merah'], [1.5, 3.25, 2, 5, 'merah']], titik: [{ x: 2, y: 5, w: 'biru' }, { x: -2, y: 5, w: 'biru' }] })),
    bs('Fungsi linear f(x) = ax + b dengan a tidak sama dengan 0 selalu memiliki invers.', true, 'Garis miring satu-satu.'),
    bs('Invers f(x) = 5x adalah f^-1(x) = x/5.', true, 'y = 5x, tukar: x = 5y, maka y = x/5.'),
    bs('Invers f(x) = 2x adalah 1/(2x).', false, 'Seharusnya x/2.'),
    bs('Untuk f(x) = 2x + 6, f^-1(x) = (x - 6)/2.', true, 'Kurangi 6 lalu bagi 2.'),
    bs('f(f^-1(x)) = x.', true, 'Kembali ke x semula.'),
    bs('Grafik f^-1 diperoleh dengan mencerminkan grafik f terhadap garis y = x.', true, 'Peran sumbu x dan y bertukar.', kartesius(6, { garis: [[-3, -5, 2, 5, 'biru'], [-5, -3, 5, 2, 'hijau'], [-5, -5, 5, 5, 'abu']] })),
    bs('Domain f^-1 adalah range f.', true, 'Dan range f^-1 adalah domain f.'),
    bs('(f o g)^-1(x) = f^-1(g^-1(x)).', false, 'Urutannya terbalik: g^-1(f^-1(x)).'),
    bs('(f o g)^-1(x) = g^-1(f^-1(x)).', true, 'Seperti melepas sepatu sebelum kaus kaki.'),
    bs('Hanya fungsi identitas yang sama dengan inversnya sendiri.', false, 'f(x) = 10 - x juga sama dengan inversnya.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung (f o g)(2) dengan f(x) = 3x - 2 dan g(x) = x + 4.', ['Dedi: "f(2) = 4, lalu g(4) = 8."', 'Eka: "g(2) = 6, lalu f(6) = 16."'], 1, '(f o g) berarti g lebih dahulu.', rantai([{ t: '2' }, { t: 'g', f: true }, { t: '6' }, { t: 'f', f: true }, { t: '16', w: 'hijau' }])),
    debat('Gita dan Hadi mencari invers f(x) = 6x.', ['Gita: "f^-1(x) = 1/(6x)."', 'Hadi: "f^-1(x) = x/6."'], 1, 'Tukar x dan y lalu selesaikan.'),
    debat('Ira dan Joni menanggapi klaim "komposisi selalu bisa ditukar urutannya".', ['Ira: "Benar, seperti perkalian biasa."', 'Joni: "Salah, 3x + 2 tidak sama dengan 3x + 6."'], 1, 'Komposisi tidak komutatif.'),
    debat('Kiki dan Lani menentukan (f o g)^-1(x).', ['Kiki: "f^-1(g^-1(x))."', 'Lani: "g^-1(f^-1(x))."'], 1, 'Urutan invers terbalik.'),
    debat('Made dan Nia menilai f(x) = x^2 + 1 dengan domain semua bilangan real.', ['Made: "Punya invers, tinggal ditukar x dan y."', 'Nia: "Tidak, karena f(2) = f(-2)."'], 1, 'Tidak satu-satu.'),
    debat('Oka dan Putri menilai f(x) = 10 - x.', ['Oka: "Inversnya x - 10."', 'Putri: "Inversnya 10 - x, sama dengan dirinya."'], 1, 'x = 10 - y memberi y = 10 - x.'),
  ],
  bank: [
    isi('Notasi (f o g)(x) sama dengan f(...(x)). Isi dengan huruf fungsi yang dikerjakan lebih dahulu.', ['g'], 'g dikerjakan lebih dahulu.'),
    isi('Fungsi invers f ditulis dengan f dipangkatkan berapa? (angka, beserta tandanya)', ['-1'], 'f^-1.'),
    isi('f(x) = 3x - 2 dan g(x) = x + 4. Hitung (f o g)(2).', '16', 'g(2) = 6, f(6) = 16.', rantai([{ t: '2' }, { t: 'g', f: true }, { t: '6' }, { t: 'f', f: true }, { t: '16', w: 'hijau' }])),
    isi('f(x) = 3x - 2 dan g(x) = x + 4. Hitung (g o f)(2).', '8', 'f(2) = 4, g(4) = 8.'),
    isi('f(x) = 5x - 1 dan g(x) = 2x + 3. Hitung (g o f)(3).', '31', 'f(3) = 14, g(14) = 31.'),
    isi('f(x) = 4x - 3 dan g(x) = x + 2. Hitung (f o g)(2).', '13', 'g(2) = 4, f(4) = 13.'),
    isi('f(x) = 4x - 3 dan g(x) = x + 2. Hitung (g o f)(2).', '7', 'f(2) = 5, g(5) = 7.'),
    isi('f(x) = 2x + 5 dan g(x) = x - 1. Hitung (f o g)(3).', '9', 'g(3) = 2, f(2) = 9.'),
    isi('f(x) = 2x + 6. Hitung f^-1(0).', '-3', 'f^-1(x) = (x - 6)/2, maka -3.'),
    isi('f(x) = 4x - 8. Hitung f^-1(0).', '2', 'f^-1(x) = (x + 8)/4, maka 2.'),
    isi('f(x) = 4x - 3. Hitung f^-1(1).', '1', '(1 + 3)/4 = 1.'),
    isi('f(x) = (2x - 4)/3. Hitung f^-1(2).', '5', 'f^-1(x) = (3x + 4)/2, maka 5.'),
    isi('f(x) = 3x - 1 dan g(x) = x + 2. Hitung (f o g)^-1(11).', '2', 'f^-1(11) = 4, g^-1(4) = 2.', rantai([{ t: '11' }, { t: 'f^-1', f: true }, { t: '4' }, { t: 'g^-1', f: true }, { t: '2', w: 'hijau' }])),
    isi('f(x) = 4x + 8 dan g adalah inversnya. Hitung g(0).', '-2', 'g(x) = (x - 8)/4, maka g(0) = -2.'),
    isi('Rancang g untuk f(x) = 2x + 1 agar (f o g)(x) = 2x^2 + 1. Ketik g(x) (mis. x^2).', ['x^2'], '2 x^2 + 1.'),
    isi('Rancang g untuk f(x) = x + 4 agar (f o g)(x) = x + 10. Ketik g(x).', ['x+6'], '(x + 6) + 4 = x + 10.'),
    isi('Rancang g untuk f(x) = 7x + 14 agar (f o g)(x) = x. Ketik g(x) tanpa spasi.', ['(x-14)/7'], 'g adalah inversnya.'),
    pg('Notasi (f o g)(x) didefinisikan sebagai ...', ['f(g(x))', 'g(f(x))', 'f(x) x g(x)', 'f(x) + g(x)'], 0, 'g dikerjakan lebih dahulu.'),
    pg('Pada komposisi (f o g)(x), yang dikerjakan lebih dahulu adalah ...', ['g, lalu hasilnya ke f', 'f, lalu hasilnya ke g', 'keduanya sekaligus', 'tergantung nilai x'], 0, 'f(g(x)).'),
    pg('f(x) = 5x - 1 dan g(x) = 2x + 3. Bentuk (f o g)(x) ...', ['10x + 14', '10x + 2', '7x + 2', '10x + 3'], 0, '5(2x + 3) - 1.'),
    pg('f(x) = 2x + 5 dan g(x) = x - 1. Bentuk (f o g)(x) ...', ['2x + 3', '2x + 4', '2x + 5', '2x + 6'], 0, '2(x - 1) + 5.'),
    pg('f(x) = 2x + 1 dan (f o g)(x) = 2x^2 + 1. Maka g(x) ...', ['x^2', '2x^2', 'x^2 + 1', 'x'], 0, '2 x^2 + 1 = 2x^2 + 1.'),
    pg('Jika f memetakan a menjadi b, maka f^-1 ...', ['memetakan b kembali menjadi a', 'memetakan a menjadi 1/b', 'memetakan b menjadi -a', 'tidak berubah'], 0, 'Membalik arah pemetaan.'),
    pg('Syarat dasar agar f punya invers yang juga fungsi ...', ['berkorespondensi satu-satu', 'berbentuk linear saja', 'domain bilangan bulat', 'selalu menaik'], 0, 'Setiap output dari tepat satu input.'),
    pg('Andi: "f^-1(x) sama saja dengan 1/f(x)." Penilaian ...', ['Salah; f^-1 membalik arah pemetaan', 'Benar', 'Benar untuk fungsi linear', 'Benar bila f(x) lebih dari 0'], 0, 'Invers bukan kebalikan nilai.'),
    pg('Budi menghitung invers f(x) = 2x sebagai 1/(2x). Cara yang benar ...', ['Tulis y = 2x, tukar x = 2y, selesaikan y = x/2', 'Bagi 1 dengan 2x', 'Kalikan 2x dengan -1', 'Tukar tanda 2x'], 0, 'f^-1(x) = x/2.'),
    pg('Hana menghitung invers f(x) = 6x sebagai 1/(6x). Kekeliruannya ...', ['Seharusnya tukar x dan y lalu selesaikan menjadi x/6', 'Tidak ada kekeliruan', 'Seharusnya 6/x', 'Seharusnya -6x'], 0, 'f^-1(x) = x/6.'),
    pg('Invers f(x) = 2x + 6 adalah ...', ['(x - 6)/2', '(x + 6)/2', '2x - 6', '1/(2x + 6)'], 0, 'Kurangi 6 lalu bagi 2.'),
    pg('Invers f(x) = 4x - 3 adalah ...', ['(x + 3)/4', '(x - 3)/4', '4x + 3', '1/(4x - 3)'], 0, 'Tambah 3 lalu bagi 4.'),
    pg('Invers f(x) = 3x - 6 adalah ...', ['(x + 6)/3', '(x - 6)/3', '3x + 6', '1/(3x - 6)'], 0, 'Tambah 6 lalu bagi 3.'),
    pg('Urutan yang benar untuk invers komposisi ...', ['(f o g)^-1 = g^-1 o f^-1', '(f o g)^-1 = f^-1 o g^-1', '(f o g)^-1 = f o g', '(f o g)^-1 = 1/(f o g)'], 0, 'Urutan terbalik.'),
    pg('Citra: "Komposisi fungsi selalu bisa ditukar." f(x) = x + 1, g(x) = 2x. Pengujian menunjukkan ...', ['(f o g)(x) = 2x + 1 dan (g o f)(x) = 2x + 2, berbeda', 'keduanya 2x + 1', 'keduanya 2x + 2', 'keduanya x + 2'], 0, 'Komposisi pada umumnya tidak komutatif.'),
    pg('Komposisi dua fungsi linear selalu menghasilkan fungsi ...', ['linear', 'kuadrat', 'konstan saja', 'tanpa invers'], 0, '(ac)x + (ad + b).'),
    pg('Fungsi kuadrat tanpa pembatasan domain ...', ['tidak punya invers yang berupa fungsi', 'selalu punya invers', 'punya invers hanya bila a positif', 'punya invers bila c = 0'], 0, 'Parabola simetris, ada dua input beroutput sama.', kartesius(6, { titik: [{ x: 2, y: 5, w: 'biru' }, { x: -2, y: 5, w: 'biru' }] })),
    pg('Pasangan fungsi yang menghasilkan (f o g)(x) = (g o f)(x) adalah ...', ['f(x) = 2x dan g(x) = 3x', 'f(x) = x + 2 dan g(x) = 3x', 'f(x) = x^2 dan g(x) = x + 1', 'f(x) = x + 1 dan g(x) = 2x'], 0, '6x untuk kedua urutan.'),
    pg('Fungsi yang SAMA dengan inversnya sendiri (selain identitas) ...', ['f(x) = 10 - x', 'f(x) = 2x', 'f(x) = x + 10', 'f(x) = x^2'], 0, 'x = 10 - y memberi y = 10 - x.'),
    pg('Agar (f o g)(x) dan (g o f)(x) selalu x, pilih ...', ['dua fungsi yang saling invers', 'dua fungsi linear sembarang', 'dua fungsi kuadrat', 'dua fungsi konstan'], 0, 'f(x) = 6x - 12 dan g(x) = (x + 12)/6.'),
    pg('Domain dan range f^-1 dibanding f ...', ['domain f^-1 = range f dan range f^-1 = domain f', 'sama dengan f', 'domain dan range tidak berkaitan', 'keduanya hanya bilangan positif'], 0, 'Tertukar.'),
    pg('Secara grafis, grafik f^-1 diperoleh dengan ...', ['mencerminkan grafik f terhadap y = x', 'menggeser grafik f', 'memutar grafik f 90 derajat', 'mencerminkan terhadap sumbu x'], 0, 'Menukar sumbu x dan y.', kartesius(6, { garis: [[-3, -5, 2, 5, 'biru'], [-5, -3, 5, 2, 'hijau'], [-5, -5, 5, 5, 'abu']] })),
    pg('Jika f dan g keduanya punya invers, maka (f o g) ...', ['juga punya invers', 'tidak punya invers', 'punya invers hanya bila f = g', 'punya invers bila g linear'], 0, 'Komposisi dua fungsi satu-satu satu-satu.'),
    gen('nilaiKomposisi'),
    gen('nilaiKomposisiBalik'),
    gen('nilaiInvers'),
    gen('nilaiInversKomposisi'),
    gen('bentukInvers'),
    gen('rancangInvers'),
  ],
}
