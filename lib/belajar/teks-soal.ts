// Modul biasa (bukan 'use client') agar bisa dipakai komponen server maupun klien.

/**
 * Butir hasil impor memisahkan bacaan dan pertanyaannya dengan baris `[pertanyaan]`. Penanda itu bukan
 * bagian soal; tampilan murid membuangnya (barisnya sudah dikelilingi baris kosong, jadi paragrafnya tetap terpisah).
 * Data tidak diubah: editor Sora dan tampilan try out membacanya apa adanya.
 */
export const tanpaPenandaPertanyaan = (teks: string) =>
  teks.replace(/^[ \t]*\[pertanyaan\][ \t]*$/gim, '').replace(/\n{3,}/g, '\n\n')

/** Soal TKA (resmi atau simulasi Pusmendik) mendapat banner; sumber lain cukup label kecil. */
export const adalahSoalTka = (sumber: string | null | undefined) => !!sumber && /\bTKA\b/.test(sumber)

/** Sumber soal yang tertulis di akhir pembahasan: `[Sumber soal: <label>; <detail>.]`. */
export function sumberDariPembahasan(teks: string | null | undefined): string | null {
  const m = teks?.match(/\[Sumber soal:\s*([^;\]]+?)(?:;[^\]]*)?\.?\]/i)
  return m ? m[1].trim() : null
}
