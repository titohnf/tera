/** Kalimat halaman orang tua dari status dan putaran tiap topik — fungsi MURNI. */
import { SOAL_PUTARAN } from './putaran.ts'
import type { TopikTampil } from './tipe.ts'

/** Hari latihan sebelum anak jalur dasar tanpa topik lulus disebut perlu didampingi. */
export const HARI_PERLU_DIDAMPINGI = 10
const TOPIK_TAMPIL = 3
const PUTARAN_TAMPIL = 3

const persen = (benar: number) => Math.round((benar / SOAL_PUTARAN) * 100)

/** "Putaran 1: 50%. Putaran 2: 80%, lulus latihan." Tiga putaran terakhir saja. */
export function kalimatPutaran(t: Pick<TopikTampil, 'putaran' | 'status'>): string {
  const isi = t.putaran
    .slice(-PUTARAN_TAMPIL)
    .map((p) => (p.selesai ? `Putaran ${p.nomor}: ${persen(p.benar)}%${p.benar >= 8 ? ', lulus latihan' : ''}.` : `Putaran ${p.nomor} sedang berjalan.`))
  return [...isi, ...(t.status === 'kuat' ? ['Sesudah dicek lagi: kuat.'] : [])].join(' ')
}

/** Topik yang terakhir dilatih, terbaru dulu. */
export const topikTerakhir = (topik: readonly TopikTampil[]): TopikTampil[] =>
  topik.filter((t) => t.putaran.length > 0).sort((a, b) => (b.terakhir ?? '').localeCompare(a.terakhir ?? '')).slice(0, TOPIK_TAMPIL)

/** Topik yang paling perlu ditemani: sudah dua putaran dan putaran terakhirnya paling rendah; null bila belum ada. */
export function palingPerluDitemani(topik: readonly TopikTampil[]): string | null {
  const calon = topik.flatMap((t) => {
    const p = t.putaran.filter((x) => x.selesai)
    return t.status === 'sedang' && p.length >= 2 ? [{ id: t.topikId, benar: p[p.length - 1].benar }] : []
  })
  return calon.sort((a, b) => a.benar - b.benar)[0]?.id ?? null
}

export const topikDilatih = (topik: readonly TopikTampil[]) => topik.filter((t) => t.status !== 'belum').length
export const topikLulus = (topik: readonly TopikTampil[]) => topik.filter((t) => t.status === 'lulus' || t.status === 'kuat').length

/** Rajin berlatih tetapi belum ada yang lulus, dan titik awalnya sangat rendah: orang tua diberi tahu terus terang. */
export const perluDidampingi = (m: { jalurDasar: boolean; topik: readonly TopikTampil[]; hariLatihan: number; trialHabis: boolean }) =>
  m.jalurDasar && m.hariLatihan > 0 && topikLulus(m.topik) === 0 && (m.trialHabis || m.hariLatihan >= HARI_PERLU_DIDAMPINGI)
