import { nomorTesDari } from '../persiapan-tka/judul-tes.ts'
import { labelTryOut, type UntukLabel } from './label.ts'
import { tanggalWib } from './paket.ts'

/**
 * Judul tampilan try out: "Try Out TKA Matematika". Jenjang, kelas, dan tahun ajaran tampil sebagai label, dan acaranya
 * dari nama jadwalnya. Tanpa nomor urut: nomor hanya milik SiapTKA ("Try Out 2 Matematika"), lihat `label.ts`.
 * `berjadwal`: acaranya sudah disebut, jadi "(Simulasi Paket 1)" tidak perlu.
 */
export function judulTampil(judul: string, berjadwal = false): string {
  if (berjadwal) judul = judul.replace(/\s*\(Simulasi Paket \d+\)\s*$/, '')
  const m = judul.match(/^(?:Try ?Out\s+)?(?:TKA\s+)?(.+?)\s+(?:SD|SMP|SMA)(?:\s+Kelas\s+\d+)?\s*$/i)
  return m ? `Try Out ${nomorTesDari(judul) ? '' : 'TKA '}${m[1]}` : judul
}

/** Judul beserta acaranya: "Try Out TKA Matematika · Try Out Bersama November". */
export function judulDenganAcara(t: UntukLabel): string {
  return t.jadwalNama && !nomorTesDari(t.judul) ? `${judulTampil(t.judul, true)} · ${labelTryOut(t)}` : judulTampil(t.judul)
}

/** Tahun ajaran dimulai Juli: Juli–Desember 2026 dan Januari–Juni 2027 sama-sama 2026/2027 (WIB). */
export function tahunAjaran(iso: string | number): string {
  const [th, bln] = tanggalWib(iso).split('-').map(Number)
  const awal = bln >= 7 ? th : th - 1
  return `${awal}/${awal + 1}`
}
