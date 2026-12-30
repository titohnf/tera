/** Setiap pintu admin harus memeriksa perannya sendiri. Tes ini membaca kodenya, jadi pintu baru yang lupa menggagalkan build. */
import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const AKAR = fileURLToPath(new URL('../', import.meta.url))
const isi = (f: string) => readFileSync(AKAR + f, 'utf8')
const berkas = (folder: string, cocok: RegExp) =>
  (readdirSync(AKAR + folder, { recursive: true }) as string[]).filter((f) => cocok.test(f)).map((f) => `${folder}/${f}`)

test('setiap halaman admin memanggil wajibAdmin() sebelum hal lain', () => {
  const halaman = berkas('app/admin', /(^|\/)page\.tsx$/)
  assert.ok(halaman.length > 50)
  for (const f of halaman) {
    const s = isi(f)
    for (const m of s.matchAll(/export (?:default )?async function (\w+)|export default function/g)) {
      const badan = s.slice(m.index)
      assert.match(badan, /^export (?:default )?async function \w+\([\s\S]*?\)[^{]*\{\n\s*await wajibAdmin\(\)/, `${f}: ${m[1] ?? 'default'}`)
    }
  }
})

test('setiap rute memeriksa siapa pemanggilnya', () => {
  // `anakOrRedirect` = anak dari keluarga yang masuk; `umumContext` = kode peserta yang terbukti benar.
  // Dijaga cara lain: materi oleh izin baris database, konfirmasi oleh kode sekali pakai dari email.
  // Kunjungan memang publik: pengunjung halaman depan belum punya akun, dan yang bisa dilakukannya hanya menambah hitungan.
  const LAIN = ['app/api/materi/[id]/route.ts', 'app/auth/konfirmasi/route.ts', 'app/api/kunjungan/route.ts']
  for (const f of berkas('app', /(^|\/)route\.tsx?$/)) {
    if (!LAIN.includes(f)) assert.match(isi(f), /adminAtauNull\(|getUser\(|denyUnless\w+\(|CRON_SECRET|await anakOrRedirect\(|await umumContext\(/, f)
  }
})

test('setiap aksi admin memeriksa perannya', () => {
  // Yang pertama menerima klien database, jadi tidak bisa dipanggil dari browser. Dua lainnya hanya mengubah akun pemanggilnya sendiri.
  const LAIN = ['syncPrivateClassDraftInvoices', 'updateProfile', 'changePassword']
  let jumlah = 0
  for (const f of berkas('lib/actions/admin', /\.ts$/)) {
    for (const bagian of isi(f).split(/\n(?=export async function )/).slice(1)) {
      const nama = /function (\w+)/.exec(bagian)?.[1] as string
      if (LAIN.includes(nama)) continue
      jumlah++
      assert.match(bagian, /verifyAdmin\(|adminAtauNull\(|role !== 'admin'/, `${f}: ${nama}`)
    }
  }
  assert.ok(jumlah > 80)
})
