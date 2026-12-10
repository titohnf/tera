/**
 * Audit tampilan HP (10 Des 2026): gambar garis bilangan soal PtLSV (potongan PDF, lebar 520–860 px) tampil ±30% di layar HP
 * sehingga angkanya tak terbaca. Diganti SVG buatan sendiri (angka besar, viewBox 300–340) dengan isi yang SAMA dengan gambar sumber.
 * Soal: no. 28, 31, 32, 35, 36, 37 (urutan paket, per 10 Des 2026). Dry-run menulis ke $CLAUDE_JOB_DIR/tmp/gl/svg; --tulis mengunggah dan mengganti.
 * node --env-file=.env.local scripts/ganti-gambar-garis-bilangan-ptlsv.mjs [--tulis]
 */
import { createClient } from '@supabase/supabase-js'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const tulis = process.argv.includes('--tulis')
const MIN = '\u2212'
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const fmt = v => (v < 0 ? MIN + Math.abs(v) : String(v))

/** t: [{v, label?}] posisi tanda (label: tulis angka? bawaan ya); titik: {v, tutup}; arah: 'kiri'|'kanan'; lebar/tinggi viewBox. */
function garis({ t, titik, arah, W = 300, H = 70, huruf = 15, judul }) {
  const y = Math.round(H * 0.5), pad = 18
  const lo = t[0].v, hi = t[t.length - 1].v
  const span = hi - lo, ujungKe = (W - 2 * pad) * 0.07
  const x0 = pad + ujungKe, x1 = W - pad - ujungKe
  const px = v => x0 + (v - lo) * (x1 - x0) / span
  let o = `<line x1="${pad}" y1="${y}" x2="${W - pad}" y2="${y}" stroke="#1f2937" stroke-width="2.6" stroke-linecap="round"/>`
  o += `<path d="M${pad + 9} ${y - 6} L${pad} ${y} L${pad + 9} ${y + 6} M${W - pad - 9} ${y - 6} L${W - pad} ${y} L${W - pad - 9} ${y + 6}" fill="none" stroke="#1f2937" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
  const ujung = arah === 'kiri' ? pad + 2 : W - pad - 2
  o += `<line x1="${px(titik.v).toFixed(1)}" y1="${y}" x2="${ujung}" y2="${y}" stroke="#2563eb" stroke-width="8" stroke-linecap="round" opacity=".7"/>`
  for (const k of t) {
    o += `<line x1="${px(k.v).toFixed(1)}" y1="${y - 6}" x2="${px(k.v).toFixed(1)}" y2="${y + 6}" stroke="#1f2937" stroke-width="2.2"/>`
    if (k.label !== false) o += `<text x="${px(k.v).toFixed(1)}" y="${y + 8 + huruf + 4}" text-anchor="middle" font-size="${huruf}" font-weight="600" fill="#1f2937">${esc(fmt(k.v))}</text>`
  }
  o += `<circle cx="${px(titik.v).toFixed(1)}" cy="${y}" r="8" fill="${titik.tutup ? '#1d3f91' : '#fff'}" stroke="#1d3f91" stroke-width="3"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(judul)}" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif"><title>${esc(judul)}</title><rect width="${W}" height="${H}" fill="#fff"/>${o}</svg>`
}
const rentang = (a, b, langkah = 1) => { const r = []; for (let v = a; v <= b; v += langkah) r.push({ v }); return r }
const sedikit = vs => vs.map(v => ({ v }))

// nama berkas -> definisi (isi mengikuti gambar sumber; lihat montase 10 Des 2026)
const G = {
  'gl_no28_a': { t: rentang(-10, -4), titik: { v: -7, tutup: true }, arah: 'kiri', judul: 'Garis bilangan: titik penuh di −7, arsiran ke kiri' },
  'gl_no28_b': { t: rentang(-10, -4), titik: { v: -7, tutup: true }, arah: 'kanan', judul: 'Garis bilangan: titik penuh di −7, arsiran ke kanan' },
  'gl_no28_c': { t: rentang(4, 10), titik: { v: 7, tutup: true }, arah: 'kiri', judul: 'Garis bilangan: titik penuh di 7, arsiran ke kiri' },
  'gl_no28_d': { t: rentang(4, 10), titik: { v: 7, tutup: true }, arah: 'kanan', judul: 'Garis bilangan: titik penuh di 7, arsiran ke kanan' },
  'gl_no31': { W: 340, H: 80, huruf: 17, t: rentang(-4, 20, 4), titik: { v: 12, tutup: false }, arah: 'kanan', judul: 'Garis bilangan: lingkaran kosong di 12, arsiran ke kanan' },
  'gl_no32': { W: 340, H: 80, huruf: 17, t: rentang(-8, -2), titik: { v: -4, tutup: false }, arah: 'kiri', judul: 'Garis bilangan: lingkaran kosong di −4, arsiran ke kiri' },
  'gl_no35': { W: 340, H: 80, huruf: 17, t: [{ v: -12, label: false }, { v: -11, label: false }, { v: -10, label: false }, { v: -9, label: false }, { v: -8 }, { v: -7, label: false }, { v: -6, label: false }, { v: -5, label: false }, { v: -4, label: false }], titik: { v: -8, tutup: true }, arah: 'kiri', judul: 'Garis bilangan: titik penuh di −8, arsiran ke kiri' },
  'gl_no36_a': { t: sedikit([50, 100, 150, 200]), titik: { v: 150, tutup: true }, arah: 'kiri', judul: 'Garis bilangan: titik di 150, arsiran ke kiri' },
  'gl_no36_b': { t: sedikit([100, 150, 200, 250]), titik: { v: 150, tutup: true }, arah: 'kanan', judul: 'Garis bilangan: titik di 150, arsiran ke kanan' },
  'gl_no36_c': { t: sedikit([200, 250, 300, 350]), titik: { v: 300, tutup: true }, arah: 'kiri', judul: 'Garis bilangan: titik di 300, arsiran ke kiri' },
  'gl_no36_d': { t: sedikit([250, 300, 350, 400]), titik: { v: 300, tutup: true }, arah: 'kanan', judul: 'Garis bilangan: titik di 300, arsiran ke kanan' },
  'gl_no37_a': { W: 320, huruf: 14, t: rentang(-5, 5), titik: { v: -2, tutup: true }, arah: 'kiri', judul: 'Garis bilangan: titik penuh di −2, arsiran ke kiri' },
  'gl_no37_b': { W: 340, huruf: 11.5, t: rentang(-15, -5), titik: { v: -10, tutup: false }, arah: 'kiri', judul: 'Garis bilangan: lingkaran kosong di −10, arsiran ke kiri' },
  'gl_no37_c': { W: 320, huruf: 14, t: rentang(-5, 5), titik: { v: -2, tutup: false }, arah: 'kiri', judul: 'Garis bilangan: lingkaran kosong di −2, arsiran ke kiri' },
  'gl_no37_d': { W: 320, huruf: 14, t: rentang(-5, 5), titik: { v: -2, tutup: true }, arah: 'kanan', judul: 'Garis bilangan: titik penuh di −2, arsiran ke kanan' },
}
const svgs = Object.fromEntries(Object.entries(G).map(([n, d]) => [n, garis(d)]))
const dir = `${process.env.CLAUDE_JOB_DIR}/tmp/gl/svg/`; mkdirSync(dir, { recursive: true })
for (const [n, s] of Object.entries(svgs)) writeFileSync(dir + n + '.svg', s)
console.log('SVG ditulis lokal:', Object.keys(svgs).length, '->', dir)

// peta: [no soal, urutan lama (nama berkas PNG)] -> nama SVG baru
const PETA = { uk13_a: 'gl_no28_a', uk13_b: 'gl_no28_b', uk13_c: 'gl_no28_c', uk13_d: 'gl_no28_d', l43_1a: 'gl_no31', l43_1b: 'gl_no32', mod_ur2: 'gl_no35',
  mod_tam6_a: 'gl_no36_a', mod_tam6_b: 'gl_no36_b', mod_tam6_c: 'gl_no36_c', mod_tam6_d: 'gl_no36_d', 'opsi-no12-A': 'gl_no37_a', 'opsi-no12-B': 'gl_no37_b', 'opsi-no12-C': 'gl_no37_c', 'opsi-no12-D': 'gl_no37_d' }
if (!tulis) { console.log('dry-run: tidak mengunggah/mengganti. Tambahkan --tulis.'); process.exit(0) }

// Bucket quiz-uploads menolak image/svg+xml, jadi yang diunggah PNG hasil render SVG (4x; qlmanage di macOS, dipotong ke proporsi viewBox) di folder yang sama dengan SVG.
const URL = n => db.storage.from('quiz-uploads').getPublicUrl(`ptlsv-resmi/${n}.png`).data.publicUrl
for (const [n, s] of Object.entries(svgs)) {
  const { error } = await db.storage.from('quiz-uploads').upload(`ptlsv-resmi/${n}.png`, readFileSync(dir + n + '.png'), { contentType: 'image/png', upsert: true })
  if (error) { console.error('unggah gagal', n, error.message); process.exit(1) }
}
const { data: t } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', 'efb753a8-bd41-4ff1-a196-5528b4de97ef')
const { data: S } = await db.from('question_bank_items').select('id,prompt,options,correct_answer').in('id', t.map(x => x.question_bank_item_id)).eq('status_verifikasi', 'aktif')
const ganti = x => typeof x === 'string' ? x.replace(/https?:[^\s\]"\\)]+\/([^/\s\]"\\)]+)\.png/g, (m, nama) => (PETA[nama] ? URL(PETA[nama]) : m)) : x
let n = 0
for (const s of S) {
  const prompt = ganti(s.prompt), choices = s.options.choices.map(ganti)
  const kunci = Array.isArray(s.correct_answer) ? s.correct_answer.map(ganti) : ganti(s.correct_answer)
  if (prompt === s.prompt && JSON.stringify(choices) === JSON.stringify(s.options.choices)) continue
  const { error } = await db.from('question_bank_items').update({ prompt, options: { ...s.options, choices }, correct_answer: kunci }).eq('id', s.id)
  if (error) throw error
  n++; console.log('diganti:', s.id, prompt.slice(0, 40).replace(/\n/g, ' '))
}
console.log('soal diperbarui:', n)
