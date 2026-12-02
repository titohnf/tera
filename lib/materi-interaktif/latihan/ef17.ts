import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { kartesius, tabel, trig } from '../gambar'

/**
 * Bahan latihan EF-17 (Pra-kalkulus: trigonometri lanjutan, limit, turunan,
 * vektor, dan matriks).
 *
 * Konsep yang diuji bank soal topik ini: identitas sin^2 + cos^2 = 1 dan
 * tan = sin/cos (tak terdefinisi bila cos = 0); aturan sinus (dua sudut dan
 * satu sisi; tidak untuk tiga sisi saja) dan aturan cosinus (dua sisi dan
 * sudut apit; sudut 90 derajat menjadi Pythagoras); periode y = A sin(Bx) =
 * 2 pi / B; limit: nilai yang didekati, substitusi langsung, bentuk 0/0 dan
 * tak hingga per tak hingga bersifat tak tentu (bukan berarti tak ada), 5/0
 * bukan bentuk tak tentu, faktorisasi, sekawan, bagi pangkat tertinggi;
 * turunan = gradien garis singgung, aturan pangkat n x^(n-1), konstan 0,
 * f' > 0 naik dan f' < 0 turun, titik stasioner f' = 0 belum pasti maksimum;
 * vektor: panjang akar(x^2 + y^2), dot product = skalar a1 b1 + a2 b2;
 * matriks: penjumlahan butuh ukuran sama, AB tidak sama dengan BA,
 * determinan ps - qr, determinan 0 berarti tanpa invers.
 *
 * Jawaban pi diketik dengan huruf (pi/2). Jawaban pecahan dengan garis miring.
 * `GEN.turunanTitik`, `GEN.titikStasioner`, `GEN.turunanPangkat`,
 * `GEN.limitFaktor`, `GEN.limitTakHingga`, `GEN.dotProduk`,
 * `GEN.panjangVektor`, `GEN.determinan`, `GEN.cariSel`, `GEN.cosDariSin`,
 * `GEN.aturanSinus`, `GEN.periodeSin`.
 */
const JS = String.raw`
function pcS(n,d){var a=Math.abs(n),b=Math.abs(d);while(b){var t=a%b;a=b;b=t}n/=a;d/=a;if(d<0){n=-n;d=-d}return d===1?String(n):n+'/'+d}
function kur(v){return v<0?'('+v+')':String(v)}
function suku(a,p){return a===1?p:(a===-1?'-'+p:a+p)}
GEN.turunanTitik=function(){
  var a=rnd(1,4),b=rnd(-6,6),c=rnd(-5,5),k=rnd(-3,4),d=2*a*k+b;
  var f=suku(a,'x^2')+(b?(b>0?' + ':' - ')+suku(Math.abs(b),'x'):'')+(c?(c>0?' + ':' - ')+Math.abs(c):'');
  return {t:'isi',q:'Diketahui f(x) = '+f+'. Tentukan f\'('+k+').',a:[String(d)],e:'f\'(x) = '+(2*a)+'x'+(b?(b>0?' + ':' - ')+Math.abs(b):'')+'. f\'('+k+') = '+(2*a)+' x '+kur(k)+(b?(b>0?' + ':' - ')+Math.abs(b):'')+' = '+d+'.'};
};
GEN.titikStasioner=function(){
  var a=rnd(1,4),x0=rnd(-4,5),b=-2*a*x0,f=suku(a,'x^2')+(b?(b>0?' + ':' - ')+suku(Math.abs(b),'x'):'');
  return {t:'isi',q:'Diketahui f(x) = '+f+'. Tentukan nilai x di titik stasioner (f\'(x) = 0).',a:[String(x0)],e:'f\'(x) = '+(2*a)+'x'+(b?(b>0?' + ':' - ')+Math.abs(b):'')+' = 0, jadi x = '+x0+'.'};
};
GEN.turunanPangkat=function(){
  var n=rnd(3,5),k=rnd(1,3),c=rnd(1,4),d=c*n*Math.pow(k,n-1);
  return {t:'isi',q:'Diketahui f(x) = '+(c===1?'':c)+'x^'+n+'. Tentukan f\'('+k+').',a:[String(d)],e:'f\'(x) = '+(c*n)+'x^'+(n-1)+'. f\'('+k+') = '+(c*n)+' x '+Math.pow(k,n-1)+' = '+d+'.'};
};
GEN.limitFaktor=function(){
  var a=rnd(2,8),b=rnd(-4,a-1),s=a+b,p=a*b;
  var pol='x^2'+(s?(-s>0?' + ':' - ')+(Math.abs(s)===1?'':Math.abs(s))+'x':'')+(p?(p>0?' + ':' - ')+Math.abs(p):'');
  return {t:'isi',q:'Tentukan nilai lim (x menuju '+a+') dari ('+pol+') / (x - '+a+').',a:[String(a-b)],e:'Faktorkan pembilang: (x - '+a+')(x '+(b>=0?'- '+b:'+ '+(-b))+'). Coret (x - '+a+'): tersisa x '+(b>=0?'- '+b:'+ '+(-b))+'. Substitusi x = '+a+': '+(a-b)+'.'};
};
GEN.limitTakHingga=function(){
  var a=rnd(1,9),c=rnd(1,9),b=rnd(1,9),d=rnd(1,9);
  return {t:'isi',q:'Tentukan nilai lim (x menuju tak hingga) dari ('+(a===1?'':a)+'x^2 + '+(b===1?'':b)+'x) / ('+(c===1?'':c)+'x^2 + '+d+'). (pecahan paling sederhana)',a:[pcS(a,c)],e:'Bagi pembilang dan penyebut dengan x^2. Suku lain menuju 0, tersisa '+a+'/'+c+' = '+pcS(a,c)+'.'};
};
GEN.dotProduk=function(){
  var p=rnd(-5,6),q=rnd(-5,6),r=rnd(-5,6),s=rnd(-5,6),v=p*r+q*s;
  return {t:'isi',q:'Diketahui vektor a = ('+p+', '+q+') dan b = ('+r+', '+s+'). Tentukan hasil kali titik a . b.',a:[String(v)],e:'a . b = '+kur(p)+' x '+kur(r)+' + '+kur(q)+' x '+kur(s)+' = '+(p*r)+' + '+kur(q*s)+' = '+v+'. Hasilnya skalar.'};
};
GEN.panjangVektor=function(){
  var T=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[20,21,29]],t=T[rnd(0,T.length-1)],x=rnd(0,1)?t[0]:t[1],y=x===t[0]?t[1]:t[0],sx=rnd(0,1)?1:-1,sy=rnd(0,1)?1:-1;
  return {t:'isi',q:'Tentukan panjang vektor a = ('+(sx*x)+', '+(sy*y)+').',a:[String(t[2])],e:'|a| = akar('+x+'^2 + '+y+'^2) = akar('+(x*x+y*y)+') = '+t[2]+'.'};
};
GEN.determinan=function(){
  var p=rnd(-4,7),q=rnd(-4,7),r=rnd(-4,7),s=rnd(-4,7),d=p*s-q*r;
  return {t:'isi',q:'Tentukan determinan matriks [['+p+', '+q+'], ['+r+', '+s+']].',a:[String(d)],e:'det = p x s - q x r = '+kur(p)+' x '+kur(s)+' - '+kur(q)+' x '+kur(r)+' = '+d+'.',g:{k:'tabel',baris:[['','kol 1','kol 2'],['baris 1',String(p),String(q)],['baris 2',String(r),String(s)]]}};
};
GEN.cariSel=function(){
  var a=rnd(1,5),b=rnd(1,5),c=rnd(1,5),y=rnd(1,7),D=a*y-b*c;
  return {t:'isi',q:'Diketahui matriks B = [['+a+', '+b+'], ['+c+', y]]. Jika determinan B = '+D+', tentukan y.',a:[String(y)],e:'det = '+a+' x y - '+b+' x '+c+' = '+D+'. Maka '+a+'y = '+(D+b*c)+', y = '+y+'.'};
};
GEN.cosDariSin=function(){
  var T=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]],t=T[rnd(0,T.length-1)],sw=rnd(0,1),o=sw?t[1]:t[0],ad=sw?t[0]:t[1];
  return {t:'isi',q:'Diketahui sin t = '+o+'/'+t[2]+' (t sudut lancip). Dengan sin^2 + cos^2 = 1, tentukan cos t. (pecahan)',a:[ad+'/'+t[2]],e:'cos^2 t = 1 - ('+o+'/'+t[2]+')^2 = '+(ad*ad)+'/'+(t[2]*t[2])+'. cos t = '+ad+'/'+t[2]+' (lancip, positif).',g:{k:'trig',dep:o,sam:ad,mir:t[2],sorot:['dep','mir']}};
};
GEN.aturanSinus=function(){
  var a=rnd(3,12);
  return {t:'isi',q:'Pada segitiga ABC, sudut A = 30 derajat, sudut B = 90 derajat, dan sisi a = '+a+' cm. Dengan aturan sinus, tentukan sisi b.',a:[String(2*a)],e:'a / sin 30 = b / sin 90. '+a+' / (1/2) = b / 1, sehingga b = '+(2*a)+'.'};
};
GEN.periodeSin=function(){
  var B=[1,2,3,4,6][rnd(0,4)],A=rnd(2,5),R={1:['2pi','2π'],2:['pi','π'],3:['2pi/3','2π/3'],4:['pi/2','π/2'],6:['pi/3','π/3']};
  return {t:'isi',q:'Tentukan periode fungsi y = '+A+' sin('+(B===1?'':B)+'x). (tulis pi dengan huruf, mis. pi/2)',a:R[B],e:'Periode = 2 pi / B = 2 pi / '+B+' = '+R[B][0]+'.'};
};
`

export const DATA_EF17: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('sin kuadrat + cos kuadrat = 1 untuk setiap sudut.', true, 'Identitas Pythagoras.', trig(3, 4, 5, { sorot: ['dep', 'sam'] })),
    bs('tan t = sin t : cos t.', true, 'Dengan cos t tidak nol.'),
    bs('tan t tetap terdefinisi saat cos t = 0.', false, 'Pembagian oleh nol.'),
    bs('Aturan sinus: a / sin A = b / sin B = c / sin C.', true, 'Sisi dibanding sinus sudut di hadapannya.'),
    bs('Aturan sinus cukup dipakai bila hanya tiga sisi yang diketahui.', false, 'Perlu sudut; untuk tiga sisi pakai aturan cosinus.'),
    bs('Aturan cosinus dipakai bila diketahui dua sisi dan sudut apitnya.', true, 'c^2 = a^2 + b^2 - 2ab cos C.'),
    bs('Pada sudut C = 90 derajat, aturan cosinus menjadi c^2 = a^2 + b^2.', true, 'Karena cos 90 = 0.'),
    bs('Periode y = A sin(Bx) adalah 2 pi dibagi B.', true, 'B = 4 memberi pi/2.'),
    bs('Nilai limit adalah nilai yang didekati fungsi ketika x mendekati suatu titik.', true, 'Bukan selalu nilai di titik itu.'),
    bs('Bentuk 0/0 pada substitusi limit berarti limitnya pasti tidak ada.', false, 'Bentuk tak tentu; sederhanakan dulu.'),
    bs('Bentuk 5/0 termasuk bentuk tak tentu seperti 0/0.', false, 'Bukan bentuk tak tentu.'),
    bs('Bentuk tak hingga per tak hingga memerlukan pembagian dengan pangkat tertinggi.', true, 'Misalnya (3x^2 + 1)/(x^2 + 5) menuju 3.'),
    bs('Limit fungsi konstan sama dengan konstanta itu.', true, 'lim 5 = 5.'),
    bs('Turunan di suatu titik adalah gradien garis singgung kurva di titik itu.', true, 'Kemiringan sesaat.', kartesius(6, { garis: [[-2, 4, 2, 4, 'biru']] })),
    bs('Turunan x^n adalah n x^(n-1).', true, 'Turunan x^5 adalah 5x^4.'),
    bs('Turunan fungsi konstan adalah 0.', true, 'Tidak berubah.'),
    bs('Bila f\'(x) > 0 pada suatu interval, fungsi naik di interval itu.', true, 'Gradien positif.'),
    bs('Bila f\'(x) = 0 di suatu titik, titik itu pasti maksimum.', false, 'Bisa minimum atau titik belok.'),
    bs('Panjang vektor (x, y) adalah akar(x^2 + y^2).', true, '(3, 4) berpanjang 5.'),
    bs('Hasil kali titik dua vektor berupa vektor baru.', false, 'Hasilnya skalar.'),
    bs('Matriks hanya dapat dijumlahkan bila ukurannya sama.', true, 'Dimensi harus sama.'),
    bs('Perkalian matriks selalu memenuhi AB = BA.', false, 'Urutan perkalian penting.'),
    bs('Determinan matriks [[p, q], [r, s]] adalah ps - qr.', true, 'Diagonal utama dikurangi diagonal lain.', tabel([['', 'kol 1', 'kol 2'], ['baris 1', 'p', 'q'], ['baris 2', 'r', 's']])),
    bs('Matriks dengan determinan 0 tidak memiliki invers.', true, 'Tidak dapat dibalik.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung lim (x menuju 4) (x^2 - 16)/(x - 4).', ['Dedi: "Substitusi: 0/0, jadi limitnya tidak ada."', 'Eka: "Faktorkan: x + 4, jadi 8."'], 1, '0/0 adalah bentuk tak tentu, bukan tidak ada.'),
    debat('Gita dan Hadi membahas f(x) = x^2 - 8x di titik stasioner.', ['Gita: "f\'(x) = 0 jadi pasti maksimum."', 'Hadi: "x = 4; gradien berganti dari negatif ke positif, jadi minimum."'], 1, 'Titik stasioner perlu diperiksa.', kartesius(6, { garis: [[-3, 3, -2, 0, 'biru']] })),
    debat('Ira dan Joni mencari sisi c dari a = 6, b = 9, tanpa sudut yang diketahui.', ['Ira: "Pakai aturan sinus."', 'Joni: "Perlu sudut dahulu; aturan sinus butuh pasangan sisi dan sudut."'], 1, 'Dengan hanya sisi, cari sudut lewat cosinus.'),
    debat('Kiki dan Lani menghitung a . b untuk a = (2, 3), b = (4, -1).', ['Kiki: "Hasilnya vektor (8, -3)."', 'Lani: "Hasilnya skalar 5."'], 1, '8 + (-3) = 5.'),
    debat('Made dan Nia membahas A dan B matriks 2x2.', ['Made: "AB = BA, seperti perkalian bilangan."', 'Nia: "Tidak selalu; urutan perkalian matriks penting."'], 1, 'Perkalian matriks tidak komutatif.'),
    debat('Oka dan Putri menilai matriks dengan determinan 0.', ['Oka: "Pasti punya invers."', 'Putri: "Tidak punya invers."'], 1, 'Determinan 0 berarti tidak dapat dibalik.'),
  ],
  bank: [
    isi('sin kuadrat + cos kuadrat = ...', '1', 'Identitas Pythagoras.'),
    isi('Dua matriks dapat dijumlahkan bila keduanya berukuran ...', ['sama'], 'Dimensi sama.'),
    isi('Turunan x^n adalah ... x^(n-1).', ['n'], 'Aturan pangkat.'),
    isi('sin t = 4/5 (t lancip). Berapa cos t? (pecahan)', '3/5', 'cos kuadrat = 1 - 16/25 = 9/25.', trig(4, 3, 5, { sorot: ['dep', 'mir'] })),
    isi('sin t = 12/13 (t lancip). Berapa cos t? (pecahan)', '5/13', '1 - 144/169 = 25/169.'),
    isi('Sudut A = 30, B = 90, a = 8. Berapa sisi b?', '16', '8 : (1/2).'),
    isi('Segitiga siku-siku di C dengan a = 5 dan b = 12. Berapa sisi c?', '13', 'Cosinus 90 = 0.'),
    isi('Periode y = 4 sin(2x)? (tulis pi)', ['pi', 'π'], '2 pi : 2.'),
    isi('Fungsi y = A sin(Bx) berperiode pi/3. Berapa B?', '6', '2 pi : B = pi/3.'),
    isi('lim (x menuju 5) dari (x^2 - 25)/(x - 5)?', '10', 'x + 5.'),
    isi('lim (x menuju 6) dari (x^2 - 36)/(x - 6)?', '12', 'x + 6.'),
    isi('lim (x menuju tak hingga) dari (6x^2 + 1)/(2x^2 + 7)?', '3', '6/2.'),
    isi('lim (x menuju 2) dari 9?', '9', 'Fungsi konstan.'),
    isi('Turunan f(x) = x^3 di x = 3?', '27', '3 x 9.'),
    isi('Turunan f(x) = 4x^2 + x di x = 2?', '17', '8x + 1 = 17.'),
    isi('Turunan konstan 12?', '0', 'Konstan: 0.'),
    isi('Gradien f(x) = x^2 - 6x di x = 5?', '4', '2x - 6.', kartesius(6, { garis: [[-4, 3, -3, 1, 'biru']] })),
    isi('Titik stasioner f(x) = x^2 - 10x di x = ?', '5', '2x - 10 = 0.'),
    isi('Vektor (6, 8) berpanjang?', '10', 'akar(36 + 64).'),
    isi('Vektor (5, 12) berpanjang?', '13', 'akar(25 + 144).'),
    isi('a = (1, 4) dan b = (3, 2). Berapa a . b?', '11', '3 + 8.'),
    isi('a = (p, 2) dan b = (3, 5), a . b = 16. Berapa p?', '2', '3p + 10 = 16.'),
    isi('Determinan [[3, 5], [1, 4]]?', '7', '12 - 5.', tabel([['', 'kol 1', 'kol 2'], ['baris 1', 3, 5], ['baris 2', 1, 4]])),
    isi('Determinan [[2, 4], [1, 2]]?', '0', '4 - 4.'),
    isi('Matriks [[x, 2], [3, 5]] berdeterminan 14. Berapa x?', '4', '5x - 6 = 14.'),
    isi('Matriks [[2, 4], [1, 2]] punya invers? (ya/tidak)', ['tidak'], 'Determinan 0.'),
    pg('Rumus aturan cosinus ...', ['c^2 = a^2 + b^2 - 2ab cos C', 'c^2 = a^2 + b^2', 'c = a + b', 'a / sin A = b / sin B'], 0, 'Dua sisi dan sudut apit.'),
    pg('Diketahui dua sudut dan satu sisi. Dipakai ...', ['aturan sinus', 'aturan cosinus', 'teorema luas', 'tidak bisa'], 0, 'Pasangan sisi-sudut.'),
    pg('Bentuk yang BUKAN tak tentu ...', ['5/0', '0/0', 'tak hingga per tak hingga', 'tak hingga dikurangi tak hingga'], 0, '5/0 bukan bentuk tak tentu.'),
    pg('Hasil substitusi limit 0/0 berarti ...', ['perlu disederhanakan lebih lanjut', 'limit tidak ada', 'limit nol', 'limit satu'], 0, 'Tak tentu.'),
    pg('Jika f\'(x) < 0 pada suatu interval, fungsi ...', ['turun', 'naik', 'konstan', 'tidak terdefinisi'], 0, 'Gradien negatif.'),
    pg('Titik stasioner f\'(x) = 0 adalah ...', ['belum pasti maksimum', 'pasti maksimum', 'pasti minimum', 'pasti titik belok'], 0, 'Bisa maksimum, minimum, atau belok.'),
    pg('Hasil kali titik dua vektor berupa ...', ['skalar', 'vektor', 'matriks', 'titik'], 0, 'Satu angka.'),
    pg('Perkalian matriks AB dan BA umumnya ...', ['berbeda', 'sama', 'selalu nol', 'selalu identitas'], 0, 'Tidak komutatif.'),
    pg('Matriks persegi yang tidak punya invers ...', ['berdeterminan 0', 'berdeterminan 1', 'berukuran 1', 'berdeterminan negatif'], 0, 'Determinan 0.'),
    pg('Siswa: "aturan sinus untuk tiga sisi saja". Penilaian ...', ['salah; pakai aturan cosinus', 'benar', 'benar untuk siku-siku', 'benar bila sama sisi'], 0, 'Perlu sudut.'),
    pg('Siswa: "limit 0/0 tidak ada". Penilaian ...', ['salah; bentuk tak tentu', 'benar', 'benar untuk kuadrat', 'benar bila x menuju 0'], 0, 'Sederhanakan dulu.'),
    gen('turunanTitik'),
    gen('titikStasioner'),
    gen('turunanPangkat'),
    gen('limitFaktor'),
    gen('limitTakHingga'),
    gen('dotProduk'),
    gen('panjangVektor'),
    gen('determinan'),
    gen('cariSel'),
    gen('cosDariSin'),
    gen('aturanSinus'),
    gen('periodeSin'),
  ],
}
