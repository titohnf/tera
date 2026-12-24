/**
 * Apakah sebuah sesi termasuk "sesi kelas ini" bagi seorang tutor.
 *
 * Dipakai daftar kelas dan detail kelas tutor, supaya jumlah sesinya tidak
 * pernah berselisih. Yang masuk: mapel yang dipegang tutor menurut slot kelas
 * (termasuk saat digantikan tutor lain), dan sesi yang diajarnya sendiri walau
 * mapelnya di luar slot, misalnya sesi ujian mapel lain. Slot yang tidak
 * mencatat mapel tutor (kelas lama) tidak menyaring apa pun.
 */
export function sesiMilikTutor(
  sesi: { subject_id: string | null; tutor_id: string },
  mapelTutor: ReadonlySet<string> | undefined,
  tutorId: string,
): boolean {
  if (!mapelTutor?.size || sesi.tutor_id === tutorId) return true
  return !!sesi.subject_id && mapelTutor.has(sesi.subject_id)
}
