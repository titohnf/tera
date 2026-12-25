/**
 * Jalur dasar: bantuan untuk anak yang hasil awalnya sangat rendah — fungsi MURNI. Nama ini tidak pernah tampil ke anak.
 * Jumlah topiknya TIDAK dibatasi; bedanya hanya pemilih soalnya tetap menyebar (tanpa batas topik terbuka) dan, nanti,
 * tampilan bantuannya. Disetujui pemilik 25 Des 2026.
 */
import type { BarisJawab, BarisSesi } from './dasar.ts'
import type { KeadaanTopik } from './putaran.ts'

export const NILAI_JALUR_DASAR = 20
export const BENAR_JALUR_DASAR = 0.4
export const SESI_AWAL = 3
export const LULUS_KELUAR = 2

export function jalurDasar(m: { nilaiAwal: number | null; sesi: readonly BarisSesi[]; jawab: readonly BarisJawab[]; topik: ReadonlyMap<string, KeadaanTopik> }): boolean {
  if ([...m.topik.values()].filter((t) => t.lulusPada).length >= LULUS_KELUAR) return false
  if (m.nilaiAwal !== null && m.nilaiAwal < NILAI_JALUR_DASAR) return true
  const awal = m.sesi.filter((s) => s.selesai_pada && s.butir_ids.length > 0).sort((a, b) => a.hari_ke - b.hari_ke).slice(0, SESI_AWAL)
  if (awal.length < SESI_AWAL) return false
  const id = new Set(awal.map((s) => s.id))
  const jawab = m.jawab.filter((j) => id.has(j.sesi_id))
  return jawab.length > 0 && jawab.filter((j) => j.benar).length / jawab.length < BENAR_JALUR_DASAR
}
