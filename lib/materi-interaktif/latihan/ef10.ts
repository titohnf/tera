import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { ruang } from '../gambar'

/**
 * Bahan latihan EF-10 (Geometri: hubungan antar garis dan bidang, dan
 * kesebangunan bangun ruang).
 *
 * Konsep yang diuji bank soal topik ini: dua garis dalam ruang bisa sejajar
 * (sebidang dan searah), berpotongan (sebidang dan bertemu), atau bersilangan
 * (tidak sejajar dan tidak berpotongan, tidak sebidang); tidak berpotongan
 * belum berarti sejajar (di ruang bisa bersilangan); dua bidang hanya sejajar
 * atau berpotongan (membentuk garis), tidak pernah bersilangan; garis
 * terhadap bidang: terletak, sejajar, menembus; jarak titik ke bidang diukur
 * tegak lurus; bidang yang memuat garis tegak lurus bidang lain tegak lurus
 * bidang itu; diagonal sisi s akar 2, diagonal ruang akar (p^2 + l^2 + t^2)
 * (kubus s akar 3), sudut diagonal ruang dengan alas; kesebangunan: sudut
 * sama dan rusuk sebanding, kongruen pasti sebangun tetapi tidak sebaliknya;
 * rasio panjang k, luas k^2, volume k^3 (berlaku untuk semua bangun ruang
 * sebangun). Salah paham: tidak berpotongan berarti sejajar, bidang bisa
 * bersilangan, sebangun berarti kongruen, rasio volume sama dengan rasio
 * panjang, rasio luas k^3.
 *
 * `GEN.diagonalRuang`, `GEN.diagonalKubus`, `GEN.luasVolumeBanding`,
 * `GEN.sisiSebangun`, `GEN.rasioVolume`, `GEN.jenisGaris`, `GEN.jarakBidang`.
 */
const JS = String.raw`
var QUAD=[[1,2,2,3],[2,3,6,7],[4,4,7,9],[2,6,9,11],[6,6,7,11],[3,4,12,13],[2,10,11,15],[8,9,12,17],[9,12,8,17],[4,8,8,12]];
GEN.diagonalRuang=function(){
  var q=QUAD[rnd(0,QUAD.length-1)],k=rnd(1,2),p=q[0]*k,l=q[1]*k,t=q[2]*k,d=q[3]*k;
  return {t:'isi',q:'Sebuah balok memiliki panjang '+p+' cm, lebar '+l+' cm, dan tinggi '+t+' cm. Hitung panjang diagonal ruangnya (cm).',a:[String(d)],e:'Diagonal ruang = akar ('+p+'^2 + '+l+'^2 + '+t+'^2) = akar ('+(p*p+l*l+t*t)+') = '+d+'.',g:{k:'ruang',p:p,l:l,t:t,seg:[{v:'AG',w:'merah'}]}};
};
GEN.diagonalKubus=function(){
  var s=rnd(2,12),j=rnd(0,1);
  if(j===0)return {t:'isi',q:'Pada kubus dengan rusuk '+s+' cm, hitung panjang diagonal sisinya. (ketik: a akar b, mis. 3 akar 2)',a:[s+' akar 2'],e:'Diagonal sisi = '+s+' akar 2.',g:{k:'ruang',seg:[{v:'AC',w:'merah'}]}};
  return {t:'isi',q:'Pada kubus dengan rusuk '+s+' cm, hitung panjang diagonal ruangnya. (ketik: a akar b, mis. 3 akar 3)',a:[s+' akar 3'],e:'Diagonal ruang = '+s+' akar 3.',g:{k:'ruang',seg:[{v:'AG',w:'merah'}]}};
};
GEN.luasVolumeBanding=function(){
  var R=[[2,3],[1,2],[1,3],[2,5],[3,4]],r=R[rnd(0,R.length-1)],j=rnd(0,1),c=rnd(1,5);
  if(j===0){var L=r[0]*r[0]*c;return {t:'isi',q:'Dua bangun ruang sebangun memiliki rasio panjang rusuk '+r[0]+':'+r[1]+'. Luas permukaan bangun pertama '+L+' cm^2. Berapa luas permukaan bangun kedua (cm^2)?',a:[String(L*r[1]*r[1]/(r[0]*r[0]))],e:'Rasio luas = ('+r[0]+':'+r[1]+')^2. Luas kedua = '+L+' x '+(r[1]*r[1])+'/'+(r[0]*r[0])+' = '+(L*r[1]*r[1]/(r[0]*r[0]))+'.'}}
  var V=r[0]*r[0]*r[0]*c;return {t:'isi',q:'Dua bangun ruang sebangun memiliki rasio panjang rusuk '+r[0]+':'+r[1]+'. Volume bangun pertama '+V+' cm^3. Berapa volume bangun kedua (cm^3)?',a:[String(V*r[1]*r[1]*r[1]/(r[0]*r[0]*r[0]))],e:'Rasio volume = ('+r[0]+':'+r[1]+')^3. Volume kedua = '+V+' x '+(r[1]*r[1]*r[1])+'/'+(r[0]*r[0]*r[0])+' = '+(V*r[1]*r[1]*r[1]/(r[0]*r[0]*r[0]))+'.'};
};
GEN.sisiSebangun=function(){
  var R=[[2,5],[3,7],[3,4],[2,3],[1,4],[4,5],[2,7]],r=R[rnd(0,R.length-1)],c=rnd(1,4),a=r[0]*c,b=r[1]*c,A=['segitiga','kubus','balok','limas'][rnd(0,3)];
  return {t:'isi',q:'Dua '+A+' sebangun memiliki rasio panjang sisi bersesuaian '+r[0]+':'+r[1]+'. Jika sisi pertama '+a+' cm, berapa panjang sisi bersesuaian pada yang kedua (cm)?',a:[String(b)],e:'Faktor skala = '+r[1]+'/'+r[0]+'. Sisi kedua = '+a+' x '+r[1]+'/'+r[0]+' = '+b+'.'};
};
GEN.rasioVolume=function(){
  var R=[[2,5],[1,3],[2,3],[3,4],[1,2],[3,5],[2,7]],r=R[rnd(0,R.length-1)],a=r[0],b=r[1],benar=Math.pow(a,3)+':'+Math.pow(b,3);
  var o=[benar,a+':'+b,Math.pow(a,2)+':'+Math.pow(b,2),Math.pow(b,3)+':'+Math.pow(a,3)];
  return {t:'pg',q:'Dua kubus sebangun memiliki rasio panjang rusuk '+a+':'+b+'. Berapa rasio volume keduanya?',o:o,a:0,e:'Rasio volume = rasio rusuk pangkat tiga = '+a+'^3 : '+b+'^3 = '+benar+'.'};
};
GEN.jenisGaris=function(){
  var P=[['AB','EF','sejajar'],['AB','BC','berpotongan'],['AB','CG','bersilangan'],['AB','DH','bersilangan'],['AB','EH','bersilangan'],['AE','CG','sejajar'],['AD','EF','bersilangan'],['BC','FG','sejajar'],['EF','FG','berpotongan'],['CD','GH','sejajar'],['AE','AB','berpotongan'],['BF','DH','sejajar'],['AD','FG','sejajar'],['BC','EH','sejajar']],d=P[rnd(0,P.length-1)],idx={sejajar:0,berpotongan:1,bersilangan:2}[d[2]];
  var ket={sejajar:'sebidang dan searah',berpotongan:'sebidang dan bertemu di satu titik',bersilangan:'tidak sejajar dan tidak berpotongan (tidak sebidang)'}[d[2]];
  return {t:'pg',q:'Pada balok ABCD.EFGH, kedudukan garis '+d[0]+' dan garis '+d[1]+' adalah ...',o:['sejajar','berpotongan','bersilangan'],a:idx,e:d[0]+' dan '+d[1]+': '+ket+', jadi '+d[2]+'.',g:{k:'ruang',p:1.3,seg:[{v:d[0],w:'merah'},{v:d[1],w:'biru'}],titik:[]}};
};
GEN.jarakBidang=function(){
  var p=rnd(3,9),l=rnd(3,9),t=rnd(3,9),j=rnd(0,2),bid=['BCGF','CDHG','EFGH'][j],tit=['AB','AD','AE'][j],jw=[p,l,t][j];
  return {t:'isi',q:'Pada balok ABCD.EFGH, AB = '+p+' cm, BC = '+l+' cm, dan AE = '+t+' cm. Berapa jarak titik A ke bidang '+bid+' (cm)?',a:[String(jw)],e:'Jarak titik ke bidang diukur tegak lurus. '+tit+' tegak lurus bidang '+bid+', jadi jaraknya '+tit+' = '+jw+' cm.',g:{k:'ruang',p:p,l:l,t:t,bid:[{v:bid,w:'biru'}],seg:[{v:tit,w:'merah'}],titik:['A']}};
};
`

export const DATA_EF10: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Dua garis dalam ruang yang tidak sejajar dan tidak koplanar disebut bersilangan.', true, 'Tidak sejajar dan tidak berpotongan.', ruang({ p: 1.3, seg: [{ v: 'AB', w: 'merah' }, { v: 'CG', w: 'biru' }], titik: [] })),
    bs('Dua garis dalam ruang yang tidak berpotongan pasti sejajar.', false, 'Bisa juga bersilangan.'),
    bs('Di bidang datar (2D), dua garis yang tidak berpotongan pasti sejajar.', true, 'Bersilangan hanya ada di ruang.'),
    bs('Dua garis sejajar harus terletak pada satu bidang yang sama.', true, 'Itu membedakannya dari garis bersilangan.', ruang({ p: 1.3, seg: [{ v: 'AB', w: 'merah' }, { v: 'EF', w: 'biru' }], titik: [] })),
    bs('AB dan EH pada kubus ABCD.EFGH pasti bersilangan karena keduanya rusuk yang berbeda posisi.', false, 'Alasannya harus memeriksa sejajar atau berpotongan.'),
    bs('Dua bidang dalam ruang bisa bersilangan.', false, 'Dua bidang hanya sejajar atau berpotongan.'),
    bs('Dua bidang yang tidak sejajar pasti berpotongan membentuk sebuah garis.', true, 'Misalnya garis BC dari ABCD dan BCGF.', ruang({ p: 1.3, bid: [{ v: 'ABCD', w: 'merah' }, { v: 'BCGF', w: 'biru' }], seg: [{ v: 'BC', w: 'ungu' }] })),
    bs('Kedudukan garis terhadap bidang: terletak pada bidang, sejajar bidang, atau menembus bidang.', true, 'Tiga kemungkinan.'),
    bs('Jarak titik ke bidang diukur sepanjang garis tegak lurus bidang.', true, 'Itu ruas terpendek.', ruang({ p: 1.3, bid: [{ v: 'BCGF', w: 'biru' }], seg: [{ v: 'AB', w: 'merah' }], titik: ['A'] })),
    bs('Jarak titik ke bidang boleh diukur ke sembarang titik pada bidang.', false, 'Harus tegak lurus.'),
    bs('Bidang yang memuat garis tegak lurus bidang lain pasti tegak lurus bidang itu.', true, 'ACGE memuat CG yang tegak lurus alas.', ruang({ bid: [{ v: 'ACGE', w: 'oranye' }], seg: [{ v: 'CG', w: 'biru' }] })),
    bs('Bidang ABFE tegak lurus bidang alas ABCD pada balok.', true, 'Sisi tegak tegak lurus alas.'),
    bs('Diagonal sisi kubus rusuk s adalah s akar 2.', true, 'akar (s^2 + s^2).', ruang({ seg: [{ v: 'AC', w: 'merah' }] })),
    bs('Diagonal ruang kubus rusuk s adalah s akar 3.', true, 'akar (3 s^2).', ruang({ seg: [{ v: 'AG', w: 'merah' }] })),
    bs('Diagonal ruang balok adalah akar (p^2 + l^2 + t^2).', true, 'Balok 9, 12, 8: akar 289 = 17.'),
    bs('Dua bangun ruang sebangun memiliki semua sudut bersesuaian sama besar.', true, 'Rusuknya sebanding, tidak harus sama.'),
    bs('Dua bangun ruang sebangun pasti kongruen.', false, 'Kongruen menuntut rasio 1:1.'),
    bs('Dua bangun ruang kongruen pasti sebangun.', true, 'Rasio 1:1 adalah kasus khusus.'),
    bs('Rasio luas permukaan dua bangun sebangun dengan rasio rusuk k adalah k^2.', true, 'Luas dua dimensi.'),
    bs('Rasio volume dua bangun sebangun dengan rasio rusuk k adalah k^3.', true, 'Dua kubus 2:5 memiliki rasio volume 8:125.'),
    bs('Rasio volume dua bola sebangun sama dengan rasio jari-jarinya.', false, 'Rasio volumenya pangkat tiga rasio jari-jari.'),
    bs('Rasio luas permukaan bangun sebangun adalah k^3.', false, 'Yang k^3 adalah volume; luas k^2.'),
  ],
  debat: [
    debat('Dedi dan Eka melihat AB dan CG tidak pernah berpotongan.', ['Dedi: "Pasti sejajar."', 'Eka: "Belum tentu; keduanya tidak sebidang sehingga bersilangan."'], 1, 'Periksa apakah sebidang.', ruang({ p: 1.3, seg: [{ v: 'AB', w: 'merah' }, { v: 'CG', w: 'biru' }], titik: [] })),
    debat('Gita dan Hadi membahas dua bidang yang tidak pernah bertemu.', ['Gita: "Bersilangan, seperti dua garis."', 'Hadi: "Sejajar; bidang tidak bisa bersilangan."'], 1, 'Dua bidang sejajar atau berpotongan.'),
    debat('Ira dan Joni mengukur jarak titik A ke bidang BCGF pada balok AB = 3, BC = 4, AE = 12.', ['Ira: "12, yaitu AE."', 'Joni: "3, yaitu AB yang tegak lurus bidang."'], 1, 'Jarak diukur tegak lurus bidang.', ruang({ p: 3, l: 4, t: 12, bid: [{ v: 'BCGF', w: 'biru' }], seg: [{ v: 'AB', w: 'merah', label: '3' }], titik: ['A'] })),
    debat('Kiki dan Lani membahas dua kubus sebangun.', ['Kiki: "Pasti kongruen."', 'Lani: "Belum tentu, ukurannya bisa berbeda."'], 1, 'Kongruen perlu rasio 1:1.'),
    debat('Made dan Nia membandingkan dua kubus berasio rusuk 2:1.', ['Made: "Volumenya 2 kali."', 'Nia: "Volumenya 8 kali."'], 1, 'Pangkat tiga.'),
    debat('Oka dan Putri menghitung diagonal ruang balok 6, 8, 10.', ['Oka: "akar 200 = 10 akar 2."', 'Putri: "6 + 8 + 10 = 24."'], 0, 'Pakai akar (p^2 + l^2 + t^2).', ruang({ p: 6, l: 8, t: 10, seg: [{ v: 'AG', w: 'merah' }] })),
  ],
  bank: [
    isi('Dua bidang yang tidak sejajar pasti berpotongan membentuk sebuah ... (titik / garis / bidang)', ['garis'], 'Garis potong.'),
    isi('Rasio luas permukaan bangun sebangun dengan rasio rusuk k adalah k pangkat ...', '2', 'Dua dimensi.'),
    isi('Rasio volume bangun sebangun dengan rasio rusuk k adalah k pangkat ...', '3', 'Tiga dimensi.'),
    isi('Balok 9 cm x 12 cm x 8 cm. Berapa diagonal ruangnya (cm)?', '17', 'akar 289.', ruang({ p: 9, l: 12, t: 8, seg: [{ v: 'AG', w: 'merah' }] })),
    isi('Balok AB = 6, BC = 8, AE = 10. Diagonal ruang AG? (a akar b)', ['10 akar 2'], 'akar 200.'),
    isi('Balok AB = 3, BC = 4, AE = 12. Berapa diagonal ruang AG?', '13', 'akar 169.'),
    isi('Kubus rusuk 8 cm. Diagonal sisinya? (a akar b)', ['8 akar 2'], 's akar 2.'),
    isi('Kubus rusuk 6 cm. Diagonal sisi AC? (a akar b)', ['6 akar 2'], 's akar 2.'),
    isi('Kubus rusuk 7 cm. Diagonal ruangnya? (a akar b)', ['7 akar 3'], 's akar 3.'),
    isi('Balok AB = 3, BC = 4, AE = 12. Jarak titik A ke bidang BCGF (cm)?', '3', 'AB tegak lurus bidang BCGF.', ruang({ p: 3, l: 4, t: 12, bid: [{ v: 'BCGF', w: 'biru' }], seg: [{ v: 'AB', w: 'merah' }], titik: ['A'] })),
    isi('Dua segitiga sebangun rasio sisi 2:5. Sisi terpendek pertama 4 cm. Sisi kedua (cm)?', '10', '4 x 5/2.'),
    isi('Dua kubus sebangun rasio rusuk 3:7. Rusuk pertama 9 cm. Rusuk kedua (cm)?', '21', '9 x 7/3.'),
    isi('Dua segitiga sebangun rasio sisi 3:4. Sisi terpanjang kedua 20 cm. Sisi bersesuaian pertama (cm)?', '15', '20 x 3/4.'),
    isi('Foto 4 cm x 6 cm diperbesar sebangun hingga lebar 10 cm. Panjangnya (cm)?', '15', 'Rasio 2,5.'),
    isi('Dua bangun sebangun rasio rusuk 2:3, luas pertama 40 cm^2. Luas kedua (cm^2)?', '90', '40 x 9/4.'),
    isi('Dua bangun sebangun rasio rusuk 1:2, volume pertama 15 cm^3. Volume kedua (cm^3)?', '120', '15 x 8.'),
    isi('Dua limas sebangun rasio tinggi 2:3, volume pertama 40 cm^3. Volume kedua (cm^3)?', '135', '40 x 27/8.'),
    isi('Dua bola sebangun rasio jari-jari 1:3, volume pertama 10 liter. Volume kedua (liter)?', '270', '10 x 27.'),
    isi('Rancang rasio k agar rasio luas permukaan tepat 16 kali. Berapa k?', '4', 'k^2 = 16.'),
    isi('Rancang k dua kubus agar selisih volume tepat 7 kali volume kecil. Berapa k?', '2', 'k^3 - 1 = 7.'),
    pg('Dua garis bersilangan bila ...', ['tidak sejajar dan tidak berpotongan', 'sejajar', 'berpotongan di satu titik', 'sebidang'], 0, 'Tidak sebidang.'),
    pg('Pada kubus ABCD.EFGH, pasangan rusuk yang bersilangan ...', ['AB dan CG', 'AB dan EF', 'AB dan BC', 'AE dan CG'], 0, 'AB dan CG tidak sebidang.'),
    pg('Bidang yang sejajar bidang alas ABCD pada balok ...', ['bidang EFGH', 'bidang ABFE', 'bidang BCGF', 'bidang ACGE'], 0, 'Atas sejajar alas.'),
    pg('Bidang yang tegak lurus bidang alas ABCD pada balok ...', ['bidang ABFE', 'bidang EFGH', 'bidang ABCD', 'tidak ada'], 0, 'Sisi tegak.'),
    pg('Fajar melihat PQ dan RS tidak berpotongan lalu menyimpulkan sejajar. Yang perlu diperiksa ...', ['apakah keduanya sebidang', 'panjang garis', 'warna garis', 'jumlah titik'], 0, 'Tidak sebidang berarti bersilangan.'),
    pg('Andi: "AB dan CG tidak berpotongan, jadi pasti sejajar." Kekeliruannya ...', ['Bisa bersilangan; AB dan CG tidak sebidang', 'Tidak ada kekeliruan', 'AB dan CG berpotongan', 'AB dan CG sejajar karena sama tegak'], 0, 'Periksa koplanaritas.'),
    pg('Eka: "AB dan EH pasti bersilangan karena rusuk berbeda posisi." Kekeliruannya ...', ['Tidak semua rusuk berbeda bersilangan; harus diperiksa dua syarat', 'Tidak ada kekeliruan', 'AB dan EH berpotongan', 'AB dan EH sejajar'], 0, 'Alasan harus tepat.'),
    pg('Candra: "dua bidang yang tidak bertemu pasti sejajar, seperti garis bisa bersilangan." Kekeliruannya ...', ['Dua bidang tidak mungkin bersilangan; hanya sejajar atau berpotongan', 'Tidak ada kekeliruan', 'Dua bidang selalu berpotongan', 'Dua bidang selalu sejajar'], 0, 'Bersilangan hanya untuk garis.'),
    pg('Jarak titik ke bidang diukur sepanjang garis ...', ['tegak lurus terhadap bidang', 'sejajar bidang', 'miring', 'ke titik terjauh'], 0, 'Ruas terpendek.'),
    pg('Kedudukan garis terhadap bidang ...', ['terletak pada bidang, sejajar, atau menembus', 'hanya sejajar', 'hanya menembus', 'bersilangan'], 0, 'Tiga kemungkinan.'),
    pg('Hubungan sebangun dan kongruen ...', ['kongruen pasti sebangun, sebangun belum tentu kongruen', 'sebangun pasti kongruen', 'keduanya sama', 'tidak berhubungan'], 0, 'Kongruen = rasio 1:1.'),
    pg('Dewi: "dua kubus sebangun pasti kongruen." Kekeliruannya ...', ['Kongruen menuntut ukuran sama; sebangun boleh berbeda ukuran', 'Tidak ada kekeliruan', 'Kubus tidak pernah sebangun', 'Kubus selalu kongruen'], 0, 'Ukuran boleh berbeda.'),
    pg('Rasio volume dua kubus sebangun dengan rasio rusuk 2:5 ...', ['8:125', '2:5', '4:25', '6:15'], 0, '2^3 : 5^3.'),
    pg('Memperbesar bangun ruang dengan k = 2 membuat volumenya ...', ['8 kali', '2 kali', '4 kali', '6 kali'], 0, '2^3.'),
    pg('Klaim: "rasio volume k^3, jadi rasio luas permukaan juga k^3." Penilaian ...', ['Salah; luas k^2', 'Benar', 'Benar untuk kubus', 'Salah; luas k'], 0, 'Dua dimensi.'),
    pg('Klaim: "rasio rusuk k = 2, jadi rasio volumenya juga 2." Penilaian ...', ['Salah; rasio volume 8', 'Benar', 'Benar untuk bola', 'Salah; rasio volume 4'], 0, 'k^3.'),
    pg('Klaim: "dua bola hanya dibedakan jari-jari, jadi rasio volumenya sama dengan rasio jari-jari." Penilaian ...', ['Salah; rasio volumenya k^3', 'Benar', 'Benar bila jari-jari bulat', 'Salah; rasio volume k^2'], 0, 'Berlaku untuk semua bangun sebangun.'),
    pg('Rumus rasio k^2 dan k^3 untuk bangun ruang sebangun berlaku untuk ...', ['semua bangun ruang sebangun', 'hanya kubus', 'hanya bola', 'hanya limas'], 0, 'Bangun apa pun.'),
    pg('Rancang dua kubus sebangun dengan rasio volume 27:8 ...', ['rusuk 3 cm dan 2 cm', 'rusuk 27 cm dan 8 cm', 'rusuk 9 cm dan 4 cm', 'rusuk 6 cm dan 2 cm'], 0, '3^3 : 2^3.'),
    pg('Rancang dua rusuk prisma segitiga ABC.DEF yang bersilangan ...', ['AB dan DF', 'AB dan DE', 'AD dan BE', 'BC dan EF'], 0, 'AB dan DF tidak sebidang.'),
    pg('Sudut antara diagonal ruang kubus dan bidang alas (arctan 1/akar 2) kira-kira ...', ['35 derajat', '45 derajat', '60 derajat', '30 derajat'], 0, 'tan = 1/akar 2.'),
    gen('diagonalRuang'),
    gen('diagonalKubus'),
    gen('luasVolumeBanding'),
    gen('sisiSebangun'),
    gen('rasioVolume'),
    gen('jenisGaris'),
    gen('jarakBidang'),
  ],
}
