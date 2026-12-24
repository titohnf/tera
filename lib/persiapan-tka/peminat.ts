import { bacaWa } from './pendaftaran.ts'

/** Peminat pelajaran yang belum tersedia (formulir "Kabari saya" di halaman depan) — fungsi MURNI. */
export const JENJANG_PEMINAT = ['SD', 'SMP', 'SMA'] as const
export type JenjangPeminat = (typeof JENJANG_PEMINAT)[number]

export interface HasilPeminat {
  galat: string | null
  /** Isian yang perlu dibetulkan; null bila masalahnya bukan pada isian. */
  isian?: 'jenjang' | 'wa'
}

export function bacaPeminat(m: { jenjang: string; wa: string }): { jenjang: JenjangPeminat; wa: string } | Required<HasilPeminat> {
  const jenjang = JENJANG_PEMINAT.find((j) => j === m.jenjang)
  if (!jenjang) return { galat: 'Pilih jenjang anak dulu, ya.', isian: 'jenjang' }
  const wa = bacaWa(m.wa)
  if (!wa) return { galat: 'Periksa lagi nomornya, ya.', isian: 'wa' }
  return { jenjang, wa }
}
