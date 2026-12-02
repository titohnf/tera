import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { histogram, sebar } from '../gambar'

/**
 * Bahan latihan EF-14 (Data dan peluang: ukuran pemusatan dan sebaran untuk
 * melengkapi data).
 *
 * Konsep yang diuji bank soal topik ini: mean = jumlah : banyak data; median
 * = nilai tengah setelah diurutkan (data genap: rata-rata dua nilai tengah,
 * bukan salah satu); modus = nilai tersering (bisa dua, bisa tidak ada; dapat
 * dipakai pada data kategori); jangkauan = maksimum - minimum (tidak
 * menggambarkan sebaran nilai di antaranya); median lebih tahan pencilan;
 * ragam = rata-rata kuadrat deviasi (jumlah deviasi selalu 0, jadi harus
 * dikuadratkan; ragam tidak pernah negatif); simpangan baku = akar ragam
 * (satuan sama dengan data); simpangan rata-rata = rata-rata |deviasi|;
 * kuartil Q1, Q3 sebagai median separuh bawah dan atas, IQR = Q3 - Q1;
 * ragam atau jangkauan sama tidak berarti bentuk sebaran sama; data
 * berkelompok: kelas modus = frekuensi terbanyak, Tb = batas bawah - 0,5,
 * panjang kelas p = batas atas - batas bawah + 1, banyak kelas; melengkapi
 * data: nilai tak diketahui dari rata-rata (jumlah = rata-rata x n), dari
 * jumlah frekuensi, dan dari mean serta ragam. Salah paham: memilih salah satu
 * nilai tengah, ragam negatif, ragam = simpangan baku, jangkauan sama berarti
 * simpangan baku sama.
 *
 * Jawaban desimal diketik dengan koma (mis. 77,5).
 * `GEN.meanData`, `GEN.medianData`, `GEN.ragamData`, `GEN.nilaiHilang`,
 * `GEN.kuartilData`, `GEN.frekHilang`, `GEN.kelasModus`.
 */
const JS = String.raw`
function fk(x){return String(Math.round(x*100)/100).replace('.',',')}
function urutK(a){return a.slice().sort(function(x,y){return x-y})}
function medK(u){var n=u.length;return n%2?u[(n-1)/2]:(u[n/2-1]+u[n/2])/2}
GEN.meanData=function(){
  var n=rnd(5,7),m=rnd(60,85),a=[],i,s=0;
  for(i=0;i<n-1;i++){var v=m+rnd(-12,12);a.push(v);s+=v}
  a.push(m*n-s);
  var u=urutK(a);
  return {t:'isi',q:'Data nilai '+n+' siswa: '+a.join(', ')+'. Berapa rata-rata (mean) nilainya?',a:[String(m)],e:'Jumlah = '+(m*n)+', dibagi '+n+' = '+m+'.',g:{k:'sebar',baris:[{l:'Nilai',d:a,w:'biru'}],lo:Math.floor((u[0]-3)/5)*5,hi:Math.ceil((u[n-1]+3)/5)*5,langkah:5,rata:true}};
};
GEN.medianData=function(){
  var n=rnd(5,8),a=[],i;
  for(i=0;i<n;i++)a.push(rnd(40,95));
  var u=urutK(a),m=medK(u);
  return {t:'isi',q:'Data nilai '+n+' siswa: '+a.join(', ')+'. Berapa median nilainya? (boleh desimal dengan koma)',a:[fk(m)],e:'Urutkan: '+u.join(', ')+'. '+(n%2?'Banyak data ganjil: nilai tengahnya '+m+'.':'Banyak data genap: rata-rata dua nilai tengah '+u[n/2-1]+' dan '+u[n/2]+' = '+fk(m)+'.')};
};
var POLA=[[-3,-1,0,1,3],[-2,-1,0,1,2],[-4,-2,0,2,4],[-6,-3,0,3,6],[-3,-3,3,3],[-3,-3,0,0,3,3],[-1,0,1],[-2,0,2]];
GEN.ragamData=function(){
  var p=POLA[rnd(0,POLA.length-1)],m=rnd(6,20),a=p.map(function(x){return x+m}),n=a.length,ss=0,i;
  for(i=0;i<n;i++)ss+=p[i]*p[i];
  var rag=ss/n;
  return {t:'isi',q:'Data '+n+' nilai: '+urutK(a).join(', ')+' (mean = '+m+'). Berapa ragam (variansi) data tersebut? (boleh desimal dengan koma)',a:[fk(rag)],e:'Deviasi: '+p.join(', ')+'. Kuadrat dijumlahkan = '+ss+'. Ragam = '+ss+' : '+n+' = '+fk(rag)+'.',g:{k:'sebar',baris:[{l:'Nilai',d:a,w:'merah'}],lo:m-8,hi:m+8,langkah:2,rata:true}};
};
GEN.nilaiHilang=function(){
  var n=rnd(4,6),m=rnd(8,20),a=[],i,s=0;
  for(i=0;i<n-1;i++){var v=m+rnd(-5,5);a.push(v);s+=v}
  var x=m*n-s;
  return {t:'isi',q:'Diketahui '+(n-1)+' dari '+n+' data: '+a.join(', ')+' (nilai ke-'+n+' belum diketahui). Agar rata-rata semua data tepat '+m+', berapa nilai data yang belum diketahui?',a:[String(x)],e:'Jumlah semua = '+n+' x '+m+' = '+(n*m)+'. Nilai hilang = '+(n*m)+' - '+s+' = '+x+'.'};
};
GEN.kuartilData=function(){
  var u=[],i,v=rnd(2,10);
  for(i=0;i<8;i++){u.push(v);v+=rnd(1,4)*2}
  var lo=u.slice(0,4),hi=u.slice(4),q1=medK(lo),q3=medK(hi),j=rnd(0,2),nm=['Q1','Q3','IQR'][j],r=[q1,q3,q3-q1][j];
  return {t:'isi',q:'Data terurut 8 nilai: '+u.join(', ')+'. Berapa '+(j===2?'jangkauan interkuartil (IQR = Q3 - Q1)':nm+' (median separuh '+(j===0?'bawah':'atas')+')')+'? (boleh desimal dengan koma)',a:[fk(r)],e:'Q1 = median '+lo.join(', ')+' = '+fk(q1)+'. Q3 = median '+hi.join(', ')+' = '+fk(q3)+'. IQR = '+fk(q3-q1)+'.',g:{k:'sebar',baris:[{l:'Data',d:u,w:'hijau'}],lo:Math.max(0,u[0]-2),hi:u[7]+2,langkah:Math.max(2,Math.round((u[7]-u[0])/6/2)*2),kotak:true}};
};
GEN.frekHilang=function(){
  var f=[rnd(2,8),rnd(3,10),0,rnd(3,10),rnd(2,8)],tot,i,s=0;
  f[2]=rnd(5,12);for(i=0;i<5;i++)s+=f[i];tot=s;
  var L=['50-59','60-69','70-79','80-89','90-99'],kelas=f.map(function(x,k){return {l:L[k],f:k===2?0:x}});
  return {t:'isi',q:'Tabel distribusi frekuensi nilai ujian '+tot+' siswa: 50-59 ('+f[0]+'), 60-69 ('+f[1]+'), 70-79 (belum diketahui), 80-89 ('+f[3]+'), 90-99 ('+f[4]+'). Berapa frekuensi kelas 70-79?',a:[String(f[2])],e:'Jumlah frekuensi = '+tot+'. Frekuensi 70-79 = '+tot+' - ('+(tot-f[2])+') = '+f[2]+'.',g:{k:'histogram',kelas:kelas,sorot:3,nilai:true}};
};
GEN.kelasModus=function(){
  var f=[rnd(2,6),rnd(3,8),rnd(4,10),rnd(3,8),rnd(2,6)],m=rnd(0,4),i;
  f[m]=Math.max.apply(null,f)+rnd(2,4);
  var L=['10-19','20-29','30-39','40-49','50-59'],o=L.slice();
  var kelas=f.map(function(x,k){return {l:L[k],f:x}}),tot=0;for(i=0;i<5;i++)tot+=f[i];
  return {t:'pg',q:'Tabel distribusi frekuensi usia '+tot+' orang: '+f.map(function(x,k){return L[k]+' ('+x+')'}).join(', ')+'. Manakah kelas modusnya?',o:o,a:m,e:'Kelas modus adalah kelas berfrekuensi terbanyak, yaitu '+L[m]+' ('+f[m]+').',g:{k:'histogram',kelas:kelas,nilai:true}};
};
`

export const DATA_EF14: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Rata-rata dihitung dengan menjumlahkan semua nilai lalu membaginya dengan banyak data.', true, '450 : 6 = 75.', sebar([{ l: 'Nilai', d: [65, 70, 70, 75, 80, 90], w: 'biru' }], 60, 95, { langkah: 5, rata: true })),
    bs('Median adalah nilai tengah data setelah diurutkan.', true, 'Data genap: rata-rata dua nilai tengah.'),
    bs('Untuk data genap, median boleh dipilih salah satu dari dua nilai tengah.', false, 'Harus dirata-ratakan.'),
    bs('Modus adalah nilai yang paling sering muncul.', true, 'Pada 60, 65, 70, 70, ... modusnya 70.'),
    bs('Setiap kumpulan data pasti memiliki modus yang unik.', false, 'Bisa bimodal atau tidak ada.'),
    bs('Data 60, 60, 65, 70, 75, 75 memiliki dua modus.', true, '60 dan 75.'),
    bs('Data 10, 20, 30, 40, 50 tidak memiliki modus.', true, 'Semua nilai berbeda.'),
    bs('Modus dapat dipakai pada data kategori seperti warna favorit.', true, 'Mean dan median umumnya tidak.'),
    bs('Jangkauan adalah nilai terbesar dikurangi nilai terkecil.', true, '85 - 60 = 25.'),
    bs('Jangkauan menggambarkan sebaran nilai-nilai di antara maksimum dan minimum.', false, 'Hanya memakai dua nilai ujung.'),
    bs('Median lebih tahan terhadap pencilan daripada mean.', true, 'Median bergantung pada posisi.'),
    bs('Jumlah deviasi semua data terhadap mean selalu 0.', true, 'Karena itu deviasi dikuadratkan untuk ragam.'),
    bs('Ragam adalah rata-rata kuadrat deviasi terhadap mean.', true, 'Data 7, 9, 10, 11, 13: ragam 4.', sebar([{ l: 'Nilai', d: [7, 9, 10, 11, 13], w: 'merah' }], 4, 16, { langkah: 2, rata: true })),
    bs('Ragam dapat bernilai negatif.', false, 'Dihitung dari kuadrat, jadi tidak negatif.'),
    bs('Simpangan baku adalah akar kuadrat ragam.', true, 'Ragam 4, simpangan baku 2.'),
    bs('Simpangan baku memiliki satuan yang sama dengan data asli.', true, 'Ragam berasatuan kuadrat.'),
    bs('Ragam dan simpangan baku selalu bernilai sama.', false, 'Ragam 4, simpangan baku 2.'),
    bs('Semakin besar simpangan baku (mean sama), semakin tersebar datanya.', true, 'Sebaran lebih lebar.'),
    bs('Dua data berragam sama pasti memiliki bentuk sebaran identik.', false, 'Satu angka tidak menentukan bentuk.'),
    bs('Dua data berjangkauan sama pasti memiliki simpangan baku yang sama.', false, 'Jangkauan hanya dua nilai ujung.'),
    bs('IQR = Q3 - Q1.', true, 'Data 2, 4, ..., 16: 13 - 5 = 8.'),
    bs('Tb pada data berkelompok adalah batas bawah kelas dikurangi 0,5.', true, 'Kelas 70-79 memiliki Tb = 69,5.'),
    bs('Kelas modus adalah kelas dengan frekuensi terbanyak.', true, 'Batang tertinggi pada histogram.', histogram([{ l: '50-59', f: 4 }, { l: '60-69', f: 6 }, { l: '70-79', f: 10 }, { l: '80-89', f: 6 }, { l: '90-99', f: 4 }], { sorot: 3 })),
  ],
  debat: [
    debat('Dedi dan Eka mencari median 10 nilai: 60, 65, 70, 70, 75, 80, 80, 80, 85, 85.', ['Dedi: "Pilih saja 75."', 'Eka: "(75 + 80) : 2 = 77,5."'], 1, 'Data genap: rata-rata dua nilai tengah.'),
    debat('Gita dan Hadi menghitung ragam 7, 9, 10, 11, 13 dari jumlah deviasi (-3) + (-1) + 0 + 1 + 3 = 0.', ['Gita: "Ragamnya 0."', 'Hadi: "Kuadratkan dahulu: 20 : 5 = 4."'], 1, 'Deviasi saling meniadakan jika tidak dikuadratkan.'),
    debat('Ira dan Joni membahas simpangan baku data berragam 4.', ['Ira: "Simpangan bakunya 4."', 'Joni: "Akar 4 = 2."'], 1, 'Simpangan baku adalah akar ragam.'),
    debat('Kiki dan Lani membandingkan dua kelompok berjangkauan sama.', ['Kiki: "Sebarannya pasti sama."', 'Lani: "Belum tentu; jangkauan hanya dua nilai ujung."'], 1, 'Perlu ukuran sebaran lain.', sebar([{ l: 'A', d: [60, 62, 64, 66, 68, 90], w: 'biru' }, { l: 'B', d: [60, 70, 75, 80, 85, 90], w: 'merah' }], 55, 95, { langkah: 5, jk: true })),
    debat('Made dan Nia mencari kelas modus data berkelompok.', ['Made: "Kelas dengan frekuensi terbanyak."', 'Nia: "Kelas dengan nilai tertinggi."'], 0, 'Batang tertinggi.', histogram([{ l: '10-19', f: 2 }, { l: '20-29', f: 3 }, { l: '30-39', f: 5 }, { l: '40-49', f: 3 }, { l: '50-59', f: 2 }], { sorot: 3 })),
    debat('Oka dan Putri menentukan Tb kelas 70-79.', ['Oka: "70."', 'Putri: "69,5."'], 1, 'Batas bawah dikurangi 0,5.'),
  ],
  bank: [
    isi('Rata-rata dihitung dengan membagi jumlah seluruh nilai dengan ... (banyak data / jangkauan)', ['banyak data'], 'Dibagi banyak data.'),
    isi('Modus adalah nilai yang paling sering ... dalam data.', ['muncul'], 'Frekuensi tertinggi.'),
    isi('Median adalah nilai ... data setelah diurutkan.', ['tengah'], 'Nilai di tengah.'),
    isi('Nilai 10 siswa: 60, 65, 70, 70, 75, 80, 80, 80, 85, 85. Berapa mean?', '75', '750 : 10.'),
    isi('Nilai 10 siswa: 60, 65, 70, 70, 75, 80, 80, 80, 85, 85. Berapa median? (koma)', ['77,5'], '(75 + 80) : 2.'),
    isi('Nilai 10 siswa: 60, 65, 70, 70, 75, 80, 80, 80, 85, 85. Berapa modus?', '80', 'Muncul tiga kali.'),
    isi('Nilai 10 siswa: 60, 65, 70, 70, 75, 80, 80, 80, 85, 85. Berapa jangkauan?', '25', '85 - 60.'),
    isi('Nilai 10 siswa dengan mean 75. Berapa siswa yang nilainya di atas 75?', '5', '80, 80, 80, 85, 85.'),
    isi('Nilai 7 siswa: 50, 55, 60, 65, 70, 70, 80. Berapa median?', '65', 'Nilai ke-4.'),
    isi('Nilai 7 siswa: 50, 55, 60, 65, 70, 70, 80. Berapa jangkauan?', '30', '80 - 50.'),
    isi('Nilai 6 siswa: 65, 70, 70, 75, 80, 90. Berapa mean?', '75', '450 : 6.'),
    isi('Nilai 6 siswa: 65, 70, 70, 75, 80, 90. Berapa median? (koma)', ['72,5'], '(70 + 75) : 2.'),
    isi('Nilai 5 siswa: 68, 72, 72, 78, 85. Berapa mean?', '75', '375 : 5.'),
    isi('Data 7, 9, 10, 11, 13 (mean 10). Berapa ragam?', '4', '20 : 5.', sebar([{ l: 'Nilai', d: [7, 9, 10, 11, 13], w: 'merah' }], 4, 16, { langkah: 2, rata: true })),
    isi('Data 7, 9, 10, 11, 13 dengan ragam 4. Berapa simpangan baku?', '2', 'Akar 4.'),
    isi('Data 7, 9, 10, 11, 13 (mean 10). Berapa simpangan rata-rata? (koma)', ['1,6'], '8 : 5.'),
    isi('Data 6, 8, 9, 10, 12 (mean 9). Berapa ragam?', '4', '20 : 5.'),
    isi('Data terurut 2, 4, 6, 8, 10, 12, 14, 16. Berapa Q1?', '5', '(4 + 6) : 2.', sebar([{ l: 'Data', d: [2, 4, 6, 8, 10, 12, 14, 16], w: 'hijau' }], 0, 18, { langkah: 2, kotak: true })),
    isi('Data terurut 2, 4, ..., 16 dengan Q1 = 5 dan Q3 = 13. Berapa IQR?', '8', '13 - 5.'),
    isi('Suatu data Q1 = 5 dan IQR = 8. Berapa Q3?', '13', '5 + 8.'),
    isi('Empat data: 7, 9, 11, 13, dan satu lagi. Agar mean tepat 10, berapa data kelimanya?', '10', '50 - 40.'),
    isi('Data 6, 8, 10, x. Agar mean 9, berapa x?', '12', '36 - 24.'),
    isi('Data x, 10, 16. Agar mean 12, berapa x?', '10', '36 - 26.'),
    isi('Data x, 9, 10, 11, 13 dengan mean 10 dan ragam 4. Berapa x?', '7', '50 - 43.'),
    isi('Tabel nilai 30 siswa: 4, 6, f, 6, 4. Berapa f?', '10', '30 - 20.', histogram([{ l: '50-59', f: 4 }, { l: '60-69', f: 6 }, { l: '70-79', f: 0 }, { l: '80-89', f: 6 }, { l: '90-99', f: 4 }], { sorot: 3 })),
    isi('Tabel usia 15 orang: 2, 3, f, 3, 2. Berapa f?', '5', '15 - 10.'),
    isi('Rentang 50 sampai 99 dibagi kelas panjang 10. Berapa banyak kelas?', '5', '50-59 sampai 90-99.'),
    pg('Rumus rata-rata ...', ['jumlah seluruh nilai dibagi banyak data', 'nilai tengah', 'nilai tersering', 'terbesar dikurangi terkecil'], 0, 'Mean.'),
    pg('Pernyataan yang BENAR tentang mean dan median ...', ['median lebih tahan pencilan daripada mean', 'mean lebih tahan pencilan', 'keduanya sama untuk semua data', 'median selalu lebih besar'], 0, 'Median bergantung posisi.'),
    pg('Data 6 nilai 60, 60, 65, 70, 75, 75. Modusnya ...', ['60 dan 75 (bimodal)', '60', '75', 'tidak ada'], 0, 'Dua modus.'),
    pg('Data 10, 20, 30, 40, 50 memiliki modus ...', ['tidak ada', '10', '30', '50'], 0, 'Tak ada nilai berulang.'),
    pg('Mengapa jangkauan tidak cukup menggambarkan sebaran ...', ['hanya memakai nilai terbesar dan terkecil', 'memakai semua nilai', 'selalu 0', 'tidak bisa dihitung'], 0, 'Nilai di antaranya diabaikan.'),
    pg('Rudi menyimpulkan ragam 0 dari jumlah deviasi (-3)+(-1)+0+1+3 = 0. Kekeliruannya ...', ['Deviasi harus dikuadratkan dahulu', 'Tidak ada kekeliruan', 'Ragam seharusnya 3', 'Seharusnya dibagi 2'], 0, 'Jumlah deviasi selalu 0.'),
    pg('Ragam suatu data selalu ...', ['nol atau positif', 'negatif', 'sama dengan mean', 'bilangan bulat'], 0, 'Dari kuadrat.'),
    pg('Simpangan baku adalah ...', ['akar kuadrat ragam', 'ragam dikali 2', 'jangkauan dibagi 2', 'mean dikuadratkan'], 0, 'Satuannya sama dengan data.'),
    pg('Klaim: "ragam sama pasti bentuk sebaran identik." Penilaian ...', ['Salah', 'Benar', 'Benar bila mean sama', 'Benar bila n sama'], 0, 'Ringkasan satu angka.'),
    pg('Klaim: "jangkauan sama pasti simpangan baku sama." Penilaian ...', ['Salah', 'Benar', 'Benar bila n sama', 'Benar untuk data genap'], 0, 'Jangkauan dua nilai ujung.'),
    pg('Klaim: "ragam bisa negatif jika kebanyakan data di bawah mean." Penilaian ...', ['Salah; ragam tidak negatif', 'Benar', 'Benar untuk mean besar', 'Benar untuk n ganjil'], 0, 'Kuadrat.'),
    pg('Klaim: "ragam dan simpangan baku selalu sama." Penilaian ...', ['Salah; simpangan baku akar ragam', 'Benar', 'Benar untuk data genap', 'Benar untuk mean 0'], 0, 'Ragam 4, simpangan baku 2.'),
    pg('Tb kelas 70-79 ...', ['69,5', '70', '70,5', '79,5'], 0, '70 - 0,5.'),
    pg('Panjang kelas p untuk interval 70-79 ...', ['10', '9', '8', '7'], 0, '79 - 70 + 1.'),
    pg('Kelas modus tabel nilai 4, 6, 10, 6, 4 (50-59 sampai 90-99) ...', ['70-79', '60-69', '80-89', '90-99'], 0, 'Frekuensi 10.'),
    pg('Kelas modus tabel usia 2, 3, 5, 3, 2 (10-19 sampai 50-59) ...', ['30-39', '20-29', '40-49', '10-19'], 0, 'Frekuensi 5.'),
    pg('Median data genap dihitung dengan ...', ['merata-ratakan dua nilai tengah', 'memilih salah satu nilai tengah', 'mengambil nilai terbesar', 'mengambil nilai terkecil'], 0, 'Dua nilai tengah.'),
    gen('meanData'),
    gen('medianData'),
    gen('ragamData'),
    gen('nilaiHilang'),
    gen('kuartilData'),
    gen('frekHilang'),
    gen('kelasModus'),
  ],
}
