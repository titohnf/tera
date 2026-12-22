/**
 * Penilaian butir sesi Persiapan TKA — fungsi MURNI, dijalankan di server.
 *
 * Hanya tiga tipe yang diundi ke sesi ini (lihat `TIPE_SESI`): pilihan ganda tunggal, benar-salah, dan
 * isian singkat. Tipe lain (kisi pernyataan, urutan, dst.) bukan untuk latihan 15 menit.
 */
import { samaJawaban } from './normalisasi.ts'

export const TIPE_SESI = ['mcq_single', 'true_false', 'short_answer'] as const
export type TipeSesi = (typeof TIPE_SESI)[number]

export function nilaiButir(tipe: string, kunci: unknown, jawaban: unknown): boolean {
  if (jawaban === null || jawaban === undefined) return false
  const j = String(jawaban).trim()
  if (j === '') return false
  switch (tipe) {
    case 'mcq_single':
      return j === String(kunci ?? '').trim()
    case 'true_false':
      return j.toLowerCase() === String(kunci ?? '').trim().toLowerCase()
    case 'short_answer': {
      const daftar = (Array.isArray(kunci) ? kunci : [kunci]).map((k) => String(k ?? '')).filter(Boolean)
      return samaJawaban(j, daftar)
    }
    default:
      return false
  }
}

/** Kunci yang ditampilkan sesudah menjawab ("Jawaban yang benar: …"). */
export function teksKunci(tipe: string, kunci: unknown): string {
  if (tipe === 'true_false') return String(kunci).toLowerCase() === 'true' ? 'Benar' : 'Salah'
  const daftar = (Array.isArray(kunci) ? kunci : [kunci]).map((k) => String(k ?? '')).filter(Boolean)
  return daftar.join(' atau ')
}
