/**
 * Merapikan isi sesi supaya cocok dengan putaran — fungsi MURNI. `pilihSesi` tetap menentukan topik dan banyaknya soal;
 * di sini tiap soal ditukar, bila perlu, dengan soal baru yang tingkatnya sesuai tempatnya di putaran:
 * - putaran: 5 mudah (Bloom 1–2), 4 sedang (3–4), lalu 1 sulit bila dasarnya sudah siap. Tanpa ini anak bisa lulus
 *   dengan sebagian besar soal mudah. Soal sedang yang habis TIDAK diganti soal sulit: putarannya ditunda dan tempatnya
 *   diisi topik lain.
 * - cek ingatan: soal sedang, bukan benar/salah, sekurang-kurangnya satu berformat TKA. Enam soal disisihkan untuk dua cek.
 * - sesudah lulus: soal pilihan `pilihSesi` dipertahankan (tingkatnya memang naik), asal bukan soal cek yang disisihkan.
 *
 * Pada hari biasa paling banyak MAKS_TERBUKA putaran berjalan bersamaan (simulasi 25 Des 2026: topik lulus di hari ke-14
 * naik dari ±2,4 ke ±3,6 untuk anak sedang). Tidak berlaku di jalur dasar, karena di sana hasil akhirnya justru turun.
 *
 * Dua aturan sejak 26 Des 2026:
 * - Satu topik per sesi didahulukan bila cek ingatannya sudah jatuh tempo (atau latihan sesudah cek gagal belum selesai),
 *   supaya janji "minggu depan kita cek ingatanmu" ditepati.
 * - Topik yang putaran atau ceknya berakhir di sesi ini tidak muncul lagi di sesi yang sama: hasilnya belum diketahui saat
 *   sesi disusun, dan anak perlu melihat contoh cara (atau topiknya istirahat) sebelum putaran berikutnya.
 */
import { selisihTanggal, tanggalWibIso, type BarisJawab } from './dasar.ts'
import { BATAS_SULIT_PER_HARI, batasBloom, dasarSiap, kocokBenih, MULAI_TKA, type Butir } from './pemilih.ts'
import { giliran, HARI_SOAL_LAMA, SOAL_CEK, SOAL_LATIHAN_CEK, SOAL_PUTARAN, topikBaru, type KeadaanTopik } from './putaran.ts'

export const MAKS_TERBUKA = 5
/** Topik yang diganti karena belum membaik beristirahat sekian hari sebelum putaran berikutnya. */
export const JEDA_GANTI_HARI = 7
/** Paling banyak soal dari satu topik ketika soal topik lain dialihkan ke sana. */
const MAKS_PER_TOPIK = 4
const MUDAH_PER_PUTARAN = 5

const mudah = (b: Butir) => b.bloom <= 2
const sedang = (b: Butir) => b.bloom === 3 || b.bloom === 4
const sulit = (b: Butir) => b.bloom >= 5
const pantasCek = (b: Butir) => sedang(b) && !b.benarSalah

export interface MasukanIsi {
  pilihan: readonly Butir[]
  bank: readonly Butir[]
  /** Soal yang tidak boleh dihitung lagi: sudah dilihat, kecuali yang ada di `soalLama`. */
  sudahDilihat: ReadonlySet<string>
  /** Soal lama yang boleh dihitung lagi (`soalLamaBoleh`); dipakai hanya bila tidak ada soal baru yang cocok. */
  soalLama: ReadonlySet<string>
  topik: ReadonlyMap<string, KeadaanTopik>
  riwayat: ReadonlyMap<string, readonly boolean[]>
  hariIni: string
  /** Bagian program yang sudah lewat, 0–1. */
  progres: number
  /** Hari biasa di luar jalur dasar: selesaikan dulu putaran yang sudah berjalan. */
  batasiTerbuka: boolean
  benih: number
}

/** Enam soal cek (dua di antaranya berformat TKA) yang belum dilihat dan tidak dipakai untuk putaran. */
function sisihkan(bebas: readonly Butir[], t: KeadaanTopik): Set<string> {
  if (t.kuatPada) return new Set()
  const n = t.fase === 'putaran' ? 2 : Math.max(0, 2 - t.gagalCek)
  const cocok = bebas.filter(pantasCek).sort((a, b) => (a.id < b.id ? -1 : 1))
  const tka = cocok.filter((b) => b.tka).slice(0, n)
  return new Set([...tka, ...cocok.filter((b) => !tka.includes(b))].slice(0, n * SOAL_CEK).map((b) => b.id))
}

/**
 * Soal lama yang boleh masuk putaran lagi: terakhir dikerjakan 21 hari lalu atau lebih, topiknya sedang dalam putaran,
 * dan soal baru setingkatnya (mudah atau sedang, di luar soal cek) sudah habis. Tanpa syarat terakhir itu soal lama terlalu
 * sering muncul dan anak sedang justru lulus lebih sedikit topik (simulasi 25 Des 2026: 18,0 menjadi 16,2).
 */
export function soalLamaBoleh(m: { bank: readonly Butir[]; jawab: readonly BarisJawab[]; sudahDilihat: ReadonlySet<string>; topik: ReadonlyMap<string, KeadaanTopik>; hariIni: string }): Set<string> {
  const terakhir = new Map(m.jawab.map((j) => [j.butir_id, j.dijawab_pada]))
  const boleh = new Set<string>()
  for (const [id, t] of m.topik) {
    if (t.fase !== 'putaran') continue
    const isi = m.bank.filter((b) => b.topikId === id && b.peruntukan !== 'ujian')
    const baru = isi.filter((b) => !m.sudahDilihat.has(b.id))
    const cadangan = sisihkan(baru, t)
    for (const tingkat of [mudah, sedang]) {
      if (baru.some((b) => tingkat(b) && !cadangan.has(b.id))) continue
      for (const b of isi) {
        const pada = terakhir.get(b.id)
        if (tingkat(b) && pada && selisihTanggal(tanggalWibIso(pada), m.hariIni) >= HARI_SOAL_LAMA) boleh.add(b.id)
      }
    }
  }
  return boleh
}

export function rapikanIsi(m: MasukanIsi): { butir: Butir[]; asal: number[]; catatan: string[] } {
  const acakan = kocokBenih(m.bank, m.benih)
  const perTopik = new Map<string, Butir[]>()
  for (const b of acakan) {
    if (b.peruntukan === 'ujian' || m.sudahDilihat.has(b.id)) continue
    const l = perTopik.get(b.topikId)
    if (l) l.push(b)
    else perTopik.set(b.topikId, [b])
  }
  const keadaan = (id: string) => m.topik.get(id) ?? topikBaru()
  const tempat = new Map<string, ReturnType<typeof giliran>>()
  const tempatDi = (id: string) => tempat.get(id) ?? giliran(keadaan(id), m.hariIni)
  const cadangan = new Map<string, Set<string>>()
  const cadanganDi = (id: string) => {
    let c = cadangan.get(id)
    if (!c) cadangan.set(id, (c = sisihkan(perTopik.get(id) ?? [], keadaan(id))))
    return c
  }
  const dipakai = new Set<string>()
  const hasil: Butir[] = []
  /** Nomor urut soal pilihan yang digantikan tiap hasil. */
  const asal: number[] = []
  const catatan: string[] = []
  const bebas = (id: string) => (perTopik.get(id) ?? []).filter((b) => !dipakai.has(b.id))
  const terbuka = (id: string) => {
    const g = tempatDi(id)
    return g.jenis === 'putaran' && g.soal > 0
  }
  const semuaTopik = [...new Set([...perTopik.keys(), ...m.topik.keys()])]
  const istirahat = (id: string) => {
    const t = m.topik.get(id)
    return !!t?.digantiPada && selisihTanggal(t.digantiPada, m.hariIni) < JEDA_GANTI_HARI
  }
  /** Tidak ada lagi soal yang tingkatnya cocok untuk melanjutkan putaran topik ini. */
  const kehabisan = (id: string) => {
    const tingkat = tempatDi(id).soal < MUDAH_PER_PUTARAN ? mudah : sedang
    return !bebas(id).some(tingkat)
  }

  /** Topik yang putaran, latihan, atau ceknya berakhir di sesi ini. */
  const tutup = new Set<string>()
  const bolehDibuka = [...new Set([...m.pilihan.map((b) => b.topikId), ...m.topik.keys()])]

  /**
   * Topik pengganti bila putaran `id` kehabisan soal, berakhir di sesi ini, sedang diistirahatkan, atau akan dibuka padahal
   * sudah cukup banyak yang berjalan. Null: tidak ada, isi dengan ulangan.
   */
  const alihkan = (id: string): string | null => {
    const g = tempatDi(id)
    const berakhir = tutup.has(id)
    if (g.jenis !== 'putaran' && !berakhir) return id
    const jalan = semuaTopik.filter((t) => t !== id && !tutup.has(t) && terbuka(t) && !kehabisan(t))
    const penuh = m.batasiTerbuka && jalan.length >= MAKS_TERBUKA
    const rehat = g.soal === 0 && istirahat(id)
    if (!berakhir && !kehabisan(id) && !rehat && !(g.soal === 0 && penuh)) return id
    const muat = (t: string) => bebas(t).length > 0 && hasil.filter((b) => b.topikId === t).length < MAKS_PER_TOPIK
    const [ganti] = jalan.filter(muat).sort((a, b) => tempatDi(b).soal - tempatDi(a).soal || (a < b ? -1 : 1))
    if (ganti) return ganti
    if (!berakhir && !rehat) return id
    // Tidak ada putaran lain yang berjalan: buka topik lain yang memang sudah boleh dilatih, atau ulangan saja.
    return bolehDibuka.find((t) => t !== id && !tutup.has(t) && tempatDi(t).jenis === 'putaran' && !istirahat(t) && !kehabisan(t) && muat(t)) ?? null
  }

  /** Tidak ada soal yang cocok: soal topik yang sudah lulus, atau soal lama (hanya ulangan, tidak dihitung ke putaran). */
  const ulangan = (id: string | null, asli: Butir): Butir => {
    for (const t of semuaTopik) {
      const b = tempatDi(t).jenis === 'ulasan' ? bebas(t).find((x) => !cadanganDi(t).has(x.id)) : undefined
      if (b) return b
    }
    const lama = acakan.filter((b) => m.sudahDilihat.has(b.id) && !dipakai.has(b.id))
    return lama.find((b) => b.topikId === id) ?? lama[0] ?? asli
  }

  const pilih = (id: string, asli: Butir): Butir => {
    const semua = bebas(id)
    const simpan = cadanganDi(id)
    const umum = semua.filter((b) => !simpan.has(b.id))
    const g = tempatDi(id)
    if (g.jenis === 'ulasan' && umum.some((b) => b.id === asli.id)) return asli
    const siapTka = m.progres >= MULAI_TKA && dasarSiap(m.riwayat.get(id), undefined, undefined)
    const jumlahSulit = hasil.filter(sulit).length
    // Urutan saringan: yang pertama menghasilkan soal dipakai.
    const wajar = (b: Butir) => sedang(b) && b.bloom <= batasBloom(m.progres)
    const urut: ((b: Butir) => boolean)[] = []
    if (g.jenis === 'cek') urut.push((b) => pantasCek(b) && !!b.tka === (g.soal === 0), pantasCek, sedang, mudah)
    else if (g.jenis !== 'putaran' || g.soal < MUDAH_PER_PUTARAN) urut.push(mudah, (b) => sedang(b) && !b.tka, sedang)
    else {
      if (siapTka && g.soal === SOAL_PUTARAN - 1 && jumlahSulit < BATAS_SULIT_PER_HARI) urut.push((b) => sulit(b) && !!b.tka, sulit)
      // Satu soal sedang berformat TKA per putaran begitu dasarnya siap; sebelum itu didahulukan yang biasa.
      if (siapTka && g.soal === SOAL_PUTARAN - 2) urut.push((b) => sedang(b) && !!b.tka)
      urut.push((b) => wajar(b) && !b.tka, wajar, sedang)
    }
    const baru = (l: Butir[]) => l.filter((b) => !m.soalLama.has(b.id))
    for (const kumpulan of g.jenis === 'cek' ? [baru(semua), semua] : [baru(umum), umum, semua])
      for (const cocok of urut) {
        const calon = kumpulan.filter(cocok)
        if (calon.length > 0) return calon.find((b) => b.id === asli.id) ?? calon[0]
      }
    return ulangan(id, asli)
  }

  /** Sesudah satu soal: tempat berikutnya. Hasilnya belum diketahui, jadi sesudah putaran atau cek berakhir disiapkan soal mudah. */
  const maju = (id: string) => {
    const g = tempatDi(id)
    const soal = g.soal + 1
    if (soal >= { putaran: SOAL_PUTARAN, latihan: SOAL_LATIHAN_CEK, cek: SOAL_CEK, ulasan: Infinity }[g.jenis]) tutup.add(id)
    if (g.jenis === 'putaran') tempat.set(id, { jenis: 'putaran', soal: soal % SOAL_PUTARAN })
    else if (g.jenis === 'latihan') tempat.set(id, soal < SOAL_LATIHAN_CEK ? { jenis: 'latihan', soal } : { jenis: 'cek', soal: 0 })
    else if (g.jenis === 'cek') tempat.set(id, soal < SOAL_CEK ? { jenis: 'cek', soal } : { jenis: 'latihan', soal: 0 })
  }

  // Cek ingatan yang jatuh tempo, sesudah satu soal pembuka. Yang sudah setengah jalan dulu, lalu yang paling lama menunggu.
  const [cekDulu] = [...m.topik]
    .map(([id, t]) => ({ id, g: tempatDi(id), sejak: t.dasarCek ?? '' }))
    .filter(({ id, g }) => (g.jenis === 'latihan' || g.jenis === 'cek') && bebas(id).some((b) => !sulit(b)))
    .sort((a, b) => Number(b.g.jenis === 'latihan' || b.g.soal > 0) - Number(a.g.jenis === 'latihan' || a.g.soal > 0) || (a.sejak < b.sejak ? -1 : a.sejak > b.sejak ? 1 : a.id < b.id ? -1 : 1))
  const jatahCek = cekDulu ? (cekDulu.g.jenis === 'cek' ? SOAL_CEK : SOAL_LATIHAN_CEK) - cekDulu.g.soal : 0
  if (cekDulu) catatan.push(`${cekDulu.id}: ${cekDulu.g.jenis === 'cek' ? 'cek ingatan' : 'latihan sesudah cek'} didahulukan`)

  m.pilihan.forEach((asli, nomor) => {
    const awal = nomor >= 1 && nomor <= jatahCek ? cekDulu.id : asli.topikId
    const id = alihkan(awal)
    const b = id === null ? ulangan(id, asli) : pilih(id, asli)
    if (dipakai.has(b.id)) return // satu soal tidak boleh muncul dua kali dalam satu sesi
    if (id !== awal) catatan.push(`${awal} ditunda, ${id ? `melanjutkan putaran ${id}` : 'diisi ulangan'}`)
    dipakai.add(b.id)
    hasil.push(b)
    asal.push(nomor)
    if (id !== null && b.topikId === id && !m.sudahDilihat.has(b.id)) maju(id)
  })
  return { butir: hasil, asal, catatan }
}
