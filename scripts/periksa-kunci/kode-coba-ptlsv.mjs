/** Memeriksa kunci "Coba jawab" kartu tambahan PtLSV (hasil audit cakupan) dengan lapis kode. node scripts/periksa-kunci/kode-coba-ptlsv.mjs */
import { le, ge, gt, lt, predikat, grid, cocokkan, himpunanPilihan, himpunanSama } from './lib.mjs'
const G = grid(-60, 60, 1 / 12), GU = grid(0, 400, 1 / 6)
const kasus = []
const uji = (nama, benar, pilihan, kunci, g = G) => { const c = cocokkan(benar, pilihan, g); kasus.push([nama, c.length === 1 && c[0] === kunci, c]) }
const angka = (nama, nilai, pilihan, kunci) => { const c = pilihan.map((p, k) => (Number(String(p).replace(/[^\d,.]/g, '').replace(/\./g, '').replace(',', '.')) === nilai ? k : -1)).filter(k => k >= 0); kasus.push([nama, c.length === 1 && c[0] === kunci, c]) }
const sMaks = (f, hi = 1000) => { let m = null; for (let n = 0; n <= hi; n++) if (f(n)) m = n; return m }
const sMin = (f, hi = 100000) => { for (let n = 0; n <= hi; n++) if (f(n)) return n; return null }
// N11
uji('N11a 3x+1<10', x => lt(3 * x + 1, 10), ['x < 3', 'x ≤ 3', 'x > 3', 'x < 9'], 0)
kasus.push(['N11b 1−3(−2)=7>5', 1 - 3 * -2 === 7 && 7 > 5, []])
// N1
uji('N1a 5x−(3x+4)<10', x => lt(5 * x - (3 * x + 4), 10), ['x < 7', 'x < 3', 'x > 7', 'x < 14'], 0)
uji('N1b −(x−4)≥2(x−1)', x => ge(-(x - 4), 2 * (x - 1)), ['x ≤ 2', 'x ≥ 2', 'x ≤ −2', 'x ≤ 6'], 0)
// N2
uji('N2a ¼x+3≥5', x => ge(x / 4 + 3, 5), ['x ≥ 8', 'x ≥ 2', 'x ≥ 1/2', 'x ≥ 20'].map(t => t.replace('1/2', '½')), 0)
uji('N2b −4x≥10', x => ge(-4 * x, 10), ['x ≤ −2½', 'x ≥ −2½', 'x ≤ 2½', 'x ≥ 2½'], 0)
// N3
const hs = (f, lo = -30, hi = 30) => { const s = new Set(); for (let n = lo; n <= hi; n++) if (f(n)) s.add(n); return s }
const pilH = (opts, f, kunci, nama) => { const b = hs(f); const c = opts.map((o, k) => (himpunanSama(himpunanPilihan(o), b) ? k : -1)).filter(k => k >= 0); kasus.push([nama, c.length === 1 && c[0] === kunci, c]) }
pilH(['{1}', '{0}', '{ }', '{0, 1}'], n => lt(2, 4 * n) && lt(4 * n, 3), 2, 'N3a 2<4x<3 bulat')
pilH(['{0}', '{−1, 0, 1}', '{ }'], n => lt(-1, 2 * n) && lt(2 * n, 1), 0, 'N3b −1<2x<1 bulat')
// N4
uji('N4a jajar genjang', x => le((x + 2) * 4, 40), ['4(x + 2) ≤ 40', '½ · 4(x + 2) ≤ 40', '2(x + 6) ≤ 40', '4 + x + 2 ≤ 40'].map(t => t.replace('½ · ', '0.5*')), 0)
uji('N4b kerangka balok', p => le(4 * (p + 3 + 2), 100), ['4(p + 3 + 2) ≤ 100', 'p · 3 · 2 ≤ 100', '2(p + 3 + 2) ≤ 100', '4p + 3 + 2 ≤ 100'].map(t => t.replace(/ · /g, '*')), 0)
// N5
angka('N5a lebar terbesar', Math.max(...grid(0, 50, 1 / 12).filter(y => le(12 * (3 * y - 1), 96)).map(y => 3 * y - 1)), ['8 m', '3 m', '96 m', '12 m'], 0)
angka('N5b biaya', 50 * 1500000, ['Rp75.000.000', 'Rp50.000.000', 'Rp7.500.000', 'Rp750.000.000'], 0)
// N6: apel 3a>12, a<6, a bulat
const apel = []; for (let a = 0; a <= 10; a++) if (gt(3 * a, 12) && lt(a, 6)) apel.push(a)
angka('N6 apel', apel.length === 1 ? apel[0] : -1, ['3 g', '4 g', '5 g', '6 g'], 2)
// N7
uji('N7a kelereng', b => le(b + (b - 5), 45), ['b + (b − 5) ≤ 45', 'b + (b + 5) ≤ 45', 'b − 5 ≤ 45', 'b + 5 ≤ 45'], 0, GU)
uji('N7b sisa', b => ge(200000 - 8000 * b, 100000), ['200.000 − 8.000b ≥ 100.000', '200.000 − 8.000b ≤ 100.000', '200.000 + 8.000b ≥ 100.000', '8.000b ≥ 100.000'], 0, GU)
// N8, N9, N10
angka('N8 lift', sMaks(k => le(70 + 20 * k, 500)), ['21', '22', '25', '18'], 0)
angka('N9a bus', sMin(n => ge(40 * n, 170)), ['4', '5', '6', '170'], 1)
angka('N9b kotak', sMin(n => ge(12 * n, 100)), ['8', '9', '10', '12'], 1)
angka('N10 kue', sMin(n => ge(4000 * n - 60000, 100000)), ['40', '25', '15', '160'], 0)
// J1
uji('J1 5x+2>22', x => gt(5 * x + 2, 22), ['x > 4', 'x < 4', 'x > 20', 'x < 20'], 0)
let gagal = 0; for (const [n, ok, c] of kasus) { console.log(ok ? 'SAMA' : 'BEDA', n, ok ? '' : 'cocok=' + JSON.stringify(c)); if (!ok) gagal++ }
console.log(`\n${kasus.length - gagal} sama, ${gagal} beda dari ${kasus.length}`)
