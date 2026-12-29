/** Alamat SiapTKA yang bilah atas atau bawahnya berbeda dari layar lain. Fungsi MURNI. */
const LAYAR_PENUH = new Set(['/umum/mulai', '/umum/mulai/giliran', '/umum/persiapan/hasil', '/umum/persiapan/rencana'])
const LAPORAN = '/umum/persiapan/laporan'
const rapi = (jalur: string) => jalur.replace(/\/$/, '')

/** Tanpa bilah atas dan bawah, satu langkah dengan satu tombol utama. `lihat`: hasil lama yang dibuka lagi, jadi layar biasa. */
export const layarPenuh = (jalur: string, lihat = false) => LAYAR_PENUH.has(rapi(jalur)) && !lihat

/** Laporan yang dibuka langsung sesudah try out punya tombol sendiri di dasar layar. */
export const tanpaBilahBawah = (jalur: string, lihat = false) => layarPenuh(jalur, lihat) || (rapi(jalur) === LAPORAN && !lihat)

const PARAM = ['n', 'lihat', 'dari'] as const
/** Meneruskan penanda asal layar hasil ke laporan dan pembahasannya, supaya panah kembali tidak salah tempat. */
export function alamatHasil(jalur: string, asal: { get(nama: string): string | null }, tambahan: Record<string, string> = {}): string {
  const q = new URLSearchParams()
  for (const p of PARAM) {
    const v = asal.get(p)
    if (v) q.set(p, v)
  }
  for (const [k, v] of Object.entries(tambahan)) q.set(k, v)
  const teks = q.toString()
  return teks ? `${jalur}?${teks}` : jalur
}

/** Tujuan panah kembali di layar hasil, laporan, dan pembahasan try out SiapTKA, serta halaman bayar yang dibuka dari halaman orang tua; null bila alamatnya bukan itu. */
export function kembaliHasil(jalur: string, asal: { get(nama: string): string | null }): string | null {
  const j = rapi(jalur)
  const awal = asal.get('dari') === 'progres' ? '/umum/persiapan/perjalanan' : '/umum/persiapan'
  if (j === '/umum/persiapan/hasil') return awal
  if (j === LAPORAN) return asal.get('n') === 'simulasi' ? awal : alamatHasil('/umum/persiapan/hasil', asal)
  if (j === '/umum/persiapan/bayar' && asal.get('dari') === 'orang-tua') return '/umum/persiapan/orang-tua'
  // Pembahasan ditandai `n`; tanpa itu alamatnya milik daftar try out biasa.
  if (/^\/umum\/tryout\/[^/]+$/.test(j) && j !== '/umum/tryout/laporan' && asal.get('n')) return alamatHasil(LAPORAN, asal)
  return null
}

/** Waktu try out sudah lewat, termasuk kelonggaran semenit di server (migrasi 231) dan semenit untuk kiriman terakhir. */
export const kosongKedaluwarsa = (mulai: string, menit: number | null | undefined, kini: number): boolean => !!menit && kini > Date.parse(mulai) + (menit + 2) * 60_000
