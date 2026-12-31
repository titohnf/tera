/** Corong SiapTKA di admin: di mana orang berhenti, dari datang sampai membayar, dan hasil tiap halaman contoh soal. */

export interface Langkah { nama: string; n: number; ket: string; utama: boolean }

/** `hilang` = berapa yang gugur di langkah ini; yang terbesar ditandai. */
type Mentah = { nama: string; n: number; hilang: number; ket: (h: number) => string }
function susun(daftar: Mentah[]): Langkah[] {
  const maks = Math.max(0, ...daftar.map((d) => d.hilang))
  return daftar.map((d) => ({ nama: d.nama, n: d.n, ket: d.hilang > 0 ? d.ket(d.hilang) : '', utama: maks > 0 && d.hilang === maks }))
}

/** Per kunjungan. Formulir bisa dibuka tanpa lewat tombol, jadi selisihnya tidak pernah ditulis minus. */
export function corongDatang(t: { depan: number; tombol: number; formulir: number; isi: number; daftar: number }): Langkah[] {
  const urut: [string, number, (h: number) => string][] = [
    ['Membuka halaman depan', t.depan, () => ''],
    ['Menekan tombol daftar', t.tombol, (h) => `${h} pergi sebelumnya`],
    ['Membuka formulir', t.formulir, (h) => `${h} hilang`],
    ['Mulai mengisi', t.isi, (h) => `${h} tidak mengisi`],
    ['Mendaftar', t.daftar, (h) => `${h} batal saat mengisi`],
  ]
  return susun(urut.map(([nama, n, ket], i) => ({ nama, n, ket, hilang: i === 0 ? 0 : urut[i - 1][1] - n })))
}

export interface AnakCorong {
  mulaiTryOut: boolean
  selesaiTryOut: boolean
  latihan: boolean
  latihanPekanIni: boolean
  lihatBayar: boolean
  bayar: boolean
}

/** Per anak. Langkahnya tidak selalu bersarang, jadi "hilang" = ada di langkah sebelumnya tetapi tidak di langkah ini. */
export function corongAnak(anak: AnakCorong[]): Langkah[] {
  const jumlah = (f: (a: AnakCorong) => boolean) => anak.filter(f).length
  const lepas = (dari: (a: AnakCorong) => boolean, ke: (a: AnakCorong) => boolean) => jumlah((a) => dari(a) && !ke(a))
  const semua = () => true
  const mulai = (a: AnakCorong) => a.mulaiTryOut
  const selesai = (a: AnakCorong) => a.selesaiTryOut
  const latihan = (a: AnakCorong) => a.latihan
  const pekan = (a: AnakCorong) => a.latihanPekanIni
  const lihat = (a: AnakCorong) => a.lihatBayar
  const bayar = (a: AnakCorong) => a.bayar
  const langkah = susun([
    { nama: 'Mendaftar', n: anak.length, hilang: 0, ket: () => '' },
    { nama: 'Mulai Try Out 1', n: jumlah(mulai), hilang: lepas(semua, mulai), ket: (h) => `${h} belum pernah mulai` },
    { nama: 'Selesai Try Out 1', n: jumlah(selesai), hilang: lepas(mulai, selesai), ket: (h) => `${h} berhenti di tengah` },
    { nama: 'Pernah latihan harian', n: jumlah(latihan), hilang: lepas(selesai, latihan), ket: (h) => `${h} tidak lanjut` },
    { nama: 'Latihan 7 hari terakhir', n: jumlah(pekan), hilang: lepas(latihan, pekan), ket: (h) => `${h} sudah berhenti` },
    // Cara bayar baru relevan menjelang masa gratis habis, jadi tidak ikut dinilai sebagai kehilangan.
    { nama: 'Membuka cara bayar', n: jumlah(lihat), hilang: 0, ket: () => '' },
    { nama: 'Membayar', n: jumlah(bayar), hilang: lepas(lihat, bayar), ket: (h) => `${h} melihat, belum bayar` },
  ])
  if (anak.length > 0) langkah[5].ket = `dari ${anak.length} yang mendaftar`
  return langkah
}

export interface BarisContoh { topik: string; nama: string; dibuka: number; cek: number; tombol: number; daftar: number }

/** Satu baris per halaman yang pernah dibuka atau menghasilkan pendaftar, dari yang paling banyak dibuka. */
export function tabelContoh(
  baris: { kejadian: string; topik: string; jumlah: number }[],
  asalPendaftar: (string | null)[],
  nama: (topik: string) => string,
): BarisContoh[] {
  const per = new Map<string, BarisContoh>()
  const ambil = (topik: string) => {
    let b = per.get(topik)
    if (!b) per.set(topik, (b = { topik, nama: nama(topik), dibuka: 0, cek: 0, tombol: 0, daftar: 0 }))
    return b
  }
  const KOLOM = { contoh: 'dibuka', 'contoh-cek': 'cek', 'contoh-daftar': 'tombol' } as const
  for (const b of baris) {
    const k = KOLOM[b.kejadian as keyof typeof KOLOM]
    if (k && b.topik) ambil(b.topik)[k] += b.jumlah
  }
  for (const t of asalPendaftar) if (t) ambil(t).daftar += 1
  return [...per.values()].sort((a, b) => b.dibuka - a.dibuka || b.daftar - a.daftar || a.nama.localeCompare(b.nama, 'id'))
}
