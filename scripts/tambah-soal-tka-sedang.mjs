/**
 * 38 soal tambahan bank latihan SiapTKA (32 sedang, 6 mudah) untuk AC-25..29 dan AC-31.
 * Kunci dihitung program (docs/materi-tera/soal/tka_sedang_tambahan.py) dan cocok 38/38 dengan penyelesai buta, 25 Des 2026.
 * Tanpa --tulis hanya memeriksa. Aman diulang (prompt yang sudah ada dilewati). Disisipkan sekaligus: semua masuk atau tidak sama sekali.
 * Jalankan: node --env-file=.env.local scripts/tambah-soal-tka-sedang.mjs [--tulis]
 */
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const tulis = process.argv.includes('--tulis')
const S = JSON.parse(readFileSync('docs/materi-tera/soal/tka_sedang_tambahan.json', 'utf8'))
const topik = [...new Set(S.map(s => s.topik_id))]
const { data: ada, error: e1 } = await db.from('question_bank_items').select('prompt').in('topik_id', topik).limit(1000)
if (e1) throw e1
if (ada.length === 0 || ada.length === 1000) throw new Error('daftar soal lama tidak lengkap: ' + ada.length)
const sudah = new Set(ada.map(a => a.prompt))
const baru = S.filter(s => !sudah.has(s.prompt)).map(s => ({
  ...s, created_by: '28341341-d9d2-403c-9c1a-808bdff889e8', weight: 1, stimulus_images: [], is_public: false,
  status_verifikasi: 'aktif', kunci_ditinjau: true, sumber_pembuatan: 'ai_generated_verified',
  elemen_proses: ['penalaran'], peruntukan: 'latihan', paket_kunci: null,
}))
const hitung = {}
for (const b of baru) { const k = `${b.topik_id} bloom ${b.bloom_level}`; hitung[k] = (hitung[k] ?? 0) + 1 }
console.log(`Soal lama ${ada.length}, sudah ada ${S.length - baru.length}, baru ${baru.length}`, hitung)
if (!tulis) console.log('Hanya memeriksa (tambahkan --tulis).')
else if (baru.length) {
  const { data, error } = await db.from('question_bank_items').insert(baru).select('id,topik_id')
  if (error) throw error
  for (const d of data) console.log(d.topik_id, d.id)
  console.log(`Selesai: ${data.length} ditambahkan.`)
}
