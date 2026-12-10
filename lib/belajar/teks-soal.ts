// Modul biasa (bukan 'use client') agar bisa dipakai komponen server maupun klien.

/**
 * Butir hasil impor memisahkan bacaan dan pertanyaannya dengan baris `[pertanyaan]`. Penanda itu bukan
 * bagian soal; tampilan murid membuangnya (barisnya sudah dikelilingi baris kosong, jadi paragrafnya tetap terpisah).
 * Data tidak diubah: editor Sora dan tampilan try out membacanya apa adanya.
 */
export const tanpaPenandaPertanyaan = (teks: string) =>
  teks.replace(/^[ \t]*\[pertanyaan\][ \t]*$/gim, '').replace(/\n{3,}/g, '\n\n')
