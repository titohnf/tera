/**
 * Aturan pencatatan kunjungan halaman depan SiapTKA (migrasi 296). Yang disimpan hanya jumlah per hari, per kejadian,
 * dan per saluran; tidak ada cookie dan tidak ada data tentang siapa pengunjungnya.
 */
export const KEJADIAN = [
  'depan', 'lihat-cara', 'lihat-biaya', 'lihat-tanya', 'tombol', 'wa', 'formulir', 'isi',
  'salah-nama', 'salah-sekolah', 'salah-wali', 'salah-wa', 'salah-setuju', 'sudah-ada', 'salah-lain', 'daftar',
  // Halaman contoh soal, dihitung per topik (migrasi 298).
  'contoh', 'contoh-cek', 'contoh-daftar',
] as const
export type Kejadian = (typeof KEJADIAN)[number]
/** Isian topik untuk halaman daftar topik contoh soal. */
export const DAFTAR_TOPIK = 'daftar-topik'

/** Yang boleh dikirim peramban. `daftar` hanya dicatat server, sesudah pesertanya benar-benar dibuat. */
export const KEJADIAN_PERAMBAN: readonly Kejadian[] = KEJADIAN.filter((k) => k !== 'daftar')

/** Segmen halaman depan yang dicatat bila sempat terlihat: id di `HalamanDepan` ke kejadiannya. */
export const SEGMEN: Record<string, Kejadian> = { cara: 'lihat-cara', biaya: 'lihat-biaya', tanya: 'lihat-tanya' }

/** Kejadian untuk isian formulir yang belum benar. */
export const kejadianSalah = (isian: string): Kejadian => KEJADIAN.find((k) => k === `salah-${isian}`) ?? 'salah-lain'

export type Perangkat = 'hp' | 'laptop' | 'lain'
export const perangkatDari = (ua: string | null): Perangkat => (!ua ? 'lain' : /mobi|android|iphone|ipad|tablet/i.test(ua) ? 'hp' : 'laptop')

/** Saluran tim sendiri: peramban yang pernah membukanya tidak dihitung lagi. */
export const SALURAN_TIM = 'tim'
export const LANGSUNG = 'langsung'

const POLA = /^[a-z0-9-]{1,30}(\/[a-z0-9-]{1,30})?$/
export const saluranSah = (s: unknown): s is string => typeof s === 'string' && POLA.test(s)

const ALIAS: Record<string, string> = { whatsapp: 'wa', ig: 'instagram', fb: 'facebook' }
const rapikan = (s: string | null) => (s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30).replace(/^-+|-+$/g, '')

const PERUJUK: [RegExp, string][] = [
  [/(^|\.)google\./, 'google'],
  [/(^|\.)bing\.com$/, 'bing'],
  [/(^|\.)instagram\.com$/, 'instagram'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'facebook'],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, 'wa'],
  [/(^|\.)tiktok\.com$/, 'tiktok'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
]

/** Saluran dari `utm_source` dan `utm_campaign` di alamat; tanpa itu, dari situs yang merujuk. */
export function saluranDari(search: string, perujuk: string, hostSendiri: string): string {
  const q = new URLSearchParams(search)
  const sumber = rapikan(q.get('utm_source'))
  if (sumber) {
    const kampanye = rapikan(q.get('utm_campaign'))
    const s = ALIAS[sumber] ?? sumber
    return kampanye ? `${s}/${kampanye}` : s
  }
  let host = ''
  try {
    host = new URL(perujuk).hostname.toLowerCase()
  } catch {}
  if (!host || host === hostSendiri) return LANGSUNG
  return PERUJUK.find(([pola]) => pola.test(host))?.[1] ?? (rapikan(host) || LANGSUNG)
}

/** Perayap dan pembuat pratinjau tautan (WhatsApp, Facebook) bukan pengunjung. */
export const bukanOrang = (ua: string | null) => !ua || /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|lighthouse|headless|curl|python/i.test(ua)

const NAMA: Record<string, string> = { wa: 'WhatsApp', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube', google: 'Pencarian Google', bing: 'Bing', langsung: 'Langsung atau tidak diketahui' }
export const namaSaluran = (s: string) => {
  const [sumber, kampanye] = s.split('/')
  return `${NAMA[sumber] ?? sumber}${kampanye ? ` (${kampanye})` : ''}`
}

export interface BarisKunjungan { hari: string; kejadian: Kejadian; saluran: string; perangkat: Perangkat; jumlah: number }
/** Seorang anak yang didaftarkan sendiri di rentang yang sama, dan sejauh mana ia memakainya. */
export interface PendaftarSaluran { saluran: string; tryOut: boolean; latihan: boolean; bayar: boolean }
export type AngkaKunjungan = Record<Kejadian | 'tryOut' | 'latihan' | 'bayar', number>
export interface RekapKunjungan {
  total: AngkaKunjungan
  saluran: (AngkaKunjungan & { saluran: string })[]
  perangkat: Record<Perangkat, { depan: number; formulir: number; daftar: number }>
  /** Satu baris per hari dalam rentang, termasuk hari tanpa kunjungan. */
  harian: { hari: string; depan: number; daftar: number }[]
}

export function rekapKunjungan(baris: BarisKunjungan[], pendaftar: PendaftarSaluran[], hari: string[]): RekapKunjungan {
  const nol = () => Object.fromEntries([...KEJADIAN, 'tryOut', 'latihan', 'bayar'].map((k) => [k, 0])) as AngkaKunjungan
  const total = nol()
  const per = new Map<string, AngkaKunjungan>()
  const tambah = (saluran: string, k: keyof AngkaKunjungan, n: number) => {
    const a = per.get(saluran) ?? nol()
    a[k] += n
    total[k] += n
    per.set(saluran, a)
  }
  const kosong = () => ({ depan: 0, formulir: 0, daftar: 0 })
  const perangkat = { hp: kosong(), laptop: kosong(), lain: kosong() }
  const harian = new Map(hari.map((h) => [h, { hari: h, depan: 0, daftar: 0 }]))
  for (const b of baris) {
    tambah(b.saluran, b.kejadian, b.jumlah)
    if (b.kejadian === 'depan' || b.kejadian === 'formulir' || b.kejadian === 'daftar') perangkat[b.perangkat][b.kejadian] += b.jumlah
    const h = harian.get(b.hari)
    if (h && (b.kejadian === 'depan' || b.kejadian === 'daftar')) h[b.kejadian] += b.jumlah
  }
  for (const p of pendaftar) for (const k of ['tryOut', 'latihan', 'bayar'] as const) if (p[k]) tambah(p.saluran, k, 1)
  return {
    total,
    saluran: [...per].map(([saluran, a]) => ({ saluran, ...a })).sort((a, b) => b.daftar - a.daftar || b.depan - a.depan || a.saluran.localeCompare(b.saluran)),
    perangkat,
    harian: [...harian.values()],
  }
}
