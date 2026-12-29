import { akhirHariWib, hariWib, jamWib, tanggalWib, urutMapel } from './paket.ts'
import { JADWAL_PINTU_MASUK } from './pintu-masuk.ts'

/**
 * Try out bersama (berjadwal, di luar Try Out 1 sampai 3 milik SiapTKA) untuk satu kartu di beranda SiapTKA. Fungsi MURNI.
 * Kartunya hanya ada selama jadwalnya sedang atau akan dibuka dan anak belum mengirim jawabannya.
 */
export interface PaketBersama {
  jadwalPaketId: string
  jadwalId: string
  jadwalNama: string
  quizId: string
  mapel: string
  jenjang: string
  bukaPada: string | null
  tutupPada: string | null
}

export interface TryOutBersama {
  terbuka: boolean
  /** "Sedang dibuka", "Hari ini", "Besok", atau "Akan datang". */
  label: string
  /** "Matematika dan Bahasa Indonesia". */
  mapel: string
  /** Satu atau dua baris: tanggal, lalu jamnya. */
  waktu: string[]
}

const gabung = (x: string[]) => (x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')} dan ${x[x.length - 1]}`)

export function pilihTryOutBersama(semua: readonly PaketBersama[], { jenjang, dikirim, sekarang }: { jenjang: string; dikirim: ReadonlySet<string>; sekarang: number }): TryOutBersama | null {
  // Paket Try Out 1 dikerjakan lewat kartunya sendiri. Halaman daftar juga menyembunyikannya di jadwal lain.
  const pintu = new Set(semua.filter((p) => p.jadwalNama === JADWAL_PINTU_MASUK).map((p) => p.quizId))
  const calon = semua
    .filter((p) => !pintu.has(p.quizId) && !dikirim.has(p.jadwalPaketId) && (p.jenjang === jenjang || p.jenjang === 'LAINNYA'))
    .flatMap((p) => (p.bukaPada ? [{ ...p, buka: Date.parse(p.bukaPada), tutup: Date.parse(p.tutupPada ?? akhirHariWib(p.bukaPada)) }] : []))
    .filter((p) => p.tutup > sekarang)
    .sort((a, b) => a.buka - b.buka || urutMapel(a.mapel) - urutMapel(b.mapel) || a.mapel.localeCompare(b.mapel, 'id'))
  const awal = calon[0]
  if (!awal) return null
  const terbuka = awal.buka <= sekarang
  const hari = tanggalWib(awal.buka)
  const isi = calon.filter((p) => p.jadwalId === awal.jadwalId && (terbuka ? p.buka <= sekarang : tanggalWib(p.buka) === hari))
  const mapel = gabung([...new Set(isi.map((p) => p.mapel))])
  const iso = (t: number) => new Date(t).toISOString()

  if (terbuka) {
    const tutup = iso(Math.min(...isi.map((p) => p.tutup)))
    const hariIni = tanggalWib(tutup) === tanggalWib(sekarang)
    return { terbuka, label: 'Sedang dibuka', mapel, waktu: hariIni ? [`Sampai hari ini pukul ${jamWib(tutup)} WIB`] : [`Sampai ${hariWib(tutup)}`, `Pukul ${jamWib(tutup)} WIB`] }
  }
  const serempak = isi.every((p) => p.buka === awal.buka && p.tutup === awal.tutup) && tanggalWib(awal.tutup) === hari
  const label = hari === tanggalWib(sekarang) ? 'Hari ini' : hari === tanggalWib(sekarang + 86_400_000) ? 'Besok' : 'Akan datang'
  return { terbuka, label, mapel, waktu: [hariWib(iso(awal.buka)), `${serempak ? `Pukul ${jamWib(iso(awal.buka))} sampai ${jamWib(iso(awal.tutup))}` : `Mulai pukul ${jamWib(iso(awal.buka))}`} WIB`] }
}
