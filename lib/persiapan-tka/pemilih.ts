/**
 * Pemilih butir sesi harian Persiapan TKA — fungsi MURNI.
 *
 * Tanpa database, tanpa waktu sistem, tanpa acak liar: semua masukan datang dari pemanggil, dan
 * keacakan memakai `benih` supaya satu rencana dan satu hari selalu menghasilkan sesi yang sama
 * (aman dikirim dua kali, mudah diuji, mudah dijelaskan: tiap pilihan membawa `alasan`).
 *
 * Aturan (docs/rancangan-persiapan-tka.md):
 * - hari ke-7, 14, 21, … = istirahat; hari ke-6, 13, 20, … = campuran semua topik;
 * - pemanasan 3 butir (sedikit lebih ringan dari inti) dari topik yang sudah dikerjakan ≥ 3 hari lalu (belum ada riwayat →
 *   topik terlemah), dimulai dari yang paling mudah supaya anak mulai dengan benar;
 * - inti 2–3 butir dari dua topik terlemah; topik dengan data kurang dari AMBANG_BUTIR tidak dianggap
 *   lemah (skor try out 3–5 butir per topik berisik);
 * - satu butir ulang dari topik yang jatuh tempo (butir "probe");
 * - TIDAK PERNAH memilih butir yang sudah dilihat anak, dan hanya butir 'latihan' atau 'probe':
 *   butir 'ujian' disimpan untuk ujian topik.
 * - bila jawaban 5 butir pemanasan benar semua, pemanggil dapat menambah satu butir tantangan lewat
 *   `pilihTantangan`.
 */

export const AMBANG_BUTIR = 3
export const JEDA_PEMANASAN_HARI = 3
export const JUMLAH_PEMANASAN = 3
export const UKURAN_SESI = 8

export type Peruntukan = 'latihan' | 'ujian' | 'probe'

export interface Butir {
  id: string
  topikId: string
  peruntukan: Peruntukan
  /** Tingkat Bloom 1–6; makin tinggi makin sulit. */
  bloom: number
  /** Isian singkat (`short_answer`/`fill_blank`) cocok untuk pemanasan. */
  isian: boolean
  /** Berformat TKA: soal cerita panjang, pilih banyak, atau kisi pernyataan (bukan keterampilan dasar). */
  tka?: boolean
}

export interface SkorTopik {
  topikId: string
  /** Rata-rata benar 0–1 dari try out. */
  skor: number
  /** Berapa butir di balik skor itu. */
  jumlahButir: number
}

export interface MasukanPemilih {
  /** Hari ke-N sesi yang SELESAI + 1 (bukan tanggal kalender). */
  hariKe: number
  skorTopik: readonly SkorTopik[]
  butir: readonly Butir[]
  /** Butir yang pernah dikerjakan anak: try out, Misi, sesi sebelumnya. */
  sudahDilihat: ReadonlySet<string>
  /** Hari ke berapa sebuah topik terakhir muncul di sesi harian. */
  terakhirDikerjakan: ReadonlyMap<string, number>
  /** Topik yang waktunya diulang (retest jatuh tempo). */
  jatuhTempo: readonly string[]
  benih: number
  /** Topik yang sudah kuat dari latihan (beberapa jawaban terakhir benar semua): naik tingkat lebih cepat. */
  topikKuat?: ReadonlySet<string>
  /** Bagian program yang sudah lewat, 0–1 (dari tanggal). Bila kosong dipakai hariKe / 95. */
  progres?: number
  /** Jawaban anak per topik di sesi harian, urut waktu (true = benar). Dipakai aturan "dasar dulu" sebelum soal TKA. */
  riwayat?: ReadonlyMap<string, readonly boolean[]>
  /** Hari yang tersisa sampai TKA; dipakai membagi jatah soal berformat TKA yang terbatas. */
  hariSisa?: number
}

/** Skor try out sekurang-kurangnya ini (dengan data cukup) dianggap sudah kuat sejak awal. */
export const AMBANG_KUAT_AWAL = 0.75

/**
 * Tanjakan tingkat kesulitan (keputusan 23 Des 2026): sesi tidak sama sepanjang program. Soal dipilih menurut KUANTIL
 * tingkat kesukarannya (urut Bloom naik) dalam butir yang masih tersedia: awal program di sekitar tengah, makin dekat
 * TKA makin ke soal tersulit. Memakai kuantil, bukan angka Bloom tetap, supaya soal sulit yang jumlahnya terbatas
 * tidak habis di awal dan akhir program tidak tinggal sisa yang mudah. Pemanasan sedikit lebih ringan daripada inti.
 * Topik yang sudah kuat naik lebih cepat.
 */
export function kuantilSasaran(progres: number, kuat: boolean, pemanasan: boolean): number {
  const p = Math.min(1, Math.max(0, progres))
  const dasar = pemanasan ? 0.2 + 0.5 * p : 0.75 + 0.25 * p
  return Math.min(1, dasar + (kuat ? 0.15 : 0))
}

/**
 * Batas atas tingkat soal menurut bagian program (keputusan 23 Des 2026, setelah uji hari 1 terasa berat): dua minggu
 * pertama paling tinggi Bloom 3, dua minggu berikutnya Bloom 4, sesudahnya semua tingkat. Bank soal tidak punya
 * banyak butir menengah, jadi tanpa batas ini sesi awal sudah berisi banyak soal Bloom 5.
 */
export function batasBloom(progres: number): number {
  const p = Math.min(1, Math.max(0, progres))
  if (p < 0.15) return 3
  if (p < 0.3) return 4
  return 6
}
/**
 * Aturan "dasar dulu" (permintaan pemilik 23 Des 2026): soal berformat TKA dan soal sulit (Bloom 5–6) di sebuah topik
 * hanya diberikan setelah dasar topik itu terbukti: dari tiga jawaban terakhir di topik itu sekurang-kurangnya dua
 * benar (butuh minimal tiga jawaban), atau skor try out topik itu sudah kuat sejak awal. Soal dasar yang mendahuluinya
 * dipilih dari topik yang sama, sehingga latihan mudah memang menjadi tangga ke soal TKA, bukan latihan acak.
 */
export function dasarSiap(riwayat: readonly boolean[] | undefined, skorTryout: number | undefined, jumlahButir: number | undefined): boolean {
  if (skorTryout !== undefined && (jumlahButir ?? 0) >= AMBANG_BUTIR && skorTryout >= AMBANG_KUAT_AWAL) return true
  const r = riwayat ?? []
  return r.length >= 3 && r.slice(-3).filter(Boolean).length >= 2
}
/** Paling banyak soal Bloom 5–6 dalam satu sesi, termasuk soal berformat TKA. */
export const BATAS_SULIT_PER_HARI = 2
/** Soal berformat TKA (yang rata-rata Bloom 5) baru muncul sesudah bagian program ini. */
export const MULAI_TKA = 0.15

/** Ambil n butir di sekitar kuantil q dari daftar yang diurutkan menurut tingkat (naik); meluas ke dua arah. */
export function pilihKuantil<T extends { bloom: number; id: string }>(daftar: readonly T[], q: number, n: number): T[] {
  const urut = [...daftar].sort((a, b) => a.bloom - b.bloom || a.id.localeCompare(b.id))
  if (urut.length === 0 || n <= 0) return []
  const pusat = Math.round(q * (urut.length - 1))
  const hasil: T[] = []
  for (let jarak = 0; hasil.length < Math.min(n, urut.length) && jarak < urut.length; jarak++) {
    for (const i of jarak === 0 ? [pusat] : [pusat + jarak, pusat - jarak]) {
      if (i >= 0 && i < urut.length && hasil.length < n) hasil.push(urut[i])
    }
  }
  return hasil
}

/** Jatah soal berformat TKA hari ini: naik tiap minggu (1..5) tetapi tidak melebihi sebaran persediaan sampai TKA. */
export function jatahTka(hariKe: number, tersisa: number, hariSisa: number): number {
  const minggu = Math.max(0, Math.floor((hariKe - 1) / 7))
  const tanjakanMinggu = Math.min(5, Math.round(UKURAN_SESI * Math.min(0.6, 0.12 + 0.125 * minggu)))
  const hariAktif = Math.max(1, Math.round((hariSisa * 6) / 7) - 7)
  return Math.min(tanjakanMinggu, Math.ceil(tersisa / hariAktif), tersisa)
}

export type JenisHari = 'biasa' | 'campuran' | 'istirahat'

export interface Sesi {
  jenis: JenisHari
  pemanasan: Butir[]
  inti: Butir[]
  ulang: Butir[]
  /** Sesi cek kemajuan (tiap dua minggu): soal baru dari topik terlemah awal, untuk dibandingkan dengan try out. */
  cek?: boolean
  /** Penjelasan singkat tiap pilihan, untuk log dan untuk memeriksa aturan. */
  alasan: string[]
}

/** Hari cek kemajuan: hari campuran, tiap dua minggu (13, 27, 41, …). */
export const adalahHariCek = (hariKe: number) => hariKe % 14 === 13
export const BUTIR_CEK_PER_TOPIK = 3
export const TOPIK_CEK = 3

export function jenisHari(hariKe: number): JenisHari {
  if (hariKe % 7 === 0) return 'istirahat'
  if (hariKe % 7 === 6) return 'campuran'
  return 'biasa'
}

/** Acak deterministik kecil (mulberry32). */
function acak(benih: number): () => number {
  let a = benih >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function kocok<T>(isi: readonly T[], rnd: () => number): T[] {
  const a = [...isi]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Topik terlemah dulu; topik berdata kurang diletakkan sesudah yang berdata cukup. */
export function urutanTerlemah(skor: readonly SkorTopik[]): string[] {
  const cukup = skor.filter((s) => s.jumlahButir >= AMBANG_BUTIR).sort((a, b) => a.skor - b.skor || a.topikId.localeCompare(b.topikId))
  const kurang = skor.filter((s) => s.jumlahButir < AMBANG_BUTIR).sort((a, b) => a.topikId.localeCompare(b.topikId))
  return [...cukup, ...kurang].map((s) => s.topikId)
}

export function pilihSesi(m: MasukanPemilih): Sesi {
  const jenis = jenisHari(m.hariKe)
  const sesi: Sesi = { jenis, pemanasan: [], inti: [], ulang: [], alasan: [] }
  if (jenis === 'istirahat') {
    sesi.alasan.push(`hari ke-${m.hariKe}: hari istirahat, tanpa soal`)
    return sesi
  }

  const rnd = acak(m.benih * 7919 + m.hariKe)
  const dipakai = new Set<string>()
  const tersedia = m.butir.filter((b) => b.peruntukan !== 'ujian' && !m.sudahDilihat.has(b.id))
  const ambil = (kandidat: readonly Butir[], n: number): Butir[] => {
    const hasil: Butir[] = []
    for (const b of kandidat) {
      if (hasil.length >= n) break
      if (dipakai.has(b.id)) continue
      dipakai.add(b.id)
      hasil.push(b)
    }
    return hasil
  }
  const dariTopik = (topik: string, saring: (b: Butir) => boolean) => tersedia.filter((b) => b.topikId === topik && saring(b))

  const terlemah = urutanTerlemah(m.skorTopik)

  if (jenis === 'campuran' && adalahHariCek(m.hariKe)) {
    const tersediaCek = m.butir.filter((b) => b.peruntukan === 'latihan' && !m.sudahDilihat.has(b.id))
    const topikCek = urutanTerlemah(m.skorTopik).slice(0, TOPIK_CEK)
    const hasil: Butir[] = []
    for (const t of topikCek) {
      // Tingkat sedang dulu (Bloom 3 ± ): mengukur penguasaan, bukan ketangkasan dasar atau soal terberat.
      const ambilT = tersediaCek.filter((b) => b.topikId === t).sort((a, b) => Math.abs(a.bloom - 3) - Math.abs(b.bloom - 3)).slice(0, BUTIR_CEK_PER_TOPIK)
      hasil.push(...ambilT)
    }
    if (hasil.length > 0) {
      sesi.cek = true
      sesi.inti = hasil
      sesi.alasan.push(`hari ke-${m.hariKe}: cek kemajuan, ${hasil.length} butir baru dari ${topikCek.join(', ')}`)
      return sesi
    }
  }

  if (jenis === 'campuran') {
    const batasCampur = batasBloom(m.progres ?? Math.min(1, (m.hariKe - 1) / 95))
    const layakCampur = tersedia.filter((b) => b.peruntukan === 'latihan' && b.bloom <= batasCampur)
    // Soal sulit (Bloom 5–6) paling banyak BATAS_SULIT_PER_HARI; sisanya dari tingkat di bawahnya.
    const sulitCampur = kocok(layakCampur.filter((b) => b.bloom >= 5), rnd).slice(0, BATAS_SULIT_PER_HARI)
    const semua = kocok(layakCampur.filter((b) => b.bloom < 5), rnd)
    // Selang-seling antartopik supaya benar-benar campuran.
    const perTopik = new Map<string, Butir[]>()
    for (const b of semua) perTopik.set(b.topikId, [...(perTopik.get(b.topikId) ?? []), b])
    const antrean = kocok([...perTopik.keys()], rnd)
    const hasil: Butir[] = []
    for (let putaran = 0; hasil.length < 8 - sulitCampur.length; putaran++) {
      let tambah = false
      for (const t of antrean) {
        const b = perTopik.get(t)?.[putaran]
        if (b && hasil.length < 8 - sulitCampur.length) {
          hasil.push(b)
          dipakai.add(b.id)
          tambah = true
        }
      }
      if (!tambah) break
    }
    for (const b of sulitCampur.slice(0, hasil.length < 8 ? 8 - hasil.length : 0)) {
      hasil.push(b)
      dipakai.add(b.id)
    }
    // Bank menipis: lengkapi dengan butir apa pun yang belum dipakai, tingkat terendah dulu, supaya sesi tidak menyusut.
    if (hasil.length < 8) {
      const sisa = tersedia.filter((b) => !dipakai.has(b.id)).sort((x, y) => x.bloom - y.bloom)
      for (const b of sisa.slice(0, 8 - hasil.length)) {
        hasil.push(b)
        dipakai.add(b.id)
      }
    }
    sesi.inti = hasil
    sesi.alasan.push(`hari ke-${m.hariKe}: campuran, ${hasil.length} butir dari ${new Set(hasil.map((b) => b.topikId)).size} topik`)
    return sesi
  }

  const progres = m.progres ?? Math.min(1, (m.hariKe - 1) / 95)
  const tkaTersisa = tersedia.filter((b) => b.tka && b.peruntukan === 'latihan').length
  const jatah = progres < MULAI_TKA ? 0 : jatahTka(m.hariKe, tkaTersisa, m.hariSisa ?? Math.max(1, 95 - m.hariKe))
  const batas = batasBloom(progres)
  const siap = (t: string) => {
    const sk = m.skorTopik.find((x) => x.topikId === t)
    return dasarSiap(m.riwayat?.get(t), sk?.skor, sk?.jumlahButir)
  }
  // Pemanasan singkat (3 butir, sedikit lebih ringan); sisanya inti, tempat soal berformat TKA dan tanjakan tingkat.
  const jumlahPemanasan = JUMLAH_PEMANASAN
  const ukuranInti = Math.max(jatah, UKURAN_SESI - jumlahPemanasan)
  const kuat = (t: string) =>
    !!m.topikKuat?.has(t) || m.skorTopik.some((x) => x.topikId === t && x.jumlahButir >= AMBANG_BUTIR && x.skor >= AMBANG_KUAT_AWAL)

  // Pemanasan: topik yang sudah ≥ 3 hari tidak muncul; bila belum ada riwayat, mulai dari yang terlemah.
  const lama = [...m.terakhirDikerjakan.entries()]
    .filter(([, h]) => m.hariKe - h >= JEDA_PEMANASAN_HARI)
    .sort((a, b) => a[1] - b[1])
    .map(([t]) => t)
  // Bila topik pilihan kehabisan butir, turun ke topik berikutnya menurut urutan terlemah: sesi tidak boleh kosong.
  const urutanSumber = [...new Set([...(lama.length > 0 ? lama : []), ...terlemah, ...m.butir.map((b) => b.topikId)])]
  // Selang-seling antara tiga topik pertama yang punya butir isian, tiap topik dari yang termudah: pemanasan
  // menyentuh beberapa topik, bukan satu topik terlemah saja.
  const perTopik = urutanSumber
    .map((t) => dariTopik(t, (b) => b.isian && b.peruntukan === 'latihan').sort((x, y) => x.bloom - y.bloom))
    .filter((l) => l.length > 0)
    .slice(0, 3)
  const kandidatPemanasan: Butir[] = []
  for (let k = 0; perTopik.some((l) => k < l.length); k++) for (const l of perTopik) if (k < l.length) kandidatPemanasan.push(l[k])
  const mudah = kandidatPemanasan.slice(0, 1)
  const sisa = kandidatPemanasan.slice(1)
  sesi.pemanasan = ambil([...mudah, ...sisa], jumlahPemanasan)
  // Isian latihan jumlahnya terbatas (±160 di bank SD) dan habis lebih dulu. Bila kurang, pemanasan diisi butir
  // paling mudah (Bloom terendah) dari topik menurut prioritas yang sama, supaya sesi tidak menyusut di tengah rencana.
  if (sesi.pemanasan.length < jumlahPemanasan) {
    // Pemanasan dipilih di sekitar kuantil pemanasan (sedikit lebih ringan dari inti), tanpa soal berformat TKA,
    // satu per topik menurut urutan prioritas supaya menyentuh beberapa topik.
    const tambahan: Butir[] = []
    for (let putaran = 0; tambahan.length < jumlahPemanasan - sesi.pemanasan.length && putaran < 4; putaran++) {
      for (const t of urutanSumber) {
        if (tambahan.length >= jumlahPemanasan - sesi.pemanasan.length) break
        const kandidat = dariTopik(t, (b) => b.peruntukan === 'latihan' && !b.isian && !b.tka && b.bloom <= Math.min(batas, 4) && !dipakai.has(b.id))
        const [satu] = pilihKuantil(kandidat, kuantilSasaran(progres, kuat(t), true), 1)
        if (satu) {
          dipakai.add(satu.id)
          tambahan.push(satu)
        }
      }
    }
    sesi.pemanasan.push(...tambahan)
    if (tambahan.length > 0) sesi.alasan.push(`pemanasan ${tambahan.length} butir di kuantil ${kuantilSasaran(progres, false, true).toFixed(2)}`)
  }
  sesi.alasan.push(
    lama.length > 0
      ? `pemanasan dari topik ≥ ${JEDA_PEMANASAN_HARI} hari tidak muncul, lalu topik terlemah: ${[...new Set(sesi.pemanasan.map((b) => b.topikId))].join(', ')}`
      : `pemanasan dari topik terlemah (belum ada riwayat): ${[...new Set(sesi.pemanasan.map((b) => b.topikId))].join(', ')}`,
  )

  // Inti: jatah soal berformat TKA minggu ini dulu (dari topik terlemah), lalu sisanya dari topik terlemah pada
  // tingkat Bloom sasaran minggu ini (naik satu tingkat bila topiknya sudah kuat).
  const kumpulTka = terlemah.filter(siap).flatMap((t) => dariTopik(t, (b) => !!b.tka && b.peruntukan === 'latihan'))
  const tkaDapat = ambil(kumpulTka, Math.min(jatah, BATAS_SULIT_PER_HARI))
  if (tkaDapat.length > 0) {
    sesi.inti.push(...tkaDapat)
    sesi.alasan.push(`inti: ${tkaDapat.length} butir berformat TKA (jatah hari ini ${jatah})`)
  }
  // Sisa inti diambil dari kumpulan butir empat topik terlemah (digabung) di sekitar kuantil sasaran, supaya tingkat
  // tetap naik walau satu topik tinggal sedikit butir. Topik terlemah dan yang sudah kuat hanya bergeser sedikit.
  const butuh = ukuranInti - sesi.inti.length
  if (butuh > 0) {
    const layak = (b: Butir) => b.peruntukan === 'latihan' && !b.isian && !b.tka && b.bloom <= batas && !dipakai.has(b.id)
    // Topik soal TKA hari ini didahulukan: soal dasarnya dari topik yang sama menjadi tangga ke soal itu.
    const urutPool = [...new Set([...tkaDapat.map((b) => b.topikId), ...terlemah])]
    const topikPool = urutPool.filter((t) => dariTopik(t, layak).length > 0).slice(0, 4)
    const pool = topikPool.flatMap((t) => dariTopik(t, layak))
    const q = kuantilSasaran(progres, topikPool.some(kuat), false)
    // Soal sulit (Bloom 5–6) dibatasi per hari; sisanya dari tingkat di bawahnya.
    const sudahSulit = [...sesi.pemanasan, ...sesi.inti].filter((b) => b.bloom >= 5).length
    const jatahSulit = Math.max(0, BATAS_SULIT_PER_HARI - sudahSulit)
    const sulit = pool.filter((b) => b.bloom >= 5 && siap(b.topikId))
    const ringan = pool.filter((b) => b.bloom < 5 || !siap(b.topikId))
    const nSulit = Math.min(jatahSulit, sulit.length, ringan.length >= butuh ? Math.round(Math.max(0, q - 0.5) * 2 * jatahSulit) : butuh)
    const dapat = [...ambil(pilihKuantil(sulit, q, nSulit), nSulit), ...ambil(pilihKuantil(ringan, q, butuh - nSulit), butuh - nSulit)]
    if (dapat.length > 0) {
      sesi.inti.push(...dapat)
      sesi.alasan.push(`inti dari ${[...new Set(dapat.map((b) => b.topikId))].join(', ')}: ${dapat.length} butir (kuantil ${q.toFixed(2)})`)
    }
  }

  // Ulang: satu butir 'probe' dari topik jatuh tempo.
  for (const t of m.jatuhTempo) {
    if (sesi.ulang.length >= 1) break
    const dapat = ambil(dariTopik(t, (b) => b.peruntukan === 'probe'), 1)
    sesi.ulang.push(...dapat)
    if (dapat.length > 0) sesi.alasan.push(`ulang ${t} (jatuh tempo)`)
  }

  // Pengisi akhir: sesi yang masih kurang dari ukuran wajar (bank menipis menjelang akhir rencana) dilengkapi
  // butir apa pun yang belum dipakai — latihan dulu, lalu probe — menurut urutan topik terlemah.
  const total = sesi.pemanasan.length + sesi.inti.length + sesi.ulang.length
  if (total < UKURAN_SESI) {
    const sisaTopik = [...new Set([...terlemah, ...m.butir.map((b) => b.topikId)])]
    const pengisi = sisaTopik.flatMap((t) =>
      dariTopik(t, () => true).sort((x, y) => (x.peruntukan === y.peruntukan ? x.bloom - y.bloom : x.peruntukan === 'latihan' ? -1 : 1)),
    )
    const tambahan = ambil(pengisi, UKURAN_SESI - total)
    sesi.inti.push(...tambahan)
    if (tambahan.length > 0) sesi.alasan.push(`sesi dilengkapi ${tambahan.length} butir sisa bank`)
  }

  return sesi
}

/** Butir tantangan untuk anak yang benar semua di pemanasan: Bloom tertinggi yang belum dilihat dari topik terlemah. */
export function pilihTantangan(m: MasukanPemilih, sudahDipakai: ReadonlySet<string>): Butir | null {
  const urut = urutanTerlemah(m.skorTopik)
  for (const t of urut) {
    const b = m.butir
      .filter((x) => x.topikId === t && x.peruntukan === 'latihan' && !m.sudahDilihat.has(x.id) && !sudahDipakai.has(x.id))
      .sort((a, c) => c.bloom - a.bloom)[0]
    if (b) return b
  }
  return null
}
