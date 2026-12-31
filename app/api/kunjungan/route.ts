import type { NextRequest } from 'next/server'
import { alamatPengunjung } from '@/lib/tryout/batas-kode'
import { TOPIK_CONTOH } from '@/lib/persiapan-tka/contoh-soal'
import { bukanOrang, DAFTAR_TOPIK, KEJADIAN_PERAMBAN, SALURAN_TIM, saluranSah, type Kejadian } from '@/lib/persiapan-tka/kunjungan'
import { catatKunjunganTka, diAlamatProduk } from '@/lib/persiapan-tka/kunjungan-server'

// Pembatas sebisanya di memori. Alamat jaringan hanya dipakai di sini dan tidak pernah disimpan. Longgar, karena
// pengguna seluler berbagi alamat.
const JENDELA_MS = 10 * 60 * 1000
const MAKS = 400
let mulai = 0
const hitung = new Map<string, number>()

/** Menerima satu kejadian dari `Pencatat`. Jawabannya selalu 204: peramban tidak perlu tahu dihitung atau tidak. */
export async function POST(req: NextRequest) {
  const selesai = () => new Response(null, { status: 204 })
  const ua = req.headers.get('user-agent')
  if (!(await diAlamatProduk()) || bukanOrang(ua)) return selesai()
  const teks = await req.text().catch(() => '')
  if (teks.length > 300) return selesai()
  let isi: { kejadian?: unknown; saluran?: unknown; topik?: unknown } | null
  try {
    isi = JSON.parse(teks)
  } catch {
    return selesai()
  }
  const kejadian = KEJADIAN_PERAMBAN.find((k) => k === isi?.kejadian) as Kejadian | undefined
  const saluran = isi?.saluran
  if (!kejadian || !saluranSah(saluran) || saluran.split('/')[0] === SALURAN_TIM) return selesai()

  // Topik hanya diterima bila memang ada halamannya.
  const topik = isi?.topik === DAFTAR_TOPIK || TOPIK_CONTOH.some((x) => x.slug === isi?.topik) ? (isi?.topik as string) : ''
  const kini = Date.now()
  if (kini - mulai > JENDELA_MS) {
    hitung.clear()
    mulai = kini
  }
  const ip = await alamatPengunjung()
  const n = (hitung.get(ip) ?? 0) + 1
  hitung.set(ip, n)
  if (n <= MAKS) await catatKunjunganTka(kejadian, saluran, ua, topik)
  return selesai()
}
