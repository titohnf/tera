/**
 * Aturan pencatatan kunjungan halaman depan SiapTKA (migrasi 296). Yang disimpan hanya jumlah per hari, per kejadian,
 * dan per saluran; tidak ada cookie dan tidak ada data tentang siapa pengunjungnya.
 */
export const KEJADIAN = ['depan', 'tombol', 'wa', 'formulir', 'daftar'] as const
export type Kejadian = (typeof KEJADIAN)[number]
/** Yang boleh dikirim peramban. `daftar` hanya dicatat server, sesudah pesertanya benar-benar dibuat. */
export const KEJADIAN_PERAMBAN: readonly Kejadian[] = ['depan', 'tombol', 'wa', 'formulir']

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

export interface BarisKunjungan { kejadian: Kejadian; saluran: string; jumlah: number }
export type AngkaKunjungan = Record<Kejadian, number> & { bayar: number }
export interface RekapKunjungan { total: AngkaKunjungan; saluran: (AngkaKunjungan & { saluran: string })[] }

/** `bayar`: saluran tiap anak yang mendaftar sendiri di rentang yang sama dan sudah membayar. */
export function rekapKunjungan(baris: BarisKunjungan[], bayar: string[]): RekapKunjungan {
  const nol = (): AngkaKunjungan => ({ depan: 0, tombol: 0, wa: 0, formulir: 0, daftar: 0, bayar: 0 })
  const total = nol()
  const per = new Map<string, AngkaKunjungan>()
  const tambah = (saluran: string, k: keyof AngkaKunjungan, n: number) => {
    const a = per.get(saluran) ?? nol()
    a[k] += n
    total[k] += n
    per.set(saluran, a)
  }
  for (const b of baris) tambah(b.saluran, b.kejadian, b.jumlah)
  for (const s of bayar) tambah(s, 'bayar', 1)
  return {
    total,
    saluran: [...per].map(([saluran, a]) => ({ saluran, ...a })).sort((a, b) => b.daftar - a.daftar || b.depan - a.depan || a.saluran.localeCompare(b.saluran)),
  }
}
