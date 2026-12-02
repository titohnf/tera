// Unggah gambar try out TKA SMA Bahasa Indonesia Lanjut ke bucket publik `quiz-uploads/tka-sma-bahasa-indonesia-lanjut/`.
//   node --env-file=.env.local docs/tryout-tka-sma-bahasa-indonesia-lanjut/unggah.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
const dir = new URL('.', import.meta.url).pathname
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
import { existsSync } from 'node:fs'
const url = existsSync(dir + 'url-gambar.json') ? JSON.parse(readFileSync(dir + 'url-gambar.json', 'utf8')) : {}   // gabungkan hasil sebelumnya (unggahan berkas besar kadang gagal sesaat)
const pakai = JSON.parse(readFileSync(dir + 'gambar-dipakai.json', 'utf8'))
for (const f of readdirSync(dir + 'gambar').sort().filter(f => pakai.includes(f) && !url[f])) {
  const tujuan = 'tka-sma-bahasa-indonesia-lanjut/' + f
  const tipe = f.endsWith('.png') ? 'image/png' : 'image/jpeg'
  let error
  for (let c = 0; c < 6; c++) {   // galat jaringan sesaat: ulangi
    ;({ error } = await sb.storage.from('quiz-uploads').upload(tujuan, readFileSync(dir + 'gambar/' + f), { contentType: tipe, upsert: true }))
    if (!error) break
    await new Promise(r => setTimeout(r, 1500 * (c + 1)))
  }
  if (error) { console.error('GAGAL', tujuan, error.message); process.exitCode = 1; continue }
  url[f] = sb.storage.from('quiz-uploads').getPublicUrl(tujuan).data.publicUrl
}
writeFileSync(dir + 'url-gambar.json', JSON.stringify(url, null, 1))
console.log(Object.keys(url).length, 'terunggah')
