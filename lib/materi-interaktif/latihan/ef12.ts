import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { frustum, pipa, ruang, ruangGab } from '../gambar'

/**
 * Bahan latihan EF-12 (Geometri: jarak dua titik dan volume serta luas
 * permukaan bangun ruang gabungan bersisi lengkung).
 *
 * Konsep yang diuji bank soal topik ini: jarak dua titik di ruang = akar
 * ((x2 - x1)^2 + (y2 - y1)^2 + (z2 - z1)^2), ketiga komponen dipakai;
 * volume tabung pi r^2 t, kerucut (1/3) pi r^2 t, bola (4/3) pi r^3, luas
 * permukaan bola 4 pi r^2; bangun gabungan tempel: volume dijumlahkan,
 * luas permukaan mengeluarkan bidang sambungan (dua setengah bola menjadi
 * bola utuh); bangun berlubang (pipa, cincin): volume dikurangi (luar
 * dikurangi dalam), luas permukaan DIJUMLAHKAN (luar + dalam + dua cincin);
 * memperbesar lubang menurunkan volume tetapi menambah luas permukaan;
 * frustum: dua alas jari-jari berbeda, garis pelukis s = akar ((R - r)^2 +
 * t^2), V = (1/3) pi t (R^2 + R r + r^2); kerucut garis pelukis akar (r^2 +
 * t^2); kesulitan utama visualisasi 3D diatasi dengan penampang dan
 * menghitung komponen terpisah. Salah paham: mengabaikan komponen z,
 * menjumlahkan semua luas pada gabungan, mengurangkan luas pada pipa,
 * volume dan luas permukaan selalu searah.
 *
 * Gunakan pi = 22/7. `GEN.jarak3D`, `GEN.volumeTabung`, `GEN.luasBola`,
 * `GEN.volumeKerucut`, `GEN.volumeGabungan`, `GEN.volumePipa`,
 * `GEN.garisPelukis`.
 */
const JS = String.raw`
var KUAD3=[[1,2,2,3],[2,3,6,7],[4,4,7,9],[3,4,12,13],[2,10,11,15],[6,6,7,11],[8,9,12,17],[4,8,8,12],[6,8,24,26],[9,12,8,17]];
GEN.jarak3D=function(){
  var q=KUAD3[rnd(0,KUAD3.length-1)],A=[rnd(0,4),rnd(0,4),rnd(0,4)],B=[A[0]+q[0],A[1]+q[1],A[2]+q[2]];
  return {t:'isi',q:'Hitung jarak antara titik A('+A.join(',')+') dan B('+B.join(',')+') dalam ruang.',a:[String(q[3])],e:'Selisih ('+q[0]+', '+q[1]+', '+q[2]+'). Jarak = akar ('+(q[0]*q[0])+' + '+(q[1]*q[1])+' + '+(q[2]*q[2])+') = akar '+(q[3]*q[3])+' = '+q[3]+'.',g:{k:'ruang',p:q[0],l:q[1],t:q[2],seg:[{v:'AG',w:'merah'}],titik:['A','G']}};
};
GEN.volumeTabung=function(){
  var r=[7,14,21][rnd(0,2)],t=rnd(2,12);
  return {t:'isi',q:'Sebuah tabung memiliki jari-jari '+r+' cm dan tinggi '+t+' cm (gunakan pi = 22/7). Hitung volumenya dalam cm^3.',a:[String(22*r*r*t/7)],e:'V = pi r^2 t = 22/7 x '+(r*r)+' x '+t+' = '+(22*r*r*t/7)+' cm^3.'};
};
GEN.luasBola=function(){
  var r=[7,14,21][rnd(0,2)];
  return {t:'isi',q:'Sebuah bola memiliki jari-jari '+r+' cm (gunakan pi = 22/7). Hitung luas permukaannya dalam cm^2.',a:[String(4*22*r*r/7)],e:'L = 4 pi r^2 = 4 x 22/7 x '+(r*r)+' = '+(4*22*r*r/7)+' cm^2.'};
};
GEN.volumeKerucut=function(){
  var t=3*rnd(1,6);
  return {t:'isi',q:'Sebuah kerucut memiliki jari-jari 7 cm dan tinggi '+t+' cm (gunakan pi = 22/7). Hitung volumenya dalam cm^3.',a:[String(22*49*t/21)],e:'V = (1/3) pi r^2 t = (1/3) x 22/7 x 49 x '+t+' = '+(22*49*t/21)+' cm^3.'};
};
GEN.volumeGabungan=function(){
  var tt=rnd(5,15),tk=3*rnd(1,5),v=22*49*tt/7+22*49*tk/21;
  return {t:'isi',q:'Sebuah kerucut (jari-jari 7 cm, tinggi '+tk+' cm) menempel pada tabung (jari-jari 7 cm, tinggi '+tt+' cm). Gunakan pi = 22/7. Hitung volume gabungan dalam cm^3.',a:[String(v)],e:'Volume dijumlahkan. Tabung '+(22*49*tt/7)+' + kerucut '+(22*49*tk/21)+' = '+v+' cm^3.',g:{k:'ruanggab',jenis:'kerucut',lab:{r:'7',t:String(tt),ta:String(tk)}}};
};
GEN.volumePipa=function(){
  var R=rnd(4,9),r=rnd(2,R-1),t=7*rnd(1,3),v=22*(R*R-r*r)*t/7;
  return {t:'isi',q:'Sebuah pipa memiliki jari-jari luar '+R+' cm, jari-jari lubang '+r+' cm, dan tinggi '+t+' cm (gunakan pi = 22/7). Hitung volume bahannya dalam cm^3.',a:[String(v)],e:'Volume bahan = pi (R^2 - r^2) t = 22/7 x ('+(R*R)+' - '+(r*r)+') x '+t+' = '+v+' cm^3.',g:{k:'pipa',R:R,r:r,t:t,lab:{R:String(R),r:String(r),t:String(t)}}};
};
GEN.garisPelukis=function(){
  var T=[[6,8,10],[5,12,13],[8,15,17],[7,24,25],[9,12,15],[12,16,20]],q=T[rnd(0,T.length-1)],r=rnd(2,8),R=r+q[0];
  return {t:'isi',q:'Sebuah frustum memiliki jari-jari alas bawah '+R+' cm, jari-jari alas atas '+r+' cm, dan tinggi '+q[1]+' cm. Berapa panjang garis pelukisnya (cm)?',a:[String(q[2])],e:'s = akar ((R - r)^2 + t^2) = akar ('+(q[0]*q[0])+' + '+(q[1]*q[1])+') = '+q[2]+'.',g:{k:'frustum',R:R,r:r,t:q[1],lab:{R:String(R),r:String(r),t:String(q[1]),s:'?'},sorot:'s'}};
};
`

export const DATA_EF12: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Jarak dua titik dalam ruang melibatkan selisih x, selisih y, dan selisih z.', true, 'Ketiga komponen dipakai.', ruang({ p: 3, l: 4, t: 12, seg: [{ v: 'AG', w: 'merah' }], titik: ['A', 'G'] })),
    bs('Jarak titik (1, 2, 2) ke (4, 6, 14) dapat dihitung hanya dari komponen x dan y.', false, 'Komponen z ikut: jaraknya 13.'),
    bs('Jarak A(0, 0, 0) ke B(3, 4, 12) adalah 13.', true, 'Akar (9 + 16 + 144).'),
    bs('Volume tabung adalah pi r^2 t.', true, 'r = 7, t = 10 memberi 1.540 cm^3.'),
    bs('Volume kerucut adalah (1/3) pi r^2 t.', true, 'Sepertiga tabung yang sama.'),
    bs('Volume bola adalah (4/3) pi r^3.', true, 'r = 21 memberi 38.808 cm^3.'),
    bs('Luas permukaan bola adalah 4 pi r^2.', true, 'r = 14 memberi 2.464 cm^2.'),
    bs('Tabung, kerucut, dan bola memiliki sisi lengkung.', true, 'Berbeda dari kubus dan balok.'),
    bs('Volume bangun gabungan tempel dihitung dengan menjumlahkan volume tiap bangun.', true, 'Sambungan tidak memengaruhi volume.', ruangGab('bola', { r: '7', t: '10' })),
    bs('Luas permukaan bangun gabungan tempel cukup menjumlahkan seluruh luas permukaan tiap bangun.', false, 'Bidang sambungan yang tertutup harus dikeluarkan.'),
    bs('Pada tabung dengan setengah bola menempel di atas, alas atas tabung tidak dihitung dalam luas permukaan.', true, 'Alas itu tertutup setengah bola.'),
    bs('Dua setengah bola yang menyatu menjadi bola utuh memiliki luas 4 pi r^2.', true, 'Dua lingkaran datar tidak dihitung.'),
    bs('Pada bangun berlubang, volume bahan dihitung dengan mengurangi volume lubang dari volume luar.', true, 'V = pi (R^2 - r^2) t.', pipa(5, 3, 12, { lab: { R: '5', r: '3', t: '12' } })),
    bs('Luas permukaan pipa dihitung dengan mengurangi selimut dalam dari selimut luar.', false, 'Luas permukaan dijumlahkan: luar + dalam + dua cincin.'),
    bs('Memperbesar lubang pada pipa mengurangi volume bahan tetapi menambah luas permukaan.', true, 'Dinding dalam makin luas.'),
    bs('Volume dan luas permukaan bangun berlubang selalu bergerak searah.', false, 'Bisa berlawanan arah.'),
    bs('Frustum memiliki dua alas lingkaran dengan jari-jari berbeda.', true, 'Kerucut utuh alas atasnya menjadi satu titik.', frustum(14, 7, 24, { lab: { R: '14', r: '7', t: '24', s: '25' }, sorot: 's' })),
    bs('Garis pelukis frustum s = akar ((R - r)^2 + t^2).', true, 'Untuk R = 14, r = 7, t = 24: s = 25.'),
    bs('Volume frustum selalu lebih kecil daripada kerucut utuh dengan alas dan tinggi yang sama.', true, 'Sebagian puncaknya dipancung.'),
    bs('Karena volume frustum lebih kecil dari kerucut utuh, luas permukaannya juga selalu lebih kecil.', false, 'Volume dan luas permukaan besaran terpisah.'),
    bs('Menggambar penampang membantu membayangkan bangun ruang gabungan.', true, 'Memecah menjadi bagian sederhana.'),
    bs('Satu-satunya cara memahami bangun gabungan adalah melihat gambar atau model.', false, 'Menghitung komponen terpisah juga membantu.'),
  ],
  debat: [
    debat('Dedi dan Eka menghitung jarak P(1, 2, 2) ke Q(4, 6, 14).', ['Dedi: "Akar (9 + 16) = 5."', 'Eka: "Akar (9 + 16 + 144) = 13."'], 1, 'Komponen z ikut.', ruang({ p: 3, l: 4, t: 12, seg: [{ v: 'AG', w: 'merah' }], titik: ['A', 'G'] })),
    debat('Gita dan Hadi menghitung luas permukaan tabung dengan setengah bola di atasnya.', ['Gita: "Jumlahkan seluruh luas keduanya."', 'Hadi: "Keluarkan alas atas tabung dan alas setengah bola."'], 1, 'Bidang sambungan tertutup.', ruangGab('bola', { r: '7', t: '10' })),
    debat('Ira dan Joni menghitung luas permukaan pipa.', ['Ira: "Selimut luar dikurangi selimut dalam."', 'Joni: "Luar + dalam + dua cincin."'], 1, 'Luas dijumlahkan.', pipa(7, 3, 10, { lab: { R: '7', r: '3', t: '10' } })),
    debat('Kiki dan Lani menilai lubang yang diperbesar.', ['Kiki: "Volume dan luas sama-sama berkurang."', 'Lani: "Volume berkurang, luas bertambah."'], 1, 'Dinding dalam makin luas.'),
    debat('Made dan Nia menghitung garis pelukis frustum R = 9, r = 3, t = 8.', ['Made: "akar (81 + 9 + 64)."', 'Nia: "akar ((9 - 3)^2 + 64) = 10."'], 1, 'Pakai selisih jari-jari.', frustum(9, 3, 8, { lab: { R: '9', r: '3', t: '8', s: '10' }, sorot: 's' })),
    debat('Oka dan Putri menghitung luas permukaan bola dari dua setengah bola.', ['Oka: "2 pi r^2 + 2 pi r^2 + dua lingkaran."', 'Putri: "4 pi r^2."'], 1, 'Bidang datar yang menyatu tidak dihitung.'),
  ],
  bank: [
    isi('Pada rumus jarak dua titik di ruang, selisih z (z2 - z1) dipangkatkan berapa?', '2', 'Pangkat dua, sama seperti selisih x dan y.'),
    isi('Hitung jarak A(0,0,0) dan B(3,4,12).', '13', 'Akar 169.', ruang({ p: 3, l: 4, t: 12, seg: [{ v: 'AG', w: 'merah' }], titik: ['A', 'G'] })),
    isi('Hitung jarak C(1,2,2) dan D(4,6,14).', '13', 'Selisih (3, 4, 12).'),
    isi('Hitung jarak A(0,0,0) dan B(4,4,7).', '9', 'Akar 81.'),
    isi('Hitung jarak A(2,3,6) dan B(10,12,18).', '17', 'Selisih (8, 9, 12).'),
    isi('Balok AB = 6, BC = 8, AE = 24. Jarak A ke G?', '26', 'Akar 676.'),
    isi('Balok AB = 8, BC = 9, AE = 12. Jarak A ke G?', '17', 'Akar 289.'),
    isi('Tabung jari-jari 7 cm dan tinggi 10 cm (pi = 22/7). Volumenya (cm^3)?', '1540', '22/7 x 49 x 10.'),
    isi('Tabung jari-jari 10 cm dan tinggi 21 cm (pi = 22/7). Volumenya (cm^3)?', '6600', '22/7 x 100 x 21.'),
    isi('Rancang tabung (pi = 22/7) bervolume 6.160 cm^3 dengan r = 14. Berapa tingginya (cm)?', '10', '22/7 x 196 x t = 6.160.'),
    isi('Bola jari-jari 14 cm (pi = 22/7). Luas permukaannya (cm^2)?', '2464', '4 x 22/7 x 196.'),
    isi('Bola jari-jari 21 cm (pi = 22/7). Volumenya (cm^3)?', '38808', '4/3 x 22/7 x 9.261.'),
    isi('Kerucut jari-jari 6 cm dan tinggi 8 cm. Garis pelukisnya (cm)?', '10', 'Akar 100.'),
    isi('Kerucut r = 6, t = 8. Volumenya = ... pi cm^3.', '96', '(1/3) x 36 x 8.'),
    isi('Kerucut (r = 7, t = 9) menempel pada tabung (r = 7, t = 15), pi = 22/7. Volume gabungan (cm^3)?', '2772', '462 + 2.310.', ruangGab('kerucut', { r: '7', t: '15', ta: '9' })),
    isi('Pipa: jari-jari luar 5 cm, lubang 3 cm, tinggi 14 cm (pi = 22/7). Volume bahannya (cm^3)?', '704', '22/7 x 16 x 14.'),
    isi('Cincin: R = 7, lubang r = 3, tinggi 10 (pi = 22/7). Luas seluruh permukaannya (cm^2)?', '880', '2 x 22/7 x 140.'),
    isi('Frustum R = 14, r = 7, t = 24. Garis pelukis (cm)?', '25', 'Akar (49 + 576).', frustum(14, 7, 24, { lab: { R: '14', r: '7', t: '24', s: '?' }, sorot: 's' })),
    isi('Frustum R = 14, r = 7, t = 24 (pi = 22/7). Volumenya (cm^3)?', '8624', '(1/3) x 22/7 x 24 x 343.'),
    isi('Frustum R = 9, r = 3, t = 8. Garis pelukis (cm)?', '10', 'Akar (36 + 64).'),
    isi('Rancang tinggi frustum R = 15, r = 9 agar garis pelukisnya 10. Tinggi (cm)?', '8', '36 + 64 = 100.'),
    pg('Bangun ruang yang memiliki sisi lengkung ...', ['tabung, kerucut, dan bola', 'kubus dan balok', 'limas dan prisma', 'balok dan limas'], 0, 'Selimut melengkung.'),
    pg('Volume bola dengan jari-jari r ...', ['(4/3) pi r^3', '4 pi r^2', 'pi r^2 t', '(1/3) pi r^2 t'], 0, 'Tiga dimensi.'),
    pg('Rumus volume kerucut ...', ['(1/3) pi r^2 t', 'pi r^2 t', '(4/3) pi r^3', '2 pi r t'], 0, 'Sepertiga tabung.'),
    pg('Wati menghitung jarak P(1,2,2) ke Q(4,6,14) hanya dengan komponen x dan y. Kekeliruannya ...', ['Mengabaikan komponen z', 'Tidak ada kekeliruan', 'Seharusnya dikalikan', 'Salah mengurangkan x'], 0, 'Jarak benar 13.'),
    pg('Gio menghitung jarak A(2,3,6) ke B(10,9,18) dengan hanya x dan y. Kekeliruannya ...', ['Mengabaikan komponen z', 'Tidak ada kekeliruan', 'Seharusnya dibagi 2', 'Seharusnya dijumlahkan'], 0, 'Z ikut.'),
    pg('Budi menjumlahkan seluruh luas tabung (dua alas) dan setengah bola yang menempel. Kekeliruannya ...', ['Bidang sambungan tertutup tidak boleh dihitung', 'Tidak ada kekeliruan', 'Seharusnya dikali 2', 'Seharusnya dikurangi volume'], 0, 'Hanya permukaan terlihat.'),
    pg('Citra: "volume gabungan dijumlahkan, jadi luas gabungan juga dijumlahkan." Penilaian ...', ['Salah; luas permukaan mengeluarkan bidang sambungan', 'Benar', 'Benar untuk bola', 'Salah; volume dikurangi'], 0, 'Sambungan tidak terlihat.'),
    pg('Deni menjumlahkan luas lengkung dua setengah bola dan dua lingkaran datar. Kekeliruannya ...', ['Lingkaran datar menyatu dan tertutup; luas 4 pi r^2', 'Tidak ada kekeliruan', 'Seharusnya dikali 3', 'Seharusnya dikurangi'], 0, 'Bola utuh.'),
    pg('Hesti menghitung luas permukaan pipa dengan selimut luar dikurangi selimut dalam. Kekeliruannya ...', ['Luas permukaan dijumlahkan; yang dikurangkan volume', 'Tidak ada kekeliruan', 'Seharusnya dikali 2', 'Seharusnya dibagi 2'], 0, 'Dinding dalam ikut dicat.'),
    pg('Pada bangun berlubang ...', ['volume dikurangi, luas permukaan dijumlahkan', 'keduanya dikurangi', 'keduanya dijumlahkan', 'volume dijumlahkan, luas dikurangi'], 0, 'Keduanya berbeda perlakuan.'),
    pg('Memperbesar lubang (ukuran luar tetap) ...', ['volume berkurang dan luas permukaan bertambah', 'volume dan luas berkurang', 'volume dan luas bertambah', 'volume bertambah dan luas berkurang'], 0, 'Dinding dalam makin luas.'),
    pg('Klaim: "karena volume berlubang dengan pengurangan, luas permukaan juga harus pengurangan." Penilaian ...', ['Salah; luas permukaan dijumlahkan', 'Benar', 'Benar untuk cincin', 'Salah; luas dikalikan'], 0, 'Besaran berbeda.'),
    pg('Frustum memiliki ...', ['dua alas lingkaran berjari-jari berbeda', 'satu titik puncak', 'alas persegi', 'sisi datar saja'], 0, 'Kerucut dipancung.'),
    pg('Garis pelukis frustum s = akar ((R - r)^2 + ...)', ['t^2', 't', 'R r', 'R + r'], 0, 't^2.'),
    pg('Klaim: "volume frustum lebih kecil dari kerucut utuh, jadi luasnya juga lebih kecil." Penilaian ...', ['Salah; besaran terpisah', 'Benar', 'Benar untuk r kecil', 'Salah; volume lebih besar'], 0, 'Bandingkan secara terpisah.'),
    pg('Strategi mengurangi kesulitan visualisasi 3D ...', ['gambar penampang dan hitung tiap komponen terpisah', 'menghafal rumus', 'melewati gambar', 'menebak jawaban'], 0, 'Pecah menjadi bagian sederhana.'),
    pg('Klaim: "satu-satunya cara memahami bangun gabungan adalah melihat gambar atau model." Penilaian ...', ['Salah; menghitung komponen terpisah juga membantu', 'Benar', 'Benar untuk bola', 'Salah; tidak perlu memahami'], 0, 'Banyak cara.'),
    pg('Pasangan (r, t) tabung bervolume 6.160 cm^3 (pi = 22/7) ...', ['r = 14, t = 10', 'r = 7, t = 10', 'r = 14, t = 20', 'r = 10, t = 14'], 0, '22/7 x 196 x 10.'),
    pg('Contoh bangun berlubang kehidupan nyata ...', ['pipa air', 'bola pejal', 'kubus pejal', 'kelereng'], 0, 'Tabung berlubang.'),
    gen('jarak3D'),
    gen('volumeTabung'),
    gen('luasBola'),
    gen('volumeKerucut'),
    gen('volumeGabungan'),
    gen('volumePipa'),
    gen('garisPelukis'),
  ],
}
