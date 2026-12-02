import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { dadu, diagram, kantong, kartuNomor, roda, tabel } from '../gambar'

/**
 * Bahan latihan D-19 (Data: peluang dan frekuensi relatif kejadian tunggal).
 *
 * Konsep yang diuji bank soal topik ini: ruang sampel (koin {angka, gambar},
 * dadu {1..6}, kantong), peluang = banyak hasil yang diinginkan : banyak
 * ruang sampel, 0 <= P <= 1 (mustahil 0, pasti 1), frekuensi relatif = banyak
 * muncul : banyak percobaan (hasil percobaan nyata) berbeda dari peluang
 * teoretis (sebelum percobaan), makin banyak percobaan makin mendekati peluang,
 * selisih kecil pada percobaan terbatas itu wajar, memperkirakan dari
 * frekuensi relatif (pabrik, koin, hujan), sampel kecil terlalu cepat
 * disimpulkan, lemparan bebas. Salah paham: dua hasil berarti 50-50, tiga
 * hasil berarti 1/3 masing-masing, "sudah gambar 4 kali, pasti angka",
 * dadu adil hanya karena enam sisi, rata-rata tiap jenis hadiah sama.
 *
 * `GEN.peluangKantong`, `GEN.peluangDadu`, `GEN.kartuKelipatan`,
 * `GEN.frekRelatif`, `GEN.perkiraanCacat`, `GEN.lebihBesar`.
 */
const JS = String.raw`
function pcS(n,d){var a=n,b=d;while(b){var t=a%b;a=b;b=t}n/=a;d/=a;return d===1?String(n):n+'/'+d}
GEN.peluangKantong=function(){
  var W=['merah','biru','hijau','kuning'],ns=[],i;
  var n=[rnd(2,6),rnd(2,6),rnd(1,5)];
  var tot=n[0]+n[1]+n[2],k=rnd(0,2),nama=['merah','biru','hijau'];
  return {t:'isi',q:'Kantong berisi '+n[0]+' kelereng merah, '+n[1]+' biru, dan '+n[2]+' hijau. Berapa peluang terambil kelereng '+nama[k]+' secara acak? (pecahan paling sederhana)',a:[pcS(n[k],tot)],e:'n(S) = '+tot+'. Kelereng '+nama[k]+' ada '+n[k]+'. Peluang = '+n[k]+'/'+tot+(pcS(n[k],tot)!==n[k]+'/'+tot?' = '+pcS(n[k],tot):'')+'.',g:{k:'kantong',isi:[{n:n[0],w:'merah',l:'merah'},{n:n[1],w:'biru',l:'biru'},{n:n[2],w:'hijau',l:'hijau'}]}};
};
GEN.peluangDadu=function(){
  var K=[
    {q:'mata dadu genap',s:[2,4,6]},{q:'mata dadu ganjil',s:[1,3,5]},{q:'mata dadu kurang dari 3',s:[1,2]},{q:'mata dadu kurang dari 5',s:[1,2,3,4]},
    {q:'mata dadu lebih dari 4',s:[5,6]},{q:'mata dadu lebih dari 2',s:[3,4,5,6]},{q:'mata dadu kelipatan 3',s:[3,6]},{q:'mata dadu 5',s:[5]},{q:'mata dadu prima',s:[2,3,5]}
  ],d=K[rnd(0,K.length-1)];
  return {t:'isi',q:'Satu dadu bersisi enam dilempar. Berapa peluang muncul '+d.q+'? (pecahan paling sederhana)',a:[pcS(d.s.length,6)],e:'Hasil yang diinginkan: '+d.s.join(', ')+' ('+d.s.length+' hasil) dari 6. Peluang = '+d.s.length+'/6'+(pcS(d.s.length,6)!==d.s.length+'/6'?' = '+pcS(d.s.length,6):'')+'.',g:{k:'dadu',sorot:d.s}};
};
GEN.kartuKelipatan=function(){
  var N=[12,15,20,24,30][rnd(0,4)],k=[2,3,4,5][rnd(0,3)],s=[],i;
  for(i=k;i<=N;i+=k)s.push(i);
  return {t:'isi',q:'Kartu bernomor 1 sampai '+N+' diaduk, lalu diambil satu kartu. Berapa peluang terambil kartu kelipatan '+k+'? (pecahan paling sederhana)',a:[pcS(s.length,N)],e:'Kelipatan '+k+': '+s.join(', ')+' ('+s.length+' kartu). Peluang = '+s.length+'/'+N+(pcS(s.length,N)!==s.length+'/'+N?' = '+pcS(s.length,N):'')+'.',g:{k:'kartunomor',n:N,sorot:s}};
};
GEN.frekRelatif=function(){
  var n=[20,25,40,50,60,80,100][rnd(0,6)],c=rnd(2,n-2),W=['angka','mata dadu 6','gambar','bola merah'],N=['Sebuah koin dilempar','Sebuah dadu dilempar','Sebuah koin dilempar','Sebuah bola diambil dan dikembalikan'],j=[0,1,2,3][rnd(0,3)];
  var jw=['angka','mata dadu 6','gambar','bola merah'][j];
  return {t:'isi',q:N[j]+' '+n+' kali. '+jw.charAt(0).toUpperCase()+jw.slice(1)+' muncul '+c+' kali. Berapa frekuensi relatif munculnya '+jw+'? (pecahan paling sederhana)',a:[pcS(c,n)],e:'Frekuensi relatif = '+c+' : '+n+(pcS(c,n)!==c+'/'+n?' = '+pcS(c,n):'')+'.'};
};
GEN.perkiraanCacat=function(){
  var n=[200,400,500,1000][rnd(0,3)],r=rnd(2,8),c=n*r/100,T=rnd(5,20)*1000;
  return {t:'isi',q:'Sebuah pabrik memeriksa '+n+' unit secara acak dan menemukan '+c+' unit cacat. Jika pabrik memproduksi '+T+' unit sebulan dengan pola yang sama, perkirakan banyak unit cacat sebulan.',a:[String(T*r/100)],e:'Frekuensi relatif cacat = '+c+'/'+n+' = '+r+'%. Perkiraan = '+r+'% x '+T+' = '+(T*r/100)+'.'};
};
GEN.lebihBesar=function(){
  var a=rnd(1,4),b=rnd(5,9),i=rnd(0,1),n1=i?b:a,n2=i?a:b;
  var W=[['merah','biru'],['kuning','hijau'],['putih','hitam']][rnd(0,2)];
  return {t:'pg',q:'Sebuah kotak berisi '+n1+' bola '+W[0]+' dan '+n2+' bola '+W[1]+'. Manakah pernyataan yang paling tepat?',o:['Peluang terambil bola '+(n1>n2?W[0]:W[1])+' lebih besar, karena jumlahnya lebih banyak','Peluang kedua warna sama, 1/2, karena hanya ada dua warna','Peluang terambil bola '+(n1>n2?W[1]:W[0])+' lebih besar'],a:0,e:'Peluang '+W[0]+' = '+n1+'/'+(n1+n2)+' dan peluang '+W[1]+' = '+n2+'/'+(n1+n2)+'. Dua warna tidak berarti 50-50.',g:{k:'kantong',isi:[{n:n1,w:i?'merah':'merah',l:W[0]},{n:n2,w:'biru',l:W[1]}]}};
};
`

export const DATA_D19: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Ruang sampel adalah himpunan semua hasil yang mungkin dari suatu percobaan.', true, 'Pada satu dadu: {1, 2, 3, 4, 5, 6}.', dadu([])),
    bs('Ruang sampel pelemparan satu koin adalah {angka, gambar}.', true, 'Dua hasil yang mungkin.'),
    bs('Peluang kejadian A = banyak hasil kejadian A dibagi banyak anggota ruang sampel.', true, 'Misalnya genap pada dadu: 3 : 6 = 1/2.', dadu([2, 4, 6])),
    bs('Nilai peluang selalu berada di antara 0 dan 1.', true, 'Tidak ada peluang negatif atau lebih dari 1.'),
    bs('Kejadian yang pasti terjadi peluangnya 1, kejadian yang mustahil peluangnya 0.', true, 'Kantong semua merah: P(merah) = 1; tanpa merah: P(merah) = 0.'),
    bs('Peluang 3/2 mungkin terjadi.', false, 'Peluang tidak pernah lebih dari 1.'),
    bs('Kantong berisi 4 merah dan 6 biru memiliki n(S) = 10.', true, '4 + 6 = 10.', kantong([{ n: 4, w: 'merah', l: 'merah' }, { n: 6, w: 'biru', l: 'biru' }])),
    bs('Pada satu dadu, peluang mata 4 adalah 1/6.', true, '1 hasil dari 6.'),
    bs('Pada satu dadu, peluang mata kurang dari 3 adalah 1/3.', true, 'Hasilnya 1 dan 2: 2/6 = 1/3.', dadu([1, 2])),
    bs('Frekuensi relatif = banyak kejadian muncul dibagi banyak percobaan yang dilakukan.', true, '28 angka dari 50 lemparan: 28/50 = 14/25.'),
    bs('Frekuensi relatif dihitung dari hasil percobaan nyata, peluang teoretis dihitung sebelum percobaan.', true, 'Keduanya tidak harus sama persis.'),
    bs('Makin banyak percobaan, frekuensi relatif cenderung makin mendekati peluang teoretis.', true, 'Lemparan koin 4.000 kali: mendekati 1/2.', diagram([{ l: '10', v: 0.7 }, { l: '50', v: 0.56 }, { l: '500', v: 0.51 }, { l: '4000', v: 0.502 }], { lo: 0, hi: 1, langkah: 0.25, anim: false, garis: [{ v: 0.5, l: '1/2' }] })),
    bs('Karena ada dua hasil, peluang masing-masing pasti 1/2.', false, 'Hanya bila kedua hasil sama-sama mungkin.', kantong([{ n: 9, w: 'merah', l: 'merah' }, { n: 1, w: 'biru', l: 'biru' }])),
    bs('Karena ada tiga hasil (menang, seri, kalah), peluang masing-masing pasti 1/3.', false, 'Tiga hasil belum tentu sama-sama mungkin.'),
    bs('Kantong 7 merah dan 3 biru: peluang merah lebih besar daripada biru.', true, '7/10 dibanding 3/10.'),
    bs('Setelah koin gambar 4 kali berturut-turut, lemparan kelima pasti angka.', false, 'Setiap lemparan bebas; peluang angka tetap 1/2.'),
    bs('Hasil suatu percobaan acak yang independen tidak dipengaruhi hasil sebelumnya.', true, 'Koin tidak mengingat lemparan sebelumnya.'),
    bs('Dadu pasti adil hanya karena memiliki enam sisi.', false, 'Perlu diperiksa apakah tiap sisi sama bobot dan ukuran.'),
    bs('Dadu dilempar 60 kali dan mata 3 muncul 9 kali (perkiraan 10). Selisih itu wajar.', true, 'Hasil berfluktuasi di sekitar peluang.'),
    bs('Sampel 5 produk dengan 1 cacat memastikan 20% seluruh produk pabrik cacat.', false, 'Sampel terlalu kecil untuk menyimpulkan.'),
    bs('Frekuensi relatif dapat dipakai untuk memperkirakan peluang.', true, '15 cacat dari 500 unit: perkiraan 3%.'),
    bs('Pada roda putar berbagian tidak sama besar, peluang tiap warna berbeda-beda.', true, 'Sesuai luas bagiannya.', roda([{ p: 40, w: 'merah' }, { p: 25, w: 'biru' }, { p: 20, w: 'hijau' }, { p: 10, w: 'kuning' }, { p: 5, w: 'ungu' }])),
  ],
  debat: [
    debat('Dedi dan Eka menghitung peluang terambil biru dari kantong 9 merah dan 1 biru.', ['Dedi: "1/2, karena hanya dua warna."', 'Eka: "1/10, karena 1 dari 10 kelereng."'], 1, 'Dua warna belum tentu 50-50.', kantong([{ n: 9, w: 'merah', l: 'merah' }, { n: 1, w: 'biru', l: 'biru' }])),
    debat('Gita dan Hadi memikirkan lemparan kelima setelah koin gambar 4 kali berturut-turut.', ['Gita: "Pasti angka supaya seimbang."', 'Hadi: "Tetap 1/2; lemparan sebelumnya tidak memengaruhi."'], 1, 'Lemparan itu bebas.'),
    debat('Ira dan Joni memperkirakan cacat sebulan: 15 cacat dari 500 unit, produksi 12.000 unit.', ['Ira: "15 unit saja."', 'Joni: "3% x 12.000 = 360 unit."'], 1, 'Frekuensi relatif 3% dipakai untuk memperkirakan.'),
    debat('Kiki dan Lani menilai dadu yang 60 kali dilempar memunculkan mata 3 sebanyak 9 kali.', ['Kiki: "Dadu pasti curang."', 'Lani: "Wajar; mendekati 10 kali."'], 1, 'Fluktuasi kecil itu biasa.'),
    debat('Made dan Nia menghitung peluang kelipatan 3 pada kartu 1 sampai 15.', ['Made: "5/15 = 1/3."', 'Nia: "3/15 = 1/5."'], 0, 'Kelipatan 3: 3, 6, 9, 12, 15 ada 5.', kartuNomor(15, [3, 6, 9, 12, 15])),
    debat('Oka dan Putri menanggapi undian: 5 hadiah utama, 45 hiburan, 150 tidak menang dari 200 kupon.', ['Oka: "Tiga hasil, jadi masing-masing 1/3."', 'Putri: "Tidak; jumlah kuponnya berbeda."'], 1, 'Peluang utama 5/200 = 1/40.', tabel([['Hasil', 'Kupon'], ['Utama', '5'], ['Hiburan', '45'], ['Tidak menang', '150']])),
  ],
  bank: [
    isi('Himpunan semua hasil yang mungkin dari suatu percobaan disebut ruang ... (sampel / kejadian)', ['sampel'], 'Ruang sampel.'),
    isi('Frekuensi relatif dihitung dengan membagi banyak kejadian muncul dengan banyak ... yang dilakukan.', ['percobaan'], 'Banyak percobaan.'),
    isi('Peluang kejadian yang pasti terjadi adalah ...', '1', 'Selalu 1.'),
    isi('Peluang kejadian yang mustahil terjadi adalah ...', '0', 'Selalu 0.'),
    isi('Satu dadu dilempar. Berapa peluang muncul mata 4? (pecahan)', '1/6', '1 dari 6.', dadu([4])),
    isi('Satu dadu dilempar. Berapa peluang muncul mata genap? (pecahan paling sederhana)', '1/2', '3/6 = 1/2.', dadu([2, 4, 6])),
    isi('Satu dadu dilempar. Berapa peluang muncul mata ganjil? (pecahan paling sederhana)', '1/2', '3/6 = 1/2.', dadu([1, 3, 5])),
    isi('Satu dadu dilempar. Berapa peluang muncul mata kurang dari 3? (pecahan paling sederhana)', '1/3', '2/6 = 1/3.', dadu([1, 2])),
    isi('Satu dadu dilempar. Berapa peluang muncul mata 5? (pecahan)', '1/6', '1 dari 6.'),
    isi('Satu koin dilempar. Berapa peluang muncul angka? (pecahan)', '1/2', '1 dari 2 hasil.'),
    isi('Kantong berisi 3 kelereng merah, 2 biru, 5 hijau. Peluang terambil biru? (pecahan paling sederhana)', '1/5', '2/10 = 1/5.', kantong([{ n: 3, w: 'merah', l: 'merah' }, { n: 2, w: 'biru', l: 'biru' }, { n: 5, w: 'hijau', l: 'hijau' }])),
    isi('Kotak berisi 4 bola merah dan 6 bola putih. Peluang terambil merah? (pecahan paling sederhana)', '2/5', '4/10 = 2/5.', kantong([{ n: 4, w: 'merah', l: 'merah' }, { n: 6, w: 'abu', l: 'putih' }])),
    isi('Kantong berisi 4 merah, 3 biru, 3 kuning. Peluang terambil biru? (pecahan paling sederhana)', '3/10', '3 dari 10.'),
    isi('Kantong berisi 5 kelereng merah dan 15 biru. Peluang terambil merah? (pecahan paling sederhana)', '1/4', '5/20 = 1/4.'),
    isi('Kartu bernomor 1 sampai 20, diambil satu. Peluang kelipatan 3? (pecahan paling sederhana)', '3/10', '6/20 = 3/10.', kartuNomor(20, [3, 6, 9, 12, 15, 18])),
    isi('Kartu bernomor 1 sampai 15, diambil satu. Peluang kelipatan 3? (pecahan paling sederhana)', '1/3', '5/15 = 1/3.', kartuNomor(15, [3, 6, 9, 12, 15])),
    isi('Koin dilempar 50 kali, angka muncul 28 kali. Frekuensi relatif angka? (pecahan paling sederhana)', '14/25', '28/50 = 14/25.'),
    isi('Koin dilempar 50 kali, angka 28 kali dan gambar 22 kali. Frekuensi relatif gambar? (pecahan paling sederhana)', '11/25', '22/50 = 11/25.'),
    isi('Dadu dilempar 60 kali, mata 6 muncul 12 kali. Frekuensi relatif mata 6? (pecahan paling sederhana)', '1/5', '12/60 = 1/5.'),
    isi('Dadu dilempar 40 kali, mata 6 muncul 8 kali. Frekuensi relatif mata 6? (pecahan paling sederhana)', '1/5', '8/40 = 1/5.'),
    isi('Koin dilempar 4.000 kali, angka 2.320 kali. Perkirakan angka pada 500 lemparan lagi.', '290', '2.320/4.000 = 0,58; 0,58 x 500 = 290.'),
    isi('Pabrik memeriksa 500 unit dan menemukan 15 cacat. Produksi sebulan 12.000 unit. Perkiraan cacat?', '360', '3% x 12.000 = 360.'),
    isi('Pabrik memeriksa 400 unit dan menemukan 12 cacat. Produksi sebulan 8.000 unit. Perkiraan cacat?', '240', '3% x 8.000 = 240.'),
    pg('Ruang sampel pelemparan satu dadu bersisi enam adalah ...', ['{1, 2, 3, 4, 5, 6}', '{genap, ganjil}', '{1, 6}', '{6}'], 0, 'Semua mata dadu.'),
    pg('Ruang sampel pelemparan satu keping koin adalah ...', ['{angka, gambar}', '{angka}', '{1, 2, 3}', '{gambar}'], 0, 'Dua sisi.'),
    pg('Peluang kejadian A dirumuskan ...', ['banyak hasil A dibagi banyak ruang sampel', 'banyak ruang sampel dibagi banyak hasil A', 'banyak hasil A dikurangi ruang sampel', 'banyak percobaan dibagi banyak hasil A'], 0, 'P(A) = n(A) : n(S).'),
    pg('Kantong berisi 4 merah dan 6 biru. Banyak anggota ruang sampel untuk mengambil satu kelereng ...', ['10', '4', '6', '24'], 0, '4 + 6 = 10.'),
    pg('Peluang muncul angka pada satu koin seimbang adalah ...', ['1/2', '1', '2', '1/4'], 0, '1 dari 2.'),
    pg('Peluang muncul mata dadu kurang dari 3 adalah ...', ['1/3', '1/2', '1/6', '2/3'], 0, '2/6 = 1/3.'),
    pg('Kantong 7 merah dan 3 biru. Pernyataan paling tepat ...', ['Merah jauh lebih mungkin, karena jumlahnya lebih banyak', 'Keduanya 50%, karena dua warna', 'Biru lebih mungkin', 'Tidak bisa dibandingkan'], 0, '7/10 dibanding 3/10.', kantong([{ n: 7, w: 'merah', l: 'merah' }, { n: 3, w: 'biru', l: 'biru' }])),
    pg('Kantong 9 merah dan 1 biru. Siswa: "Peluang keduanya 50% karena hanya dua warna." Penilaian ...', ['Tidak tepat; merah jauh lebih mungkin', 'Tepat', 'Tepat hanya untuk biru', 'Tidak bisa dinilai'], 0, 'Merah 9/10, biru 1/10.'),
    pg('Kotak 8 bola kuning dan 2 hijau. Pernyataan paling tepat ...', ['Kuning jauh lebih mungkin, karena jumlahnya lebih banyak', 'Keduanya sama mungkin', 'Hijau lebih mungkin', 'Tidak ada yang bisa disimpulkan'], 0, '8/10 dibanding 2/10.'),
    pg('Siswa: "Peluang tim kita menang pasti 50%, karena hasilnya hanya menang atau kalah." Alasan ini ...', ['Tidak tepat; dua hasil belum tentu sama-sama mungkin', 'Tepat', 'Tepat bila tim kuat', 'Tidak relevan'], 0, 'Periksa seberapa mungkin tiap hasil.'),
    pg('Pada satu dadu: "peluang genap dan ganjil sama-sama 50%". Pernyataan ini ...', ['Tepat, karena genap dan ganjil sama banyak (masing-masing 3)', 'Tidak tepat', 'Tepat hanya untuk genap', 'Tidak bisa ditentukan'], 0, '3/6 untuk keduanya.', dadu([2, 4, 6])),
    pg('Koin muncul angka 5 kali berturut-turut. Siswa: "Lemparan keenam PASTI gambar, supaya seimbang." Alasan ini ...', ['Tidak tepat; tiap lemparan bebas', 'Tepat', 'Tepat bila koin cacat', 'Tidak bisa dinilai'], 0, 'Peluang angka tetap 1/2.'),
    pg('Dadu dilempar 60 kali dan mata 3 muncul 9 kali (perkiraan 10). Analisis paling tepat ...', ['Selisih kecil itu wajar pada 60 percobaan', 'Dadu pasti curang', 'Peluang mata 3 menjadi 9/60', 'Percobaan harus diulang sampai tepat 10'], 0, 'Frekuensi berfluktuasi di sekitar peluang.'),
    pg('Yang BENAR tentang frekuensi relatif dan peluang teoretis ...', ['Frekuensi relatif dari data bisa berbeda dari peluang teoretis, terutama bila percobaan sedikit', 'Keduanya selalu sama persis', 'Peluang teoretis dihitung sesudah percobaan', 'Frekuensi relatif tidak boleh desimal'], 0, 'Makin banyak percobaan, makin mendekat.'),
    pg('Pengawas memeriksa 5 produk, 1 cacat, lalu menyimpulkan pasti 20% seluruh pabrik cacat. Penilaian ...', ['Terlalu cepat; sampel terlalu sedikit', 'Tepat', 'Tepat bila produk acak', 'Salah karena 1/5 bukan 20%'], 0, 'Perlu sampel lebih banyak.'),
    pg('Dari 300 hari berkondisi serupa, hujan turun 90 hari. "Peluang hujan besok 30%" artinya ...', ['Pada kondisi serupa, sekitar 3 dari 10 hari hujan', 'Hujan turun 30% waktu besok', 'Besok pasti tidak hujan', 'Besok pasti hujan'], 0, '90/300 = 30%.'),
    pg('Undian adil: 25 kelereng merah dan biru, peluang merah persis 1/5. Komposisi yang memenuhi ...', ['5 merah dan 20 biru', '1 merah dan 24 biru', '10 merah dan 15 biru', '20 merah dan 5 biru'], 0, '5/25 = 1/5.'),
    pg('Maskapai: 1.840 dari 2.000 penerbangan tepat waktu. Perkiraan peluang tepat waktu ...', ['sekitar 92%', 'tepat 100%', 'sekitar 8%', 'tidak bisa diperkirakan'], 0, '1.840/2.000 = 0,92.'),
    pg('Kios: 2 bola emas dari 50. Pengunjung: "Peluangku 50-50, menang atau tidak." Penilaian ...', ['Keliru; peluang menang sangat kecil, 1/25', 'Tepat', 'Peluang menang 2/48', 'Peluang menang 1/2'], 0, '2/50 = 1/25.'),
    pg('Roda putar bagian Merah 40% dan Kuning 10%. Peluang berhenti di Kuning ...', ['10%', '25%', '20%', '40%'], 0, 'Sesuai luas bagian.', roda([{ p: 40, w: 'merah' }, { p: 25, w: 'biru' }, { p: 20, w: 'hijau' }, { p: 10, w: 'kuning' }, { p: 5, w: 'ungu' }])),
    pg('Peluang yang TIDAK mungkin adalah ...', ['3/2', '0', '1', '1/2'], 0, 'Peluang tidak lebih dari 1.'),
    gen('peluangKantong'),
    gen('peluangDadu'),
    gen('kartuKelipatan'),
    gen('frekRelatif'),
    gen('perkiraanCacat'),
    gen('lebihBesar'),
  ],
}
