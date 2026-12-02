import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { diagram, tabel } from '../gambar'

/**
 * Bahan latihan EF-01 (Bilangan: bunga majemuk dan anuitas).
 *
 * Konsep yang diuji bank soal topik ini: bunga tunggal I = P x r x t (bunga
 * sama tiap periode), bunga majemuk A = P x (1 + r)^n (bunga atas bunga,
 * saldo = pokok + bunga sebelumnya), bunga = A - P, arti P, r, n, majemuk
 * >= tunggal untuk n > 1 (sama pada n = 1), suku bunga nominal dibagi banyak
 * periode per tahun (12% bulanan: 1% per bulan; 8% triwulan: 2%), bunga
 * efektif (12% bulanan: 12,68%; 6% bulanan: 6,17%), compounding lebih sering
 * menguntungkan penabung dan merugikan peminjam tetapi kenaikannya kecil
 * (bukan berkali lipat), anuitas = angsuran tetap berisi bunga dan pengurang
 * pokok, bunga angsuran pertama paling besar, total bayar = angsuran x
 * periode, total bunga = total bayar - pokok, tenor lebih panjang membuat
 * angsuran lebih kecil tetapi total bunga lebih besar. Salah paham: tunggal
 * dan majemuk sama, bunga dua kali lipat membuat jumlah akhir dua kali lipat,
 * memakai r tahunan langsung untuk periode bulanan, menggandakan tenor
 * menggandakan total bunga.
 *
 * Jawaban rupiah diketik sebagai angka tanpa titik (mesin membuang titik).
 * `GEN.majemukAkhir`, `GEN.bungaTunggal`, `GEN.bungaMajemuk`,
 * `GEN.selisihMajTung`, `GEN.bungaPeriode`, `GEN.totalCicilan`,
 * `GEN.pokokDariAkhir`.
 */
const JS = String.raw`
GEN.majemukAkhir=function(){
  var k=rnd(1,5),r=[5,10,20][rnd(0,2)],n=rnd(2,3),f=Math.pow(1+r/100,n),A=Math.round(k*1000000*f);
  return {t:'isi',q:'Rp'+titikRibu(k*1000000)+' dibungakan majemuk '+r+'% per tahun selama '+n+' tahun. Berapa jumlah akhirnya (dalam rupiah, ketik angkanya)?',a:[String(A)],e:'A = '+titikRibu(k*1000000)+' x (1,'+(r<10?'0'+r:String(r))+')^'+n+' = '+titikRibu(k*1000000)+' x '+(Math.round(f*1000000)/1000000).toString().replace('.',',')+' = Rp'+titikRibu(A)+'.'};
};
GEN.bungaTunggal=function(){
  var k=rnd(1,6),r=[5,8,10,12,15][rnd(0,4)],t=rnd(2,5),I=k*1000000*r*t/100;
  return {t:'isi',q:'Rp'+titikRibu(k*1000000)+' dipinjamkan dengan bunga TUNGGAL '+r+'% per tahun selama '+t+' tahun. Berapa besar bunganya (dalam rupiah)?',a:[String(I)],e:'I = P x r x t = '+titikRibu(k*1000000)+' x '+r+'% x '+t+' = Rp'+titikRibu(I)+'.'};
};
GEN.bungaMajemuk=function(){
  var k=rnd(1,5),r=[10,20][rnd(0,1)],n=rnd(2,3),P=k*1000000,A=Math.round(P*Math.pow(1+r/100,n));
  return {t:'isi',q:'Rp'+titikRibu(P)+' dibungakan majemuk '+r+'% per tahun selama '+n+' tahun. Berapa besar BUNGA yang diperoleh (bukan jumlah akhir), dalam rupiah?',a:[String(A-P)],e:'Jumlah akhir Rp'+titikRibu(A)+'. Bunga = A - P = '+titikRibu(A)+' - '+titikRibu(P)+' = Rp'+titikRibu(A-P)+'.'};
};
GEN.selisihMajTung=function(){
  var k=rnd(1,5),r=[10,20][rnd(0,1)],P=k*1000000,sel=Math.round(P*r*r/10000);
  return {t:'isi',q:'Rp'+titikRibu(P)+' dibungakan '+r+'% per tahun selama 2 tahun. Berapa rupiah jumlah akhir bunga MAJEMUK lebih besar daripada bunga TUNGGAL?',a:[String(sel)],e:'Majemuk '+titikRibu(Math.round(P*Math.pow(1+r/100,2)))+', tunggal '+titikRibu(P+P*r*2/100)+'. Selisihnya Rp'+titikRibu(sel)+', yaitu bunga atas bunga tahun pertama.'};
};
GEN.bungaPeriode=function(){
  var K=[[12,12,'bulan'],[8,4,'triwulan'],[6,12,'bulan'],[12,4,'triwulan'],[6,2,'semester'],[24,12,'bulan']],d=K[rnd(0,K.length-1)],v=d[0]/d[1];
  return {t:'isi',q:'Bank menawarkan bunga nominal '+d[0]+'% per tahun, dihitung majemuk tiap '+d[2]+'. Berapa persen bunga PER '+d[2].toUpperCase()+'? (boleh desimal dengan koma)',a:[String(v).replace('.',',')],e:d[0]+'% : '+d[1]+' = '+String(v).replace('.',',')+'% per '+d[2]+'.'};
};
GEN.totalCicilan=function(){
  var a=[100,150,200,250,300,500][rnd(0,5)]*1000,n=rnd(4,12),B=['sepeda','laptop bekas','ponsel','kipas angin'][rnd(0,3)];
  return {t:'isi',q:'Seorang siswa mencicil '+B+' dengan angsuran tetap Rp'+titikRibu(a)+' per bulan selama '+n+' bulan. Berapa total uang yang dibayarkan (dalam rupiah)?',a:[String(a*n)],e:n+' x '+titikRibu(a)+' = Rp'+titikRibu(a*n)+'.'};
};
GEN.pokokDariAkhir=function(){
  var k=rnd(1,5)*1000000,r=[10,20][rnd(0,1)],f=Math.pow(1+r/100,2),A=Math.round(k*f);
  return {t:'isi',q:'Rancang pokok investasi: jika dibungakan majemuk '+r+'% per tahun selama 2 tahun, jumlah akhirnya tepat Rp'+titikRibu(A)+'. Berapa pokok awalnya (dalam rupiah)?',a:[String(k)],e:'P x '+String(Math.round(f*100)/100).replace('.',',')+' = '+titikRibu(A)+', maka P = Rp'+titikRibu(k)+'.'};
};
`

export const DATA_EF01: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Pada bunga tunggal, besar bunga tiap periode selalu sama.', true, 'Dihitung hanya dari pokok awal.'),
    bs('Rumus bunga tunggal adalah I = P x r x t.', true, 'Rp1.000.000, 10%, 2 tahun: Rp200.000.'),
    bs('Pada bunga majemuk, bunga tiap periode dihitung dari saldo, yaitu pokok ditambah bunga sebelumnya.', true, 'Itulah bunga atas bunga.'),
    bs('Rumus jumlah akhir bunga majemuk adalah A = P x (1 + r)^n.', true, 'P pokok, r bunga per periode, n banyak periode.'),
    bs('Dalam A = P x (1 + r)^n, simbol n melambangkan banyaknya periode.', true, 'Misalnya 3 tahun berarti n = 3.'),
    bs('Bunga majemuk = jumlah akhir dikurangi pokok.', true, 'Rp2.645.000 - Rp2.000.000 = Rp645.000.'),
    bs('Bunga tunggal dan bunga majemuk memberi jumlah akhir yang selalu sama.', false, 'Untuk n lebih dari 1, majemuk lebih besar.', diagram([{ l: '1', v: 100 }, { l: '2', v: 210 }, { l: '3', v: 331 }, { l: '4', v: 464 }], { lo: 0, hi: 500, langkah: 100, anim: false, judul: 'Bunga majemuk (ribu rupiah)', nilai: true })),
    bs('Rp1.000.000 dengan bunga majemuk 10% per tahun menjadi Rp1.210.000 setelah 2 tahun.', true, '1.000.000 x 1,21.'),
    bs('Rp1.000.000 dengan bunga tunggal 10% per tahun menjadi Rp1.200.000 setelah 2 tahun.', true, '1.000.000 + 2 x 100.000.'),
    bs('Menaikkan suku bunga majemuk dua kali lipat membuat jumlah akhir dua kali lipat.', false, 'r berada dalam (1 + r) yang dipangkatkan.'),
    bs('Bunga nominal 12% per tahun yang dihitung bulanan berarti 1% per bulan.', true, '12% : 12 = 1%.'),
    bs('Bunga 8% per tahun yang dihitung tiap triwulan memakai r = 8% pada tiap periode.', false, 'r = 8% : 4 = 2% per triwulan.'),
    bs('Suku bunga efektif bunga nominal 12% yang dihitung bulanan adalah sekitar 12,68%.', true, '(1,01)^12 - 1 = 0,1268.'),
    bs('Compounding yang lebih sering membuat jumlah akhir tabungan berlipat ganda.', false, 'Naiknya hanya sedikit: bulanan ke harian sekitar Rp650 per Rp1.000.000.'),
    bs('Compounding yang lebih sering menguntungkan penabung tetapi merugikan peminjam.', true, 'Bunga yang dibayar peminjam jadi lebih besar.'),
    bs('Anuitas adalah angsuran tetap tiap periode yang berisi bunga dan pengurang pokok.', true, 'Jumlahnya sama, komposisinya berubah.'),
    bs('Pada anuitas, bagian bunga dalam angsuran makin besar dari waktu ke waktu.', false, 'Sisa pokok menurun, jadi bagian bunga makin kecil.', tabel([['Tahun', 'Bunga (rb)', 'Pokok (rb)'], ['1', '1.000', '3.021'], ['2', '698', '3.323'], ['3', '366', '3.656']])),
    bs('Pokok pinjaman berbeda dari total pembayaran kredit.', true, 'Total pembayaran = pokok + seluruh bunga.'),
    bs('Total bunga = total angsuran dikurangi pokok pinjaman.', true, 'Rp2.400.000 - Rp2.000.000 = Rp400.000.'),
    bs('Memperpanjang tenor membuat angsuran lebih kecil tetapi total bunga lebih besar.', true, 'Rp4.021.148 per tahun (3 tahun) menjadi Rp2.296.074 (6 tahun).'),
    bs('Menggandakan tenor pinjaman anuitas selalu menggandakan total bunga.', false, 'Sisa pokok menurun, jadi tidak sebanding.'),
    bs('Pada n = 1, bunga tunggal dan bunga majemuk memberi jumlah akhir yang sama.', true, 'P(1 + r) = P + P x r.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung jumlah akhir Rp2.000.000 dengan bunga tunggal 15% selama 2 tahun.', ['Dedi: "Rp2.600.000."', 'Eka: "Rp2.645.000."'], 0, 'Bunga tunggal: 2.000.000 + 2 x 300.000. Rp2.645.000 adalah hasil majemuk.'),
    debat('Gita dan Hadi memakai rumus untuk bunga 12% per tahun yang dihitung bulanan.', ['Gita: "r = 12% = 0,12, n = banyak bulan."', 'Hadi: "r = 1% per bulan, n = banyak bulan."'], 1, 'Bunga per bulan = 12% : 12.'),
    debat('Ira dan Joni menanggapi suku bunga naik dari 5% menjadi 10%.', ['Ira: "Jumlah akhir tepat dua kali lipat."', 'Joni: "Tidak, karena r berada dalam (1 + r)^n."'], 1, 'Hubungannya tidak linear.'),
    debat('Kiki dan Lani membandingkan angsuran pertama dan terakhir pada anuitas.', ['Kiki: "Bagian bunga angsuran pertama paling besar."', 'Lani: "Bagian bunganya sama terus."'], 0, 'Sisa pokok terbesar di awal.', tabel([['Tahun', 'Bunga'], ['1', '1.000.000'], ['2', '697.885'], ['3', '365.559']])),
    debat('Made dan Nia membahas compounding harian dibanding bulanan.', ['Made: "Hasilnya berlipat-lipat."', 'Nia: "Hanya naik sedikit."'], 1, 'Hasilnya mendekati nilai batas.'),
    debat('Oka dan Putri menghitung bunga majemuk Rp4.000.000, 10%, 3 tahun (jumlah akhir Rp5.324.000).', ['Oka: "Bunganya Rp5.324.000."', 'Putri: "Bunganya Rp1.324.000."'], 1, 'Bunga = A - P.'),
  ],
  bank: [
    isi('Dalam A = P x (1 + r)^n, simbol P melambangkan ... awal. (pokok / bunga)', ['pokok', 'modal'], 'P adalah pokok atau modal awal.'),
    isi('Rumus A = P x (1 + r)^n: simbol n melambangkan banyak ...', ['periode', 'periodenya'], 'Banyaknya periode.'),
    isi('Deposito disimpan 3 tahun dengan bunga majemuk tiap akhir tahun. Berapa nilai n?', '3', 'Tiga periode.'),
    isi('Rp1.000.000 dibungakan majemuk 10% per tahun selama 2 tahun. Jumlah akhirnya (rupiah)?', '1210000', '1.000.000 x 1,21 = 1.210.000.'),
    isi('Rp1.000.000 dipinjamkan bunga tunggal 10% per tahun selama 2 tahun. Jumlah akhir yang dibayar (rupiah)?', '1200000', '1.000.000 + 2 x 100.000.'),
    isi('Rp2.000.000 dibungakan majemuk 15% per tahun selama 2 tahun. Jumlah akhirnya (rupiah)?', '2645000', '2.000.000 x 1,3225.'),
    isi('Rp2.000.000 dipinjamkan bunga tunggal 15% per tahun selama 2 tahun. Jumlah akhir yang dibayar (rupiah)?', '2600000', '2.000.000 + 2 x 300.000.'),
    isi('Dari Rp2.000.000 yang menjadi Rp2.645.000, berapa rupiah bunganya?', '645000', '2.645.000 - 2.000.000.'),
    isi('Rp2.000.000 dibungakan majemuk 5% per tahun selama 2 tahun. Berapa rupiah bunganya?', '205000', '2.205.000 - 2.000.000.'),
    isi('Rp500.000 dibungakan majemuk 4% per tahun selama 2 tahun. Jumlah akhirnya (rupiah)?', '540800', '500.000 x 1,0816.'),
    isi('Rp4.000.000 dibungakan majemuk 10% per tahun selama 3 tahun. Jumlah akhirnya (rupiah)?', '5324000', '4.000.000 x 1,331.'),
    isi('Dari Rp4.000.000 yang menjadi Rp5.324.000, berapa rupiah bunganya?', '1324000', '5.324.000 - 4.000.000.'),
    isi('Saldo deposito Rp1.000.000, bunga 20%: akhir tahun 1 Rp1.200.000, tahun 2 Rp1.440.000, tahun 3 Rp1.728.000. Berapa rupiah kenaikan saldo di tahun ke-3?', '288000', '1.728.000 - 1.440.000.', diagram([{ l: '1', v: 200 }, { l: '2', v: 240 }, { l: '3', v: 288 }], { lo: 0, hi: 300, langkah: 100, anim: false, judul: 'Kenaikan saldo (ribu rupiah)', nilai: true })),
    isi('Bunga nominal 12% per tahun dihitung bulanan. Berapa persen bunga per bulan?', '1', '12% : 12 = 1%.'),
    isi('Bunga nominal 8% per tahun dihitung tiap triwulan. Berapa persen bunga per triwulan?', '2', '8% : 4 = 2%.'),
    isi('Bunga nominal 12% per tahun. Berapa kali bunga harus dihitung per tahun agar bunga per periode tepat 3%?', '4', '12% : 3% = 4 kali.'),
    isi('Angsuran tetap Rp150.000 per bulan selama 8 bulan. Total yang dibayarkan (rupiah)?', '1200000', '8 x 150.000.'),
    isi('Angsuran tetap Rp250.000 per bulan selama 6 bulan. Total yang dibayarkan (rupiah)?', '1500000', '6 x 250.000.'),
    isi('Total angsuran Rp2.400.000 dan pokok Rp2.000.000. Berapa rupiah total bunganya?', '400000', '2.400.000 - 2.000.000.'),
    isi('Pinjaman Rp10.000.000, bunga 10%, angsuran tetap Rp4.021.148. Berapa rupiah komponen bunga angsuran pertama?', '1000000', '10% x 10.000.000.'),
    isi('Rancang: pokok yang menjadi tepat Rp2.420.000 setelah 2 tahun dengan bunga majemuk 10%. Berapa rupiah pokoknya?', '2000000', '2.420.000 : 1,21.'),
    isi('Rancang: pokok yang menjadi tepat Rp3.125.000 setelah 2 tahun dengan bunga majemuk 25%. Berapa rupiah pokoknya?', '2000000', '3.125.000 : 1,5625.'),
    isi('Rancang: berapa persen bunga per tahun agar Rp1.000.000 menjadi tepat Rp1.440.000 dalam 2 tahun?', '20', '1,2 x 1,2 = 1,44.'),
    pg('Rumus bunga tunggal adalah ...', ['I = P x r x t', 'A = P x (1 + r)^n', 'I = P + r + t', 'I = P : r'], 0, 'Bunga tunggal dihitung dari pokok saja.'),
    pg('Rumus jumlah akhir bunga majemuk adalah ...', ['A = P x (1 + r)^n', 'A = P x r x n', 'A = P + r^n', 'A = P : (1 + r)'], 0, 'Dipangkatkan banyak periode.'),
    pg('Pada bunga majemuk, bunga tiap periode dihitung dari ...', ['saldo (pokok ditambah bunga sebelumnya)', 'pokok awal saja', 'bunga periode pertama saja', 'jumlah akhir'], 0, 'Bunga berbunga.'),
    pg('Pada bunga tunggal, besar bunga tiap periode ...', ['selalu sama', 'makin besar', 'makin kecil', 'berubah acak'], 0, 'Dari pokok awal yang tetap.'),
    pg('Eko: "Bunga tunggal dan majemuk hasil akhirnya pasti sama." Penilaian ...', ['Salah; majemuk lebih besar untuk lebih dari satu periode', 'Benar', 'Benar untuk 3 tahun', 'Salah; tunggal lebih besar'], 0, 'Majemuk menghitung bunga atas bunga.'),
    pg('Untuk pokok, bunga, dan n lebih dari 1 yang sama, jumlah akhir majemuk dibanding tunggal ...', ['lebih besar atau sama', 'selalu lebih kecil', 'selalu sama', 'tidak bisa dibandingkan'], 0, 'Majemuk tidak pernah lebih kecil.'),
    pg('Fitri: bunga 8% per tahun dihitung tiap triwulan, ia memakai r = 8% dan n = banyak triwulan. Kekeliruan ...', ['Seharusnya r = 8% : 4 = 2%', 'Seharusnya n = 8', 'Tidak ada', 'Seharusnya r = 32%'], 0, 'Bunga per periode = nominal : banyak periode.'),
    pg('Citra: bunga 8% per tahun dihitung tiap 6 bulan, "r per periode tetap 8%". Kekeliruan ...', ['Per 6 bulan bunganya 4%', 'Bunga per periode 16%', 'Tidak ada kekeliruan', 'Bunga per periode 2%'], 0, '8% : 2 = 4%.'),
    pg('Suku bunga efektif bunga nominal 6% yang dihitung bulanan (dua desimal) adalah ...', ['6,17%', '6,00%', '6,50%', '5,83%'], 0, '(1,005)^12 - 1 = 0,0617.'),
    pg('Suku bunga efektif bunga nominal 12% yang dihitung bulanan (dua desimal) adalah ...', ['12,68%', '12,00%', '13,20%', '11,80%'], 0, '(1,01)^12 - 1 = 0,1268.'),
    pg('Rp1.000.000, nominal 12%: majemuk bulanan dibanding tahunan, jumlah akhir bulanan lebih besar ...', ['Rp6.825', 'Rp68.250', 'Rp682', 'Rp120.000'], 0, '1.126.825 - 1.120.000.'),
    pg('Dedi: "Makin sering bunga dihitung, makin besar efektif dan jumlah akhir." Penilaian ...', ['Benar, tetapi kenaikannya makin kecil', 'Salah, tidak berubah', 'Benar dan berlipat-lipat', 'Salah, makin kecil'], 0, 'Mendekati nilai batas.'),
    pg('Sinta: "Compounding lebih sering selalu menguntungkan peminjam." Penilaian ...', ['Salah; merugikan peminjam karena bunga yang dibayar lebih besar', 'Benar', 'Benar hanya untuk kredit', 'Tidak berpengaruh'], 0, 'Penabung untung, peminjam rugi.'),
    pg('Anuitas adalah ...', ['angsuran tetap tiap periode yang mencakup bunga dan pengurang pokok', 'bunga saja tiap periode', 'pokok saja tiap periode', 'angsuran yang makin besar'], 0, 'Jumlah tetap, komposisi berubah.'),
    pg('Pada anuitas, bagian bunga dalam angsuran dari angsuran pertama ke terakhir ...', ['makin kecil', 'makin besar', 'tetap', 'naik lalu turun'], 0, 'Sisa pokok menurun.', tabel([['Tahun', 'Bunga (rb)', 'Pokok (rb)'], ['1', '1.000', '3.021'], ['2', '698', '3.323'], ['3', '366', '3.656']])),
    pg('Pokok pinjaman Rp10.000.000, angsuran Rp4.021.148, bunga periode pertama Rp1.000.000. Bagian yang mengurangi pokok ...', ['Rp3.021.148', 'Rp1.000.000', 'Rp4.021.148', 'Rp5.021.148'], 0, '4.021.148 - 1.000.000.'),
    pg('Pokok pinjaman berbeda dari total pembayaran karena ...', ['total pembayaran = pokok + seluruh bunga', 'pokok = total pembayaran + bunga', 'keduanya selalu sama', 'pokok lebih besar dari total'], 0, 'Ada bunga selama masa pinjaman.'),
    pg('Tenor pinjaman diperpanjang dari 3 ke 6 tahun (angsuran Rp4.021.148 menjadi Rp2.296.074). Total bunga ...', ['lebih besar', 'lebih kecil', 'sama', 'nol'], 0, '6 x 2.296.074 = 13.776.444 melebihi 12.063.444.'),
    pg('Made: "Menggandakan tenor pasti menggandakan total bunga." Pinjaman Rp6.000.000, 10%: bunga 2 tahun Rp914.286 dan 4 tahun Rp1.571.299. Klaim Made ...', ['Salah; 1.571.299 bukan dua kali 914.286', 'Benar', 'Benar untuk tenor genap', 'Tidak dapat diuji'], 0, '2 x 914.286 = 1.828.572, bukan 1.571.299.'),
    pg('Rian: "Bunga majemuk PASTI lebih menguntungkan daripada tunggal, berapa pun lamanya." Penilaian ...', ['Tidak sepenuhnya; pada satu periode sama', 'Sepenuhnya benar', 'Salah, tunggal selalu lebih besar', 'Hanya benar bila r kecil'], 0, 'Pada n = 1 keduanya sama.'),
    pg('Skenario yang menghasilkan tepat Rp1.210.000 dari Rp1.000.000 dengan bunga majemuk ...', ['10% per tahun selama 2 tahun', '21% per tahun selama 2 tahun', '5% per tahun selama 4 tahun', '10% per tahun selama 3 tahun'], 0, '1,1 x 1,1 = 1,21.'),
    pg('Paket tabungan dengan nominal sama terlihat lebih menguntungkan tanpa mengubah nominal. Strateginya ...', ['menghitung bunga lebih sering (suku bunga efektif lebih besar)', 'memperkecil pokok', 'memperpanjang tenor sambil menurunkan bunga', 'tidak ada caranya'], 0, 'Efektif naik bila compounding lebih sering.'),
    pg('Pernyataan yang benar tentang bunga majemuk ...', ['Bunga periode berikutnya dihitung dari saldo termasuk bunga sebelumnya', 'Bunga tiap periode selalu sama', 'Bunga dihitung dari pokok awal saja', 'Jumlah akhir tidak bergantung pada n'], 0, 'Itu inti bunga majemuk.'),
    gen('majemukAkhir'),
    gen('bungaTunggal'),
    gen('bungaMajemuk'),
    gen('selisihMajTung'),
    gen('bungaPeriode'),
    gen('totalCicilan'),
    gen('pokokDariAkhir'),
  ],
}
