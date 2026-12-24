/**
 * Apakah sebuah materi berlaku untuk CP yang dicentang di sesi.
 *
 * Satu topik bisa memuat banyak CP yang jauh berbeda: "Bilangan Real" (TKA)
 * berisi perbandingan sekaligus bentuk akar. Materi yang hanya membahas satu di
 * antaranya ditandai lewat `curriculum_resources.cp_ids` (migrasi 288), supaya
 * tidak mengunci kolom materi sesi yang mengajarkan CP lain.
 *
 * Materi tanpa tanda berlaku untuk seluruh topik. Sesi tanpa CP tercentang
 * tetap mendapat semua materi topiknya: tidak ada dasar untuk menyaring.
 */
export function materiCocokCp(
  cpMateri: string[] | null | undefined,
  cpSesi: string[] | null | undefined,
): boolean {
  if (!cpMateri?.length || !cpSesi?.length) return true
  return cpMateri.some((id) => cpSesi.includes(id))
}
