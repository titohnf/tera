/**
 * Pustaka pemeriksa kunci independen untuk soal pertidaksamaan/persamaan linear.
 * Tidak menurunkan jawaban dengan rumus: kondisi di teks soal DIUJI pada ribuan nilai (grid), lalu dicocokkan
 * dengan setiap pilihan jawaban. Dengan begitu galat penalaran pembuat kunci tidak ikut terbawa.
 */
const EPS = 1e-9
export const le = (a, b) => a <= b + EPS
export const lt = (a, b) => a < b - EPS
export const ge = (a, b) => le(b, a)
export const gt = (a, b) => lt(b, a)

// ---------- parser ekspresi linear ----------
/** Teks soal kini memakai KaTeX ($x \le 6$, \frac{1}{2}); kembalikan ke bentuk polos sebelum diurai. */
export function lepasTeX(s) {
  return s
    .replace(/(\d)\s*\\frac\{(\d+)\}\{(\d+)\}/g, (_, w, a, b) => `${w} ${a}/${b}`)
    .replace(/\\frac\{(\d+)\}\{(\d+)\}/g, (_, a, b) => `${a}/${b}`)
    .replace(/\\le\s*/g, '≤ ').replace(/\\ge\s*/g, '≥ ').replace(/\\times\s*/g, '× ').replace(/\\div\s*/g, '÷ ')
    .replace(/\{,\}/g, ',')
}
function pra(s) {
  s = lepasTeX(s).replace(/−/g, '-').replace(/\s+/g, ' ').trim()
  s = s.replace(/(\d+)\s+(\d+)\/(\d+)/g, '($1+$2/$3)')            // 1 5/6 -> (1+5/6)
  s = s.replace(/(\d)½/g, '($1+1/2)').replace(/½/g, '(1/2)')
  s = s.replace(/\d{1,3}(?:\.\d{3})+/g, m => m.replace(/\./g, '')) // 3.000 -> 3000
  s = s.replace(/(\d),(\d)/g, '$1.$2')                              // 2,5 -> 2.5
  s = s.replace(/\$/g, '')
  return s.replace(/ /g, '')
}
function parseEkspresi(src) {
  const s = pra(src); let i = 0
  const peek = () => s[i]
  function expr() { let f = term(); while (peek() === '+' || peek() === '-') { const o = s[i++], g = term(), h = f; f = o === '+' ? x => h(x) + g(x) : x => h(x) - g(x) } return f }
  function term() {
    let f = unary()
    for (;;) {
      const c = peek()
      if (c === '×' || c === '*') { i++; const g = unary(), h = f; f = x => h(x) * g(x) }
      else if (c === '÷' || c === '/') { i++; const g = unary(), h = f; f = x => h(x) / g(x) }
      else if (c === '(' || /[a-z]/.test(c ?? '')) { const g = unary(), h = f; f = x => h(x) * g(x) } // perkalian tersirat: 2x, 4(y+4)
      else return f
    }
  }
  function unary() { if (peek() === '-') { i++; const g = unary(); return x => -g(x) } if (peek() === '+') { i++; return unary() } return atom() }
  function atom() {
    const c = peek()
    if (c === '(') { i++; const f = expr(); if (s[i++] !== ')') throw new Error('kurung tak seimbang: ' + src); return f }
    if (/[0-9.]/.test(c ?? '')) { let j = i; while (/[0-9.]/.test(s[j] ?? '')) j++; const v = parseFloat(s.slice(i, j)); i = j; return () => v }
    if (/[a-z]/.test(c ?? '')) { i++; return x => x }
    throw new Error(`karakter tak dikenal "${c}" di "${src}"`)
  }
  const f = expr(); if (i < s.length) throw new Error(`sisa tak terurai "${s.slice(i)}" di "${src}"`)
  return f
}
const OPS = { '<': lt, '>': gt, '≤': le, '≥': ge, '<=': le, '>=': ge }
/** "a < b ≤ c" atau "a op b" -> fungsi x => boolean (satu variabel, huruf apa pun). */
export function predikat(teks) {
  const bagian = lepasTeX(teks).split(/(<=|>=|<|>|≤|≥)/).map(t => t.trim())
  if (bagian.length < 3 || bagian.length % 2 === 0) throw new Error('bukan pertidaksamaan: ' + teks)
  const ek = [], op = []
  bagian.forEach((b, k) => (k % 2 ? op.push(OPS[b]) : ek.push(parseEkspresi(b))))
  return x => op.every((o, k) => o(ek[k](x), ek[k + 1](x)))
}
/** Ambil pertidaksamaan dari kalimat soal. */
export function ambilPertidaksamaan(prompt) {
  const t = lepasTeX(prompt).replace(/\$\$?/g, ' ').replace(/\s+/g, ' ')
  const tok = t.split(' ')
  const ok = w => /^[−\-+()\d½.,×÷*/<>≤≥=]*[a-z]?[−\-+()\d½.,×÷*/<>≤≥=]*$/.test(w) && w !== '...' && w !== '..'
  const adaOp = w => /[<>≤≥]/.test(w)
  const k = tok.findIndex((w, idx) => adaOp(w) && ok(w) || (/^[<>≤≥]$/.test(w)))
  if (k < 0) return null
  let a = k, b = k
  while (a > 0 && ok(tok[a - 1])) a--
  while (b < tok.length - 1 && ok(tok[b + 1])) b++
  return tok.slice(a, b + 1).join(' ').replace(/[,.]+$/, '')
}

// ---------- pencocokan terhadap pilihan ----------
export function grid(lo = -60, hi = 60, langkah = 1 / 12) { const g = []; for (let x = lo; x <= hi + EPS; x += langkah) g.push(Math.round(x * 1e6) / 1e6); return g }
export const sama = (p, q, g) => g.every(x => p(x) === q(x))
/** Pilihan -> predikat jika berupa pertidaksamaan; null jika bukan. */
export function pilihanPredikat(teks) { try { teks = lepasTeX(teks); return /[<>≤≥]/.test(teks) ? predikat(teks.split(';')[0]) : null } catch { return null } }
/** Kembalikan indeks pilihan yang ekuivalen dengan `benar` (predikat) di atas grid. */
export function cocokkan(benar, pilihan, g) { return pilihan.map((c, k) => { const p = pilihanPredikat(c); return p && sama(benar, p, g) ? k : -1 }).filter(k => k >= 0) }

// ---------- himpunan bilangan bulat "{…, −5, −4}" ----------
export function himpunanPilihan(teks, lo = -30, hi = 30) {
  const t = teks.replace(/−/g, '-')
  if (/^\{\s*\}/.test(t)) return new Set()
  const isi = t.slice(t.indexOf('{') + 1, t.indexOf('}'))
  const bag = isi.split(',').map(s => s.trim()), s = new Set()
  const angka = bag.filter(b => /^-?\d+$/.test(b)).map(Number)
  angka.forEach(n => s.add(n))
  if (bag[0] === '…') for (let n = lo; n <= Math.max(...angka); n++) s.add(n)
  if (bag[bag.length - 1] === '…') for (let n = Math.min(...angka); n <= hi; n++) s.add(n)
  return s
}
export const himpunanSama = (a, b) => a.size === b.size && [...a].every(x => b.has(x))

// ---------- angka dari kunci ----------
export function angka(teks) { const m = String(teks).replace(/−/g, '-').replace(/\d{1,3}(?:\.\d{3})+/g, s => s.replace(/\./g, '')).replace(/,00\b/g, '').match(/-?\d+(?:[.,]\d+)?/); return m ? parseFloat(m[0].replace(',', '.')) : NaN }
