/**
 * Aturan sesudah anak tidak hadir dan saat soal baru habis — fungsi MURNI (tanpa database).
 * 3–6 hari tidak hadir: sesi pendek. 7 hari atau lebih: mengulang dasar (hanya soal yang pernah dilihat,
 * yang dulu salah didahulukan). Menjelang TKA ('ringan'/'tenang') tetap memakai aturannya sendiri.
 */
import type { Butir } from './pemilih.ts'

export type ModeAbsen = 'pendek' | 'ulang' | 'habis'
export const BUTIR_SESI_PENDEK = 5

export function modeSesudahAbsen(a: { menjelangTka: 'biasa' | 'ringan' | 'tenang'; hariIstirahat: boolean; hariTertunda: number; adaRiwayat: boolean }): ModeAbsen | null {
  if (a.menjelangTka !== 'biasa' || a.hariIstirahat) return null
  if (a.hariTertunda >= 7 && a.adaRiwayat) return 'ulang'
  if (a.hariTertunda >= 3) return 'pendek'
  return null
}

/**
 * Hari ke- yang dipakai memilih isi sesi. Hari istirahat (kelipatan 7) dilewati bila anak baru saja melewatkan
 * paling sedikit satu hari penuh (`hariTertunda` ≥ 2): ia sudah beristirahat, dan yang kembali jangan disuruh libur lagi.
 */
export function hariUntukPemilih(hariKe: number, hariTertunda: number): number {
  return hariKe % 7 === 0 && hariTertunda >= 2 ? hariKe + 1 : hariKe
}

/** Soal yang pernah dilihat, yang dulu salah lebih dulu; urutan lain dipertahankan. */
export function soalLama<T extends Butir>(bank: readonly T[], sudahDilihat: ReadonlySet<string>, salahId: ReadonlySet<string>): T[] {
  return bank.filter((b) => sudahDilihat.has(b.id)).sort((x, y) => Number(salahId.has(y.id)) - Number(salahId.has(x.id)))
}

/** Isi sesi mengulang dasar: soal lama tingkat dasar (Bloom ≤ 4) bila cukup, selain itu semua soal lama. */
export function isiMengulangDasar<T extends Butir>(bank: readonly T[], sudahDilihat: ReadonlySet<string>, salahId: ReadonlySet<string>, ukuran = BUTIR_SESI_PENDEK): T[] {
  const lama = soalLama(bank, sudahDilihat, salahId)
  const dasar = lama.filter((b) => b.bloom <= 4)
  return (dasar.length >= ukuran ? dasar : lama).slice(0, ukuran)
}

const JUDUL_TES = /^Tes Perkembangan \d+ Matematika SD$/

/** Apakah ada Tes Perkembangan yang dikirim pada `hariIni` (WIB, YYYY-MM-DD)? `kePerWib` mengubah waktu kirim ke tanggal WIB. */
export function tesSelesaiHariIni(paket: readonly { judul: string; dikirim: string | null }[], hariIni: string, kePerWib: (iso: string) => string): boolean {
  return paket.some((p) => JUDUL_TES.test(p.judul) && !!p.dikirim && kePerWib(p.dikirim) === hariIni)
}
