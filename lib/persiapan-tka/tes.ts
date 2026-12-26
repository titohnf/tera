/**
 * Jadwal Tes Perkembangan, yang dibaca anak sebagai Try Out 2 dan Try Out 3 — fungsi murni, tanpa database.
 * Semua anak mendapat keduanya, kapan pun mulainya (keputusan pemilik 26 Des 2026). Yang menyesuaikan jaraknya:
 * - mulai 44 hari atau lebih sebelum TKA: Try Out 2 di hari latihan ke-28 atau H-30, mana yang lebih dulu; Try Out 3 di H-16;
 * - 14 sampai 43 hari: Try Out 2 di tengah masa latihan, Try Out 3 menjelang TKA;
 * - kurang dari 14 hari: keduanya langsung terbuka, dengan hari yang disarankan (mulai H-7 = H-5 dan H-3).
 * Yang terlewat tetap bisa dikerjakan sampai H-3, tanpa menahan latihan.
 * Selama sebuah tes yang sudah diterbitkan belum dikerjakan, latihan harian menunggu (tes menggantikan latihan), tetapi
 * hanya `BATAS_TES_TERKUNCI_HARI` hari, supaya anak yang tidak bisa mengerjakan tes tidak macet.
 */
export const HARI_TES_1 = 28
export const BATAS_TES_TERKUNCI_HARI = 5
/** Tes 1 dibuka paling lambat sekian hari sebelum TKA. */
export const H_TES_1 = 30
/** Panjang program minimal (tanggal mulai sampai TKA) untuk jadwal penuh. Di bawah ini jarak antar try out dirapatkan. */
export const MIN_PROGRAM_PENUH = H_TES_1 + 14
/** Di bawah ini Try Out 2 dan 3 terbuka sejak hari pertama. */
export const MIN_PROGRAM_BERTAHAP = 14
const H_TES_2 = 16
/** Hari terakhir sebuah try out masih bisa dikerjakan. */
export const H_TES_TERAKHIR = 3
/** Tes 2 tidak menahan latihan bila Tes 1 baru dikerjakan kurang dari sekian hari lalu. */
export const JARAK_TES_HARI = 7

/** Berapa hari sebelum TKA Try Out 2 dan Try Out 3 dijadwalkan. `lama`: hari dari mulai sampai TKA. */
export function jadwalTes(lama: number | null): { dua: number; tiga: number } {
  if (lama === null || lama >= MIN_PROGRAM_PENUH) return { dua: H_TES_1, tiga: H_TES_2 }
  const tiga = Math.max(H_TES_TERAKHIR, Math.min(H_TES_2, Math.floor(lama / 2)))
  return { dua: Math.max(tiga + 1, Math.round((lama + tiga) / 2)), tiga }
}

/** Berapa hari sebelum TKA tes `nomor` paling pas dikerjakan, untuk yang try out-nya sudah terbuka sejak hari pertama; null bila bukan. */
export function hariSaran(nomor: number, lama: number | null): number | null {
  if (lama === null || lama >= MIN_PROGRAM_BERTAHAP) return null
  const { dua, tiga } = jadwalTes(lama)
  return nomor === 1 ? dua : tiga
}

/** Nomor tes yang boleh dikerjakan sekarang (belum memeriksa apakah sudah diterbitkan atau dikerjakan). */
export function tesPantas(hariKe: number, hariLagi: number | null, lama: number | null): number[] {
  if (hariLagi === null) return hariKe >= HARI_TES_1 ? [1] : []
  if (hariLagi < H_TES_TERAKHIR) return []
  if (lama !== null && lama < MIN_PROGRAM_BERTAHAP) return [1, 2]
  // hariKe 1 = belum pernah menyelesaikan latihan: jangan mulai dari try out.
  if (hariKe <= 1) return []
  const { dua, tiga } = jadwalTes(lama)
  return [...(hariKe >= HARI_TES_1 || hariLagi <= dua ? [1] : []), ...(hariLagi <= tiga ? [2] : [])]
}

/**
 * Apakah tes `nomor` yang belum dikerjakan masih menahan latihan harian. `hariKe` menghitung sesi yang SELESAI (bukan
 * tanggal), jadi selama anak tertahan hari ke tidak maju; batas lima hari dihitung dari kalender. Pada jadwal penuh Tes 1
 * menahan sekali saja: tepat di hari ke-28 (`hariTertunda` = hari sejak sesi terakhir selesai), atau di H-30 sampai H-26.
 */
export function tesMenahanLatihan(nomor: number, a: { hariKe: number; hariLagi: number | null; lama?: number | null; hariTertunda: number; hariSejakTes1?: number | null }): boolean {
  const { hariKe, hariLagi, lama = null } = a
  const { dua, tiga } = jadwalTes(lama)
  const penuh = lama === null || lama >= MIN_PROGRAM_PENUH
  if (nomor === 1) {
    if (!penuh) return hariLagi !== null && hariLagi <= dua && hariLagi > Math.max(tiga, dua - BATAS_TES_TERKUNCI_HARI)
    if (hariKe > HARI_TES_1 || (hariLagi !== null && hariLagi <= dua - BATAS_TES_TERKUNCI_HARI)) return false
    if (hariKe === HARI_TES_1) return a.hariTertunda < BATAS_TES_TERKUNCI_HARI
    return hariLagi !== null && hariLagi <= dua
  }
  if (nomor !== 2 || hariLagi === null || hariLagi > tiga || hariLagi < H_TES_TERAKHIR || hariLagi <= tiga - BATAS_TES_TERKUNCI_HARI) return false
  const jarak = penuh ? JARAK_TES_HARI : Math.min(3, dua - tiga)
  return (a.hariSejakTes1 ?? jarak) >= jarak
}
