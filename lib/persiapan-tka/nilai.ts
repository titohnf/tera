/**
 * Penilaian butir sesi Persiapan TKA — fungsi MURNI, dijalankan di server.
 *
 * Tipe yang diundi ke sesi ini (lihat `TIPE_SESI`): pilihan ganda tunggal, benar-salah, isian singkat, dan
 * dua bentuk soal TKA: pilih banyak (`mcq_multi`, jawaban = daftar teks pilihan) dan kisi pernyataan
 * (`statement_grid`, jawaban = daftar benar/salah). Dua bentuk TKA dinilai SEMUA-ATAU-TIDAK-SAMA-SEKALI
 * (benar hanya bila seluruhnya tepat), supaya satu butir tetap satu "benar/salah" di catatan sesi.
 */
import { samaJawaban } from './normalisasi.ts'

export const TIPE_SESI = ['mcq_single', 'true_false', 'short_answer', 'mcq_multi', 'statement_grid'] as const
export type TipeSesi = (typeof TIPE_SESI)[number]

export function nilaiButir(tipe: string, kunci: unknown, jawaban: unknown): boolean {
  if (jawaban === null || jawaban === undefined) return false
  if (tipe === 'mcq_multi') {
    if (!Array.isArray(jawaban) || !Array.isArray(kunci)) return false
    const a = new Set(jawaban.map((x) => String(x).trim()))
    const k = new Set(kunci.map((x) => String(x).trim()))
    return a.size === k.size && [...k].every((x) => a.has(x))
  }
  if (tipe === 'statement_grid') {
    const daftar = (kunci as { answers?: (boolean | null)[] } | null)?.answers
    if (!Array.isArray(jawaban) || !Array.isArray(daftar)) return false
    return daftar.every((k, i) => k === null || k === undefined || jawaban[i] === k)
  }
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
  if (tipe === 'statement_grid') {
    const a = (kunci as { answers?: (boolean | null)[] } | null)?.answers ?? []
    return a.map((x, i) => `${i + 1}. ${x === true ? 'Benar' : x === false ? 'Salah' : '—'}`).join('; ')
  }
  if (tipe === 'mcq_multi') {
    const d = (Array.isArray(kunci) ? kunci : [kunci]).map((k) => String(k ?? '')).filter(Boolean)
    return d.length > 1 ? `${d.slice(0, -1).join(', ')} dan ${d[d.length - 1]}` : d.join('')
  }
  const daftar = (Array.isArray(kunci) ? kunci : [kunci]).map((k) => String(k ?? '')).filter(Boolean)
  return daftar.join(' atau ')
}

/**
 * Untuk dua bentuk soal TKA yang jawabannya lebih dari satu: berapa bagian yang sudah tepat. Null bila soalnya bukan
 * bentuk itu, atau tidak ada bagian yang tepat (disebut "belum tepat" saja). Penilaiannya tetap semua-atau-tidak.
 */
export function bagianTepat(tipe: string, kunci: unknown, jawaban: unknown): { tepat: number; dari: number } | null {
  if (!Array.isArray(jawaban)) return null
  let tepat = 0
  let dari = 0
  if (tipe === 'mcq_multi' && Array.isArray(kunci)) {
    const k = new Set(kunci.map((x) => String(x).trim()))
    dari = k.size
    tepat = new Set(jawaban.map((x) => String(x).trim()).filter((x) => k.has(x))).size
  } else if (tipe === 'statement_grid') {
    const daftar = (kunci as { answers?: (boolean | null)[] } | null)?.answers ?? []
    daftar.forEach((k, i) => {
      if (k === null || k === undefined) return
      dari++
      if (jawaban[i] === k) tepat++
    })
  }
  return tepat > 0 ? { tepat, dari } : null
}
