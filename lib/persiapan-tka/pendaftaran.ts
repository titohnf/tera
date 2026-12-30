import { nomorWa } from '../nomor-wa.ts'

/** Aturan pendaftaran mandiri peserta TKA — fungsi MURNI. */
export interface Pendaftaran {
  nama: string
  sekolah: string | null
  wali: string
  wa: string
}

export type IsianDaftar = 'nama' | 'sekolah' | 'wali' | 'wa' | 'setuju'

/** Satu nomor WhatsApp dipakai paling banyak untuk empat anak (kakak beradik). */
export const MAKS_ANAK_PER_WA = 4

const rapikan = (s: string) => s.replace(/[\u0000-\u001f<>]/g, ' ').trim().replace(/\s+/g, ' ')
export const namaBanding = (s: string) => rapikan(s).toLowerCase()

/** Nomor WhatsApp Indonesia dalam bentuk 628…, atau null bila tidak wajar. */
export function bacaWa(mentah: string): string | null {
  const wa = nomorWa(mentah)
  return wa && /^628\d{7,11}$/.test(wa) ? wa : null
}

export function bacaPendaftaran(m: { nama: string; sekolah: string; wali: string; wa: string; setuju: boolean }): Pendaftaran | { galat: string; isian: IsianDaftar } {
  const nama = rapikan(m.nama)
  const wali = rapikan(m.wali)
  const sekolah = rapikan(m.sekolah)
  if (nama.length < 2 || nama.length > 80 || !/\p{L}/u.test(nama)) return { galat: 'Tulis nama lengkap anak.', isian: 'nama' }
  if (wali.length < 2 || wali.length > 80 || !/\p{L}/u.test(wali)) return { galat: 'Tulis nama orang tua atau wali.', isian: 'wali' }
  if (sekolah.length > 120) return { galat: 'Nama sekolahnya terlalu panjang.', isian: 'sekolah' }
  const wa = bacaWa(m.wa)
  if (!wa) return { galat: 'Nomor WhatsApp belum benar. Contoh: 0812 3456 7890.', isian: 'wa' }
  if (!m.setuju) return { galat: 'Centang izin orang tua dulu untuk melanjutkan.', isian: 'setuju' }
  return { nama, sekolah: sekolah || null, wali, wa }
}
