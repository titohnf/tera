/**
 * Jadwal Tes Perkembangan, yang dibaca anak sebagai Try Out 2 dan Try Out 3 — fungsi murni, tanpa database.
 * - Tes 1 (Try Out 2): hari latihan ke-28 atau H-30, mana yang lebih dulu. Dengan H-30 anak yang sering absen tetap
 *   mendapatkannya, dan jaraknya ke Try Out 3 sekurang-kurangnya dua minggu. Anak yang mulai kurang dari
 *   `MIN_PROGRAM_TES_1` hari sebelum TKA tidak mendapat Tes 1, dan pesan tawarannya mengatakan itu (26 Des 2026).
 * - Tes 2 (Try Out 3): H-16 sampai H-8.
 * Selama sebuah tes yang sudah diterbitkan belum dikerjakan, latihan harian menunggu (tes menggantikan latihan), tetapi
 * hanya `BATAS_TES_TERKUNCI_HARI` hari, supaya anak yang tidak bisa mengerjakan tes tidak macet.
 */
export const HARI_TES_1 = 28
export const BATAS_TES_TERKUNCI_HARI = 5
/** Tes 1 dibuka paling lambat sekian hari sebelum TKA. */
export const H_TES_1 = 30
/** Panjang program minimal (tanggal mulai sampai TKA) supaya Tes 1 didahului dua minggu latihan. */
export const MIN_PROGRAM_TES_1 = H_TES_1 + 14
const H_TES_2 = 16
/** Tes 2 tidak menahan latihan bila Tes 1 baru dikerjakan kurang dari sekian hari lalu. */
export const JARAK_TES_HARI = 7

/** Nomor tes yang waktunya sekarang (belum memeriksa apakah sudah diterbitkan atau dikerjakan). `lamaProgram`: hari dari mulai sampai TKA. */
export function tesPantas(hariKe: number, hariLagi: number | null, lamaProgram: number | null): number[] {
  if (hariLagi === null) return hariKe >= HARI_TES_1 ? [1] : []
  const hasil: number[] = []
  const cukupLama = lamaProgram === null || lamaProgram >= MIN_PROGRAM_TES_1
  // hariKe 1 = belum pernah menyelesaikan latihan: jangan mulai dari try out.
  if (cukupLama && hariLagi > 7 && (hariKe >= HARI_TES_1 || (hariLagi <= H_TES_1 && hariKe > 1))) hasil.push(1)
  if (hariLagi >= 8 && hariLagi <= H_TES_2) hasil.push(2)
  return hasil
}

/**
 * Apakah tes `nomor` yang belum dikerjakan masih menahan latihan harian. `hariKe` menghitung sesi yang SELESAI (bukan
 * tanggal), jadi selama anak tertahan hari ke tidak maju; batas lima hari dihitung dari kalender. Tes 1 menahan sekali
 * saja: tepat di hari ke-28 (`hariTertunda` = hari sejak sesi terakhir selesai), atau di H-30 sampai H-26.
 */
export function tesMenahanLatihan(nomor: number, a: { hariKe: number; hariLagi: number | null; hariTertunda: number; hariSejakTes1?: number | null }): boolean {
  const { hariKe, hariLagi } = a
  if (nomor === 1) {
    if (hariKe > HARI_TES_1 || (hariLagi !== null && hariLagi <= H_TES_1 - BATAS_TES_TERKUNCI_HARI)) return false
    if (hariKe === HARI_TES_1) return a.hariTertunda < BATAS_TES_TERKUNCI_HARI
    return hariLagi !== null && hariLagi <= H_TES_1
  }
  if (nomor === 2) return hariLagi !== null && hariLagi > H_TES_2 - BATAS_TES_TERKUNCI_HARI && (a.hariSejakTes1 ?? JARAK_TES_HARI) >= JARAK_TES_HARI
  return false
}
