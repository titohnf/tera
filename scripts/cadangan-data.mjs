// Cadangan seluruh tabel database ke berkas JSON terkompresi di laptop ini. Hanya membaca.
//   node --env-file=.env.local scripts/cadangan-data.mjs [folder]
// Isinya data pribadi siswa: jangan dipindah ke tempat publik atau repo. Gambar/berkas di Storage dan kata sandi akun tidak termasuk.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'

const URL_DB = process.env.NEXT_PUBLIC_SUPABASE_URL
const KUNCI = process.env.SUPABASE_SERVICE_ROLE_KEY
if (!URL_DB || !KUNCI) throw new Error('Jalankan dengan --env-file=.env.local')
const kepala = { apikey: KUNCI, Authorization: `Bearer ${KUNCI}` }
const SIMPAN = 14
const induk = process.argv[2] ?? path.join(os.homedir(), 'Cadangan-Tera')

async function ambil(alamat, tambahan = {}) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(`${URL_DB}${alamat}`, { headers: { ...kepala, ...tambahan }, signal: AbortSignal.timeout(30000) })
      if (r.ok) return r
      throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`)
    } catch (e) {
      if (i >= 2) throw new Error(`${alamat.split('?')[0]}: ${e.message}`)
      await new Promise((s) => setTimeout(s, 1000 * (i + 1)))
    }
  }
}

const skema = await (await ambil('/rest/v1/')).json()
const tabel = Object.entries(skema.definitions ?? {})
  .map(([nama, d]) => ({ nama, pk: Object.entries(d.properties ?? {}).filter(([, k]) => k.description?.includes('<pk/>')).map(([k]) => k) }))
  .filter((t) => t.pk.length > 0) // tampilan (view) tidak punya kunci utama dan isinya turunan
const cap = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 16).replace('T', '_').replace(':', '')
const tujuan = path.join(induk, cap)
const sementara = `${tujuan}.belum`
fs.mkdirSync(sementara, { recursive: true, mode: 0o700 })
fs.chmodSync(induk, 0o700)

const isi = {}
async function satu(t) {
  const baris = []
  let total = 0
  do {
    const r = await ambil(`/rest/v1/${t.nama}?select=*&order=${t.pk.join(',')}&limit=1000&offset=${baris.length}`, { Prefer: 'count=exact' })
    total = Number(r.headers.get('content-range')?.split('/')[1])
    const b = await r.json()
    baris.push(...b)
    if (b.length === 0) break
  } while (baris.length < total)
  if (baris.length !== total) throw new Error(`${t.nama}: ${baris.length} dari ${total} baris`)
  const berkas = path.join(sementara, `${t.nama}.json.gz`)
  fs.writeFileSync(berkas, zlib.gzipSync(JSON.stringify(baris)), { mode: 0o600 })
  if (JSON.parse(zlib.gunzipSync(fs.readFileSync(berkas))).length !== total) throw new Error(`${t.nama}: berkas tidak terbaca utuh`)
  isi[t.nama] = total
}
const antre = [...tabel]
await Promise.all(Array.from({ length: 4 }, async () => { while (antre.length) await satu(antre.shift()) }))
fs.writeFileSync(path.join(sementara, '_isi.json'), JSON.stringify({ dibuat: new Date().toISOString(), tabel: isi }, null, 1), { mode: 0o600 })
fs.renameSync(sementara, tujuan)

// Hanya folder buatan skrip ini (nama berpola tanggal) yang dirapikan, dan hanya sesudah cadangan baru utuh.
const lama = fs.readdirSync(induk).filter((n) => /^\d{4}-\d{2}-\d{2}_\d{4}$/.test(n)).sort().slice(0, -SIMPAN)
for (const n of lama) fs.rmSync(path.join(induk, n), { recursive: true })
console.log(`Cadangan utuh: ${tabel.length} tabel, ${Object.values(isi).reduce((a, b) => a + b, 0)} baris, di ${tujuan}`)
