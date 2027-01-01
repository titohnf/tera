/**
 * Siswa dihitung per orang, bukan per baris `class_students`: sesudah ganti semester, satu siswa punya baris di kelas
 * lama (selesai) dan kelas baru. Aktif = masih anggota di setidaknya satu kelas yang masih berjalan.
 */
export interface BarisAnggota {
  student_id: string
  is_active: boolean
  classes: { is_active: boolean } | null
}

export function hitungSiswa(baris: BarisAnggota[]) {
  const pernah = new Set(baris.map((b) => b.student_id))
  const aktif = new Set(baris.filter((b) => b.is_active && b.classes?.is_active).map((b) => b.student_id))
  return { aktif, berhenti: new Set([...pernah].filter((id) => !aktif.has(id))), pernah }
}
