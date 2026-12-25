/**
 * Hasil try out per topik latihan — fungsi MURNI. Soal bernomor sama menguji hal yang sama di Try Out 1, 2, dan 3, jadi satu
 * daftar berlaku untuk ketiganya, dan tiap soal masuk satu topik saja. Laporan, layar hasil, dan Detail Progres memakai
 * daftar ini, supaya angkanya tidak pernah berbeda. (Pemilih soal tetap memakai `skor-topik.ts`, yang lebih halus.)
 *
 * "Benar" berarti benar penuh. Nilai dan persen bidang ikut menghitung soal yang benar sebagian.
 */
import { selisihTanggal } from './dasar.ts'
import { HARI_CEK } from './putaran.ts'
import type { StatusTopik } from './tipe.ts'

export interface SoalBernilai {
  nomor: number
  bobot: number
  skor: number
}

export interface HasilTopik {
  topikId: string
  benar: number
  soal: number
}

export interface HasilBidang {
  nama: string
  persen: number | null
  topik: HasilTopik[]
}

/** Bidang dan topiknya, urut seperti di laporan. Empat topik tidak punya soal di try out. */
export const BIDANG_TRYOUT: { nama: string; topik: [string, number[]][] }[] = [
  { nama: 'Bilangan', topik: [['AC-22', [4, 7]], ['AC-19', [1]], ['AC-20', [2]], ['AC-18', [3]], ['AC-23', [6]], ['AC-21', [12]], ['AC-24', [5, 8, 9, 10, 11]]] },
  { nama: 'Geometri dan pengukuran', topik: [['AC-13', [13, 14, 23]], ['AC-26', [20, 21, 22]], ['AC-15', [16, 17, 18, 24]], ['AC-14', [15]], ['AC-30', [19]], ['AC-29', [25]]] },
  { nama: 'Data', topik: [['AC-31', [27, 28, 29, 30]], ['AC-16', [26]]] },
]

const TOPIK_NOMOR = new Map(BIDANG_TRYOUT.flatMap((b) => b.topik.flatMap(([id, nomor]) => nomor.map((n): [number, string] => [n, id]))))
export const topikNomor = (nomor: number): string | null => TOPIK_NOMOR.get(nomor) ?? null

const EPS = 1e-6
export const benarPenuh = (s: SoalBernilai) => s.bobot > 0 && s.skor >= s.bobot - EPS

export function hasilPerBidang(soal: readonly SoalBernilai[]): HasilBidang[] {
  const per = new Map(soal.map((s) => [s.nomor, s]))
  return BIDANG_TRYOUT.map((b) => {
    let skor = 0
    let bobot = 0
    const topik = b.topik.flatMap(([topikId, nomor]): HasilTopik[] => {
      const isi = nomor.flatMap((n) => per.get(n) ?? [])
      for (const s of isi) {
        skor += Math.min(s.bobot, Math.max(0, s.skor))
        bobot += s.bobot
      }
      return isi.length > 0 ? [{ topikId, benar: isi.filter(benarPenuh).length, soal: isi.length }] : []
    })
    return { nama: b.nama, persen: bobot > 0 ? Math.round((skor / bobot) * 100) : null, topik }
  })
}

export interface SoalNasional extends SoalBernilai {
  kompetensi: { indikator: { nasional: number | null } } | null
}

/** Rata-rata siswa se-Indonesia untuk soal-soal ini (persen); null bila datanya mencakup kurang dari separuh bobotnya. */
export function nasionalDari(soal: readonly SoalNasional[]): number | null {
  let jumlah = 0
  let punya = 0
  let semua = 0
  for (const s of soal) {
    semua += s.bobot
    const n = s.kompetensi?.indikator.nasional
    if (n == null) continue
    jumlah += s.bobot * n
    punya += s.bobot
  }
  return semua > 0 && punya / semua >= 0.5 ? Math.round(jumlah / punya) : null
}

/** "14 dari 30 soal benar, 2 benar sebagian". */
export function kalimatBenar(soal: readonly SoalBernilai[]): string {
  const benar = soal.filter(benarPenuh).length
  const sebagian = soal.filter((s) => s.skor > EPS && !benarPenuh(s)).length
  return `${benar} dari ${soal.length} soal benar${sebagian > 0 ? `, ${sebagian} benar sebagian` : ''}`
}

/** Nama try out di tengah kalimat: "Nilai Try Out 2", "Nilai try out terakhir". */
export const namaDiKalimat = (nama: string) => (/\d$/.test(nama) ? nama : nama.toLowerCase())

export const hasilPerTopik = (soal: readonly SoalBernilai[]): Map<string, HasilTopik> => new Map(hasilPerBidang(soal).flatMap((b) => b.topik.map((t): [string, HasilTopik] => [t.topikId, t])))

/** `nol`: nilainya 0. `rendah`: paling banyak satu topik yang semua soalnya benar. */
export type RagamHasil = 'biasa' | 'sempurna' | 'rendah' | 'nol'

export interface DaftarHasil {
  ragam: RagamHasil
  /** Topik yang semua soalnya benar, soal terbanyak dulu. */
  benar: string[]
  /** Topik lainnya, didahului yang dilatih lebih dulu. */
  latih: string[]
}

/** `didahulukan`: topik yang dilatih lebih dulu di rencananya, urut. Topik yang tidak diuji tidak disebut. */
export function daftarHasil(soal: readonly SoalBernilai[], didahulukan: readonly string[]): DaftarHasil {
  const teruji = [...hasilPerTopik(soal).values()]
  const urutan = (id: string) => (didahulukan.includes(id) ? didahulukan.indexOf(id) : didahulukan.length)
  const benar = teruji.filter((t) => t.benar === t.soal).sort((a, b) => b.soal - a.soal).map((t) => t.topikId)
  const latih = teruji.filter((t) => t.benar < t.soal).sort((a, b) => urutan(a.topikId) - urutan(b.topikId) || a.benar / a.soal - b.benar / b.soal || b.soal - a.soal).map((t) => t.topikId)
  const nol = soal.every((s) => s.skor <= EPS)
  return { ragam: latih.length === 0 ? 'sempurna' : nol ? 'nol' : benar.length <= 1 ? 'rendah' : 'biasa', benar, latih }
}

/** Kategori berikutnya disebut sebagai jarak yang tersisa, bukan cap pada anaknya. */
export function menujuKategori(nilai: number): string {
  const b = ([[55, 'Memadai'], [70, 'Baik'], [85, 'Istimewa']] as const).find(([n]) => nilai < n)
  return b ? `${b[0] - nilai} poin lagi menuju ${b[1]}` : 'Kategori Istimewa'
}

/** Titik grafik nilai: yang sudah dikerjakan, dan yang masih akan datang. Rencana ringkas tidak punya Try Out 2. */
export function titikTryOut(tryOut: readonly { n: number; nama: string; nilai: number }[], m: { ringkas: boolean; lewat: boolean }): { n: number; nama: string; nilai: number | null }[] {
  return [1, 2, 3].flatMap((n) => {
    const t = tryOut.find((x) => x.n === n)
    if (!t && (m.lewat || (m.ringkas && n === 2))) return []
    return [{ n, nama: t?.nama ?? (n === 3 && m.ringkas ? 'Try out terakhir' : `Try Out ${n}`), nilai: t?.nilai ?? null }]
  })
}

/** Beda nilai yang masih disebut sama. */
export const BATAS_BERUBAH = 3
export const arahNilai = (awal: number, kini: number): 'naik' | 'tetap' | 'turun' => (kini - awal >= BATAS_BERUBAH ? 'naik' : awal - kini >= BATAS_BERUBAH ? 'turun' : 'tetap')

/** Kurang dari ini soalnya terlalu sedikit untuk diceritakan. */
export const MIN_SOAL_LULUS = 8

export interface TopikLulusDiTryout {
  benar: number
  soal: number
  /** Topik lulus yang benarnya di bawah setengah, dari minimal dua soal. */
  cekLagi: HasilTopik[]
}

/** Hasil try out di topik yang SUDAH lulus latihan pada hari try out itu dikerjakan; null bila soalnya terlalu sedikit. */
export function topikLulusDiTryout(soal: readonly SoalBernilai[], status: ReadonlyMap<string, StatusTopik>): TopikLulusDiTryout | null {
  const lulus = [...hasilPerTopik(soal).values()].filter((t) => ['lulus', 'kuat'].includes(status.get(t.topikId) ?? ''))
  const jumlah = lulus.reduce((n, t) => n + t.soal, 0)
  if (jumlah < MIN_SOAL_LULUS) return null
  return { benar: lulus.reduce((n, t) => n + t.benar, 0), soal: jumlah, cekLagi: lulus.filter((t) => t.soal >= 2 && t.benar * 2 < t.soal) }
}

/** Banyak soal ulangan untuk topik yang sudah kuat tetapi hasilnya di try out di bawah setengah. */
export const SOAL_ULANGAN_KUAT = 3

/**
 * Topik kuat yang perlu diulang sesudah try out terbarunya: 3 soal di sesi berikutnya, sekali saja. `soalSesudah`: banyak soal
 * topik itu yang dijawab sesudah hari try out. Topik yang baru lulus tidak ikut, karena cek ingatannya sudah terjadwal.
 */
export function ulanganSesudahTryout(a: { soal: readonly SoalBernilai[]; statusSaatItu: ReadonlyMap<string, StatusTopik>; soalSesudah: ReadonlyMap<string, number> }): string[] {
  const h = topikLulusDiTryout(a.soal, a.statusSaatItu)
  return (h?.cekLagi ?? []).map((t) => t.topikId).filter((id) => a.statusSaatItu.get(id) === 'kuat' && (a.soalSesudah.get(id) ?? 0) < SOAL_ULANGAN_KUAT)
}

/** Umur try out yang masih memengaruhi ulangan. Sesudah itu topiknya ikut giliran biasa. */
export const ULANGAN_BERLAKU_HARI = 2 * HARI_CEK
export const masihBerlaku = (tryout: string, hariIni: string) => selisihTanggal(tryout, hariIni) <= ULANGAN_BERLAKU_HARI
