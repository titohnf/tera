import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { diagramGaris, pencacahan } from '../gambar'

/**
 * Bahan latihan EF-13 (Data dan peluang: interpretasi diagram garis dan
 * pencacahan dengan aturan penjumlahan dan perkalian).
 *
 * Konsep yang diuji bank soal topik ini: membaca nilai, selisih, kenaikan,
 * penurunan, total, rata-rata dari titik data diagram garis; garis hanya alat
 * bantu visual (nilai di antara titik tercatat tidak diketahui; nilai tertinggi
 * sebenarnya belum tentu sama dengan titik tertinggi tercatat); mengubah skala
 * sumbu vertikal atau memotong sumbu tidak mengubah data tetapi mengubah
 * kesan kecuraman, sehingga baca angka pada sumbu; aturan penjumlahan untuk
 * pilihan ATAU yang saling lepas, aturan perkalian untuk tahap DAN berurutan
 * (jumlah pilihan tiap tahap boleh berbeda; tanpa rangkap membuat pilihan
 * berkurang, mis. 5 x 4); skenario campuran: hitung tiap kategori dengan
 * perkalian lalu jumlahkan; kelompok yang tumpang tindih: jumlah langsung
 * terlalu besar, kurangi irisan (A + B - A dan B). Salah paham: garis lebih
 * curam pasti perubahan lebih besar, 4 x 4 untuk jabatan tanpa rangkap, aturan
 * penjumlahan untuk kategori yang tumpang tindih.
 *
 * `GEN.rataRataGaris`, `GEN.kenaikanTerbesar`, `GEN.perkalianTahap`,
 * `GEN.tanpaRangkap`, `GEN.inklusiEksklusi`, `GEN.kodeBerulang`,
 * `GEN.campuranAturan`.
 */
const JS = String.raw`
var HR=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
function polaData(n,lo,hi){var a=[],i;for(i=0;i<n;i++)a.push(rnd(lo,hi)*5);return a}
GEN.rataRataGaris=function(){
  var n=rnd(4,6),a=polaData(n,4,16),i,s=0;
  for(i=0;i<n;i++)s+=a[i];
  a[n-1]+=(n-(s%n))%n;s=0;for(i=0;i<n;i++)s+=a[i];
  return {t:'isi',q:'Diagram garis menunjukkan banyak pengunjung '+n+' hari: '+a.map(function(x,j){return HR[j]+'='+x}).join(', ')+'. Berapa rata-rata pengunjung per hari?',a:[String(s/n)],e:'Rata-rata = jumlah : banyak hari = '+s+' : '+n+' = '+(s/n)+'.',g:{k:'diagramgaris',seri:[{d:a}],label:HR.slice(0,n).map(function(x){return x.slice(0,3)}),lo:Math.max(0,Math.min.apply(null,a)-10),hi:Math.max.apply(null,a)+10,langkah:10,nilai:true}};
};
GEN.kenaikanTerbesar=function(){
  var n=rnd(5,6),m=rnd(1,n-1),a=[rnd(5,12)*5],i,bd=-999;
  for(i=1;i<n;i++){var d=i===m?rnd(8,12)*5:rnd(-5,6)*5;a.push(Math.max(5,a[i-1]+d))}
  for(i=1;i<n;i++){var dd=a[i]-a[i-1];if(dd>bd)bd=dd}
  return {t:'isi',q:'Diagram garis banyak pengunjung '+n+' hari: '+a.map(function(x,j){return HR[j]+'='+x}).join(', ')+'. Berapa kenaikan terbesar dari satu hari ke hari berikutnya?',a:[String(bd)],e:'Selisih antar hari berurutan; yang terbesar adalah '+bd+'.',g:{k:'diagramgaris',seri:[{d:a}],label:HR.slice(0,n).map(function(x){return x.slice(0,3)}),lo:Math.max(0,Math.min.apply(null,a)-10),hi:Math.max.apply(null,a)+10,langkah:10,nilai:true}};
};
GEN.perkalianTahap=function(){
  var a=rnd(2,6),b=rnd(2,6),N=[['baju','celana'],['kemeja','sepatu'],['nasi','lauk'],['topi','tas']][rnd(0,3)];
  return {t:'isi',q:'Seorang siswa memiliki '+a+' pilihan '+N[0]+' dan '+b+' pilihan '+N[1]+'. Setiap '+N[0]+' dapat dipasangkan dengan setiap '+N[1]+'. Berapa banyak pasangan yang mungkin?',a:[String(a*b)],e:'Dua tahap berurutan, dikalikan: '+a+' x '+b+' = '+(a*b)+'.',g:{k:'pencacahan',jenis:'kali',a:a,b:b,lab:{la:N[0],lb:N[1]}}};
};
GEN.tanpaRangkap=function(){
  var n=rnd(4,9),k=rnd(2,3),v=n*(n-1)*(k===3?n-2:1);
  return {t:'isi',q:'Sebuah organisasi memilih '+(k===2?'ketua dan wakil ketua':'ketua, sekretaris, dan bendahara')+' dari '+n+' kandidat. Setiap orang hanya boleh menjabat satu posisi. Berapa banyak cara menyusunnya?',a:[String(v)],e:'Pilihan tiap tahap berkurang: '+n+' x '+(n-1)+(k===3?' x '+(n-2):'')+' = '+v+'. Bukan '+n+' x '+n+'.'};
};
GEN.inklusiEksklusi=function(){
  var x=rnd(3,12),a=x+rnd(4,14),b=x+rnd(3,12),A=['Matematika','membaca','sepak bola','musik'][rnd(0,3)],B=['IPA','olahraga','basket','menggambar'][rnd(0,3)];
  return {t:'isi',q:'Di suatu kelas, '+a+' siswa suka '+A+', '+b+' siswa suka '+B+', dan '+x+' siswa suka KEDUANYA. Berapa banyak siswa yang suka '+A+' ATAU '+B+'?',a:[String(a+b-x)],e:'Yang suka keduanya terhitung dua kali: '+a+' + '+b+' - '+x+' = '+(a+b-x)+'.'};
};
GEN.kodeBerulang=function(){
  var m=[5,10,26][rnd(0,2)],n=rnd(1,3),v=m*Math.pow(10,n);
  return {t:'isi',q:'Sebuah kode terdiri dari 1 karakter pertama ('+m+' pilihan) diikuti '+n+' digit angka (0-9, boleh berulang). Berapa banyak kode yang mungkin?',a:[String(v)],e:'Aturan perkalian: '+m+' x 10^'+n+' = '+v+'.'};
};
GEN.campuranAturan=function(){
  var a=rnd(2,6),b=rnd(2,6),c=rnd(2,5);
  return {t:'isi',q:'Seorang pembeli memilih paket dari Menu A ('+a+' pilihan) ATAU Menu B ('+b+' pilihan), tidak keduanya. Setelah itu ia HARUS memilih 1 dari '+c+' minuman pendamping. Berapa banyak paket yang mungkin?',a:[String((a+b)*c)],e:'ATAU dijumlahkan: '+a+' + '+b+' = '+(a+b)+'. Lalu tahap minuman dikalikan: '+(a+b)+' x '+c+' = '+((a+b)*c)+'.',g:{k:'pencacahan',jenis:'tambah',a:a,b:b,lab:{la:'Menu A',lb:'Menu B',hasil:'lalu x '+c+' minuman'}}};
};
`

export const DATA_EF13: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Pada diagram garis, titik-titik menunjukkan data yang tercatat.', true, 'Garis hanya menghubungkan titik-titik itu.', diagramGaris([{ d: [22, 28, 24, 32, 24] }], ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'], { lo: 20, hi: 34, langkah: 2, nilai: true })),
    bs('Nilai pada garis di antara dua titik data pasti sama dengan nilai yang sebenarnya terjadi.', false, 'Nilai di antara pencatatan tidak diketahui.'),
    bs('Nilai tertinggi yang sebenarnya pernah terjadi pasti sama dengan titik tertinggi yang tercatat.', false, 'Di antara pencatatan bisa lebih tinggi.'),
    bs('Total suatu besaran dapat dihitung dengan menjumlahkan nilai tiap titik data yang tercatat.', true, '40 + 50 + 45 + 70 + 65 + 30 = 300.'),
    bs('Suhu Senin 22 dan Kamis 32 berselisih 10 derajat.', true, '32 - 22.'),
    bs('Garis yang tampak lebih curam pasti menunjukkan perubahan data yang lebih besar.', false, 'Kecuraman bergantung pada skala sumbu.'),
    bs('Mengubah skala sumbu vertikal tidak mengubah data aslinya.', true, 'Hanya kesan visualnya.', diagramGaris([{ d: [40, 41, 42, 43, 44], w: 'merah' }], ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'], { lo: 38, hi: 46, langkah: 2, potong: true, nilai: true })),
    bs('Sumbu vertikal yang tidak dimulai dari nol dapat membuat perubahan kecil tampak jauh lebih besar.', true, 'Rentang sumbu dipersempit.'),
    bs('Kesimpulan besar perubahan cukup berdasarkan tampilan visual grafik.', false, 'Baca angka pada sumbu.'),
    bs('Aturan penjumlahan dipakai untuk memilih salah satu dari beberapa pilihan yang tidak dapat dipilih bersamaan.', true, '4 kue ATAU 3 es krim: 7.', pencacahan('tambah', 4, 3, { la: 'kue', lb: 'es krim' })),
    bs('Aturan perkalian dipakai untuk beberapa tahap berurutan yang semuanya harus dilakukan.', true, '3 jalur x 4 jalur = 12.', pencacahan('kali', 3, 4, { la: 'A ke B', lb: 'B ke C' })),
    bs('Aturan perkalian dapat dipakai walau jumlah pilihan tiap tahap berbeda.', true, 'Misalnya 5 x 4.'),
    bs('Kata kunci aturan penjumlahan adalah "atau" dan aturan perkalian adalah "dan".', true, 'Atau: jumlahkan; dan: kalikan.'),
    bs('Memilih ketua dan bendahara tanpa rangkap dari 4 kandidat dapat dihitung 4 x 4 = 16.', false, 'Tahap kedua tinggal 3 pilihan: 4 x 3 = 12.'),
    bs('Kode loker 3 digit (0-9) yang boleh berulang memiliki 1.000 kemungkinan.', true, '10 x 10 x 10.'),
    bs('Bendera dua garis dengan warna berbeda dari 5 warna memiliki 25 kombinasi.', false, '5 x 4 = 20.'),
    bs('Pada skenario campuran, hitung tiap kategori dengan perkalian lalu jumlahkan.', true, '(3 + 5) x 2 = 16 untuk dua kedai.'),
    bs('Bila dua kelompok tumpang tindih, penjumlahan langsung menghasilkan jumlah yang terlalu besar.', true, 'Anggota yang sama terhitung dua kali.'),
    bs('Siswa suka Matematika 18, suka IPA 15, suka keduanya 8: yang suka salah satunya 25.', true, '18 + 15 - 8.'),
    bs('Skenario beberapa pilihan ATAU selalu dijumlahkan tanpa syarat apa pun.', false, 'Syarat: saling lepas.'),
    bs('Skenario beberapa tahap DAN selalu dikalikan tanpa memperhatikan pilihan yang berkurang.', false, 'Tanpa rangkap membuat pilihan berkurang.'),
  ],
  debat: [
    debat('Dedi dan Eka melihat garis A lebih curam daripada garis B.', ['Dedi: "Perubahan A pasti lebih besar."', 'Eka: "Periksa skala dan angkanya dahulu."'], 1, 'Kecuraman bergantung skala.', diagramGaris([{ nama: 'A', d: [40, 41, 42, 43, 44], w: 'merah' }], ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'], { lo: 38, hi: 46, langkah: 2, potong: true })),
    debat('Gita dan Hadi menghitung ketua dan wakil (tanpa rangkap) dari 5 kandidat.', ['Gita: "5 x 5 = 25."', 'Hadi: "5 x 4 = 20."'], 1, 'Satu orang sudah terpakai.'),
    debat('Ira dan Joni membahas nilai tertinggi yang pernah terjadi.', ['Ira: "Pasti sama dengan titik tertinggi."', 'Joni: "Belum tentu; garis hanya penghubung."'], 1, 'Nilai di antara pencatatan tidak tercatat.'),
    debat('Kiki dan Lani menghitung siswa yang suka Matematika (18) atau IPA (15), keduanya 8.', ['Kiki: "18 + 15 = 33."', 'Lani: "18 + 15 - 8 = 25."'], 1, 'Yang ganda dikurangi.'),
    debat('Made dan Nia memilih satu minuman dari 3 pilihan ATAU satu snack dari 4 pilihan.', ['Made: "3 x 4 = 12."', 'Nia: "3 + 4 = 7."'], 1, 'Atau: dijumlahkan.', pencacahan('tambah', 3, 4, { la: 'minuman', lb: 'snack' })),
    debat('Oka dan Putri memilih satu minuman DAN satu snack (dipasangkan).', ['Oka: "3 + 4 = 7."', 'Putri: "3 x 4 = 12."'], 1, 'Dan: dikalikan.', pencacahan('kali', 3, 4, { la: 'minuman', lb: 'snack' })),
  ],
  bank: [
    isi('Aturan pencacahan untuk memilih SALAH SATU dari beberapa pilihan yang tidak bersamaan adalah aturan ... (penjumlahan / perkalian)', ['penjumlahan'], 'Kata kunci: atau.'),
    isi('Aturan pencacahan untuk beberapa tahap berurutan yang semuanya dilakukan adalah aturan ... (penjumlahan / perkalian)', ['perkalian'], 'Kata kunci: dan.'),
    isi('Suhu 5 hari: 22, 28, 24, 32, 24. Berapa selisih suhu Kamis (32) dan Senin (22)?', '10', '32 - 22.', diagramGaris([{ d: [22, 28, 24, 32, 24] }], ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'], { lo: 20, hi: 34, langkah: 2, sorot: [4], nilai: true })),
    isi('Suhu 5 hari: 22, 28, 24, 32, 24. Berapa rata-ratanya?', '26', '130 : 5.'),
    isi('Suhu Rabu 24 dan Kamis 32. Berapa kenaikannya?', '8', '32 - 24.'),
    isi('Pengunjung 6 hari: 40, 50, 45, 70, 65, 30. Berapa jumlah pengunjung?', '300', 'Jumlahkan semua titik data.'),
    isi('Pengunjung 6 hari: 40, 50, 45, 70, 65, 30. Berapa rata-ratanya?', '50', '300 : 6.'),
    isi('Pengunjung 6 hari: 40, 50, 45, 70, 65, 30. Berapa kenaikan terbesar dari hari ke hari?', '25', '45 ke 70.'),
    isi('Data 4 hari: 30, 40, 90, ?. Agar totalnya 200, berapa nilai terakhir?', '40', '200 - 160.'),
    isi('Kelembaban 5 hari: 60, 65, 58, 70, ?. Agar rata-ratanya 64, berapa nilai terakhir?', '67', '320 - 253.'),
    isi('Memilih 1 dari 4 kue ATAU 1 dari 3 es krim. Banyak pilihan?', '7', '4 + 3.'),
    isi('Dari Kota A ke C melalui B: 3 jalur A ke B dan 4 jalur B ke C. Banyak rute?', '12', '3 x 4.'),
    isi('5 pilihan baju dan 4 pilihan celana, setiap pasangan mungkin. Banyak pasangan?', '20', '5 x 4.'),
    isi('Kode loker 3 digit (0-9) boleh berulang. Banyak kode?', '1000', '10^3.'),
    isi('Memilih ketua, sekretaris, bendahara dari 6 kandidat tanpa rangkap. Banyak cara?', '120', '6 x 5 x 4.'),
    isi('Bendera dua garis berwarna berbeda dari 5 warna. Banyak kombinasi?', '20', '5 x 4.'),
    isi('4 ekskul seni ATAU 6 ekskul olahraga, pilih satu. Banyak pilihan?', '10', '4 + 6.'),
    isi('Kedai A (3 rasa) ATAU Kedai B (5 rasa), lalu 2 ukuran. Banyak pilihan minuman?', '16', '(3 + 5) x 2.'),
    isi('Menu A (3) ATAU Menu B (5), lalu 3 minuman pendamping. Banyak paket?', '24', '(3 + 5) x 3.'),
    isi('Kode: 1 vokal (5 pilihan) diikuti 2 digit tanpa ulang. Banyak kode?', '450', '5 x 10 x 9.'),
    isi('18 siswa suka Matematika, 15 suka IPA, 8 suka keduanya. Banyak yang suka salah satunya?', '25', '18 + 15 - 8.'),
    isi('Dari 40 siswa: 25 suka membaca, 20 suka olahraga, 10 suka keduanya. Banyak yang suka salah satunya?', '35', '25 + 20 - 10.'),
    isi('Ketua dan wakil dari n kandidat tanpa rangkap menghasilkan tepat 90 cara. Berapa n?', '10', 'n (n - 1) = 90.'),
    isi('Kios: 5 jenis lauk, 1 nasi DAN 1 lauk, total 35 kombinasi. Berapa jenis nasi?', '7', 'n x 5 = 35.'),
    pg('Garis pada diagram garis hanyalah ...', ['alat bantu visual untuk menghubungkan titik data', 'data yang tercatat di setiap titiknya', 'pasti nilai di antara dua pencatatan', 'tanda nilai tertinggi'], 0, 'Yang tercatat adalah titiknya.'),
    pg('Suhu pukul 15.00 Senin (di antara pencatatan Senin dan Selasa) menurut diagram ...', ['tidak diketahui pasti', 'tepat 25', 'tepat 22', 'tepat 28'], 0, 'Tidak tercatat.'),
    pg('Dua toko menggambar data yang sama (40 ke 44) dengan skala berbeda. Penjelasan ...', ['Skala sumbu memengaruhi kesan kecuraman, bukan datanya', 'Datanya berbeda', 'Salah satu toko berbohong tentang angka', 'Keduanya selalu tampak sama'], 0, 'Sumbu 0-100 tampak datar; 38-46 tampak curam.'),
    pg('Strategi menghindari salah tafsir skala ...', ['membaca angka pada sumbu dan memeriksa apakah dimulai dari nol', 'hanya melihat kecuraman', 'mengabaikan sumbu', 'menghitung titik saja'], 0, 'Angka lebih andal.'),
    pg('Menampilkan kenaikan 200 ke 210 tanpa membesar-besarkan ...', ['sumbu mulai dari 0 dengan skala wajar', 'sumbu dari 199 sampai 211', 'sumbu dari 205 sampai 210', 'memotong sumbu'], 0, 'Kesan sesuai besar perubahan.'),
    pg('Seorang anak memilih 1 dari 4 kue ATAU 1 dari 3 es krim. Aturan yang tepat ...', ['penjumlahan', 'perkalian', 'pengurangan', 'pembagian'], 0, 'Atau.'),
    pg('Seorang siswa memilih 1 minuman dari 3 DAN 1 snack dari 4 (dipasangkan). Aturan yang tepat ...', ['perkalian', 'penjumlahan', 'pengurangan', 'pembagian'], 0, 'Dan.'),
    pg('Siswa menghitung 2 jabatan tanpa rangkap dari 4 kandidat dengan 4 x 4 = 16. Kesalahannya ...', ['Tahap kedua hanya 3 pilihan; seharusnya 4 x 3 = 12', 'Tidak ada kesalahan', 'Seharusnya 4 + 4', 'Seharusnya 4 x 5'], 0, 'Tanpa rangkap.'),
    pg('Rina menghitung ketua dan wakil tanpa rangkap dari 5 kandidat dengan 5 x 5 = 25. Penilaian ...', ['Salah; seharusnya 5 x 4 = 20', 'Benar', 'Seharusnya 5 + 5', 'Seharusnya 5 x 6'], 0, 'Satu orang sudah terpakai.'),
    pg('Aturan perkalian dapat dipakai walau jumlah pilihan tiap tahap berbeda. Pernyataan ini ...', ['benar', 'salah', 'benar hanya bila sama', 'tidak dapat ditentukan'], 0, 'Misalnya 5 dan 4.'),
    pg('Jika dua kelompok memiliki anggota yang sama, penjumlahan langsung menghasilkan jumlah yang terlalu besar karena ...', ['anggota yang sama terhitung dua kali', 'ada anggota hilang', 'jumlah dikalikan', 'kelompok saling lepas'], 0, 'Kurangi irisan.'),
    pg('Pernyataan yang BENAR tentang aturan campuran ...', ['kategori ATAU dijumlahkan, tahap DAN dikalikan', 'semuanya dijumlahkan', 'semuanya dikalikan', 'semuanya dikurangkan'], 0, 'Hitung tiap bagian dengan aturannya.'),
    pg('Klaim: "karena total dihitung dari nilai tercatat, nilai tertinggi sebenarnya pasti sama dengan tertinggi tercatat." Penilaian ...', ['Salah; di antara pencatatan bisa lebih tinggi', 'Benar', 'Benar bila garis lurus', 'Salah; total salah'], 0, 'Garis penghubung.'),
    pg('Klaim: "mengubah skala hanya mengubah tampilan, jadi kesimpulan dari tampilan saja dapat diandalkan." Penilaian ...', ['Salah; tampilan bisa menyesatkan', 'Benar', 'Benar untuk skala nol', 'Salah; skala mengubah data'], 0, 'Baca angka.'),
    pg('Kode: 1 huruf (26 pilihan) diikuti n digit boleh berulang, minimal 500 kombinasi. n terkecil ...', ['2', '1', '3', '4'], 0, '26 x 100 = 2.600.'),
    pg('Pada bulan Maret toko mana yang menjual lebih banyak (X: 110, Y: 125)? ...', ['Toko Y', 'Toko X', 'Sama', 'Tidak dapat dibaca'], 0, '125 lebih dari 110.'),
    gen('rataRataGaris'),
    gen('kenaikanTerbesar'),
    gen('perkalianTahap'),
    gen('tanpaRangkap'),
    gen('inklusiEksklusi'),
    gen('kodeBerulang'),
    gen('campuranAturan'),
  ],
}
