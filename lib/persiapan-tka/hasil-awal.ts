/**
 * Ringkasan hasil Try Out 1 untuk layar sesudah mengerjakan — fungsi MURNI. Yang sudah bisa disebut lebih dulu, lalu yang
 * dilatih, didahului topik yang benar-benar dikerjakan pertama di rencananya (status 'dilatih').
 */
import type { TopikPosisi } from './posisi.ts'

export type RagamHasil = 'biasa' | 'sempurna' | 'rendah'

export interface HasilAwal {
  ragam: RagamHasil
  kuat: string[]
  latih: string[]
}

export function ringkasHasilAwal(topik: readonly TopikPosisi[]): HasilAwal {
  const teruji = topik.filter((t) => t.awal !== null)
  const nilai = (t: TopikPosisi) => t.awal ?? 0
  const kuat = teruji.filter((t) => t.status === 'tercapai').sort((a, b) => nilai(b) - nilai(a))
  const latih = teruji
    .filter((t) => t.status !== 'tercapai')
    .sort((a, b) => Number(b.status === 'dilatih') - Number(a.status === 'dilatih') || nilai(a) - nilai(b))
  if (latih.length === 0) return { ragam: 'sempurna', kuat: kuat.map((t) => t.nama), latih: [] }
  if (kuat.length > 1) return { ragam: 'biasa', kuat: kuat.map((t) => t.nama), latih: latih.map((t) => t.nama) }
  // Hampir semuanya belum tepat: sebut yang sudah mulai bisa, dan jangan memamerkan daftar panjang yang belum.
  const mulaiBisa = [...kuat, ...latih.filter((t) => nilai(t) >= 40).sort((a, b) => nilai(b) - nilai(a))].slice(0, 2)
  return { ragam: 'rendah', kuat: mulaiBisa.map((t) => t.nama), latih: latih.filter((t) => !mulaiBisa.includes(t)).slice(0, 3).map((t) => t.nama) }
}
