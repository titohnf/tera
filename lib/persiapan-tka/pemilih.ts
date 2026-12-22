/**
 * Pemilih butir sesi harian Persiapan TKA — fungsi MURNI.
 *
 * Tanpa database, tanpa waktu sistem, tanpa acak liar: semua masukan datang dari pemanggil, dan
 * keacakan memakai `benih` supaya satu rencana dan satu hari selalu menghasilkan sesi yang sama
 * (aman dikirim dua kali, mudah diuji, mudah dijelaskan: tiap pilihan membawa `alasan`).
 *
 * Aturan (docs/rancangan-persiapan-tka.md):
 * - hari ke-7, 14, 21, … = istirahat; hari ke-6, 13, 20, … = campuran semua topik;
 * - pemanasan ±5 isian singkat dari topik yang sudah dikerjakan ≥ 3 hari lalu (belum ada riwayat →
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
export const JUMLAH_PEMANASAN = 5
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
    const semua = kocok(tersedia.filter((b) => b.peruntukan === 'latihan'), rnd)
    // Selang-seling antartopik supaya benar-benar campuran.
    const perTopik = new Map<string, Butir[]>()
    for (const b of semua) perTopik.set(b.topikId, [...(perTopik.get(b.topikId) ?? []), b])
    const antrean = kocok([...perTopik.keys()], rnd)
    const hasil: Butir[] = []
    for (let putaran = 0; hasil.length < 8; putaran++) {
      let tambah = false
      for (const t of antrean) {
        const b = perTopik.get(t)?.[putaran]
        if (b && hasil.length < 8) {
          hasil.push(b)
          dipakai.add(b.id)
          tambah = true
        }
      }
      if (!tambah) break
    }
    sesi.inti = hasil
    sesi.alasan.push(`hari ke-${m.hariKe}: campuran, ${hasil.length} butir dari ${new Set(hasil.map((b) => b.topikId)).size} topik`)
    return sesi
  }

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
  sesi.pemanasan = ambil([...mudah, ...sisa], JUMLAH_PEMANASAN)
  // Isian latihan jumlahnya terbatas (±160 di bank SD) dan habis lebih dulu. Bila kurang, pemanasan diisi butir
  // paling mudah (Bloom terendah) dari topik menurut prioritas yang sama, supaya sesi tidak menyusut di tengah rencana.
  if (sesi.pemanasan.length < JUMLAH_PEMANASAN) {
    const cadangan = urutanSumber
      .flatMap((t) => dariTopik(t, (b) => b.peruntukan === 'latihan' && !b.isian && b.bloom <= 2).sort((x, y) => x.bloom - y.bloom))
    const tambahan = ambil(cadangan, JUMLAH_PEMANASAN - sesi.pemanasan.length)
    sesi.pemanasan.push(...tambahan)
    if (tambahan.length > 0) sesi.alasan.push(`pemanasan ditambah ${tambahan.length} butir mudah karena isian habis`)
  }
  sesi.alasan.push(
    lama.length > 0
      ? `pemanasan dari topik ≥ ${JEDA_PEMANASAN_HARI} hari tidak muncul, lalu topik terlemah: ${[...new Set(sesi.pemanasan.map((b) => b.topikId))].join(', ')}`
      : `pemanasan dari topik terlemah (belum ada riwayat): ${[...new Set(sesi.pemanasan.map((b) => b.topikId))].join(', ')}`,
  )

  // Inti: dua topik terlemah dulu (2 + 1 butir); bila kehabisan, topik terlemah berikutnya mengisi kekurangannya.
  const TARGET_INTI = 3
  for (const t of terlemah) {
    if (sesi.inti.length >= TARGET_INTI) break
    const kuota = sesi.inti.length === 0 ? 2 : TARGET_INTI - sesi.inti.length
    const butir = dariTopik(t, (b) => b.peruntukan === 'latihan' && !b.isian).sort((a, b) => a.bloom - b.bloom)
    const dapat = ambil(butir.length > 0 ? butir : dariTopik(t, (b) => b.peruntukan === 'latihan'), kuota)
    if (dapat.length === 0) continue
    sesi.inti.push(...dapat)
    sesi.alasan.push(`inti dari ${t}: ${dapat.length} butir`)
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
