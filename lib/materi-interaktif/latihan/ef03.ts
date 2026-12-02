import { bs, debat, gen, isi, pg, type DataMateri } from '../bersama'
import { kartesius, type Gambar } from '../gambar'

/**
 * Bahan latihan EF-03 (Aljabar: transformasi fungsi pada grafik).
 *
 * Konsep yang diuji bank soal topik ini: g(x) = f(x) + k menggeser grafik f
 * ke ATAS (k positif) atau bawah sejauh k; g(x) = f(x - h) menggeser ke
 * KANAN sejauh h (f(x + h) ke KIRI, tanda di dalam berkebalikan dengan arah);
 * -f(x) cermin sumbu-x, f(-x) cermin sumbu-y; a . f(x) meregang (a > 1) atau
 * menyusutkan (0 < a < 1) secara vertikal; f(bx) menyusutkan horizontal
 * dengan faktor 1/b; faktor negatif memberi dua efek (regang dan cermin);
 * menghitung nilai g(x) dengan mengerjakan bagian dalam f dahulu; memfaktorkan
 * f(2x - 6) = f(2(x - 3)) agar pergeseran terbaca (3 ke kanan, bukan 6);
 * urutan transformasi horizontal berpengaruh, pergeseran vertikal berurutan
 * tidak; titik puncak (h, k) untuk f(x - h) + k; fungsi eksponensial:
 * pergeseran horizontal setara dilatasi vertikal (3^(x+2) = 9 . 3^x), tidak
 * berlaku untuk kuadrat dan linear; dua cermin pada sumbu sama mengembalikan
 * grafik. Salah paham: f(x + 3) ke kanan, f(x) + 3 sama dengan f(x + 3),
 * -f(x) sama dengan f(-x), (1/2) f(x) lebih tinggi.
 *
 * `GEN.nilaiGeserVertikal`, `GEN.nilaiGeserHorizontal`, `GEN.nilaiGabungan`,
 * `GEN.nilaiDilatasi`, `GEN.nilaiCermin`, `GEN.nilaiPuncak`, `GEN.arahGeser`.
 */
const kurva = (fn: (x: number) => number, w: string): [number, number, number, number, string][] => {
  const a: [number, number, number, number, string][] = []
  for (let x = -6; x < 6 - 1e-9; x += 0.25) {
    const y1 = fn(x), y2 = fn(x + 0.25)
    if (Math.abs(y1) <= 6.5 && Math.abs(y2) <= 6.5) a.push([x, y1, x + 0.25, y2, w])
  }
  return a
}
const dua = (f: (x: number) => number, g: (x: number) => number): Gambar => kartesius(6, { garis: [...kurva(f, 'biru'), ...kurva(g, 'merah')] })
const kuad = (x: number) => x * x

const JS = String.raw`
function sP(p){return p<0?' + '+(-p):' - '+p}
function sT(p){return p<0?' - '+(-p):' + '+p}
function nz(b){return b===0?1:b}
GEN.nilaiGeserVertikal=function(){
  var k=nz(rnd(-6,8)),x=rnd(0,4);
  return {t:'isi',q:'Diberikan f(x) = x^2 dan g(x) = f(x)'+sT(k)+'. Hitung g('+x+').',a:[String(x*x+k)],e:'f('+x+') = '+(x*x)+', lalu '+(x*x)+sT(k)+' = '+(x*x+k)+'.'};
};
GEN.nilaiGeserHorizontal=function(){
  var h=nz(rnd(-4,5)),x=rnd(0,7),v=(x-h)*(x-h);
  return {t:'isi',q:'Diberikan f(x) = x^2 dan g(x) = f(x'+sP(h)+'). Hitung g('+x+').',a:[String(v)],e:'g('+x+') = f('+x+sP(h)+') = f('+(x-h)+') = '+v+'.'};
};
GEN.nilaiGabungan=function(){
  var h=nz(rnd(-3,3)),k=rnd(1,6),x=rnd(0,4),v=(x+h)*(x+h)-k;
  return {t:'isi',q:'Diberikan f(x) = x^2 dan g(x) = f(x'+sT(h)+') - '+k+'. Hitung g('+x+').',a:[String(v)],e:'Bagian dalam f dahulu: f('+(x+h)+') = '+((x+h)*(x+h))+', lalu dikurangi '+k+' = '+v+'.'};
};
GEN.nilaiDilatasi=function(){
  var j=rnd(0,1),x=rnd(2,5);
  if(j===0){var a=rnd(2,4);return {t:'isi',q:'Diberikan f(x) = x^2 dan g(x) = '+a+' . f(x). Hitung g('+x+').',a:[String(a*x*x)],e:a+' x '+(x*x)+' = '+(a*x*x)+'. Faktor di luar f meregangkan grafik secara vertikal.'}}
  var b=rnd(2,4);return {t:'isi',q:'Diberikan f(x) = x^2 dan g(x) = f('+b+'x). Hitung g('+x+').',a:[String(b*b*x*x)],e:'g('+x+') = f('+(b*x)+') = '+(b*b*x*x)+'. Faktor di dalam f menyusutkan grafik secara horizontal.'};
};
GEN.nilaiCermin=function(){
  var a=rnd(2,5),b=nz(rnd(-3,4)),x=rnd(1,4),j=rnd(0,1),fx=a+'x'+sT(b);
  if(j===0)return {t:'isi',q:'Diberikan f(x) = '+fx+' dan g(x) = f(-x). Hitung g('+x+').',a:[String(-a*x+b)],e:'g('+x+') = f(-'+x+') = '+a+'(-'+x+')'+sT(b)+' = '+(-a*x+b)+'.'};
  return {t:'isi',q:'Diberikan f(x) = '+fx+' dan g(x) = -f(x). Hitung g('+x+').',a:[String(-(a*x+b))],e:'f('+x+') = '+(a*x+b)+', jadi g('+x+') = '+(-(a*x+b))+'.'};
};
GEN.nilaiPuncak=function(){
  var h=nz(rnd(-6,6)),k=nz(rnd(-6,6)),w=rnd(0,1);
  return {t:'isi',q:'Grafik f(x) = x^2 bertitik puncak (0, 0). Rancang g(x) = f(x - h) + k sehingga puncak g berada di ('+h+', '+k+'). Berapa '+(w?'k':'h')+'?',a:[String(w?k:h)],e:'Puncak bergeser dari (0, 0) ke (h, k), jadi h = '+h+' dan k = '+k+'.'};
};
GEN.arahGeser=function(){
  var h=rnd(2,7),kanan=rnd(0,1),dalam=rnd(0,1),f=dalam?'f(x'+(kanan?' - ':' + ')+h+')':'f(x)'+(kanan?' + ':' - ')+h;
  var arah=dalam?(kanan?'ke KANAN sejauh '+h+' satuan':'ke KIRI sejauh '+h+' satuan'):(kanan?'ke ATAS sejauh '+h+' satuan':'ke BAWAH sejauh '+h+' satuan');
  var o=[arah,dalam?(kanan?'ke KIRI sejauh '+h+' satuan':'ke KANAN sejauh '+h+' satuan'):(kanan?'ke BAWAH sejauh '+h+' satuan':'ke ATAS sejauh '+h+' satuan'),dalam?(kanan?'ke ATAS sejauh '+h+' satuan':'ke BAWAH sejauh '+h+' satuan'):(kanan?'ke KANAN sejauh '+h+' satuan':'ke KIRI sejauh '+h+' satuan')];
  return {t:'pg',q:'Grafik g(x) = '+f+' diperoleh dari grafik f dengan menggesernya ...',o:o,a:0,e:dalam?'Tanda di dalam kurung berkebalikan dengan arah geser horizontal.':'Pergeseran vertikal: ditambah naik, dikurangi turun.'};
};
`

export const DATA_EF03: DataMateri = {
  jsTopik: JS,
  fakta: [
    bs('Grafik g(x) = f(x) + k (k positif) diperoleh dengan menggeser grafik f ke atas sejauh k.', true, 'Setiap titik naik k satuan.'),
    bs('Grafik g(x) = f(x) - k (k positif) diperoleh dengan menggeser grafik f ke bawah sejauh k.', true, 'Setiap titik turun k satuan.'),
    bs('Grafik g(x) = f(x - 2) diperoleh dengan menggeser grafik f ke kanan sejauh 2.', true, 'Tanda minus di dalam: ke kanan.', dua(kuad, (x) => (x - 2) * (x - 2))),
    bs('Grafik g(x) = f(x + 2) diperoleh dengan menggeser grafik f ke kiri sejauh 2.', true, 'Tanda plus di dalam: ke kiri.'),
    bs('g(x) = f(x + 3) pasti menggeser grafik f ke kanan karena angkanya positif.', false, 'Menggeser ke kiri sejauh 3.'),
    bs('g(x) = f(x - 5) pasti menggeser grafik f ke kiri karena ada pengurangan.', false, 'Menggeser ke kanan sejauh 5.'),
    bs('f(x) + 3 dan f(x + 3) sama-sama menggeser grafik sejauh 3, jadi hasilnya sama.', false, 'Yang pertama vertikal, yang kedua horizontal.'),
    bs('Grafik g(x) = -f(x) adalah cermin grafik f terhadap sumbu-x.', true, 'Semua nilai y berganti tanda.', dua((x) => (x - 1) * (x - 1), (x) => -(x - 1) * (x - 1))),
    bs('Grafik g(x) = f(-x) adalah cermin grafik f terhadap sumbu-y.', true, 'Semua nilai x berganti tanda.', dua((x) => (x - 1) * (x - 1), (x) => (x + 1) * (x + 1))),
    bs('g(x) = -f(x) dan g(x) = f(-x) menghasilkan grafik yang sama karena sama-sama ada minus.', false, 'Yang satu cermin sumbu-x, yang lain sumbu-y.'),
    bs('Grafik g(x) = a . f(x) dengan a lebih dari 1 meregang secara vertikal.', true, 'Setiap nilai y dikalikan a.'),
    bs('Grafik g(x) = (1/2) . f(x) menjadi lebih tinggi daripada grafik f.', false, 'Faktor antara 0 dan 1 menyusutkan grafik.'),
    bs('Grafik g(x) = f(2x) lebih sempit (menyusut horizontal) daripada grafik f.', true, 'Faktor penyusutnya 1/2.', dua(kuad, (x) => 4 * x * x)),
    bs('Dengan f(x) = x^2 dan g(x) = f(x - 3), nilai g(5) adalah 4.', true, 'f(2) = 4.'),
    bs('Dengan f(x) = x^2 dan g(x) = f(x) + 4, nilai g(3) adalah 13.', true, '9 + 4.'),
    bs('Dengan f(x) = x^2 dan g(x) = -f(x), nilai g(3) adalah -9.', true, 'Minus kuadrat tiga.'),
    bs('f(2x - 6) menggeser grafik f sejauh 6 satuan ke kanan.', false, 'Faktorkan: 2x - 6 = 2(x - 3), jadi 3 satuan ke kanan.'),
    bs('Dua pergeseran vertikal berurutan menghasilkan fungsi yang sama apa pun urutannya.', true, 'Penjumlahan bisa ditukar.'),
    bs('Urutan pergeseran horizontal dan dilatasi horizontal tidak pernah memengaruhi hasil.', false, '(2x - 3)^2 berbeda dari (2x - 6)^2.'),
    bs('Pada fungsi eksponensial, f(x + h) selalu setara dengan dilatasi vertikal.', true, '3^(x + 2) = 9 . 3^x.'),
    bs('Pada fungsi kuadrat, pergeseran horizontal selalu bisa diganti dilatasi vertikal.', false, '(x - h)^2 bukan konstanta kali x^2.'),
    bs('Dua kali cermin terhadap sumbu yang sama mengembalikan grafik ke posisi semula.', true, 'Dicerminkan dua kali kembali ke awal.'),
  ],
  debat: [
    debat('Dedi dan Eka menilai g(x) = f(x + 3).', ['Dedi: "Menggeser ke kanan 3, karena angkanya positif."', 'Eka: "Menggeser ke kiri 3."'], 1, 'Plus di dalam kurung: ke kiri.'),
    debat('Gita dan Hadi membandingkan f(x) + 6 dan f(x + 6).', ['Gita: "Sama saja, sama-sama geser 6."', 'Hadi: "Berbeda: yang pertama vertikal, yang kedua horizontal."'], 1, 'Jenis pergeserannya berbeda.'),
    debat('Ira dan Joni menanggapi g(x) = (1/3) . f(x).', ['Ira: "Grafiknya lebih tinggi."', 'Joni: "Grafiknya menyusut vertikal."'], 1, 'Faktor antara 0 dan 1.'),
    debat('Kiki dan Lani membedakan -f(x) dan f(-x).', ['Kiki: "Keduanya sama."', 'Lani: "-f(x) cermin sumbu-x, f(-x) cermin sumbu-y."'], 1, 'Letak minus menentukan sumbu cermin.', dua((x) => (x - 1) * (x - 1), (x) => (x + 1) * (x + 1))),
    debat('Made dan Nia menentukan geseran g(x) = f(2x - 6).', ['Made: "6 satuan ke kanan."', 'Nia: "Faktorkan: 2(x - 3), jadi 3 ke kanan."'], 1, 'Faktorkan agar terbaca.'),
    debat('Oka dan Putri merancang puncak (4, -2) untuk g(x) = f(x - h) + k, f(x) = x^2.', ['Oka: "h = 4 dan k = -2."', 'Putri: "h = -4 dan k = 2."'], 0, 'Puncak bergeser ke (h, k).', dua(kuad, (x) => (x - 4) * (x - 4) - 2)),
  ],
  bank: [
    isi('Dengan f(x) = x^2 dan g(x) = f(x) + 5, berapa g(0)?', '5', 'f(0) = 0, lalu + 5.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(x) + 4, berapa g(3)?', '13', '9 + 4.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(x) + 7, berapa g(2)?', '11', '4 + 7.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(x - 3), berapa g(5)?', '4', 'f(2) = 4.', dua(kuad, (x) => (x - 3) * (x - 3))),
    isi('Dengan f(x) = x^2 dan g(x) = f(x - 4), berapa g(6)?', '4', 'f(2) = 4.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(x + 1) - 3, berapa g(2)?', '6', 'f(3) = 9, lalu 9 - 3.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(x + 2) - 1, berapa g(0)?', '3', 'f(2) = 4, lalu 4 - 1.'),
    isi('Dengan f(x) = x^2 dan g(x) = -f(x), berapa g(3)?', '-9', 'Minus kuadrat tiga.'),
    isi('Dengan f(x) = x^2 dan g(x) = -f(x), berapa g(4)?', '-16', 'Minus 16.'),
    isi('Dengan f(x) = 2x + 1 dan g(x) = f(-x), berapa g(3)?', '-5', 'f(-3) = 2(-3) + 1.'),
    isi('Dengan f(x) = x^2 dan g(x) = 2 . f(x), berapa g(3)?', '18', '2 x 9.'),
    isi('Dengan f(x) = x^2 dan g(x) = 2 . f(x), berapa g(4)?', '32', '2 x 16.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(2x), berapa g(3)?', '36', 'f(6) = 36.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(3x), berapa g(2)?', '36', 'f(6) = 36.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(2x - 6), berapa g(4)?', '4', 'f(2) = 4.'),
    isi('Dengan f(x) = x^2 dan g(x) = f(3(x + 2)) - 4, berapa g(0)?', '32', 'f(6) = 36, lalu 36 - 4.'),
    isi('Dengan f(x) = 2^x dan g(x) = f(x) - 2, berapa g(3)?', '6', 'f(3) = 8, lalu 8 - 2.'),
    isi('Dengan f(x) = 3^x dan g(x) = f(x) - 1, berapa g(2)?', '8', 'f(2) = 9, lalu 9 - 1.'),
    isi('Grafik g(x) = f(x) - k (k positif) bergeser ke ... sejauh k. (atas / bawah)', ['bawah'], 'Dikurangi berarti turun.'),
    isi('Rancang g(x) = f(x - h) + k agar puncak grafik g di (5, 3) untuk f(x) = x^2. Berapa h?', '5', 'Puncak (h, k).'),
    isi('Rancang g(x) = f(x - h) + k agar puncak grafik g di (5, 3) untuk f(x) = x^2. Berapa k?', '3', 'Puncak (h, k).'),
    isi('f(x) = 4^x. Berapa konstanta c agar c . f(x) = f(x + 3) untuk semua x?', '64', '4^3 = 64.'),
    isi('f(x) = 3^x. Berapa konstanta c agar c . f(x) = f(x + 2) untuk semua x?', '9', '3^2 = 9.'),
    isi('Rancang b positif agar g(x) = f(bx) memenuhi g(2) = 64 untuk f(x) = x^2.', '4', '(2b)^2 = 64 maka b = 4.'),
    pg('Jika g(x) = f(x) + k (k > 0), grafik g diperoleh dengan ...', ['menggeser grafik f ke atas sejauh k', 'menggeser ke bawah sejauh k', 'menggeser ke kanan sejauh k', 'meregangkan secara vertikal'], 0, 'Setiap titik naik k.'),
    pg('Jika g(x) = f(x - h) (h > 0), grafik g diperoleh dengan ...', ['menggeser grafik f ke kanan sejauh h', 'menggeser ke kiri sejauh h', 'menggeser ke atas sejauh h', 'mencerminkan terhadap sumbu-y'], 0, 'Tanda minus di dalam: ke kanan.'),
    pg('Andi: "f(x + 3) pasti menggeser ke kanan karena angkanya positif." Penilaian ...', ['Salah; menggeser ke kiri sejauh 3', 'Benar', 'Benar untuk fungsi kuadrat', 'Salah; menggeser ke atas'], 0, 'Plus di dalam: ke kiri.'),
    pg('Eka: "f(x - 5) pasti menggeser ke kiri karena ada pengurangan." Penilaian ...', ['Salah; menggeser ke kanan sejauh 5', 'Benar', 'Salah; menggeser ke bawah', 'Benar untuk f eksponensial'], 0, 'Minus di dalam: ke kanan.'),
    pg('Budi menyamakan f(x) + 3 dan f(x + 3). Kekeliruannya ...', ['Yang pertama geser vertikal, yang kedua geser horizontal', 'Tidak ada kekeliruan', 'Yang pertama cermin, yang kedua dilatasi', 'Keduanya geser ke kiri'], 0, 'Jenisnya berbeda.'),
    pg('Citra menyamakan -f(x) dan f(-x). Yang membedakan ...', ['-f(x) cermin sumbu-x, f(-x) cermin sumbu-y', 'Tidak ada perbedaan', '-f(x) cermin sumbu-y, f(-x) cermin sumbu-x', 'Keduanya cermin garis y = x'], 0, 'Letak minus menentukan sumbu.'),
    pg('Jika g(x) = a . f(x) dengan a > 1, grafik g diperoleh dengan ...', ['meregangkan grafik f secara vertikal dengan faktor a', 'menyusutkan secara horizontal', 'menggeser ke atas sejauh a', 'mencerminkan terhadap sumbu-x'], 0, 'Setiap nilai y dikalikan a.'),
    pg('Jika g(x) = a . f(x) dengan 0 < a < 1, grafik g ...', ['menyusut secara vertikal', 'menjadi lebih tinggi', 'bergeser ke kiri', 'tercermin'], 0, 'Nilai y mengecil.'),
    pg('Dedi: "(1/2) . f(x) membuat grafik lebih tinggi karena dikalikan." Penilaian ...', ['Salah; faktor antara 0 dan 1 menyusutkan grafik', 'Benar', 'Benar untuk x positif', 'Salah; grafik bergeser ke kanan'], 0, 'Nilai y menjadi setengah.'),
    pg('Jika g(x) = f(bx) dengan b > 1, grafik g ...', ['menyusut secara horizontal dengan faktor 1/b', 'meregang secara vertikal dengan faktor b', 'bergeser ke kiri', 'tercermin terhadap sumbu-y'], 0, 'Makin sempit.'),
    pg('Dengan f(x) = x^2, g(x) = f(2x - 6). Pergeseran horizontal yang benar ...', ['3 satuan ke kanan (2x - 6 = 2(x - 3))', '6 satuan ke kanan', '3 satuan ke kiri', '6 satuan ke kiri'], 0, 'Faktorkan dahulu.', dua(kuad, (x) => (2 * x - 6) * (2 * x - 6))),
    pg('Dengan f(x) = x^2, g(x) = f(3x - 9). Pergeseran horizontal ...', ['3 satuan ke kanan', '9 satuan ke kanan', '3 satuan ke kiri', '9 satuan ke kiri'], 0, '3x - 9 = 3(x - 3).'),
    pg('Pasangan yang menunjukkan urutan transformasi vertikal juga bisa berpengaruh ...', ['3 . f(x) + 5 dibandingkan 3 . (f(x) + 5)', 'f(x) + 3 + 5 dibandingkan f(x) + 5 + 3', '-f(x) dibandingkan -(-f(x))', 'f(x) + 2 dibandingkan f(x) - 2'], 0, '3 f + 5 berbeda dari 3 f + 15.'),
    pg('Dua pergeseran vertikal berurutan (tambah 3 lalu tambah 5) ...', ['sama hasilnya apa pun urutannya', 'berbeda bila urutan ditukar', 'saling menghapus', 'menjadi dilatasi'], 0, 'Penjumlahan bisa ditukar.'),
    pg('Pada fungsi eksponensial f(x) = b^x, pergeseran horizontal f(x + h) ...', ['setara dilatasi vertikal dengan faktor b^h', 'setara cermin sumbu-y', 'tidak punya padanan', 'setara geser vertikal'], 0, 'b^(x + h) = b^h . b^x.'),
    pg('Untuk f(x) = x^2, pergeseran horizontal ...', ['tidak bisa selalu diganti dilatasi vertikal', 'selalu bisa diganti dilatasi vertikal', 'sama dengan cermin', 'tidak mengubah grafik'], 0, '(x - h)^2 bukan konstanta kali x^2.'),
    pg('g(x) = -2 . f(x) memberi efek ...', ['dua sekaligus: meregang dan tercermin terhadap sumbu-x', 'hanya meregang', 'hanya tercermin', 'bergeser ke bawah 2'], 0, 'Faktor negatif membalik.'),
    pg('Cermin terhadap sumbu-x lalu sumbu-y dibanding sumbu-y lalu sumbu-x ...', ['menghasilkan grafik yang sama', 'berbeda', 'menghasilkan f(x)', 'menghasilkan garis lurus'], 0, 'Keduanya -f(-x).'),
    pg('Dua cermin berturut-turut pada sumbu yang sama ...', ['mengembalikan grafik semula', 'menggeser grafik', 'menggandakan grafik', 'mencerminkan terhadap y = x'], 0, 'Kembali ke awal.'),
    pg('Pernyataan yang benar tentang dilatasi vertikal faktor negatif ...', ['memiliki efek cermin selain mengubah ukuran', 'hanya mengubah ukuran', 'menggeser grafik ke kiri', 'tidak mengubah apa pun'], 0, 'Dua efek.'),
    gen('nilaiGeserVertikal'),
    gen('nilaiGeserHorizontal'),
    gen('nilaiGabungan'),
    gen('nilaiDilatasi'),
    gen('nilaiCermin'),
    gen('nilaiPuncak'),
    gen('arahGeser'),
  ],
}
