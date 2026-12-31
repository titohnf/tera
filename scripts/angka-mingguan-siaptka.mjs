/**
 * Angka SiapTKA per saluran untuk satu pekan (Senin sampai Minggu, WIB), siap ditempel di catatan `dari-kode.md`.
 * Hanya membaca, dan hanya mencetak jumlah: tanpa nama, kode, atau nomor siapa pun.
 *
 *   node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --env-file=.env.local scripts/angka-mingguan-siaptka.mjs              pekan lalu
 *   node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --env-file=.env.local scripts/angka-mingguan-siaptka.mjs 2026-12-28   pekan yang memuat tanggal itu
 */
import { createClient } from '@supabase/supabase-js'
import { namaSaluran, rekapKunjungan } from '../lib/persiapan-tka/kunjungan.ts'

const HARI = 86400e3
const iso = (t) => new Date(t).toISOString().slice(0, 10)
const pilihan = process.argv[2]
if (pilihan && !/^\d{4}-\d{2}-\d{2}$/.test(pilihan)) throw new Error('Tanggal ditulis YYYY-MM-DD')
const acuan = pilihan ? Date.parse(pilihan) : Date.parse(iso(Date.now() + 7 * 3600e3)) - 7 * HARI
const senin = acuan - ((new Date(acuan).getUTCDay() + 6) % 7) * HARI
const hari = Array.from({ length: 7 }, (_, i) => iso(senin + i * HARI))
const sesudah = iso(senin + 7 * HARI)

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
/** Semua baris, per 1.000 (batas PostgREST). */
async function semua(buat) {
  const baris = []
  for (let i = 0; ; i += 1000) {
    const { data, error } = await buat().range(i, i + 999)
    if (error) throw new Error(error.message)
    baris.push(...data)
    if (data.length < 1000) return baris
  }
}

const [kunjungan, anak] = await Promise.all([
  semua(() => db.from('tka_kunjungan').select('hari, kejadian, saluran, perangkat, jumlah').not('kejadian', 'like', 'contoh%').gte('hari', hari[0]).lte('hari', hari[6]).order('hari').order('kejadian').order('saluran').order('perangkat')),
  semua(() =>
    db.from('learners').select('asal_saluran, tka_pembayaran(learner_id), attempts(submitted_at, quizzes(kind))')
      .not('asal_saluran', 'is', null).not('penguji', 'is', true)
      .gte('setuju_privasi_pada', `${hari[0]}T00:00:00+07:00`).lt('setuju_privasi_pada', `${sesudah}T00:00:00+07:00`)
      .not('attempts.submitted_at', 'is', null).order('id')),
])
const r = rekapKunjungan(
  kunjungan,
  anak.map((a) => ({ saluran: a.asal_saluran, bayar: a.tka_pembayaran.length > 0, tryOut: a.attempts.some((x) => x.quizzes?.kind === 'tryout'), latihan: false })),
  hari,
)
const saluran = r.saluran.filter((s) => !/^(tim|uji)(\/|$)/.test(s.saluran))
const baris = (nama, a) => `| ${nama} | ${a.depan} | ${a.daftar} | ${a.tryOut} | ${a.bayar} |`
const jumlah = (k) => saluran.reduce((n, s) => n + s[k], 0)
console.log(`## Angka pekan ${hari[0]} sampai ${hari[6]}\n`)
console.log('| Saluran | Kunjungan | Mendaftar | Mengerjakan Try Out | Membayar |\n|---|---|---|---|---|')
for (const s of saluran) console.log(baris(namaSaluran(s.saluran), s))
console.log(baris('**Jumlah**', { depan: jumlah('depan'), daftar: jumlah('daftar'), tryOut: jumlah('tryOut'), bayar: jumlah('bayar') }))
console.log(`\nKunjungan dihitung per tab yang dibuka, bukan per orang. Try Out dan pembayaran: dari yang mendaftar pekan itu, sampai ${iso(Date.now() + 7 * 3600e3)}.`)
