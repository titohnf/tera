/**
 * Pembanding jawaban isian untuk sesi Persiapan TKA.
 *
 * Berkas sendiri, TANPA impor, dan sengaja tidak menyentuh `nj_normal()` di database (migrasi 136):
 * itu penilai try out dan hanya menurunkan huruf lalu memotong spasi pinggir. Untuk anak SD itu terlalu
 * kaku — "4.5" untuk kunci "4,5", spasi ganda pada "3  1/6", atau "Limas Segi Empat" untuk kunci
 * "limas segiempat" dinilai salah padahal anaknya benar. Hasil audit: docs/audit-cakupan-tka-sd-mat.md.
 *
 * ATURAN YANG DISENGAJA:
 * - Bilangan: titik atau koma desimal sama saja; titik ribuan ("1.500") dibaca ribuan bila kuncinya bulat.
 * - Pecahan: dibandingkan BENTUKNYA, bukan nilainya. "4/6" untuk kunci "2/3" tetap salah, karena soal
 *   "sederhanakan" memang menuntut itu. Begitu pula "0,5" untuk "1/2": kalau keduanya boleh, butirnya
 *   harus membawa kunci ganda.
 * - Perkalian faktor ("2 x 3 x 3"): tanda x, ×, * dan urutannya tidak dipersoalkan.
 * - Kata: huruf besar, spasi, tanda hubung dan tanda baca penutup tidak dipersoalkan.
 */

const TANDA_KALI = /\s*[x×*]\s*/g

function rapikan(s: string): string {
  return s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u00a0\u2009]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!?;:]+$/, '')
    .trim()
}

/** Bilangan murni ("1.500", "4,5", "4.5", "-3") menjadi angka, atau null. */
function bacaBilangan(s: string, kunciBulat: boolean): number | null {
  const t = s.replace(/\s/g, '').replace(/^rp\.?/, '')
  if (!/^-?[\d.,]+$/.test(t) || !/\d/.test(t)) return null
  // Pola ribuan: 1.500 / 12.345.678 (titik, tepat tiga angka di tiap kelompok).
  if (/^-?\d{1,3}(\.\d{3})+$/.test(t) && (kunciBulat || t.indexOf('.') !== t.lastIndexOf('.'))) {
    return Number(t.replace(/\./g, ''))
  }
  if (/^-?\d{1,3}(\.\d{3})+,\d+$/.test(t)) return Number(t.replace(/\./g, '').replace(',', '.'))
  if ((t.match(/,/g) ?? []).length > 1 || (t.match(/\./g) ?? []).length > 1) return null
  const n = Number(t.replace(',', '.'))
  return Number.isFinite(n) ? n : null
}

/** Pecahan "a/b" atau campuran "w a/b" dibakukan spasinya; bentuknya TIDAK disederhanakan. */
function bacaPecahan(s: string): string | null {
  const m = s.match(/^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/)
  if (!m) return null
  return `${m[1] ? m[1] + ' ' : ''}${m[2]}/${m[3]}`
}

/** "2 x 3 x 3" → "2x3x3" dengan faktor terurut, atau null bila bukan daftar faktor. */
function bacaFaktor(s: string): string | null {
  if (!/^\d+(\s*[x×*]\s*\d+)+$/.test(s)) return null
  return s
    .split(TANDA_KALI)
    .map(Number)
    .sort((a, b) => a - b)
    .join('x')
}

/** Kata atau frasa: tanpa spasi, tanda hubung, atau tanda baca, supaya "segi empat" = "segiempat". */
function bacaKata(s: string): string {
  return s.replace(/[\s\-_.,'"`]/g, '')
}

function samaSatu(jawaban: string, kunci: string): boolean {
  const a = rapikan(jawaban)
  const k = rapikan(kunci)
  if (a === '' || k === '') return false
  if (a === k) return true

  const kb = bacaBilangan(k, true)
  if (kb !== null) {
    const kunciBulat = Number.isInteger(kb)
    const ab = bacaBilangan(a, kunciBulat)
    return ab !== null && Math.abs(ab - kb) < 1e-9
  }

  const kp = bacaPecahan(k)
  if (kp !== null) return bacaPecahan(a) === kp

  const kf = bacaFaktor(k)
  if (kf !== null) return bacaFaktor(a) === kf

  return bacaKata(a) === bacaKata(k)
}

/** Apakah jawaban anak cocok dengan salah satu kunci (daftar kunci = bentuk jawaban yang sama-sama sah). */
export function samaJawaban(jawaban: string, kunci: string | readonly string[]): boolean {
  const daftar = typeof kunci === 'string' ? [kunci] : kunci
  return daftar.some((k) => samaSatu(jawaban, k))
}
