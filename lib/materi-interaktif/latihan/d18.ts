import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { sebar, tabel } from '../gambar'

/**
 * Bahan latihan D-18 (Data: membandingkan pemusatan dan penyebaran antar kelompok).
 *
 * Konsep yang diuji bank soal topik ini: mean, median, modus, jangkauan
 * (hitungan dan definisi); sebaran = seberapa lebar data tersebar, BUKAN
 * letak pusat; dua kelompok bisa bermean sama tetapi sebarannya jauh berbeda;
 * kelompok berjangkauan kecil lebih konsisten/seragam/stabil/dapat
 * diprediksi (pemasok, mesin, aplikasi, toko, tim, bengkel); jangkauan besar
 * bukan berarti lebih produktif atau lebih baik; laporan yang hanya memuat
 * rata-rata bisa menyesatkan; median dan IQR lebih tahan nilai ekstrem
 * daripada mean dan jangkauan; Q1, Q2, Q3 dan IQR = Q3 - Q1 (separuh bawah
 * dan separuh atas, data ganjil dan genap); jangkauan sama belum tentu
 * bentuk sebaran sama; membandingkan secara adil butuh pemusatan DAN
 * penyebaran. Salah paham: rata-rata sama berarti sebaran sama, cukup
 * membandingkan rata-rata atau nilai tertinggi, mean selalu lebih baik
 * daripada median, jangkauan besar berarti siswa terbaik.
 *
 * `GEN.iqrGanjil`, `GEN.iqrGenap`, `GEN.selisihJangkauan`, `GEN.dataHilangSama`,
 * `GEN.jangkauanEkstrem`, `GEN.pilihKonsisten`.
 */
const JS = String.raw`
function dKmS(x){return String(Math.round(x*100)/100).replace('.',',')}
function dUrut(a){return a.slice().sort(function(x,y){return x-y})}
function dMed(u){var n=u.length;return n%2?u[(n-1)/2]:(u[n/2-1]+u[n/2])/2}
GEN.iqrGanjil=function(){
  var u=[rnd(4,20)],i;
  for(i=1;i<7;i++)u.push(u[i-1]+rnd(1,6));
  var q1=u[1],q3=u[5],hi=Math.ceil((u[6]+1)/10)*10;
  return {t:'isi',q:'Data (sudah terurut): '+u.join(', ')+'. Berapakah jangkauan interkuartil (IQR = Q3 - Q1)?',a:[String(q3-q1)],e:'Median '+u[3]+'. Q1 = median '+u.slice(0,3).join(', ')+' = '+q1+'. Q3 = median '+u.slice(4).join(', ')+' = '+q3+'. IQR = '+q3+' - '+q1+' = '+(q3-q1)+'.',g:{k:'sebar',baris:[{l:'Data',d:u,w:'hijau'}],lo:0,hi:hi,langkah:hi>40?10:5,kotak:true}};
};
GEN.iqrGenap=function(){
  var u=[rnd(2,14)],i;
  for(i=1;i<8;i++)u.push(u[i-1]+2*rnd(1,3));
  var q1=(u[1]+u[2])/2,q3=(u[5]+u[6])/2,hi=Math.ceil((u[7]+1)/10)*10;
  return {t:'isi',q:'Data (sudah terurut): '+u.join(', ')+'. Berapakah jangkauan interkuartil (IQR)? (boleh desimal dengan koma)',a:[dKmS(q3-q1)],e:'Q1 = median '+u.slice(0,4).join(', ')+' = '+dKmS(q1)+'. Q3 = median '+u.slice(4).join(', ')+' = '+dKmS(q3)+'. IQR = '+dKmS(q3)+' - '+dKmS(q1)+' = '+dKmS(q3-q1)+'.',g:{k:'sebar',baris:[{l:'Data',d:u,w:'hijau'}],lo:0,hi:hi,langkah:hi>40?10:5,kotak:true}};
};
GEN.selisihJangkauan=function(){
  var m=rnd(60,90),a=rnd(2,5),b=2*rnd(6,14);
  var A=[m-a,m-1,m,m+1,m+a],B=[m-b,m-2,m,m+2,m+b];
  return {t:'isi',q:'Dua kelompok bermean sama, '+m+'. Kelompok A: '+A.join(', ')+'. Kelompok B: '+B.join(', ')+'. Berapa selisih jangkauan B dan A?',a:[String(2*b-2*a)],e:'Jangkauan A = '+(2*a)+', jangkauan B = '+(2*b)+'. Selisihnya '+(2*b)+' - '+(2*a)+' = '+(2*b-2*a)+'.',g:{k:'sebar',baris:[{l:'A',d:A,w:'biru'},{l:'B',d:B,w:'merah'}],lo:Math.floor((m-b-2)/10)*10,hi:Math.ceil((m+b+2)/10)*10,langkah:10,jk:true,rata:true}};
};
GEN.dataHilangSama=function(){
  var m,b4,x,t=0;
  do{
    m=rnd(60,80);b4=[];var s=0,i;
    for(i=0;i<4;i++){var v=m+rnd(-15,15);b4.push(v);s+=v}
    x=5*m-s;t++;
  }while((Math.abs(x-m)>25||x<20||x>100)&&t<200);
  var A=[m-6,m-2,m,m+3,m+5],B=b4.concat([x]),u=dUrut(B),jk=u[4]-u[0];
  return {t:'isi',q:'Kelompok A: '+A.join(', ')+' (mean '+m+'). Kelompok B: '+b4.join(', ')+', dan satu nilai lagi, dan mean B sama dengan mean A. Berapa jangkauan B?',a:[String(jk)],e:'Jumlah B = 5 x '+m+' = '+(5*m)+', jadi nilai yang hilang '+x+'. Data B terurut: '+u.join(', ')+'. Jangkauan = '+u[4]+' - '+u[0]+' = '+jk+'.'};
};
GEN.jangkauanEkstrem=function(){
  var b=rnd(70,85),a=[b,b+rnd(1,3),b+rnd(3,5),b+rnd(5,7),b+rnd(7,9)],x=rnd(150,220),all=a.concat([x]),u=dUrut(a),jk=x-u[0];
  return {t:'isi',q:'Nilai 6 siswa: '+all.join(', ')+'. Nilai '+x+' adalah kesalahan catat yang belum dikoreksi. Berapa jangkauan seluruh data ini?',a:[String(jk)],e:'Terbesar '+x+', terkecil '+u[0]+'. Jangkauan = '+x+' - '+u[0]+' = '+jk+'. Tanpa nilai '+x+', jangkauannya hanya '+(u[4]-u[0])+'.'};
};
GEN.pilihKonsisten=function(){
  var m=rnd(40,90),k=rnd(0,1),kecil=rnd(3,8),besar=kecil*rnd(4,7);
  var N=['Kelas A','Kelas B'],jk=[0,0];jk[k]=kecil;jk[1-k]=besar;
  var o=[N[0],N[1],'Sama konsisten, karena rata-ratanya sama'];
  return {t:'pg',q:N[0]+' dan '+N[1]+' sama-sama rata-rata '+m+'. Jangkauan '+N[0]+' = '+jk[0]+' dan jangkauan '+N[1]+' = '+jk[1]+'. Nilai kelas mana yang lebih seragam?',o:o,a:k,e:'Jangkauan lebih kecil berarti sebaran lebih sempit, jadi lebih seragam: '+N[k]+' ('+kecil+' dibanding '+besar+').',g:{k:'tabel',baris:[['','Rata-rata','Jangkauan'],[N[0],String(m),String(jk[0])],[N[1],String(m),String(jk[1])]]}};
};
`

export const DATA_D18: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Sebaran data menunjukkan seberapa lebar data tersebar, bukan letak pusat data.', true, 'Pusat dan sebaran adalah dua hal yang berbeda.'),
    bs('Jangkauan adalah ukuran penyebaran data.', true, 'Terbesar dikurangi terkecil: seberapa lebar data.'),
    bs('Mean, median, dan modus termasuk ukuran penyebaran.', false, 'Ketiganya ukuran pemusatan.'),
    bs('Dua kelompok yang bermean sama pasti memiliki sebaran yang sama.', false, 'Rata-rata sama, sebaran bisa jauh berbeda.', sebar([{ l: 'A', d: [70, 73, 75, 77, 80], w: 'biru' }, { l: 'B', d: [50, 65, 75, 85, 100], w: 'merah' }], 40, 110, { langkah: 10, jk: true, rata: true })),
    bs('Dua kelompok bisa bermean sama tetapi berjangkauan jauh berbeda.', true, 'Mean 75 untuk keduanya, jangkauan 10 dan 50.'),
    bs('Untuk membandingkan konsistensi dua kelompok, membandingkan rata-rata saja sudah cukup.', false, 'Sebaran juga harus dilihat.'),
    bs('Kelompok berjangkauan lebih kecil (dengan rata-rata sama) lebih seragam.', true, 'Sebarannya lebih sempit.'),
    bs('Jangkauan yang lebih besar berarti mesin lebih produktif.', false, 'Jangkauan besar hanya berarti hasilnya kurang stabil.'),
    bs('Pemasok dengan jangkauan waktu kirim kecil lebih dapat diprediksi.', true, 'Waktu kirimnya lebih konsisten.'),
    bs('Jangkauan 6 lebih lebar dari jangkauan 1, jadi data berjangkauan 6 lebih bervariasi.', true, 'Dengan rata-rata sama, jangkauan besar berarti lebih tersebar.'),
    bs('Laporan yang hanya menyebut rata-rata dua kelompok bisa menyesatkan.', true, 'Sebaran kedua kelompok mungkin sangat berbeda.'),
    bs('Rata-rata gaji dua divisi sama berarti kesenjangan gajinya sama.', false, 'Kesenjangan terlihat dari sebaran, bukan rata-rata.'),
    bs('Median lebih tahan terhadap nilai ekstrem daripada mean.', true, 'Median hanya bergantung pada posisi data.'),
    bs('Jangkauan sangat dipengaruhi nilai ekstrem karena hanya memakai nilai terbesar dan terkecil.', true, 'Satu nilai ekstrem langsung memperbesar jangkauan.', sebar([{ l: 'Data', d: [78, 80, 85, 88, 90, 95, 300], w: 'oranye' }], 60, 300, { langkah: 60, jk: true, kotak: true })),
    bs('IQR lebih tahan nilai ekstrem daripada jangkauan.', true, 'IQR hanya menghitung sebaran bagian tengah data.'),
    bs('IQR dihitung dari Q3 dikurangi Q1.', true, 'Q3 - Q1.'),
    bs('Q1 adalah median separuh data bagian bawah.', true, 'Q3 adalah median separuh bagian atas.'),
    bs('Untuk data 10, 12, 15, 18, 20, 22, 25, nilai Q1 adalah 12.', true, 'Median 10, 12, 15 adalah 12.', sebar([{ l: 'Data', d: [10, 12, 15, 18, 20, 22, 25], w: 'hijau' }], 0, 30, { langkah: 10, kotak: true })),
    bs('Mean selalu ukuran pemusatan yang lebih baik daripada median untuk semua data.', false, 'Untuk data bernilai ekstrem, median lebih mewakili.'),
    bs('Jika jangkauan dua kelompok sama, bentuk sebaran keduanya pasti identik.', false, 'Nilai di antara nilai terbesar dan terkecil bisa tersebar berbeda.', sebar([{ l: 'C', d: [60, 60, 80, 100, 100], w: 'biru' }, { l: 'D', d: [60, 70, 80, 90, 100], w: 'merah' }], 50, 110, { langkah: 10, jk: true })),
    bs('Kelas berjangkauan paling besar pasti punya siswa-siswa terbaik.', false, 'Jangkauan besar hanya berarti nilai menyebar lebar.'),
    bs('Perbandingan dua kelompok yang adil memakai ukuran pemusatan dan ukuran penyebaran.', true, 'Keduanya saling melengkapi.'),
  ],
  debat: [
    debat('Dedi dan Eka membaca dua kelas yang sama-sama bermean 75.', ['Dedi: "Kedua kelas performanya sama."', 'Eka: "Belum tentu; lihat juga jangkauannya."'], 1, 'Mean sama tidak berarti sebaran sama.', sebar([{ l: 'A', d: [70, 73, 75, 77, 80], w: 'biru' }, { l: 'B', d: [50, 65, 75, 85, 100], w: 'merah' }], 40, 110, { langkah: 10, jk: true, rata: true })),
    debat('Gita dan Hadi memilih pemasok yang waktu kirimnya paling pasti. X berkisar 3 sampai 5 hari, Y berkisar 1 sampai 7 hari, rata-rata sama 4.', ['Gita: "Y, pernah tiba paling cepat."', 'Hadi: "X, jangkauannya kecil sehingga lebih pasti."'], 1, 'Untuk kepastian, pilih sebaran kecil.'),
    debat('Ira dan Joni menanggapi mesin B yang berjangkauan lebih besar dari mesin A.', ['Ira: "Mesin B lebih produktif."', 'Joni: "Mesin B hasilnya kurang stabil."'], 1, 'Jangkauan menunjukkan sebaran, bukan banyaknya hasil.'),
    debat('Kiki dan Lani melihat satu curah hujan 300 mm di antara data 78 sampai 95 mm. Mereka ingin menilai variasi curah hujan yang normal.', ['Kiki: "Pakai jangkauan, memakai semua nilai."', 'Lani: "Pakai IQR, tidak terseret nilai ekstrem."'], 1, 'IQR hanya melihat bagian tengah data.'),
    debat('Made dan Nia membaca laporan "rata-rata gaji dua divisi sama-sama Rp6.000.000".', ['Made: "Laporan ini sudah lengkap."', 'Nia: "Belum, sebaran gajinya tidak disebut."'], 1, 'Rata-rata saja bisa menyesatkan.'),
    debat('Oka dan Putri menghitung IQR data 6, 8, 10, 12, 14, 16, 18.', ['Oka: "IQR = 18 - 6 = 12."', 'Putri: "IQR = Q3 - Q1 = 16 - 8 = 8."'], 1, '18 - 6 adalah jangkauan, bukan IQR.', sebar([{ l: 'Data', d: [6, 8, 10, 12, 14, 16, 18], w: 'hijau' }], 0, 20, { langkah: 5, kotak: true })),
  ],
  bank: [
    isi('Selisih nilai terbesar dan terkecil disebut ...', ['jangkauan', 'range'], 'Jangkauan.'),
    isi('Jumlah seluruh data dibagi banyak data menghasilkan ... (mean / median / modus)', ['mean'], 'Itu rata-rata.'),
    isi('Mean dihitung dengan menjumlahkan semua data lalu membaginya dengan ... data.', ['banyak', 'banyaknya'], 'Dibagi banyak data.'),
    isi('Data 60, 70, 70, 80, 90. Berapa mean?', '74', '370 : 5 = 74.'),
    isi('Data 60, 70, 70, 80, 90. Berapa median?', '70', 'Nilai ketiga dari lima.'),
    isi('Data 60, 70, 70, 80, 90. Berapa modus?', '70', '70 muncul dua kali.'),
    isi('Data 60, 70, 70, 80, 90. Berapa jangkauan?', '30', '90 - 60 = 30.', sebar([{ l: 'Nilai', d: [60, 70, 70, 80, 90], w: 'biru' }], 50, 100, { langkah: 10, jk: true, rata: true })),
    isi('Data 55, 65, 65, 75, 90. Berapa mean?', '70', '350 : 5 = 70.'),
    isi('Data 55, 65, 65, 75, 90. Berapa jangkauan?', '35', '90 - 55 = 35.'),
    isi('Data kelompok A: 40, 45, 50, 55, 60. Berapa mean?', '50', '250 : 5 = 50.'),
    isi('Kelompok A: 40, 45, 50, 55, 60 dan kelompok B: 20, 35, 50, 65, 80. Berapa jangkauan B?', '60', '80 - 20 = 60.', sebar([{ l: 'A', d: [40, 45, 50, 55, 60], w: 'biru' }, { l: 'B', d: [20, 35, 50, 65, 80], w: 'merah' }], 10, 90, { langkah: 10, jk: true, rata: true })),
    isi('Kelompok A: 40, 45, 50, 55, 60 dan kelompok B: 20, 35, 50, 65, 80. Berapa selisih jangkauan B dan A?', '40', '60 - 20 = 40.'),
    isi('Data (urut) 10, 12, 15, 18, 20, 22, 25. Berapa median?', '18', 'Nilai keempat dari tujuh.'),
    isi('Data (urut) 10, 12, 15, 18, 20, 22, 25. Berapa Q1?', '12', 'Median dari 10, 12, 15.'),
    isi('Data (urut) 10, 12, 15, 18, 20, 22, 25. Berapa IQR?', '10', 'Q3 = 22, Q1 = 12, jadi IQR = 10.', sebar([{ l: 'Data', d: [10, 12, 15, 18, 20, 22, 25], w: 'hijau' }], 0, 30, { langkah: 10, kotak: true })),
    isi('Data (urut) 4, 6, 8, 10, 12, 14, 16, 18. Berapa median? (boleh desimal dengan koma)', ['11'], '(10 + 12) : 2 = 11.'),
    isi('Data (urut) 4, 6, 8, 10, 12, 14, 16, 18. Berapa IQR?', '8', 'Q1 = 7 dan Q3 = 15; 15 - 7 = 8.'),
    isi('Data (urut) 6, 8, 10, 12, 14, 16, 18. Berapa IQR?', '8', 'Q1 = 8 dan Q3 = 16.'),
    isi('Data nilai 70, 72, 74, 76, 78, 200. Berapa jangkauannya?', '130', '200 - 70 = 130.'),
    isi('Data 70, 72, 74, 76, 78, 200. Berapa mean?', '95', '570 : 6 = 95.'),
    isi('Data pengunjung 25, 28, 30, 32, 35, 38, 40. Berapa median?', '32', 'Nilai keempat dari tujuh.'),
    isi('Waktu tempuh 15, 15, 18, 20, 22, 90. Berapa median? (boleh desimal dengan koma)', ['19'], '(18 + 20) : 2 = 19.'),
    isi('Layanan bank 3, 4, 4, 5, 5, 6, 6, 7 menit. Berapa mean?', '5', '40 : 8 = 5.'),
    pg('Manakah yang merupakan ukuran PENYEBARAN data?', ['Jangkauan', 'Mean', 'Median', 'Modus'], 0, 'Jangkauan menunjukkan lebar sebaran; yang lain menunjukkan pusat.'),
    pg('Mana yang menyatakan nilai tengah setelah data diurutkan?', ['Median', 'Mean', 'Modus', 'Jangkauan'], 0, 'Itu median.'),
    pg('Modus data 20, 25, 25, 30, 30, 30 adalah ...', ['30', '25', '20', '28'], 0, '30 muncul tiga kali.'),
    pg('Modus data 2, 3, 3, 3, 4, 5 adalah ...', ['3', '2', '5', '4'], 0, '3 muncul tiga kali.'),
    pg('Kelas C: 65, 70, 75, 80, 85. Kelas D: 55, 65, 75, 85, 95. Rata-rata sama, 75. Kesimpulan yang tepat ...', ['Kelas C lebih seragam karena sebarannya lebih kecil', 'Keduanya identik karena rata-ratanya sama', 'Kelas D lebih baik karena nilai tertingginya 95', 'Rata-rata sama berarti sebaran sama'], 0, 'Jangkauan C = 20, D = 40.', sebar([{ l: 'C', d: [65, 70, 75, 80, 85], w: 'biru' }, { l: 'D', d: [55, 65, 75, 85, 95], w: 'merah' }], 40, 110, { langkah: 10, jk: true, rata: true })),
    pg('Tim voli A berkisar 170-180 cm dan tim B berkisar 155-195 cm, rata-rata sama 175 cm. Pernyataan yang tepat ...', ['Tim A lebih seragam, tim B lebih bervariasi', 'Kedua tim identik', 'Tim B lebih baik karena lebih tinggi', 'Sebaran tidak bisa disimpulkan dari kisaran'], 0, 'Kisaran tim A 10, tim B 40.'),
    pg('Toko X menjual 95-105 roti per hari dan toko Y 40-160 roti per hari, rata-rata sama 100. Yang tepat ...', ['Toko X lebih stabil, toko Y lebih fluktuatif', 'Pola penjualan kedua toko sama', 'Toko Y lebih untung karena pernah menjual 160', 'Rata-rata sama membuktikan strategi sama'], 0, 'Jangkauan X = 10, Y = 120.'),
    pg('Pabrik P: berat roti 195-205 g. Pabrik Q: 150-250 g. Rata-rata sama 200 g. Yang tepat ...', ['P lebih seragam, Q lebih bervariasi', 'Kualitas kedua pabrik identik', 'Q lebih baik karena ada roti 250 g', 'Sebaran tidak bisa disimpulkan'], 0, 'Jangkauan P = 10, Q = 100.'),
    pg('Mesin A berkisar 98-102 unit, mesin B 70-130 unit, rata-rata sama 100. Untuk lini presisi tinggi, pilih ...', ['Mesin A, hasilnya lebih stabil', 'Mesin B, pernah mencapai 130 unit', 'Keduanya sama baik', 'Mesin B, karena jangkauannya besar'], 0, 'Jangkauan A = 4, B = 60.'),
    pg('Aplikasi Alpha berskor 75-85 dan Beta 40-100, rata-rata sama 80. Untuk hasil belajar paling konsisten pilih ...', ['Alpha', 'Beta', 'Keduanya sama baik', 'Tidak bisa disimpulkan'], 0, 'Jangkauan Alpha 10, Beta 60.'),
    pg('Bengkel Cepat 55-65 menit dan Bengkel Prima 20-100 menit, rata-rata sama 60. Pelanggan yang mengutamakan kepastian waktu memilih ...', ['Bengkel Cepat', 'Bengkel Prima', 'Sama saja', 'Tidak bisa ditentukan'], 0, 'Jangkauan Cepat 10, Prima 80.'),
    pg('Pemasok X: 3, 4, 4, 5, 4. Pemasok Y: 1, 2, 4, 6, 7. Rata-rata sama 4. Yang paling tepat dipilih untuk kepastian ...', ['X, jangkauan 2 dibanding 6', 'Y, pernah 1 hari', 'Sama saja, rata-rata sama', 'Tidak bisa ditentukan'], 0, 'Jangkauan X = 2, Y = 6.', sebar([{ l: 'X', d: [3, 4, 4, 5, 4], w: 'biru' }, { l: 'Y', d: [1, 2, 4, 6, 7], w: 'merah' }], 0, 8, { langkah: 1, jk: true, rata: true })),
    pg('Desa Makmur panen 2-8 ton dan Desa Sumber 4,5-5,5 ton, rata-rata sama 5 ton. Penyuluhan diprioritaskan untuk ...', ['Desa Makmur, ketimpangannya lebih besar', 'Desa Sumber, hasilnya lebih kecil', 'Tidak ada, rata-ratanya sama', 'Tidak bisa ditentukan'], 0, 'Jangkauan Makmur 6, Sumber 1.'),
    pg('Jurnalis menulis "rata-rata pendapatan Desa A dan B sama-sama Rp3.000.000, jadi kesejahteraannya setara". Kelemahan utamanya ...', ['Mengabaikan sebaran atau ketimpangan pendapatan', 'Rata-rata tidak boleh dihitung', 'Sudah benar sepenuhnya', 'Hanya salah bila jumlah penduduk berbeda'], 0, 'Sebaran bisa sangat berbeda.'),
    pg('Laporan hanya menyebut rata-rata gaji dua divisi, sama-sama Rp6.000.000. Risikonya ...', ['Menyesatkan; sebaran gaji bisa sangat berbeda', 'Tidak ada risiko', 'Hanya berisiko bila jumlah karyawan berbeda', 'Rata-rata adalah satu-satunya ukuran penting'], 0, 'Sebaran perlu dilaporkan.'),
    pg('Tiga kelas bermean 78 dengan jangkauan P = 8, Q = 20, R = 45. Kesimpulan paling tepat ...', ['P paling seragam, R paling bervariasi', 'Ketiganya identik', 'R punya siswa terbaik', 'Jangkauan tidak relevan'], 0, 'Jangkauan paling kecil, paling seragam.', tabel([['Kelas', 'P', 'Q', 'R'], ['Rata-rata', '78', '78', '78'], ['Jangkauan', '8', '20', '45']])),
    pg('Gaji 5, 5, 6, 6, 7, 45 (juta). Ukuran pemusatan yang paling mewakili gaji tipikal ...', ['Median', 'Mean', 'Jangkauan', 'Modus selalu'], 0, 'Median tidak terseret nilai 45.'),
    pg('Untuk melihat variasi curah hujan NORMAL (satu bulan badai ekstrem), ukuran penyebaran yang tepat ...', ['IQR', 'Jangkauan', 'Mean', 'Modus'], 0, 'IQR menghitung sebaran bagian tengah.'),
    pg('Pernyataan yang BENAR tentang ketahanan terhadap nilai ekstrem ...', ['Median lebih tahan daripada mean', 'Jangkauan lebih tahan daripada IQR', 'Mean dan median selalu sama', 'IQR sangat rentan terhadap satu nilai ekstrem'], 0, 'Median dan IQR bergantung pada posisi data.'),
    pg('Siswa: "Karena mean memakai semua nilai, mean SELALU lebih baik daripada median." Penilaian ...', ['Salah; untuk data berekstrem, median lebih mewakili', 'Benar tanpa terkecuali', 'Salah karena median juga memakai semua nilai', 'Benar hanya untuk data genap'], 0, 'Mean mudah terseret nilai ekstrem.'),
    pg('Untuk menyimpulkan perbandingan dua kelompok secara adil, ...', ['bandingkan pemusatan DAN penyebaran', 'cukup bandingkan rata-rata', 'cukup bandingkan nilai tertinggi', 'cukup bandingkan jangkauan'], 0, 'Keduanya memberi informasi berbeda.'),
    pg('Dua kelompok berjangkauan sama, belum tentu ...', ['bentuk sebarannya identik', 'jangkauannya 0', 'rata-ratanya berbeda', 'datanya sama'], 0, 'Nilai di antara ujung bisa tersebar berbeda.', sebar([{ l: 'C', d: [60, 60, 80, 100, 100], w: 'biru' }, { l: 'D', d: [60, 70, 80, 90, 100], w: 'merah' }], 50, 110, { langkah: 10, jk: true })),
    pg('Kabupaten M dan N sama-sama usia harapan hidup 70 tahun, tetapi sebaran di N jauh lebih lebar. Sikap yang tepat ...', ['Selidiki lebih lanjut kondisi di Kabupaten N', 'Anggap keduanya identik', 'N pasti lebih sehat', 'Sebaran tidak relevan'], 0, 'Rata-rata bisa menyembunyikan masalah.'),
    pg('Siswa: "Jika jangkauan kelompok X lebih besar dari Y (rata-rata sama), data X lebih tersebar." Penilaian ...', ['Benar', 'Salah'], 0, 'Jangkauan besar berarti lebih tersebar.'),
    gen('iqrGanjil'),
    gen('iqrGenap'),
    gen('selisihJangkauan'),
    gen('dataHilangSama'),
    gen('jangkauanEkstrem'),
    gen('pilihKonsisten'),
  ],
}
