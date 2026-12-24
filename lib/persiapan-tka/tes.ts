/**
 * Jadwal Tes Perkembangan (keputusan desain 24 Des 2026): Tes 1 pada hari ke-28 (akhir fase "topik lanjutan"),
 * Tes 2 pada H-16 sampai H-8 (akhir fase "latihan format TKA"). Selama sebuah tes yang sudah diterbitkan belum
 * dikerjakan, latihan harian menunggu (tes menggantikan latihan), tetapi tidak selamanya: setelah
 * `BATAS_TES_TERKUNCI_HARI` hari latihan dibuka lagi supaya anak yang tidak bisa mengerjakan tes tidak macet.
 * Fungsi murni, tanpa database.
 */
export const HARI_TES_1 = 28
export const BATAS_TES_TERKUNCI_HARI = 5

/** Nomor tes yang waktunya sekarang (belum memeriksa apakah sudah diterbitkan atau dikerjakan). */
export function tesPantas(hariKe: number, hariLagi: number | null): number[] {
  const hasil: number[] = []
  if (hariKe >= HARI_TES_1 && (hariLagi === null || hariLagi > 7)) hasil.push(1)
  if (hariLagi !== null && hariLagi >= 8 && hariLagi <= 16) hasil.push(2)
  return hasil
}

/**
 * Apakah tes `nomor` yang belum dikerjakan masih menahan latihan harian. `hariKe` menghitung sesi yang SELESAI (bukan
 * tanggal), jadi selama anak tertahan di tes hari ke tidak maju; batas lima hari dihitung dari kalender:
 * `hariTertunda` = hari sejak sesi terakhir selesai (0 bila belum ada). Tes 1 hanya menahan TEPAT di hari ke-28: begitu
 * latihan sempat terbuka lagi hari ke maju, dan tesnya tinggal ditawarkan (dulu kuncinya berulang tiap lima hari).
 */
export function tesMenahanLatihan(nomor: number, hariKe: number, hariLagi: number | null, hariTertunda: number): boolean {
  if (nomor === 1) return hariKe === HARI_TES_1 && hariTertunda < BATAS_TES_TERKUNCI_HARI
  if (nomor === 2) return hariLagi !== null && hariLagi >= 16 - (BATAS_TES_TERKUNCI_HARI - 1)
  return false
}
