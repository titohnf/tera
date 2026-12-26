/**
 * Status topik SiapTKA dari jawaban latihan — fungsi MURNI. Tidak ada yang disimpan: semuanya dihitung ulang dari
 * `tka_jawaban`, jadi anak yang sudah berjalan langsung mendapat status yang benar tanpa migrasi.
 *
 * Aturan (disetujui pemilik 25 Des 2026):
 * - Satu putaran selalu 10 soal; benar 8 atau lebih = lulus latihan. Tiap putaran dihitung dari 0.
 * - Mulai 7 hari sesudah lulus, 3 soal berikutnya adalah cek ingatan; benar 2 atau lebih = sudah kuat.
 * - Cek gagal: latihan 5 soal, lalu cek sekali lagi. Gagal lagi: putaran baru. Lulus tidak pernah dicabut.
 * - Yang dihitung hanya soal baru. Soal lama ikut hanya di dalam putaran, bila terakhir dikerjakan 21 hari lalu atau lebih
 *   dan bukan soal ulangan; tidak pernah untuk cek ingatan. Soal tantangan dan try out tidak ikut sama sekali.
 * - Putaran kedua gagal dan benarnya tidak naik, atau putaran ketiga gagal: topiknya diganti dulu, lalu hitungan gagalnya
 *   mulai dari 0.
 *
 * Berbeda dengan `sudahKuat` di `pemilih.ts`, yang hanya isyarat dalam untuk memilih soal dan tidak tampil sebagai status.
 */
import { selisihTanggal, tanggalWibIso, TOPIK_BANK, type BarisJawab, type Statik } from './dasar.ts'
import type { StatusTopik, TopikTampil } from './tipe.ts'

export const SOAL_PUTARAN = 10
export const BENAR_LULUS = 8
export const HARI_CEK = 7
export const SOAL_CEK = 3
export const BENAR_CEK = 2
export const SOAL_LATIHAN_CEK = 5
/** Paling banyak putaran gagal berturut-turut sebelum topiknya diganti; dua sudah cukup bila benarnya tidak naik. */
export const MAKS_GAGAL = 3
/** Jarak hari sebelum soal lama boleh dihitung lagi. */
export const HARI_SOAL_LAMA = 21

export interface Hitungan {
  benar: number
  soal: number
}

export interface Putaran extends Hitungan {
  nomor: number
  /** Tanggal WIB soal ke-10 dijawab; null selama masih berjalan. */
  selesai: string | null
}

/**
 * Yang berakhir di sebuah topik pada satu tanggal, untuk layar hasil dan baris "Latihanmu tadi".
 * - `gagal`: putaran belum lulus dan topiknya dilanjutkan. `sebelumnya`: benar di putaran sebelumnya; null bila ini putaran
 *   pertama, atau yang pertama sesudah topiknya istirahat.
 * - `ganti`: putaran belum lulus dan topiknya diistirahatkan.
 * - `lupa`: cek ingatan belum berhasil, yang pertama atau kedua (`ke`). `latihan`: 5 soal sesudahnya selesai.
 */
export type Peristiwa =
  | { jenis: 'lulus' | 'ganti'; tanggal: string; nomor: number; benar: number }
  | { jenis: 'gagal'; tanggal: string; nomor: number; benar: number; sebelumnya: number | null }
  | { jenis: 'kuat' | 'latihan'; tanggal: string; tanda: boolean[] }
  | { jenis: 'lupa'; tanggal: string; ke: number; tanda: boolean[] }

export interface KeadaanTopik {
  /** `tunggu`: sudah lulus, menunggu atau sedang dicek ingatannya. */
  fase: 'putaran' | 'tunggu' | 'latihan' | 'kuat'
  putaran: Putaran[]
  cek: Hitungan
  latihan: Hitungan
  /** Cek yang gagal sejak putaran terakhir yang lulus. */
  gagalCek: number
  lulusPada: string | null
  kuatPada: string | null
  /** Tanggal putaran terakhir yang lulus: patokan 7 hari sebelum cek. */
  dasarCek: string | null
  /** Putaran gagal berturut-turut sejak topiknya terakhir diganti. */
  gagalBeruntun: number
  /** Terakhir kali topiknya diganti karena belum membaik, dan sudah berapa kali. */
  digantiPada: string | null
  kaliDiganti: number
  /** Hasil tiap soal di cek ingatan atau latihan 5 soal yang sedang berjalan, urut. */
  tanda: boolean[]
  peristiwa: Peristiwa[]
  /** Banyak soal baru yang dijawab, berapa di antaranya yang masuk putaran, cek, atau latihan, dan tanggal yang terakhir. */
  dijawab: number
  dihitung: number
  terakhir: string | null
}

export const topikBaru = (): KeadaanTopik => ({
  fase: 'putaran', putaran: [], cek: { benar: 0, soal: 0 }, latihan: { benar: 0, soal: 0 }, gagalCek: 0, lulusPada: null, kuatPada: null, dasarCek: null, gagalBeruntun: 0, digantiPada: null, kaliDiganti: 0, tanda: [], peristiwa: [], dijawab: 0, dihitung: 0, terakhir: null,
})

/** Soal berikutnya di topik ini dihitung sebagai apa, dan sudah berapa soal di dalamnya. `ulasan`: tidak dihitung. */
export function giliran(t: KeadaanTopik, tanggal: string): { jenis: 'putaran' | 'cek' | 'latihan' | 'ulasan'; soal: number } {
  if (t.fase === 'putaran') {
    const p = t.putaran.at(-1)
    return { jenis: 'putaran', soal: p && !p.selesai ? p.soal : 0 }
  }
  if (t.fase === 'latihan') return { jenis: 'latihan', soal: t.latihan.soal }
  if (t.fase === 'tunggu' && t.dasarCek && selisihTanggal(t.dasarCek, tanggal) >= HARI_CEK) return { jenis: 'cek', soal: t.cek.soal }
  return { jenis: 'ulasan', soal: 0 }
}

/** Mencatat satu jawaban baru (mengubah `t`). */
export function catatJawaban(t: KeadaanTopik, benar: boolean, tanggal: string): void {
  const { jenis } = giliran(t, tanggal)
  t.dijawab++
  t.terakhir = tanggal
  if (jenis !== 'ulasan') t.dihitung++
  if (jenis === 'putaran') {
    let p = t.putaran.at(-1)
    if (!p || p.selesai) t.putaran.push((p = { nomor: t.putaran.length + 1, benar: 0, soal: 0, selesai: null }))
    p.soal++
    if (benar) p.benar++
    if (p.soal < SOAL_PUTARAN) return
    p.selesai = tanggal
    if (p.benar >= BENAR_LULUS) {
      t.lulusPada ??= tanggal
      t.dasarCek = tanggal
      t.fase = 'tunggu'
      t.gagalCek = 0
      t.gagalBeruntun = 0
      t.peristiwa.push({ jenis: 'lulus', tanggal, nomor: p.nomor, benar: p.benar })
    } else {
      t.gagalBeruntun++
      const sebelumnya = t.putaran.at(-2)?.benar ?? 0
      if (t.gagalBeruntun >= MAKS_GAGAL || (t.gagalBeruntun === MAKS_GAGAL - 1 && p.benar <= sebelumnya)) {
        t.digantiPada = tanggal
        t.kaliDiganti++
        t.gagalBeruntun = 0
        t.peristiwa.push({ jenis: 'ganti', tanggal, nomor: p.nomor, benar: p.benar })
      } else {
        t.peristiwa.push({ jenis: 'gagal', tanggal, nomor: p.nomor, benar: p.benar, sebelumnya: t.gagalBeruntun > 1 ? sebelumnya : null })
      }
    }
  } else if (jenis === 'latihan') {
    t.latihan.soal++
    t.tanda.push(benar)
    if (benar) t.latihan.benar++
    if (t.latihan.soal < SOAL_LATIHAN_CEK) return
    t.latihan = { benar: 0, soal: 0 }
    t.fase = 'tunggu'
    t.peristiwa.push({ jenis: 'latihan', tanggal, tanda: t.tanda })
    t.tanda = []
  } else if (jenis === 'cek') {
    t.cek.soal++
    t.tanda.push(benar)
    if (benar) t.cek.benar++
    if (t.cek.soal < SOAL_CEK) return
    if (t.cek.benar >= BENAR_CEK) {
      t.kuatPada = tanggal
      t.fase = 'kuat'
      t.peristiwa.push({ jenis: 'kuat', tanggal, tanda: t.tanda })
      t.tanda = []
      return
    }
    t.cek = { benar: 0, soal: 0 }
    t.gagalCek++
    t.peristiwa.push({ jenis: 'lupa', tanggal, ke: t.gagalCek, tanda: t.tanda })
    t.tanda = []
    t.fase = t.gagalCek === 1 ? 'latihan' : 'putaran'
  }
}

export function statusTopik(t: KeadaanTopik | undefined): StatusTopik {
  if (!t || t.dijawab === 0) return 'belum'
  return t.kuatPada ? 'kuat' : t.lulusPada ? 'lulus' : 'sedang'
}

/**
 * Keadaan tiap topik yang pernah dilatih. `jawab` kronologis. Soal yang sudah ditarik dari bank tetap dihitung (lewat
 * `topik_id` di barisnya): kalau dibuang, batas putaran yang sudah lewat bergeser dan status anak bisa berubah sendiri.
 */
export function keadaanTopik(
  jawab: readonly BarisJawab[],
  topikDari: ReadonlyMap<string, string>,
  /** Dipanggil untuk tiap jawaban baru sebelum dicatat: masuk hitungan apa, dan bila putaran, nomor berapa. */
  amati?: (j: BarisJawab, topikId: string, g: ReturnType<typeof giliran>, nomor: number) => void,
): Map<string, KeadaanTopik> {
  const per = new Map<string, KeadaanTopik>()
  const terakhir = new Map<string, string>()
  for (const j of jawab) {
    const tanggal = tanggalWibIso(j.dijawab_pada)
    const lalu = terakhir.get(j.butir_id)
    terakhir.set(j.butir_id, tanggal)
    const id = j.topik_id ?? topikDari.get(j.butir_id)
    if (!id || j.bagian === 'tantangan') continue
    let t = per.get(id)
    if (!t) per.set(id, (t = topikBaru()))
    // Soal lama hanya boleh melanjutkan putaran. Cek ingatan harus soal baru, dan soal berlabel ulangan tidak pernah dihitung.
    if (lalu && (selisihTanggal(lalu, tanggal) < HARI_SOAL_LAMA || j.bagian === 'ulang' || giliran(t, tanggal).jenis !== 'putaran')) continue
    if (amati) {
      const g = giliran(t, tanggal)
      amati(j, id, g, t.putaran.length + (g.soal === 0 ? 1 : 0))
    }
    catatJawaban(t, j.benar, tanggal)
  }
  return per
}

/** Berapa hari admin melihat bahwa sebuah topik diganti. */
export const HARI_KABAR_ADMIN = 14

/** Topik yang diganti karena belum membaik dalam dua minggu terakhir dan belum lulus sejak itu, terbaru dulu: anaknya perlu dibantu. */
export function perluDibantu(topik: readonly TopikTampil[], hariIni: string): { nama: string; pada: string }[] {
  return topik
    .flatMap((t) => (t.status === 'sedang' && t.digantiPada && selisihTanggal(t.digantiPada, hariIni) < HARI_KABAR_ADMIN ? [{ nama: t.nama, pada: t.digantiPada }] : []))
    .sort((a, b) => (a.pada > b.pada ? -1 : a.pada < b.pada ? 1 : 0))
}

/** Isi garis kemajuan: yang sedang berjalan, atau putaran terakhir bila tidak ada yang berjalan. */
function garis(t: KeadaanTopik, hariIni: string): TopikTampil['garis'] {
  const g = giliran(t, hariIni)
  if (g.jenis === 'cek') return { jenis: 'cek', ...t.cek, dari: SOAL_CEK, tanda: t.tanda }
  if (g.jenis === 'latihan') return { jenis: 'latihan', ...t.latihan, dari: SOAL_LATIHAN_CEK, tanda: t.tanda }
  const p = t.putaran.at(-1)
  return p ? { jenis: 'putaran', benar: p.benar, soal: p.soal, dari: SOAL_PUTARAN, tanda: [] } : null
}

/** Semua topik dengan status dan garis kemajuannya, untuk Beranda, Detail Progres, akhir sesi, dan halaman orang tua. */
export function susunTopik(b: { jawab: readonly BarisJawab[]; statik: Pick<Statik, 'topikDari' | 'nama'>; hariIni: string }): TopikTampil[] {
  const { topikDari, nama } = b.statik
  const per = keadaanTopik(b.jawab, topikDari)
  const lama = keadaanTopik(b.jawab.filter((j) => tanggalWibIso(j.dijawab_pada) < b.hariIni), topikDari)
  return TOPIK_BANK.map((topikId) => {
    const t = per.get(topikId)
    return {
      topikId,
      nama: nama.get(topikId) ?? topikId,
      status: statusTopik(t),
      garis: t ? garis(t, b.hariIni) : null,
      putaran: t?.putaran ?? [],
      terakhir: t?.terakhir ?? null,
      tambahHariIni: (t?.dihitung ?? 0) - (lama.get(topikId)?.dihitung ?? 0),
      hasilHariIni: t?.peristiwa.findLast((p) => p.tanggal === b.hariIni) ?? null,
      lulusHariIni: t?.lulusPada === b.hariIni,
      kuatHariIni: t?.kuatPada === b.hariIni,
      digantiPada: t?.digantiPada ?? null,
      kaliDiganti: t?.kaliDiganti ?? 0,
    }
  })
}
