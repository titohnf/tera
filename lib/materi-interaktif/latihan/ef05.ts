import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { himpBil, venn } from '../gambar'

/**
 * Bahan latihan EF-05 (Bilangan: gabungan dan irisan himpunan bilangan,
 * klasifikasi sifat bilangan lanjut).
 *
 * Konsep yang diuji bank soal topik ini: Asli {1, 2, 3, ...}, Cacah (plus 0),
 * Bulat (plus negatif), Rasional (a/b, b tidak 0, desimal berhenti atau
 * berulang), Irasional (tak bisa a/b, desimal tak berhenti dan tak berulang),
 * Real = Rasional gabungan Irasional; hierarki Asli di dalam Cacah di dalam
 * Bulat di dalam Rasional di dalam Real; irisan = anggota bersama, gabungan =
 * semua anggota tanpa duplikat; irisan rasional dan irasional kosong; irisan
 * himpunan bagian dengan himpunan induknya = himpunan bagian itu; akar dari
 * kuadrat sempurna rasional (akar 9 = 3, akar 100 = 10) sedangkan akar 7,
 * akar 11, akar 50 irasional; 0,454545... dan 0,333... rasional; sifat
 * operasi: rasional + irasional = irasional, rasional taknol x irasional =
 * irasional (nol adalah pengecualian), dua irasional bisa berjumlah atau
 * berhasil kali rasional (4 - akar 5 + akar 5 = 4, akar 3 x akar 27 = 9).
 * Salah paham: 0 asli, -8 bukan bulat, tanda akar berarti irasional, desimal
 * tak berhenti berarti irasional, irasional bagian dari rasional, jumlah dan
 * hasil kali irasional selalu irasional.
 *
 * Jawaban daftar anggota diketik dipisah koma (mis. 4,8); irisan kosong
 * dijawab kosong. `GEN.irisanHimp`, `GEN.gabunganHimp`, `GEN.banyakRasional`,
 * `GEN.pilihIrasional`, `GEN.akarKali`, `GEN.klasifikasi`.
 */
const JS = String.raw`
function urutN(a){return a.slice().sort(function(x,y){return x-y})}
function buatDuaHimp(){
  var pool=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],a,b,i,k=rnd(2,4);
  var umum=sampel(pool,k),sisa=pool.filter(function(x){return umum.indexOf(x)<0});
  var sa=sampel(sisa,rnd(1,3)),sb=sampel(sisa.filter(function(x){return sa.indexOf(x)<0}),rnd(1,3));
  return {a:urutN(umum.concat(sa)),b:urutN(umum.concat(sb)),umum:urutN(umum)};
}
GEN.irisanHimp=function(){
  var h=buatDuaHimp();
  return {t:'isi',q:'A = {'+h.a.join(', ')+'} dan B = {'+h.b.join(', ')+'}. Tentukan A irisan B. (ketik anggotanya dipisah koma, urut naik, mis. 3,5)',a:[h.umum.join(',')],e:'Irisan berisi anggota yang ada di A DAN B: '+h.umum.join(', ')+'.',g:{k:'venn',a:h.a,b:h.b,nama:['A','B'],sorot:'irisan'}};
};
GEN.gabunganHimp=function(){
  var h=buatDuaHimp(),u=urutN(h.a.concat(h.b.filter(function(x){return h.a.indexOf(x)<0})));
  return {t:'isi',q:'A = {'+h.a.join(', ')+'} dan B = {'+h.b.join(', ')+'}. Tentukan A gabungan B. (ketik anggotanya dipisah koma, urut naik)',a:[u.join(',')],e:'Gabungan memuat semua anggota tanpa duplikat: '+u.join(', ')+'.',g:{k:'venn',a:h.a,b:h.b,nama:['A','B'],sorot:'gabungan'}};
};
GEN.banyakRasional=function(){
  var K=[4,9,16,25,36,49,64,81,100],N=[2,3,5,6,7,8,10,11,12,13,15],r=rnd(1,3),n=rnd(1,3),ang=sampel(K,r).map(function(x){return {v:x,rs:true}}).concat(sampel(N,n).map(function(x){return {v:x,rs:false}}));
  ang=shuffle(ang);
  return {t:'isi',q:'Himpunan T = {'+ang.map(function(x){return 'akar '+x.v}).join(', ')+'}. Berapa banyak anggota T yang merupakan bilangan RASIONAL?',a:[String(r)],e:'Akar dari kuadrat sempurna adalah bilangan rasional: '+ang.filter(function(x){return x.rs}).map(function(x){return 'akar '+x.v+' = '+Math.round(Math.sqrt(x.v))}).join(', ')+'. Yang lain irasional.'};
};
GEN.pilihIrasional=function(){
  var K=[4,9,16,25,36,49,64,81,100,121],N=[2,3,5,6,7,8,10,11,12,13,14,15,17,19],i=N[rnd(0,N.length-1)],r=sampel(K,2),o=['akar '+i,'akar '+r[0],'akar '+r[1],['1/3','0,25','-6','0,5'][rnd(0,3)]];
  return {t:'pg',q:'Manakah yang merupakan bilangan IRASIONAL?',o:o,a:0,e:'Akar '+i+' bukan akar dari kuadrat sempurna, jadi irasional. Akar '+r[0]+' = '+Math.round(Math.sqrt(r[0]))+' dan akar '+r[1]+' = '+Math.round(Math.sqrt(r[1]))+' rasional.'};
};
GEN.akarKali=function(){
  var P=[[2,8],[3,27],[5,20],[2,18],[3,12],[7,28],[2,50],[5,45],[3,48]],p=P[rnd(0,P.length-1)],h=Math.round(Math.sqrt(p[0]*p[1]));
  return {t:'isi',q:'Hitung akar '+p[0]+' dikali akar '+p[1]+'. Hasilnya bilangan bulat berapa?',a:[String(h)],e:'akar '+p[0]+' x akar '+p[1]+' = akar ('+p[0]+' x '+p[1]+') = akar '+(p[0]*p[1])+' = '+h+'. Dua irasional bisa berhasil kali rasional.'};
};
GEN.klasifikasi=function(){
  var B=[
    {l:'-15',jw:'bulat, bukan cacah',o:['bulat, bukan cacah','asli','cacah','irasional'],e:'Negatif termasuk bulat, bukan cacah.'},
    {l:'0',jw:'cacah, bukan asli',o:['cacah, bukan asli','asli','irasional','bulat negatif'],e:'Cacah dimulai dari 0.'},
    {l:'3/4',jw:'rasional, bukan bulat',o:['rasional, bukan bulat','bulat','asli','irasional'],e:'Pecahan yang tidak sama dengan bulat.'},
    {l:'akar 81',jw:'bilangan asli (akar 81 = 9)',o:['bilangan asli (akar 81 = 9)','irasional','pecahan non-bulat','bukan bilangan real'],e:'Akar 81 = 9.'},
    {l:'0,333...',jw:'rasional (sama dengan 1/3)',o:['rasional (sama dengan 1/3)','irasional','bulat','asli'],e:'Desimal berulang rasional.'},
    {l:'akar 12',jw:'irasional',o:['irasional','rasional','bulat','cacah'],e:'12 bukan kuadrat sempurna.'}
  ],d=B[rnd(0,B.length-1)];
  return {t:'pg',q:'Bilangan '+d.l+' termasuk ...',o:d.o,a:0,e:d.e};
};
`

export const DATA_EF05: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Himpunan bilangan asli adalah {1, 2, 3, ...}, tanpa 0.', true, 'Asli dimulai dari 1.'),
    bs('Himpunan bilangan cacah adalah {0, 1, 2, 3, ...}, termasuk 0.', true, 'Cacah = asli ditambah 0.'),
    bs('0 termasuk bilangan asli.', false, '0 termasuk cacah, bukan asli.'),
    bs('-8 bukan bilangan bulat karena bulat berarti positif utuh.', false, 'Bulat mencakup negatif, nol, dan positif.'),
    bs('Bilangan rasional dapat ditulis sebagai a/b dengan a, b bulat dan b tidak sama dengan 0.', true, 'Misalnya 3/4 dan -5/2.'),
    bs('Bilangan irasional adalah desimal tak berhenti dan tak berulang.', true, 'Misalnya akar 2 dan akar 11.'),
    bs('0,454545... (pola 45 berulang) adalah bilangan irasional.', false, 'Desimal berulang adalah rasional.'),
    bs('0,3333... adalah bilangan irasional karena tidak pernah berhenti.', false, 'Sama dengan 1/3, rasional.'),
    bs('Akar 9 irasional karena semua akar kuadrat irasional.', false, 'Akar 9 = 3, bilangan bulat.'),
    bs('Akar 100 irasional karena ada tanda akar.', false, 'Akar 100 = 10.'),
    bs('Akar 50 rasional karena 50 bilangan bulat.', false, '50 bukan kuadrat sempurna; akar 50 irasional.'),
    bs('Himpunan real adalah gabungan himpunan rasional dan himpunan irasional.', true, 'Tepat keduanya.', himpBil({ sorot: ['real'] })),
    bs('Himpunan rasional dan himpunan irasional saling lepas.', true, 'Irisannya himpunan kosong.', himpBil({ sorot: ['irasional'] })),
    bs('Himpunan irasional adalah himpunan bagian dari himpunan rasional.', false, 'Keduanya saling lepas.'),
    bs('Himpunan bulat bukan bagian dari himpunan real karena real sangat luas.', false, 'Bulat justru bagian dari real.'),
    bs('Hierarki: Asli di dalam Cacah di dalam Bulat di dalam Rasional di dalam Real.', true, 'Setiap himpunan bagian dari yang lebih besar.', himpBil({ titik: [{ l: '5', h: 'asli' }, { l: '0', h: 'cacah' }, { l: '-7', h: 'bulat' }, { l: '1/2', h: 'rasional' }, { l: '√5', h: 'irasional' }] })),
    bs('Irisan dua himpunan berisi anggota yang dimiliki bersama.', true, 'Bagian yang tumpang tindih.', venn([2, 4, 6, 8, 10], [4, 8, 12, 16], { nama: ['M', 'N'], sorot: 'irisan' })),
    bs('Gabungan dua himpunan berisi semua anggota kedua himpunan, tanpa duplikat.', true, 'Anggota bersama ditulis sekali.', venn([2, 4, 6, 8, 10], [4, 8, 12, 16], { nama: ['M', 'N'], sorot: 'gabungan' })),
    bs('Irisan himpunan asli dan himpunan bulat adalah himpunan kosong.', false, 'Irisannya himpunan asli, karena asli bagian dari bulat.'),
    bs('Jumlah satu bilangan rasional dan satu irasional selalu irasional.', true, '2 + akar 3 irasional.'),
    bs('Jumlah dua bilangan irasional selalu irasional.', false, '(4 - akar 5) + akar 5 = 4.'),
    bs('Hasil kali dua bilangan irasional selalu irasional.', false, 'Akar 3 x akar 27 = 9.'),
  ],
  debat: [
    debat('Dedi dan Eka mengklasifikasi 0.', ['Dedi: "0 bilangan asli."', 'Eka: "0 bilangan cacah, bukan asli."'], 1, 'Asli dimulai dari 1.'),
    debat('Gita dan Hadi menilai -8.', ['Gita: "-8 bukan bulat karena negatif."', 'Hadi: "-8 bilangan bulat."'], 1, 'Bulat mencakup negatif.'),
    debat('Ira dan Joni menilai 0,333...', ['Ira: "Irasional karena tak berhenti."', 'Joni: "Rasional, sama dengan 1/3."'], 1, 'Tak berhenti tetapi berulang.'),
    debat('Kiki dan Lani menilai akar 100.', ['Kiki: "Irasional karena ada tanda akar."', 'Lani: "Rasional, akar 100 = 10."'], 1, 'Tanda akar tidak otomatis irasional.'),
    debat('Made dan Nia menilai (4 - akar 5) + akar 5.', ['Made: "Irasional, dua irasional dijumlah."', 'Nia: "4, rasional."'], 1, 'Dua irasional bisa berjumlah rasional.'),
    debat('Oka dan Putri menentukan P irisan Q untuk P = {1, 2, 3, 4, 5} dan Q = {3, 4, 5, 6, 7}.', ['Oka: "{1, 2, 3, 4, 5, 6, 7}."', 'Putri: "{3, 4, 5}."'], 1, 'Itu irisan; yang pertama adalah gabungan.', venn([1, 2, 3, 4, 5], [3, 4, 5, 6, 7], { nama: ['P', 'Q'], sorot: 'irisan' })),
  ],
  bank: [
    isi('Himpunan bilangan yang merupakan gabungan rasional dan irasional disebut himpunan ... (real / bulat)', ['real'], 'Himpunan real.'),
    isi('Irisan himpunan rasional dan himpunan irasional adalah himpunan ...', ['kosong'], 'Tidak ada anggota bersama.'),
    isi('Irisan himpunan cacah dan himpunan irasional adalah himpunan ...', ['kosong'], 'Cacah termasuk rasional.'),
    isi('R = {2, 4, 6, 8} dan S = {1, 3, 5, 7}. Irisan R dan S adalah himpunan ...', ['kosong'], 'Tidak ada anggota bersama.', venn([2, 4, 6, 8], [1, 3, 5, 7], { nama: ['R', 'S'], sorot: 'irisan' })),
    isi('M = {2, 4, 6, 8, 10} dan N = {4, 8, 12, 16}. Tentukan M irisan N. (dipisah koma)', ['4,8'], 'Anggota bersama.', venn([2, 4, 6, 8, 10], [4, 8, 12, 16], { nama: ['M', 'N'], sorot: 'irisan' })),
    isi('M = {2, 4, 6, 8, 10} dan N = {4, 8, 12, 16}. Tentukan M gabungan N. (dipisah koma, urut naik)', ['2,4,6,8,10,12,16'], 'Semua anggota tanpa duplikat.'),
    isi('P = {1, 2, 3, 4, 5} dan Q = {3, 4, 5, 6, 7}. Tentukan P irisan Q. (dipisah koma)', ['3,4,5'], 'Anggota bersama.'),
    isi('P = {1, 2, 3, 4, 5} dan Q = {3, 4, 5, 6, 7}. Tentukan P gabungan Q. (dipisah koma)', ['1,2,3,4,5,6,7'], 'Semua anggota.'),
    isi('X = bilangan asli kurang dari 8, Y = kelipatan 3 dari 1 sampai 15. Tentukan X irisan Y. (dipisah koma)', ['3,6'], 'Kelipatan 3 yang kurang dari 8.'),
    isi('T = {akar 4, akar 9, akar 2, akar 25}. Berapa banyak anggota T yang rasional?', '3', 'Akar 4, akar 9, akar 25.'),
    isi('akar 3 dikali akar 27 = akar ... = ?', '9', 'akar 81 = 9.'),
    isi('Hasil kali akar 2 dan akar 8 adalah bilangan bulat berapa?', '4', 'akar 16 = 4.'),
    isi('Hasil dari (4 - akar 5) + akar 5 adalah ...', '4', 'Akar 5 saling menghapus.'),
    pg('Himpunan bilangan asli adalah ...', ['{1, 2, 3, 4, ...}', '{0, 1, 2, 3, ...}', '{..., -1, 0, 1, ...}', 'semua pecahan'], 0, 'Tanpa 0.'),
    pg('Himpunan bilangan cacah adalah ...', ['{0, 1, 2, 3, ...}', '{1, 2, 3, ...}', '{..., -1, 0, 1, ...}', 'semua pecahan'], 0, 'Termasuk 0.'),
    pg('Himpunan bilangan bulat adalah ...', ['{..., -2, -1, 0, 1, 2, ...}', '{0, 1, 2, ...}', '{1, 2, 3, ...}', 'semua pecahan'], 0, 'Negatif, nol, dan positif.'),
    pg('Bilangan rasional adalah bilangan yang ...', ['dapat dinyatakan a/b dengan a, b bulat dan b tidak 0', 'tidak dapat dinyatakan sebagai pecahan', 'hanya bilangan bulat', 'hanya desimal berhenti'], 0, 'Definisi rasional.'),
    pg('Bilangan irasional adalah bilangan yang ...', ['tidak dapat dinyatakan a/b, desimalnya tak berhenti dan tak berulang', 'dapat dinyatakan a/b', 'hanya bulat negatif', 'desimal berulang'], 0, 'Definisi irasional.'),
    pg('Bilangan yang rasional tetapi BUKAN cacah ...', ['-3', '0', '5', 'akar 2'], 0, 'Negatif bukan cacah.'),
    pg('Bilangan yang rasional tetapi BUKAN bulat ...', ['2/5', '-3', '0', '8'], 0, 'Pecahan non-bulat.'),
    pg('Bilangan yang cacah tetapi BUKAN asli ...', ['0', '1', '-1', '1/2'], 0, 'Cacah menambahkan 0.'),
    pg('Bilangan yang merupakan rasional ...', ['akar 64', 'akar 7', 'akar 11', 'akar 50'], 0, 'Akar 64 = 8.'),
    pg('Bilangan yang irasional ...', ['akar 11', 'akar 49', 'akar 100', '0,25'], 0, '11 bukan kuadrat sempurna.'),
    pg('Citra: "0,3333... irasional karena tidak berhenti." Penilaian ...', ['Salah; 0,333... = 1/3 rasional', 'Benar', 'Benar bila diulang tiga kali', 'Salah; itu bilangan bulat'], 0, 'Yang irasional tak berhenti dan tak berulang.'),
    pg('Dedi: "Akar 9 irasional karena semua akar kuadrat irasional." Penilaian ...', ['Salah; akar 9 = 3', 'Benar', 'Benar bila 9 ganjil', 'Salah; akar 9 = 4'], 0, 'Akar kuadrat sempurna rasional.'),
    pg('Eka: "Irasional bagian dari rasional karena sama-sama bilangan." Penilaian ...', ['Salah; keduanya saling lepas', 'Benar', 'Benar sebagian', 'Salah; rasional bagian dari irasional'], 0, 'Irisannya kosong.'),
    pg('Indra: "Bulat bukan bagian dari real karena real sangat luas." Penilaian ...', ['Salah; bulat bagian dari real', 'Benar', 'Salah; real bagian dari bulat', 'Benar bila real tak hingga'], 0, 'Setiap bulat adalah real.'),
    pg('Fajar: "1/2 bukan bilangan real karena real hanya bulat." Penilaian ...', ['Salah; 1/2 rasional dan karena itu real', 'Benar', 'Benar bila desimal', 'Tidak dapat dinilai'], 0, 'Rasional bagian dari real.'),
    pg('Gita: "-8 bukan bilangan bulat." Kekeliruannya ...', ['Bulat mencakup negatif, nol, dan positif', 'Tidak ada kekeliruan', '-8 bilangan cacah', '-8 irasional'], 0, 'Bulat termasuk negatif.'),
    pg('Joko: "Akar 100 irasional karena ada tanda akar." Kekeliruannya ...', ['Akar 100 = 10, tanda akar tidak otomatis irasional', 'Tidak ada kekeliruan', 'Akar 100 = 100', 'Akar 100 = 5'], 0, 'Kuadrat sempurna.'),
    pg('Alasan irisan rasional dan irasional selalu kosong ...', ['Keduanya didefinisikan saling melengkapi; tidak ada bilangan yang keduanya', 'Keduanya sama-sama bilangan', 'Keduanya himpunan hingga', 'Keduanya himpunan real'], 0, 'Definisi saling lepas.'),
    pg('Alasan gabungan rasional dan irasional tepat himpunan real ...', ['Real didefinisikan sebagai gabungan keduanya', 'Karena keduanya bilangan', 'Karena irisannya real', 'Karena selalu kosong'], 0, 'Tidak kurang, tidak lebih.'),
    pg('U = bilangan asli kurang dari 6, V = bilangan genap 1 sampai 10. Irisan U dan V ...', ['{2, 4}', '{1, 2, 3, 4, 5}', '{2, 4, 6}', '{6, 8, 10}'], 0, 'Genap yang kurang dari 6.'),
    pg('Irisan himpunan asli dan himpunan bulat ...', ['himpunan asli', 'himpunan kosong', 'himpunan bulat', 'himpunan cacah'], 0, 'Asli bagian dari bulat.'),
    pg('Irisan himpunan rasional dan himpunan real ...', ['himpunan rasional', 'himpunan kosong', 'himpunan irasional', 'himpunan real'], 0, 'Rasional bagian dari real.', himpBil({ sorot: ['rasional'] })),
    pg('x = 4 - akar 5 dan y = akar 5 (keduanya irasional). Apakah x + y pasti irasional? ...', ['Tidak; x + y = 4, rasional', 'Ya, jumlah irasional pasti irasional', 'Ya, karena ada akar', 'Tidak bisa dihitung'], 0, 'Akar 5 saling menghapus.'),
    pg('Hasil kali bilangan rasional NOL dengan bilangan irasional apa pun ...', ['0, yaitu rasional', 'irasional', 'tak terdefinisi', 'selalu 1'], 0, 'Pengecualian dari "rasional x irasional = irasional".'),
    pg('Pasangan irasional yang JUMLAHNYA rasional ...', ['(3 + akar 2) dan (3 - akar 2)', 'akar 2 dan akar 3', 'akar 5 dan akar 7', '2 + akar 2 dan akar 2'], 0, 'Jumlahnya 6.'),
    pg('Contoh yang menunjukkan TIDAK semua akar kuadrat irasional ...', ['akar 49', 'akar 7', 'akar 11', 'akar 2'], 0, 'Akar 49 = 7.'),
    pg('Selisih rasional dikurangi irasional (mis. 5 - akar 2) ...', ['selalu irasional', 'selalu rasional', 'selalu bulat', 'selalu nol'], 0, 'Sama seperti jumlahnya.'),
    pg('Rasional taknol dikali irasional ...', ['selalu irasional', 'selalu rasional', 'selalu bulat', 'selalu nol'], 0, 'Misalnya 3 akar 2.'),
    gen('irisanHimp'),
    gen('gabunganHimp'),
    gen('banyakRasional'),
    gen('pilihIrasional'),
    gen('akarKali'),
    gen('klasifikasi'),
  ],
}
