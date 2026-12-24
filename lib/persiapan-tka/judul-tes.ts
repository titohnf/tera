/**
 * Nama dan judul tes lanjutan paket SiapTKA — fungsi MURNI. Bernomor 1 dan 2 di dalam kode dan database, tetapi yang dibaca
 * orang adalah "Try Out 2" dan "Try Out 3", karena yang pertama dikerjakan anak adalah Try Out 1.
 *
 * Kuisnya dikenali dari judulnya. Judul lama ("Tes Perkembangan 1 Matematika SD") dan judul baru ("Try Out 2 Matematika SD")
 * sama-sama diterima, supaya aplikasi bisa terbit lebih dulu dan judul di database menyusul (migrasi 290).
 */
export const namaTes = (nomor: number) => `Try Out ${nomor + 1}`

/** Nomor tes (1 atau 2) dari judul kuisnya, atau null bila kuis itu bukan tes lanjutan. */
export function nomorTesDari(judul: string): number | null {
  const m = /^(?:Tes Perkembangan ([12])|Try Out ([23])) Matematika SD$/.exec(judul)
  return m ? Number(m[1] ?? Number(m[2]) - 1) : null
}

export const judulTes = (nomor: number): string[] => [`${namaTes(nomor)} Matematika SD`, `Tes Perkembangan ${nomor} Matematika SD`]
