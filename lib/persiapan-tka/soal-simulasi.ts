/**
 * Soal Simulasi TKA Pusmendik dipakai di dua tempat: sebagai try out ("... (Simulasi Paket 1)") dan sebagai soal latihan
 * SiapTKA. Anak yang sudah ikut try outnya tidak boleh mendapat soal itu lagi, karena bisa lulus topik dari ingatan.
 * Fungsi murni.
 */
import type { HasilTryout } from './dasar.ts'
import type { Butir } from './pemilih.ts'

const nomorDari = (pola: RegExp, teks: string | null | undefined): number | undefined => {
  const m = pola.exec(teks ?? '')
  return m ? Number(m[1]) : undefined
}

/** Nomor paket dari `sumber_soal`, mis. "Simulasi TKA Pusmendik (Paket 1)". */
export const paketSumber = (sumber: string | null): number | undefined => nomorDari(/^Simulasi TKA Pusmendik \(Paket (\d+)\)/, sumber)

/** Bank tanpa soal simulasi yang sudah dikerjakan anak ini, termasuk yang hasilnya belum dibuka. `kataSumber`: "SD Matematika". */
export function bankUntukAnak(bank: readonly Butir[], hasil: HasilTryout, kataSumber: string): Butir[] {
  const [jenjang, mapel] = kataSumber.split(' ')
  const pernah = new Set<number>()
  for (const { judul } of [...(hasil?.paket ?? []), ...(hasil?.menunggu ?? [])]) {
    const nomor = nomorDari(/\(Simulasi Paket (\d+)\)/, judul)
    if (nomor !== undefined && judul.includes(`${mapel} ${jenjang}`)) pernah.add(nomor)
  }
  return bank.filter((b) => b.simulasi === undefined || !pernah.has(b.simulasi))
}
