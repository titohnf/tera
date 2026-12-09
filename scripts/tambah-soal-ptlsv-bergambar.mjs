/**
 * Soal PtLSV BERGAMBAR dari buku/modul resmi pemerintah (gambar dipotong dari PDF lalu diunggah ke quiz-uploads/ptlsv-resmi/).
 * Kunci DIHITUNG ULANG setelah gambar dilihat. Label: sumber_soal baku (migrasi 276). Dry-run bila tanpa --tulis.
 * Sesudah masuk, urutan created_at topik disusun ulang: resmi buku/modul -> TKA/Simulasi -> Sora (Bank Soal).
 * Jalankan: node --env-file=.env.local scripts/tambah-soal-ptlsv-bergambar.mjs <folder-png> [--tulis]
 */
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const GROUP = 'efb753a8-bd41-4ff1-a196-5528b4de97ef'
const PEMBUAT = '28341341-d9d2-403c-9c1a-808bdff889e8'
const dir = process.argv[2].replace(/\/$/, '') + '/'
const tulis = process.argv.includes('--tulis')
const BUKU = 'Resmi (Buku Siswa Matematika VII Smt 1, Kemdikbud 2017)'
const MODUL = 'Resmi (Modul 4 Persamaan dan Pertidaksamaan Linear, Ditsmp Kemendikdasmen)'
const G = n => `[gambar: ${db.storage.from('quiz-uploads').getPublicUrl(`ptlsv-resmi/${n}.png`).data.publicUrl}]`

// [label, detail, prompt, pilihan, indeksBenar, pembahasan]
const S = [
  [BUKU, 'Uji Kompetensi 4 no. 12', `Bentuk pertidaksamaan berikut yang menyatakan bahwa bangun di samping memiliki luas terbesar 100 satuan persegi adalah ...\n\n${G('uk12_bangun')}`,
    ['5z + 30 ≤ 100', '5z + 30 < 100', '10z + 30 ≤ 100', '10z + 30 < 100'], 0,
    'Luas jajar genjang = alas × tinggi = (z + 6) × 5 = 5z + 30. "Luas terbesar 100" berarti luasnya boleh sama dengan 100 atau kurang, jadi 5z + 30 ≤ 100.'],
  [BUKU, 'Uji Kompetensi 4 no. 13', `Di antara garis bilangan berikut yang menunjukkan selesaian dari −7(x + 3) ≤ 28 adalah ...`,
    [G('uk13_a'), G('uk13_b'), G('uk13_c'), G('uk13_d')], 1,
    'Bagi kedua ruas dengan −7 (negatif, tanda berbalik): x + 3 ≥ −4. Kurangi 3: x ≥ −7. Titik −7 ikut menjadi selesaian (bulatan penuh) dan arsiran ke kanan.'],
  [BUKU, 'Uji Kompetensi 4 no. 15', `Muhalim memiliki tiga batang besi yang beratnya sama. Pada timbangan pertama, satu batang besi diimbangi dengan beban 8 gram dan batang besi itu lebih ringan dari beban. Pada timbangan kedua, tiga batang besi ditimbang dengan beban 20 gram dan tiga batang besi lebih berat.\n\n${G('uk15_g1')}\n\n${G('uk15_g2')}\n\nDi antara ukuran berikut yang mungkin merupakan berat satu batang besi adalah ...`,
    ['5 g', '6 g', '7 g', '8 g'], 2,
    'Timbangan pertama: satu batang lebih ringan dari 8 g, jadi b < 8. Timbangan kedua: tiga batang lebih berat dari 20 g, jadi 3b > 20, b > 6⅔. Gabungkan: 6⅔ < b < 8. Dari pilihan, hanya 7 g yang memenuhi.'],
  [BUKU, 'Uji Kompetensi 4 no. 18', `Pak Toni ingin memasang pagar untuk menutup kebun miliknya yang berbentuk segitiga siku-siku seperti pada gambar. Luas kebun tersebut tidak kurang dari 60 meter persegi. Nilai c minimal yang mungkin adalah ...\n\n${G('uk18_segitiga')}`,
    ['5 meter', '6 meter', '8 meter', '10 meter'], 3,
    'Luas = ½ × 12 × c = 6c. "Tidak kurang dari 60" berarti 6c ≥ 60, jadi c ≥ 10. Nilai c minimal adalah 10 meter.'],
  [BUKU, 'Latihan 4.3 no. 1a', `Perhatikan garis bilangan berikut.\n\n${G('l43_1a')}\n\nPertidaksamaan yang sesuai dengan garis bilangan tersebut adalah ...`,
    ['x > 12', 'x < 12', 'x ≥ 12', 'x ≤ 12'], 0,
    'Bulatan di 12 kosong, artinya 12 tidak ikut. Arsiran ke kanan, artinya nilai yang lebih besar dari 12. Jadi x > 12.'],
  [BUKU, 'Latihan 4.3 no. 1b', `Perhatikan garis bilangan berikut.\n\n${G('l43_1b')}\n\nPertidaksamaan yang sesuai dengan garis bilangan tersebut adalah ...`,
    ['x < −4', 'x > −4', 'x ≤ −4', 'x ≥ −4'], 0,
    'Bulatan di −4 kosong, artinya −4 tidak ikut. Arsiran ke kiri, artinya nilai yang lebih kecil dari −4. Jadi x < −4.'],
  [BUKU, 'Latihan 4.4 no. 10', `Tentukan nilai x sehingga volume balok berikut tidak lebih dari 36 meter kubik.\n\n${G('l44_10_balok')}`,
    ['x ≤ ½', '−½ < x ≤ ½', 'x ≤ 2', '−½ < x ≤ 2'], 1,
    'Volume = 4 × 4,5 × (2x + 1) = 18(2x + 1) = 36x + 18. "Tidak lebih dari 36" berarti 36x + 18 ≤ 36, jadi 36x ≤ 18 dan x ≤ ½. Karena panjang sisi harus positif, 2x + 1 > 0, jadi x > −½. Gabungan: −½ < x ≤ ½.'],
  [MODUL, 'Tes Formatif Pilihan Ganda no. 5', `Pak Bayu mempunyai kayu balok sepanjang 196 dm dan akan membuat kerangka gazebo seperti pada gambar. Jika panjangnya 2 dm lebih panjang dari lebarnya dan tingginya 5 dm lebih panjang dari lebarnya (sudah termasuk kaki gazebo dan penyambungnya), pertidaksamaan yang dapat digunakan untuk menentukan lebar gazebo adalah ...\n\n${G('mod_gazebo')}`,
    ['12l + 7 ≤ 196', '12l + 28 ≤ 196', '12l + 28 ≥ 196', '12l + 7 ≥ 196'], 1,
    'Misalkan lebar = l, maka panjang = l + 2 dan tinggi = l + 5. Kerangka balok punya 4 rusuk lebar, 4 rusuk panjang, dan 4 rusuk tinggi: 4l + 4(l + 2) + 4(l + 5) = 12l + 28. Kayu hanya 196 dm, jadi 12l + 28 ≤ 196.'],
  [MODUL, 'Tes Formatif Uraian no. 2', `Berikut adalah gambar himpunan penyelesaian dari suatu PtLSV pada garis bilangan.\n\n${G('mod_ur2')}\n\nPtLSV yang sesuai dengan himpunan penyelesaian pada garis bilangan tersebut adalah ...`,
    ['x ≤ −8', 'x < −8', 'x ≥ −8', 'x > −8'], 0,
    'Titik di −8 berupa bulatan penuh, artinya −8 ikut menjadi penyelesaian. Arsiran dan panah mengarah ke kiri, artinya nilai yang lebih kecil. Jadi x ≤ −8.'],
  [MODUL, 'Tes Akhir no. 6', `Sebuah almari di koperasi siswa digunakan untuk menjual 2 jenis buku. Banyaknya buku tulis A jumlahnya 100 buah lebih banyak dari jumlah buku tulis jenis B. Jika almari tersebut tidak dapat memuat buku tulis lebih dari 400 buah, maka garis bilangan berikut yang menunjukkan banyaknya buku B adalah ...`,
    [G('mod_tam6_a'), G('mod_tam6_b'), G('mod_tam6_c'), G('mod_tam6_d')], 0,
    'Misalkan banyak buku B = b, maka buku A = b + 100. Jumlah keduanya tidak lebih dari 400: b + (b + 100) ≤ 400, jadi 2b ≤ 300 dan b ≤ 150. Garis bilangan yang menunjukkan nilai sampai 150 dengan panah ke kiri adalah yang berhenti di 150 (yang berhenti di 300 salah karena batasnya 150).'],
]

const { data: ada } = await db.from('question_bank_items').select('id,prompt').in('prompt', S.map(s => s[2]))
const sudah = new Set((ada ?? []).map(a => a.prompt))
const baru = S.filter(s => !sudah.has(s[2]))
console.log(`${S.length} soal, ${baru.length} baru`)
if (!tulis) { baru.forEach(s => console.log('dry |', s[1])); process.exit(0) }

const berkas = [...new Set(S.flatMap(s => [s[2], ...s[3]]).flatMap(t => [...t.matchAll(/ptlsv-resmi\/([a-z0-9_]+)\.png/g)].map(m => m[1])))]
for (const f of berkas) {
  const { error } = await db.storage.from('quiz-uploads').upload(`ptlsv-resmi/${f}.png`, readFileSync(dir + f + '.png'), { contentType: 'image/png', upsert: true })
  if (error) throw new Error(f + ': ' + error.message)
}
console.log('gambar terunggah:', berkas.length)
for (const [label, detail, prompt, pil, benar, bahas] of baru) {
  if (new Set(pil).size !== pil.length) throw new Error('pilihan kembar: ' + detail)
  const { data: it, error } = await db.from('question_bank_items').insert({
    created_by: PEMBUAT, type: 'mcq_single', prompt, options: { choices: pil }, correct_answer: pil[benar], weight: 1,
    explanation: `${bahas} [Sumber soal: ${label}; ${detail}.]`,
    status_verifikasi: 'aktif', sumber_pembuatan: 'manual', is_public: false, sumber_soal: label, kunci_ditinjau: false,
  }).select('id').single()
  if (error) throw error
  const { error: e2 } = await db.from('question_curriculum_tags').insert({ question_bank_item_id: it.id, group_id: GROUP })
  if (e2) throw e2
}
// susun ulang urutan: resmi buku/modul -> TKA/Simulasi -> Sora
const { data: tg } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', GROUP)
const { data: its } = await db.from('question_bank_items').select('id,created_at,sumber_soal,status_verifikasi').in('id', tg.map(t => t.question_bank_item_id)).eq('status_verifikasi', 'aktif')
const rank = s => /^Resmi \((Buku|Modul)/.test(s ?? '') ? 0 : /^Resmi/.test(s ?? '') ? 1 : 2
its.sort((a, b) => rank(a.sumber_soal) - rank(b.sumber_soal) || a.created_at.localeCompare(b.created_at))
const t0 = Math.min(...its.map(i => +new Date(i.created_at)))
for (let i = 0; i < its.length; i++) {
  const { error } = await db.from('question_bank_items').update({ created_at: new Date(t0 + i * 1000).toISOString() }).eq('id', its[i].id)
  if (error) throw error
}
console.log(`Selesai: ${baru.length} soal ditambah; ${its.length} soal aktif topik diurutkan ulang.`)
