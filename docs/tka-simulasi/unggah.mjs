// Unggah gambar satu paket simulasi ke bucket publik quiz-uploads/tka-simulasi/ dan tulis url-gambar.json.
//   node --env-file=.env.local docs/tka-simulasi/unggah.mjs sma-wajib-7
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
const slug = process.argv[2]; const dir = new URL('.', import.meta.url).pathname; const p = dir + 'paket/' + slug + '/'
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const url = existsSync(p + 'url-gambar.json') ? JSON.parse(readFileSync(p + 'url-gambar.json', 'utf8')) : {}
for (const f of JSON.parse(readFileSync(p + 'gambar-dipakai.json', 'utf8')).filter(f => !url[f])) {
  const tujuan = 'tka-simulasi/' + f; let error
  for (let c = 0; c < 6; c++) {
    ;({ error } = await sb.storage.from('quiz-uploads').upload(tujuan, readFileSync(dir + 'gambar/' + f), { contentType: f.endsWith('.png') ? 'image/png' : 'image/jpeg', upsert: true }))
    if (!error) break; await new Promise(r => setTimeout(r, 1500 * (c + 1)))
  }
  if (error) { console.error('GAGAL', f, error.message); process.exitCode = 1; continue }
  url[f] = sb.storage.from('quiz-uploads').getPublicUrl(tujuan).data.publicUrl
}
writeFileSync(p + 'url-gambar.json', JSON.stringify(url, null, 1)); console.log(Object.keys(url).length, 'terunggah')
