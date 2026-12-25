/**
 * Isi kartu "Progres topik", daftar soal per topik, dan hasil per tanggal — fungsi MURNI. Angkanya berasal dari hitungan yang
 * sama dengan status topik (`putaran.ts`).
 */
import { tanggalWibIso, type BarisJawab } from './dasar.ts'
import { keadaanTopik, SOAL_CEK, SOAL_LATIHAN_CEK, SOAL_PUTARAN } from './putaran.ts'
import type { HasilHari, StatusTopik, TopikTampil } from './tipe.ts'

export const STATUS_TOPIK: StatusTopik[] = ['belum', 'sedang', 'lulus', 'kuat']
/** Paling banyak topik per status di Beranda. Selengkapnya di Detail Progres. */
export const TOPIK_DI_BERANDA = 3

/**
 * Topik berstatus `status`, siap tampil. Yang belum mulai menurut giliran dilatih (`urutan`); lainnya yang terakhir dilatih
 * dulu. Di Detail Progres yang sedang dilatih diurutkan dari yang paling dekat lulus.
 */
export function topikBerstatus(topik: readonly TopikTampil[], status: StatusTopik, urutan: readonly string[], lengkap: boolean): TopikTampil[] {
  const ke = (id: string) => (urutan.includes(id) ? urutan.indexOf(id) : urutan.length)
  const baru = (a: TopikTampil, b: TopikTampil) => (b.terakhir ?? '').localeCompare(a.terakhir ?? '')
  const isi = topik.filter((t) => t.status === status)
  if (status === 'belum') isi.sort((a, b) => ke(a.topikId) - ke(b.topikId))
  else if (status === 'sedang' && lengkap) isi.sort((a, b) => (b.garis?.benar ?? 0) - (a.garis?.benar ?? 0) || baru(a, b))
  else isi.sort(baru)
  return lengkap ? isi : isi.slice(0, TOPIK_DI_BERANDA)
}

/** Putaran yang membuat topiknya lulus: yang pertama mencapai batas. */
export const putaranLulus = (t: TopikTampil) => t.putaran.find((p) => p.selesai && p.benar >= 8) ?? null

export interface KelompokSoal {
  jenis: 'putaran' | 'cek' | 'latihan'
  /** Nomor putaran; 0 untuk cek ingatan dan latihan. */
  nomor: number
  dari: string
  sampai: string
  benar: number
  /** Banyak soal penuhnya: 10, 3, atau 5. */
  penuh: number
  jawab: BarisJawab[]
}

/** Soal satu topik menurut putaran, cek ingatan, atau latihannya, terbaru dulu. Soal ulangan tidak ikut. */
export function soalPerPutaran(jawab: readonly BarisJawab[], topikDari: ReadonlyMap<string, string>, topikId: string): KelompokSoal[] {
  const hasil: KelompokSoal[] = []
  keadaanTopik(jawab, topikDari, (j, id, g, nomor) => {
    if (id !== topikId || g.jenis === 'ulasan') return
    const tanggal = tanggalWibIso(j.dijawab_pada)
    let k = hasil.at(-1)
    if (g.soal === 0 || !k) hasil.push((k = { jenis: g.jenis, nomor: g.jenis === 'putaran' ? nomor : 0, dari: tanggal, sampai: tanggal, benar: 0, penuh: { putaran: SOAL_PUTARAN, cek: SOAL_CEK, latihan: SOAL_LATIHAN_CEK }[g.jenis], jawab: [] }))
    k.sampai = tanggal
    if (j.benar) k.benar++
    k.jawab.push(j)
  })
  return hasil.reverse()
}

/** Hasil latihan pada satu tanggal; null bila tidak ada soal yang dijawab. */
export function hasilHari(jawab: readonly BarisJawab[], tanggal: string, topikDari: ReadonlyMap<string, string>, nama: ReadonlyMap<string, string>): HasilHari | null {
  const hari = jawab.filter((j) => tanggalWibIso(j.dijawab_pada) === tanggal)
  if (hari.length === 0) return null
  const topik = new Map<string, { nama: string; benar: number; soal: number }>()
  for (const j of hari) {
    const id = j.topik_id ?? topikDari.get(j.butir_id)
    if (!id) continue
    const t = topik.get(id) ?? { nama: nama.get(id) ?? id, benar: 0, soal: 0 }
    t.soal++
    if (j.benar) t.benar++
    topik.set(id, t)
  }
  return { tanda: hari.map((j) => j.benar), topik: [...topik.values()] }
}
