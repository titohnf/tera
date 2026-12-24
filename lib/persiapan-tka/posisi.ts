/**
 * Halaman "Perjalananmu": nilai, kategori, dan persen per bidang/topik dari Try Out 1 (patokan awal) dan
 * Tes Perkembangan terbaru — fungsi MURNI. Target hanya diberikan pada topik yang sedang dilatih
 * (maks. 3, dari `topikAktif`); topik lain berstatus "menunggu".
 */
import { kategoriNilai, type KategoriNilai } from '../tryout/kategori-nilai.ts'
import { skorPerTopik, type BarisPeta, type PaketBerskor } from './skor-topik.ts'

export const BIDANG: { nama: string; topik: string[] }[] = [
  { nama: 'Bilangan', topik: ['AC-22', 'AC-17', 'AC-21', 'AC-18', 'AC-19', 'AC-20', 'AC-23', 'AC-24', 'AC-25'] },
  { nama: 'Geometri dan pengukuran', topik: ['AC-13', 'AC-14', 'AC-15', 'AC-26', 'AC-27', 'AC-28', 'AC-29', 'AC-30'] },
  { nama: 'Data', topik: ['AC-16', 'AC-31'] },
]

export const AMBANG_TARGET = 70
export const LONCATAN_TARGET = 30

export interface PaketNilai extends PaketBerskor {
  soal: PaketBerskor['soal'] & readonly { bobot: number; skor: number }[]
}

export interface TopikPosisi {
  topikId: string
  nama: string
  awal: number | null
  sekarang: number | null
  /** Target hanya untuk topik yang sedang dilatih dan belum mencapai 70%. */
  target: number | null
  status: 'tercapai' | 'dilatih' | 'menunggu' | 'belum-ada-data'
}

export interface BidangPosisi {
  nama: string
  awal: number | null
  sekarang: number | null
  topik: TopikPosisi[]
}

export interface Posisi {
  nilaiAwal: number | null
  nilaiSekarang: number | null
  kategoriAwal: KategoriNilai | null
  kategoriSekarang: KategoriNilai | null
  bidang: BidangPosisi[]
  /** Nilai sekarang di bawah awal: layar menampilkan keadaan "turun" yang menenangkan. */
  turun: boolean
  /** Semua topik yang punya data sudah ≥ 70%. */
  semuaTercapai: boolean
}

/** Nilai 0–100 seluruh soal paket (jumlah skor / jumlah bobot). */
export function nilaiPaket(p: PaketNilai | null): number | null {
  if (!p) return null
  let skor = 0
  let bobot = 0
  for (const s of p.soal) {
    if (s.bobot <= 0) continue
    skor += Math.min(s.bobot, Math.max(0, s.skor))
    bobot += s.bobot
  }
  return bobot > 0 ? Math.round((skor / bobot) * 100) : null
}

export function targetTopik(persen: number): number {
  return Math.min(AMBANG_TARGET, persen + LONCATAN_TARGET)
}

export function susunPosisi(a: {
  awal: PaketNilai | null
  sekarang: PaketNilai | null
  peta: readonly BarisPeta[]
  kataSumber: string
  topikAktif: readonly string[]
  /** Topik yang sudah kuat menurut pemilih soal (try out DAN latihan). Tanpa ini, hanya persen tes yang dilihat. */
  topikKuat?: readonly string[]
  namaTopik: ReadonlyMap<string, string>
}): Posisi {
  const peta = (p: PaketNilai | null) =>
    new Map((p ? skorPerTopik([p], a.peta, a.kataSumber) : []).map((t) => [t.topikId, t]))
  const awal = peta(a.awal)
  const kini = peta(a.sekarang)
  const aktif = new Set(a.topikAktif)
  const kuat = a.topikKuat ? new Set(a.topikKuat) : null
  const persen = (x: number | undefined) => (x === undefined ? null : Math.round(x * 100))

  const rata = (ids: string[], dari: Map<string, { skor: number; jumlahButir: number }>) => {
    let s = 0
    let n = 0
    for (const id of ids) {
      const t = dari.get(id)
      if (t) {
        s += t.skor * t.jumlahButir
        n += t.jumlahButir
      }
    }
    return n > 0 ? Math.round((s / n) * 100) : null
  }

  const bidang: BidangPosisi[] = BIDANG.map((b) => ({
    nama: b.nama,
    awal: rata(b.topik, awal),
    sekarang: rata(b.topik, kini),
    topik: b.topik.map((id): TopikPosisi => {
      const pa = persen(awal.get(id)?.skor)
      const ps = persen(kini.get(id)?.skor)
      const acuan = ps ?? pa
      let status: TopikPosisi['status']
      // Topik yang menguat lewat latihan tetap terhitung kuat walau persen tes terakhirnya masih rendah.
      if (acuan === null && !aktif.has(id) && !kuat?.has(id)) status = 'belum-ada-data'
      else if (kuat ? kuat.has(id) : (acuan ?? 0) >= AMBANG_TARGET) status = 'tercapai'
      else status = aktif.has(id) ? 'dilatih' : 'menunggu'
      return {
        topikId: id,
        nama: a.namaTopik.get(id) ?? id,
        awal: pa,
        sekarang: ps,
        target: status === 'dilatih' && acuan !== null ? targetTopik(acuan) : null,
        status,
      }
    }),
  }))

  const nilaiAwal = nilaiPaket(a.awal)
  const nilaiSekarang = nilaiPaket(a.sekarang)
  const semua = bidang.flatMap((b) => b.topik).filter((t) => t.status !== 'belum-ada-data')
  return {
    nilaiAwal,
    nilaiSekarang,
    kategoriAwal: kategoriNilai(nilaiAwal),
    kategoriSekarang: kategoriNilai(nilaiSekarang ?? nilaiAwal),
    bidang,
    turun: nilaiAwal !== null && nilaiSekarang !== null && nilaiSekarang < nilaiAwal,
    semuaTercapai: semua.length > 0 && semua.every((t) => t.status === 'tercapai'),
  }
}
