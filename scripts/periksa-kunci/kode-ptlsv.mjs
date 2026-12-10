/**
 * Lapis 1 pemeriksa kunci (kode): soal PtLSV yang bisa diuji dengan komputasi. Tidak memakai jawaban pembuat kunci.
 * Pakai: node --env-file=.env.local scripts/periksa-kunci/kode-ptlsv.mjs
 * Hasil per soal: SAMA (kunci = satu-satunya pilihan yang benar), BEDA (kunci salah/ganda/tidak ada), - (tidak tercakup kode -> lapis 2 buta).
 */
import { createClient } from '@supabase/supabase-js'
import { le, lt, ge, gt, predikat, ambilPertidaksamaan, grid, cocokkan, himpunanPilihan, himpunanSama, angka, lepasTeX } from './lib.mjs'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const GROUP = process.argv[2] ?? 'efb753a8-bd41-4ff1-a196-5528b4de97ef'
const { data: t } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', GROUP)
const { data: S } = await db.from('question_bank_items').select('id,type,prompt,options,correct_answer,created_at').in('id', t.map(x => x.question_bank_item_id)).eq('status_verifikasi', 'aktif').order('created_at')
const G = grid(-60, 60, 1 / 12), GU = grid(0, 400, 1 / 6)
const lupa = (p, ...cr) => p.startsWith(cr[0]) // pembantu kecil
const pil = s => s.options?.choices ?? []

/** Cari pilihan angka yang sama dengan nilai `v` (hasil komputasi). */
const angkaPilihan = (s, v) => pil(s).map((c, k) => (Math.abs(angka(c) - v) < 1e-6 ? k : -1)).filter(k => k >= 0)

// aturan: [awalan prompt, fungsi(s) -> {cocok:[indeks pilihan benar], catatan}]
const ATURAN = [
  ['Di antara nilai berikut yang merupakan salah satu selesaian', s => { const p = predikat(ambilPertidaksamaan(s.prompt)); return { cocok: pil(s).map((c, k) => (p(angka(c.replace('−', '-'))) ? k : -1)).filter(k => k >= 0) } }],
  ['Manakah pertidaksamaan berikut yang salah satu selesaiannya adalah −5', s => ({ cocok: pil(s).map((c, k) => { try { return predikat(c)(-5) ? k : -1 } catch { return -1 } }).filter(k => k >= 0), catatan: 'uji x = −5 pada tiap pilihan; "Tidak ada" dihitung bila tak satu pun' })],
  ['Dua kali suatu bilangan x lebih besar', s => ({ cocok: cocokkan(x => gt(2 * x, x - 21), pil(s), G) })],
  ['Alif memiliki uang', s => ({ cocok: cocokkan(b => ge(475000 - 3000 * b, 275000), pil(s), GU) })],
  ['Pak Bayu mempunyai kayu balok', s => ({ cocok: cocokkan(l => le(4 * l + 4 * (l + 2) + 4 * (l + 5), 196), pil(s), GU) })],
  ['Bentuk pertidaksamaan berikut yang menyatakan bahwa bangun', s => ({ cocok: cocokkan(z => le((z + 6) * 5, 100), pil(s), G) })],
  ['Tentukan nilai x sehingga volume balok', s => ({ cocok: cocokkan(x => le(4 * 4.5 * (2 * x + 1), 36) && gt(2 * x + 1, 0), pil(s), G), catatan: 'ukuran sisi 4; 4,5; 2x+1 dibaca dari gambar' })],
  ['Panjang suatu persegi panjang 4 cm', s => ({ cocok: cocokkan(x => gt(x, 0) && le(2 * (x + (x + 4)), 48), pil(s), G) })],
  ['Panjang diagonal belah ketupat', s => ({ cocok: cocokkan(x => gt(3 * x - 2, x + 14), pil(s), G) })],
  ['Penyelesaian dari', s => ({ cocok: cocokkan(predikat(ambilPertidaksamaan(s.prompt)), pil(s), G) })],
  ['Jika −(3y', s => ({ cocok: cocokkan(predikat(ambilPertidaksamaan(s.prompt)), pil(s), G) })],
  ['Himpunan selesaian dari', s => ({ cocok: cocokkan(predikat(ambilPertidaksamaan(s.prompt)), pil(s), G) })],
  ['Penyelesaian -2x', s => ({ cocok: cocokkan(predikat(ambilPertidaksamaan(s.prompt)), pil(s), G) })],
  ['Penyelesaian 3x', s => ({ cocok: cocokkan(predikat(ambilPertidaksamaan(s.prompt)), pil(s), G) })],
  ['Penyelesaian 2x', s => ({ cocok: cocokkan(predikat(ambilPertidaksamaan(s.prompt)), pil(s), G) })],
  ['Penyelesaian ', s => ({ cocok: cocokkan(predikat(ambilPertidaksamaan(s.prompt)), pil(s), G) })],
  ['Penyelesaian x', s => ({ cocok: cocokkan(predikat(ambilPertidaksamaan(s.prompt)), pil(s), G) })],
  ['Tinggi badan Raka', s => ({ cocok: cocokkan(x => le(x, 140), pil(s), GU) })],
  ['Jika kedua ruas pertidaksamaan 6 < 10', s => ({ cocok: pil(s).map((c, k) => { try { return predikat(c)(0) ? k : -1 } catch { return -1 } }).filter(k => k >= 0), catatan: 'pernyataan numerik: hanya yang benar' })],
  ['Bilangan bulat terbesar yang memenuhi', s => { const p = predikat(ambilPertidaksamaan(s.prompt)); let m; for (let n = -60; n <= 60; n++) if (p(n)) m = n; return { cocok: angkaPilihan(s, m) } }],
  ['Bilangan bulat terkecil yang memenuhi', s => { const p = predikat(ambilPertidaksamaan(s.prompt)); let m; for (let n = 60; n >= -60; n--) if (p(n)) m = n; return { cocok: angkaPilihan(s, m) } }],
  ['Umur Ali', s => ({ cocok: cocokkan(x => gt(x, 12), pil(s), G) })],
  ['Himpunan penyelesaian dari', s => {
    const p = predikat(ambilPertidaksamaan(s.prompt)); const benar = new Set(); for (let n = -30; n <= 30; n++) if (p(n)) benar.add(n)
    return { cocok: pil(s).map((c, k) => (c.includes('{') && himpunanSama(himpunanPilihan(c), benar) ? k : -1)).filter(k => k >= 0), catatan: 'himpunan bulat diuji pada −30..30' }
  }],
  // soal cerita: enumerasi nilai bulat terhadap syarat yang tertulis di soal
  ['Andri mendapat gaji', s => { let m; for (let g = 0; g <= 60_000_000; g += 500_000) if (ge((18 + 23 + 15 + 22 + 28) * 1e6 + g, 6 * 21e6)) { m = g; break } return { cocok: angkaPilihan(s, m) } }],
  ['Kelas membuka stan jus', s => { let m; for (let n = 0; n < 500; n++) if (ge(5000 * n - 80000, 300000)) { m = n; break } return { cocok: angkaPilihan(s, m) } }],
  ['Kamu memiliki Rp180.000,00', s => { let m = 0; for (let j = 0; j < 100; j++) if (le(15000 * j, 180000)) m = j; return { cocok: pil(s).map((c, k) => (lepasTeX(c).replace(/\$/g, '').startsWith('15.000j ≤ 180.000') && angka(c.split(';')[1]) === m ? k : -1)).filter(k => k >= 0) } }],
  ['Tanah berbentuk persegi panjang berukuran panjang 20 m', s => { let m = 0; for (let y = 0; y < 50; y += 0.25) if (ge(20 * (6 * y - 1), 100)) { m = 6 * y - 1; break } return { cocok: angkaPilihan(s, m) } }],
  ['Tanah seluas minimal 100', s => ({ cocok: angkaPilihan(s, 100 * 2_000_000) })],
  ['Tanah berbentuk persegi panjang berukuran panjang 30 m', s => { let m = 0; for (let y = 0; y < 50; y += 0.25) if (le(30 * (2 * y + 1), 150)) m = 2 * y + 1; return { cocok: angkaPilihan(s, m) } }],
  ['Seekor paus', s => { let m; for (let n = 0; n < 100; n++) if (ge(150 + 30 * n, 280)) { m = n; break } return { cocok: angkaPilihan(s, m) } }],
  ['Mobil box dapat mengangkut tidak lebih', s => { let m = 0; for (let k = 0; k < 200; k++) if (le(150 + 50 * k, 2000)) m = k; return { cocok: angkaPilihan(s, m) } }],
  ['Mobil box (sekali jalan paling banyak 37', s => { let m; for (let n = 1; n < 100; n++) if (ge(37 * n, 350)) { m = n; break } return { cocok: angkaPilihan(s, m) } }],
  ['Mobil box berdaya angkut maksimal', s => { let m = 0; for (let k = 0; k < 200; k++) if (le(50 + 25 * k, 1000)) m = k; return { cocok: angkaPilihan(s, m) } }],
  ['Mobil box (sekali jalan paling banyak 38', s => { let m; for (let n = 1; n < 200; n++) if (ge(38 * n, 1994)) { m = n; break } return { cocok: angkaPilihan(s, m) } }],
  ['Pak Fredy (60 kg)', s => { let m = 0; for (let k = 0; k < 100; k++) if (le(60 + 55 + 20 * k, 800)) m = k; return { cocok: angkaPilihan(s, m) } }],
  ['Pak Toni ingin memasang pagar', s => { let m; for (let c = 0; c < 100; c += 0.5) if (ge(0.5 * 12 * c, 60)) { m = c; break } return { cocok: angkaPilihan(s, m), catatan: 'alas 12 m dan tinggi c dibaca dari gambar' } }],
]

let sama = 0, beda = 0, tak = 0
const ringkas = []
S.forEach((s, i) => {
  const a = ATURAN.find(([aw]) => s.prompt.startsWith(aw))
  const no = String(i + 1).padStart(2)
  if (!a || s.type !== 'mcq_single') { tak++; ringkas.push(`${no} -    ${s.type}: ${s.prompt.replace(/\s+/g, ' ').slice(0, 70)}`); return }
  let hasil; try { hasil = a[1](s) } catch (e) { tak++; ringkas.push(`${no} ERR  ${e.message.slice(0, 80)} | ${s.prompt.slice(0, 50)}`); return }
  const kunci = pil(s).indexOf(s.correct_answer)
  const tepat = hasil.cocok.length === 1 && hasil.cocok[0] === kunci
  if (tepat) sama++; else beda++
  ringkas.push(`${no} ${tepat ? 'SAMA' : 'BEDA'} kunci=${'ABCD'[kunci]} kode=${hasil.cocok.map(k => 'ABCD'[k]).join('/') || 'tak ada'} | ${s.prompt.replace(/\s+/g, ' ').slice(0, 60)}${hasil.catatan ? ' [' + hasil.catatan + ']' : ''}`)
})
console.log(ringkas.join('\n'))
console.log(`\nRingkasan lapis kode: SAMA ${sama}, BEDA ${beda}, tidak tercakup ${tak} dari ${S.length}`)
