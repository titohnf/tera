import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { barisanAr } from '../gambar'

/**
 * Bahan latihan EF-08 (Aljabar: barisan dan deret aritmatika, lanjutan).
 *
 * Konsep yang diuji bank soal topik ini: Un = a + (n - 1) b; Sn = n/2 (2a +
 * (n - 1) b); beda dari dua suku tak berurutan = selisih suku dibagi selisih
 * indeks (BUKAN dibagi indeks atau banyak suku); Un = Sn - S(n - 1) untuk n
 * >= 2 (U1 = S1); sisipan k bilangan di antara dua suku: b' = b/(k + 1), yaitu
 * selisih dibagi (k + 1) celah; suku tengah Ut = (U1 + Un)/2 hanya untuk
 * banyak suku ganjil; jumlah suku simetris (U1 + Un, U2 + U(n-1), ...) selalu
 * sama; transformasi: tambah konstanta beda tetap, kali konstanta k beda jadi
 * k kali, jumlah dua barisan aritmatika tetap aritmatika (beda dijumlah),
 * hasil kali dua barisan belum tentu aritmatika; Sn berbentuk kuadrat tanpa
 * konstan. Salah paham: memakai Sn untuk Un, memakai S(n - 2) atau S(n - 3)
 * untuk Un, membagi beda dengan indeks, membagi sisipan dengan k, suku tengah
 * untuk banyak suku genap.
 *
 * `GEN.sukuKe`, `GEN.bedaDuaSuku`, `GEN.jumlahSn`, `GEN.sisipan`,
 * `GEN.unDariSn`, `GEN.banyakSuku`, `GEN.sukuTengah`.
 */
const JS = String.raw`
function jmlAr(a,b,n){return n*(2*a+(n-1)*b)/2}
GEN.sukuKe=function(){
  var a=rnd(2,9),b=rnd(2,8),n=rnd(6,20),s=[0,1,2,3].map(function(i){return a+i*b});
  return {t:'isi',q:'Diketahui barisan aritmatika '+s.join(', ')+', ... Tentukan suku ke-'+n+' (U'+n+').',a:[String(a+(n-1)*b)],e:'a = '+a+', b = '+b+'. U'+n+' = '+a+' + '+(n-1)+' x '+b+' = '+(a+(n-1)*b)+'.',g:{k:'barisanar',a:a,b:b,n:5,nilai:true}};
};
GEN.bedaDuaSuku=function(){
  var a=rnd(1,9),b=rnd(2,9),i=rnd(2,5),j=i+rnd(3,6);
  return {t:'isi',q:'Pada barisan aritmatika, U'+i+' = '+(a+(i-1)*b)+' dan U'+j+' = '+(a+(j-1)*b)+'. Tentukan beda barisan itu.',a:[String(b)],e:'Beda = (U'+j+' - U'+i+') : ('+j+' - '+i+') = '+((j-i)*b)+' : '+(j-i)+' = '+b+'.'};
};
GEN.jumlahSn=function(){
  var a=rnd(2,9),b=rnd(2,7),n=rnd(6,16);
  if((n*(2*a+(n-1)*b))%2!==0)n++;
  return {t:'isi',q:'Hitung jumlah '+n+' suku pertama (S'+n+') deret aritmatika '+[0,1,2,3].map(function(i){return a+i*b}).join(' + ')+' + ...',a:[String(jmlAr(a,b,n))],e:'S'+n+' = '+n+'/2 (2 x '+a+' + '+(n-1)+' x '+b+') = '+jmlAr(a,b,n)+'.'};
};
GEN.sisipan=function(){
  var k=rnd(2,5),bb=rnd(2,7),p=rnd(2,12),q=p+bb*(k+1);
  return {t:'isi',q:'Sisipkan '+k+' bilangan di antara suku '+p+' dan '+q+' sehingga membentuk barisan aritmatika baru. Berapa beda barisan baru?',a:[String(bb)],e:'Ada '+(k+1)+' celah: ('+q+' - '+p+') : ('+k+' + 1) = '+(q-p)+' : '+(k+1)+' = '+bb+'.',g:{k:'barisanar',a:p,b:bb,n:k+2,sorot:[1,k+2]}};
};
GEN.unDariSn=function(){
  var a=rnd(2,9),b=rnd(2,7),n=rnd(5,12);
  var S1=jmlAr(a,b,n),S0=jmlAr(a,b,n-1);
  return {t:'isi',q:'Pada deret aritmatika, S'+n+' = '+S1+' dan S'+(n-1)+' = '+S0+'. Tentukan U'+n+'.',a:[String(S1-S0)],e:'U'+n+' = S'+n+' - S'+(n-1)+' = '+S1+' - '+S0+' = '+(S1-S0)+'.'};
};
GEN.banyakSuku=function(){
  var a=rnd(2,9),b=rnd(2,6),n=rnd(8,25);
  return {t:'isi',q:'Deret aritmatika dengan a = '+a+', b = '+b+', dan Un = '+(a+(n-1)*b)+'. Tentukan banyak suku (n).',a:[String(n)],e:(a+(n-1)*b)+' = '+a+' + (n - 1) x '+b+', maka n - 1 = '+(n-1)+' dan n = '+n+'.'};
};
GEN.sukuTengah=function(){
  var n=[5,7,9,11][rnd(0,3)],a=rnd(1,9),b=rnd(2,8),u1=a,un=a+(n-1)*b;
  return {t:'isi',q:'Barisan aritmatika '+n+' suku dengan U1 = '+u1+' dan U'+n+' = '+un+'. Tentukan suku tengahnya, tanpa mencari beda.',a:[String((u1+un)/2)],e:'Ut = (U1 + U'+n+') : 2 = ('+u1+' + '+un+') : 2 = '+((u1+un)/2)+'.',g:{k:'barisanar',a:a,b:b,n:n,tengah:true,nilai:false}};
};
`

export const DATA_EF08: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Rumus suku ke-n barisan aritmatika adalah Un = a + (n - 1) b.', true, 'Suku pertama a, beda ditambahkan (n - 1) kali.', barisanAr(3, 4, 6, { sorot: [6] })),
    bs('Beda barisan aritmatika adalah selisih dua suku berurutan.', true, 'b = Un - U(n - 1).'),
    bs('Beda dari U2 = 10 dan U8 = 40 adalah (40 - 10) : 8 = 3,75.', false, 'Dibagi selisih indeks (8 - 2) = 6, hasilnya 5.'),
    bs('Beda dari U3 = 15 dan U10 = 50 adalah (50 - 15) : (10 - 3) = 5.', true, 'Bagi dengan selisih indeks.'),
    bs('Rumus jumlah n suku pertama adalah Sn = n/2 (2a + (n - 1) b).', true, 'Setengah n dikali jumlah suku pertama dan terakhir.'),
    bs('Suku ke-8 barisan 3, 7, 11, ... dapat dicari dengan rumus Sn.', false, 'Sn menghitung jumlah; suku ke-n memakai Un.'),
    bs('Un = Sn - S(n - 1) untuk n >= 2.', true, 'Selisih dua jumlah berurutan.'),
    bs('U7 = S7 - S5.', false, 'U7 = S7 - S6; S7 - S5 = U6 + U7.'),
    bs('U5 = S5 - S3.', false, 'U5 = S5 - S4.'),
    bs('Menyisipkan k bilangan di antara dua suku menghasilkan beda baru b/(k + 1).', true, 'Ada (k + 1) celah.'),
    bs('Menyisipkan 4 bilangan di antara 5 dan 25 memberi beda baru (25 - 5) : 4 = 5.', false, 'Dibagi (4 + 1) = 5, hasilnya 4.'),
    bs('Menyisipkan 2 bilangan di antara 8 dan 26 memberi beda baru 6.', true, '18 : 3 = 6.'),
    bs('Menyisipkan 0 bilangan membuat rumus beda baru menjadi beda semula.', true, '(Un - a) : 1.'),
    bs('Suku tengah barisan aritmatika berlaku untuk banyak suku ganjil.', true, 'Ut = (U1 + Un) : 2.', barisanAr(3, 6, 9, { tengah: true })),
    bs('Barisan 6 suku memiliki satu suku tengah.', false, 'Ada dua suku di tengah, bukan satu.'),
    bs('Jumlah dua suku yang berjarak sama dari ujung barisan aritmatika selalu sama.', true, 'U1 + Un = U2 + U(n - 1) = ...', barisanAr(3, 5, 10, { pasang: true })),
    bs('Menambahkan konstanta ke setiap suku barisan aritmatika tidak mengubah beda.', true, 'Selisih tetap.'),
    bs('Mengalikan setiap suku barisan aritmatika dengan k tidak mengubah beda.', false, 'Beda menjadi k kali.'),
    bs('Jumlah dua barisan aritmatika suku demi suku tetap barisan aritmatika.', true, 'Bedanya jumlah kedua beda.'),
    bs('Hasil kali dua barisan aritmatika suku demi suku selalu barisan aritmatika.', false, 'Hasil kali suku linear menjadi kuadrat.'),
    bs('Sn pada deret aritmatika berbentuk fungsi kuadrat dari n.', true, 'Misalnya Sn = 2n^2 + 3n.'),
    bs('Rumus Un = Sn - S(n - 1) berlaku juga untuk n = 1 tanpa penanganan khusus.', false, 'Untuk n = 1, U1 = S1.'),
  ],
  debat: [
    debat('Dedi dan Eka mencari beda dari U3 = 15 dan U10 = 50.', ['Dedi: "50 - 15 = 35, dibagi 10 = 3,5."', 'Eka: "35 dibagi (10 - 3) = 5."'], 1, 'Bagi dengan selisih indeks.'),
    debat('Gita dan Hadi menyisipkan 2 bilangan di antara 10 dan 22.', ['Gita: "(22 - 10) : 2 = 6."', 'Hadi: "(22 - 10) : 3 = 4."'], 1, 'Ada 3 celah, bukan 2.', barisanAr(10, 4, 4, { sorot: [1, 4] })),
    debat('Ira dan Joni mencari U8 barisan 3, 7, 11, ...', ['Ira: "S8 = 136."', 'Joni: "U8 = 3 + 7 x 4 = 31."'], 1, 'S8 adalah jumlah, bukan suku ke-8.'),
    debat('Kiki dan Lani mencari U7 dari S7 = 91 dan S5 = 65.', ['Kiki: "91 - 65 = 26."', 'Lani: "Perlu S6; U7 = S7 - S6."'], 1, 'S7 - S5 = U6 + U7.'),
    debat('Made dan Nia mencari suku tengah barisan 2, 9, 16, 23, 30, 37.', ['Made: "(16 + 23) : 2 = 19,5."', 'Nia: "Tidak ada; 6 suku tidak punya suku tengah."'], 1, 'Banyak suku harus ganjil.'),
    debat('Oka dan Putri mengalikan setiap suku barisan 2, 6, 10, ... dengan 2.', ['Oka: "Bedanya tetap 4."', 'Putri: "Bedanya menjadi 8."'], 1, 'Beda ikut dikali.'),
  ],
  bank: [
    isi('Rumus suku ke-n: Un = a + ... x b. Isi dengan (n-1) atau n-1.', ['(n-1)', 'n-1'], 'Dikali (n - 1).'),
    isi('Rumus suku tengah: Ut = (U1 + ...) : 2. Isi dengan Un.', ['Un', 'U_n'], 'Suku terakhir.'),
    isi('Barisan 4, 10, 16, 22, ... Tentukan U15.', '88', '4 + 14 x 6.', barisanAr(4, 6, 8, { nilai: true })),
    isi('Barisan 2, 5, 8, 11, ... Tentukan U20.', '59', '2 + 19 x 3.'),
    isi('Barisan a = 7, b = 4. Tentukan U12.', '51', '7 + 11 x 4.'),
    isi('Pada barisan aritmatika U4 = 20 dan U9 = 45. Berapa beda?', '5', '25 : 5.'),
    isi('Pada barisan aritmatika U3 = 11 dan U7 = 27. Berapa beda?', '4', '16 : 4.'),
    isi('Pada barisan aritmatika U2 = 10 dan U8 = 40. Berapa beda?', '5', '30 : 6.'),
    isi('Barisan aritmatika dengan U4 = 18 dan b = 5. Berapa suku pertama?', '3', '18 - 15.'),
    isi('Deret a = 6, b = 3, Un = 45. Berapa banyak suku?', '14', '45 = 6 + (n - 1) x 3.'),
    isi('Hitung S12 deret 5 + 9 + 13 + 17 + ...', '324', '6 x 54.'),
    isi('Hitung S15 deret 3 + 7 + 11 + 15 + ...', '465', '7,5 x 62.'),
    isi('Deret a = 5 dan b = 5. Berapa n agar Sn = 140?', '7', '7/2 (10 + 30) = 140.'),
    isi('Pada deret aritmatika S8 = 104 dan S7 = 84. Berapa U8?', '20', '104 - 84.'),
    isi('Pada deret aritmatika S6 = 72 dan S5 = 55. Berapa U6?', '17', '72 - 55.'),
    isi('Pada deret aritmatika S10 = 155 dan S9 = 126. Berapa U10?', '29', '155 - 126.'),
    isi('Sisipkan 3 bilangan di antara 4 dan 24. Berapa beda baru?', '5', '20 : 4.', barisanAr(4, 5, 5, { sorot: [1, 5] })),
    isi('Sisipkan 3 bilangan di antara 6 dan 26. Berapa beda baru?', '5', '20 : 4.'),
    isi('Sisipkan k bilangan di antara 5 dan 35 agar beda baru 6. Berapa k?', '4', '30 : 6 = 5 celah.'),
    isi('Sisipkan k bilangan di antara 10 dan 40 agar beda baru 6. Berapa k?', '4', '30 : 6 = 5 celah.'),
    isi('Barisan 9 suku: 3, 9, 15, ..., 51. Berapa suku tengah?', '27', '(3 + 51) : 2.', barisanAr(3, 6, 9, { tengah: true })),
    isi('Barisan 7 suku: 5, 9, ..., 29. Berapa suku tengah?', '17', '(5 + 29) : 2.'),
    isi('Barisan 11 suku dengan U1 = 4 dan U11 = 64. Berapa U2 + U10?', '68', 'Sama dengan U1 + U11.'),
    isi('Barisan 7 suku U1 = 5 dan U7 = 41. Berapa U4?', '23', '(5 + 41) : 2.'),
    isi('Gaji pertama Rp3.000.000 naik tetap Rp250.000 per bulan. Total gaji 12 bulan dalam JUTA rupiah?', '52,5', '6 x 8,75 juta = 52,5 juta.'),
    isi('Toko: hari pertama 15 unit, bertambah 3 unit per hari. Total 20 hari?', '870', '10 x 87.'),
    isi('Deret aritmatika a = 12 dan S5 = 100. Berapa beda?', '4', '24 + 4b = 40.'),
    pg('Rumus suku ke-n barisan aritmatika ...', ['Un = a + (n - 1) b', 'Un = a x b^(n - 1)', 'Un = n/2 (2a + (n - 1) b)', 'Un = a + n b'], 0, 'Un = a + (n - 1) b.'),
    pg('Rumus jumlah n suku pertama deret aritmatika ...', ['Sn = n/2 (2a + (n - 1) b)', 'Sn = a + (n - 1) b', 'Sn = a b^n', 'Sn = n (a + b)'], 0, 'Sn = n/2 (2a + (n - 1) b).'),
    pg('Hubungan Un dan Sn yang benar ...', ['Un = Sn - S(n - 1) untuk n >= 2', 'Un = Sn + S(n - 1)', 'Un = Sn : n', 'Un = Sn - S(n - 2)'], 0, 'Selisih dua jumlah berurutan.'),
    pg('Rumus beda baru bila k bilangan disisipkan ...', ['b\' = b/(k + 1)', 'b\' = b/k', 'b\' = b x (k + 1)', 'b\' = b - k'], 0, 'Ada (k + 1) celah.'),
    pg('Bayu mencari U8 barisan 3, 7, 11, ... dengan rumus Sn (hasil 136). Kekeliruannya ...', ['Sn adalah rumus jumlah; U8 = 3 + 7 x 4 = 31', 'Tidak ada kekeliruan', 'Seharusnya dikali 8', 'Seharusnya dikurangi 3'], 0, 'Un untuk suku ke-n.'),
    pg('Citra mencari beda 4, 9, 14, 19, 24 dengan (24 - 4) : 5 = 4. Kekeliruannya ...', ['Dibagi 5 (banyak suku); seharusnya dibagi 4 (selisih indeks), hasil 5', 'Tidak ada kekeliruan', 'Seharusnya dibagi 6', 'Seharusnya dikali 5'], 0, 'Banyak beda = n - 1.'),
    pg('Joko mencari beda dari U3 = 15 dan U10 = 50 dengan (50 - 15) : 10. Kekeliruannya ...', ['Seharusnya dibagi 7, selisih indeks', 'Tidak ada kekeliruan', 'Seharusnya dibagi 3', 'Seharusnya dikali 7'], 0, '35 : 7 = 5.'),
    pg('Hasna mencari U7 dengan S7 - S5. Kekeliruannya ...', ['Seharusnya S7 - S6', 'Tidak ada kekeliruan', 'Seharusnya S7 + S6', 'Seharusnya S6 - S5'], 0, 'S7 - S5 = U6 + U7.'),
    pg('Dodi mencari U5 dengan S5 - S3. Kekeliruannya ...', ['Seharusnya S5 - S4', 'Tidak ada kekeliruan', 'Seharusnya S5 + S4', 'Seharusnya S4 - S3'], 0, 'Selisih dengan S4.'),
    pg('Fajar menyisipkan 2 bilangan di antara 10 dan 22 dan memakai (22 - 10) : 2 = 6. Kekeliruannya ...', ['Seharusnya dibagi 3, hasil 4', 'Tidak ada kekeliruan', 'Seharusnya dibagi 4', 'Seharusnya dikali 2'], 0, 'k + 1 = 3.'),
    pg('Eka: "Barisan 6 suku punya suku tengah (16 + 23) : 2 = 19,5." Penilaian ...', ['Keliru; banyak suku genap tidak punya suku tengah', 'Benar', 'Benar untuk beda genap', 'Keliru; suku tengahnya 16'], 0, 'Syaratnya banyak suku ganjil.'),
    pg('Menambahkan konstanta ke setiap suku barisan aritmatika ...', ['tidak mengubah beda', 'mengubah beda menjadi konstanta itu', 'menggandakan beda', 'membuat bukan aritmatika'], 0, 'Selisih tetap.'),
    pg('Mengalikan setiap suku barisan aritmatika dengan k ...', ['mengubah beda menjadi k kali', 'tidak mengubah beda', 'menambah beda sebesar k', 'membuat bukan aritmatika'], 0, 'Beda dikali k.'),
    pg('Klaim: "mengalikan juga tidak mengubah beda karena menambah tidak mengubah beda." Penilaian ...', ['Salah; beda menjadi k kali', 'Benar', 'Benar untuk k positif', 'Salah; beda menjadi nol'], 0, 'Alasannya berbeda.'),
    pg('Menjumlahkan dua barisan aritmatika suku demi suku menghasilkan ...', ['barisan aritmatika dengan beda sama dengan jumlah kedua beda', 'bukan barisan aritmatika', 'barisan dengan beda 0', 'barisan geometri'], 0, 'Beda dijumlah.'),
    pg('Klaim: "karena jumlah dua barisan aritmatika aritmatika, hasil kalinya juga aritmatika." Penilaian ...', ['Salah; belum tentu', 'Benar', 'Benar untuk beda sama', 'Salah; selalu geometri'], 0, 'Hasil kali linear adalah kuadrat.'),
    pg('Klaim: "karena jumlah dua barisan aritmatika aritmatika, pengurangannya juga aritmatika." Penilaian ...', ['Benar; bedanya selisih kedua beda', 'Salah', 'Benar hanya bila beda sama', 'Salah; bedanya jumlah'], 0, 'Selisih dua barisan linear linear.'),
    pg('Jumlah dua suku berjarak sama dari ujung barisan aritmatika ...', ['selalu sama', 'berubah tiap pasangan', 'selalu nol', 'bergantung pada beda saja'], 0, 'Suku kecil naik, suku besar turun sama banyak.'),
    pg('Sn = 2n^2 + 3n menunjukkan bahwa Sn deret aritmatika berupa ...', ['fungsi kuadrat tanpa suku konstan', 'fungsi linear', 'fungsi eksponensial', 'konstanta'], 0, 'Sn = (b/2) n^2 + (a - b/2) n.'),
    pg('Klaim: "Un = Sn - S(n - 1) juga berlaku untuk n = 1 tanpa penanganan khusus." Penilaian ...', ['Salah; U1 = S1', 'Benar', 'Benar bila S0 = 1', 'Salah; U1 = S2 - S1'], 0, 'S0 bukan jumlah suku.'),
    pg('Deret aritmatika S5 = 100 dan a = 12. Beda yang konsisten ...', ['4', '5', '3', '8'], 0, '5/2 (24 + 4b) = 100.'),
    pg('Barisan 7 suku U1 = 5 dan U7 = 41. Suku tengah ...', ['23', '46', '18', '36'], 0, '(5 + 41) : 2.'),
    gen('sukuKe'),
    gen('bedaDuaSuku'),
    gen('jumlahSn'),
    gen('sisipan'),
    gen('unDariSn'),
    gen('banyakSuku'),
    gen('sukuTengah'),
  ],
}
