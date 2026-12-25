/**
 * Layar hasil sesudah soal terakhir sebuah sesi — fungsi MURNI. Paling banyak satu layar sehari, dengan urutan: jadi kuat,
 * lulus, agak lupa, topik diganti, benarnya naik, lalu putaran pertama yang belum lulus. Beberapa topik dengan hasil yang
 * sama berbagi satu layar; dua yang terakhir berisi contoh cara, jadi selalu satu topik.
 *
 * Contoh yang tidak sempat tampil karena kalah urutan ditampilkan sebelum soal pertama topik itu berikutnya (`contohTertunda`).
 */
import { selisihTanggal } from './dasar.ts'
import { JEDA_GANTI_HARI } from './isi-putaran.ts'
import type { KeadaanTopik, Peristiwa } from './putaran.ts'

/** Layar "topik diganti" paling banyak sekian kali dalam sepekan (Senin sampai Minggu). */
export const MAKS_LAYAR_GANTI = 2

/** Paling banyak dua soal tepat dan kurang dari 40%: sesi berikutnya dibuka dengan contoh untuk topik yang belum tepat. */
export const sesiBerat = (benar: number, total: number) => total > 0 && benar <= 2 && benar / total < 0.4

export interface PintuContoh {
  topikId: string
  nama: string
  /** Putaran yang sudah selesai: menentukan contoh mana yang dipakai, supaya tidak selalu sama. */
  ke: number
}

export type LayarHasil =
  | { jenis: 'kuat' | 'lupa'; ke: number; topik: { nama: string; tanda: boolean[] }[] }
  | { jenis: 'lulus'; topik: { nama: string; benar: number }[] }
  | { jenis: 'ganti'; istirahat: string[]; berikut: string[] }
  | ({ jenis: 'naik'; benar: number; sebelumnya: number } & PintuContoh)
  | ({ jenis: 'contoh' } & PintuContoh)

type Topik = ReadonlyMap<string, KeadaanTopik>
type Pilihan = { jenis: LayarHasil['jenis']; isi: { topikId: string; p: Peristiwa }[] }

const jenisLayar = (p: Peristiwa): LayarHasil['jenis'] | null =>
  p.jenis === 'latihan' ? null : p.jenis === 'gagal' ? (p.sebelumnya !== null && p.benar > p.sebelumnya ? 'naik' : 'contoh') : p.jenis

const URUTAN: LayarHasil['jenis'][] = ['kuat', 'lulus', 'lupa', 'ganti', 'naik', 'contoh']

function pilihan(topik: Topik, tanggal: string): Pilihan | null {
  const hari = [...topik].flatMap(([topikId, t]) => t.peristiwa.filter((p) => p.tanggal === tanggal).map((p) => ({ topikId, p })))
  for (const jenis of URUTAN) {
    const isi = hari.filter((x) => jenisLayar(x.p) === jenis)
    if (isi.length > 0) return { jenis, isi: jenis === 'naik' || jenis === 'contoh' ? isi.slice(0, 1) : isi }
  }
  return null
}

function senin(tanggal: string): string {
  const d = new Date(`${tanggal}T00:00:00Z`)
  return new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * 86400000).toISOString().slice(0, 10)
}

/** Pilihan layar pada satu tanggal, sesudah batas mingguan layar "topik diganti". */
function layarPada(topik: Topik, tanggal: string): Pilihan | null {
  const p = pilihan(topik, tanggal)
  if (p?.jenis !== 'ganti') return p
  const awal = senin(tanggal)
  const hariGanti = new Set([...topik.values()].flatMap((t) => t.peristiwa.filter((x) => x.jenis === 'ganti' && x.tanggal >= awal && x.tanggal < tanggal).map((x) => x.tanggal)))
  return [...hariGanti].filter((h) => pilihan(topik, h)?.jenis === 'ganti').length >= MAKS_LAYAR_GANTI ? null : p
}

export function pilihLayarHasil(b: { topik: Topik; hariIni: string; nama: ReadonlyMap<string, string>; /** Topik aktif menurut pemilih soal, urut. */ aktif: readonly string[] }): LayarHasil | null {
  const p = layarPada(b.topik, b.hariIni)
  if (!p) return null
  const nama = (id: string) => b.nama.get(id) ?? id
  const { topikId, p: satu } = p.isi[0]
  if (satu.jenis === 'kuat' || satu.jenis === 'lupa') {
    return { jenis: satu.jenis, ke: satu.jenis === 'lupa' ? satu.ke : 1, topik: p.isi.map((x) => ({ nama: nama(x.topikId), tanda: 'tanda' in x.p ? x.p.tanda : [] })) }
  }
  if (satu.jenis === 'lulus') return { jenis: 'lulus', topik: p.isi.map((x) => ({ nama: nama(x.topikId), benar: 'benar' in x.p ? x.p.benar : 0 })) }
  if (satu.jenis === 'ganti') {
    const siap = b.aktif.filter((id) => {
      const t = b.topik.get(id)
      return !t?.lulusPada && !(t?.digantiPada && selisihTanggal(t.digantiPada, b.hariIni) < JEDA_GANTI_HARI)
    })
    return { jenis: 'ganti', istirahat: p.isi.map((x) => nama(x.topikId)), berikut: siap.slice(0, p.isi.length).map(nama) }
  }
  if (satu.jenis !== 'gagal') return null
  const pintu = { topikId, nama: nama(topikId), ke: satu.nomor }
  return p.jenis === 'naik' && satu.sebelumnya !== null ? { jenis: 'naik', benar: satu.benar, sebelumnya: satu.sebelumnya, ...pintu } : { jenis: 'contoh', ...pintu }
}

/** Topiknya baru saja belum lulus, belum ada soal putaran berikutnya, dan contohnya belum tampil di akhir sesi waktu itu. */
export function contohTertunda(topik: Topik, topikId: string): number | null {
  const t = topik.get(topikId)
  const akhir = t?.peristiwa.at(-1)
  if (!t || akhir?.jenis !== 'gagal' || t.putaran.at(-1)?.selesai === null) return null
  const layar = layarPada(topik, akhir.tanggal)
  const tampil = (layar?.jenis === 'naik' || layar?.jenis === 'contoh') && layar.isi[0].topikId === topikId
  return tampil ? null : akhir.nomor
}
