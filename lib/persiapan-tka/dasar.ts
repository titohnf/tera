import type { HasilPesertaRpc } from '../tryout/ringkas-hasil.ts'
import type { Butir } from './pemilih.ts'
import type { BarisPeta } from './skor-topik.ts'
import type { Bagian } from './tipe.ts'

/** Tetapan dan bentuk baris database yang dipakai bersama oleh aturan (murni) dan pembaca data (`sumber.ts`). */

export const MAPEL = 'Matematika'
export const JENJANG = 'SD'
export const VERSI_PEMILIH = 2
export const KATA_SUMBER = 'SD Matematika'
export const JUDUL_TRYOUT_1 = 'Try Out TKA Matematika SD Kelas 6'
export const TOPIK_BANK = Array.from({ length: 19 }, (_, i) => `AC-${13 + i}`)

/**
 * Tanggal WIB (YYYY-MM-DD), bisa dibandingkan dan diurutkan sebagai teks. Dipanggil sekali per jawaban, jadi memakai geseran
 * tetap UTC+7 (WIB tidak mengenal jam musim panas), bukan `toLocaleDateString` yang puluhan kali lebih lambat.
 */
export const tanggalWibIso = (waktu: string | number) => new Date(new Date(waktu).getTime() + 7 * 3600000).toISOString().slice(0, 10)

export const selisihTanggal = (dari: string, sampai: string) => Math.max(0, Math.round((Date.parse(sampai) - Date.parse(dari)) / 86400000))

export interface BarisSesi {
  id: string
  hari_ke: number
  jenis: string
  butir_ids: string[]
  alasan: unknown
  selesai_pada: string | null
  /** Kapan isinya disusun; diperbarui bila disusun ulang. */
  dibuat_pada?: string
}

export interface BarisJawab {
  sesi_id: string
  butir_id: string
  benar: boolean
  alasan_salah: string | null
  dijawab_pada: string
  bagian?: string
  /** Topik soalnya, juga untuk soal yang sudah ditarik dari bank. */
  topik_id?: string | null
}

export interface Rencana {
  id: string
  status: 'aktif' | 'jeda' | 'selesai'
  hari_ke: number
  mulai: string
  tanggal_tka: string | null
  trial_sampai: string | null
  dibuat_pada: string
  /** Belum ada satu soal pun yang dijawab: masa gratis belum berjalan (migrasi 293). */
  menunggu_mulai: boolean
  /** Orang tua sudah menekan "Kirim Bukti"; admin belum mencatat uangnya. */
  bukti_dikirim_pada: string | null
  /** Hari status siswa bimbelnya dicabut (YYYY-MM-DD), bila pernah. */
  berhenti_bimbel_pada: string | null
  /** Urut hari ke. */
  sesi: BarisSesi[]
  /** Semua jawaban rencana ini, kronologis. */
  jawab: BarisJawab[]
}

export interface Anak {
  learnerId: string
  nama: string
  kode: string | null
  /** Masih siswa bimbel: seluruh SiapTKA gratis, tanpa masa coba. */
  siswaBimbel: boolean
  /** Rencana aktif dan jeda, terbaru dulu. */
  rencana: Rencana[]
}

/** Data yang sama untuk semua anak dan jarang berubah. Dibagi antar permintaan: JANGAN diubah di tempat. */
export interface Statik {
  bank: Butir[]
  topikDari: Map<string, string>
  peta: BarisPeta[]
  prasyarat: Map<string, string[]>
  nama: Map<string, string>
}

export type HasilTryout = HasilPesertaRpc | null

export interface KuisTes {
  /** Tes Perkembangan yang sudah terbit, menurut nomornya. */
  tes: Map<number, { id: string; kode: string }>
  tryout1: string | null
}

export interface IsiSoal {
  id: string
  type: string
  prompt: string
  options: unknown
  sumber_soal: string | null
  topik_id: string | null
}

export interface SesiBaru {
  rencanaId: string
  hariKe: number
  jenis: string
  butirIds: string[]
  alasan: { catatan: string[]; bagian: Record<string, Bagian>; mode: string | null }
}

/** Semua yang dibutuhkan `susunKeadaan` dari luar. Aslinya Supabase (`sumber.ts`); di tes diganti data di memori. */
export interface Sumber {
  anak(kode: string): Promise<Anak | null>
  statik(): Promise<Statik>
  hasil(kode: string): Promise<HasilTryout>
  kuisTes(): Promise<KuisTes>
  persenKuis(quizId: string, learnerId: string): Promise<number | null>
  isiSoal(ids: string[]): Promise<IsiSoal[]>
  /** Id soal -> id topik, untuk soal lama yang sudah tidak ada di bank. */
  topikSoal(ids: string[]): Promise<Map<string, string>>
  /** Hari yang sudah punya sesi mengembalikan sesi yang ada. */
  simpanSesi(kode: string, s: SesiBaru): Promise<string>
  bacaSesi(id: string): Promise<BarisSesi | null>
  /** Menyusun ulang sesi yang belum disentuh. `lama`: isi yang digantikan; bila layar lain sudah menggantinya lebih dulu, tidak ada yang berubah. */
  gantiSesi(id: string, lama: string[], baru: Pick<SesiBaru, 'jenis' | 'butirIds' | 'alasan'>): Promise<void>
  /** Mengganti isi sesi yang belum dikerjakan sama sekali. */
  ubahSesi(id: string, butirIds: string[], alasan: SesiBaru['alasan']): Promise<void>
  /** Menutup sesi dan memajukan hari. `pada`: waktu selesai yang sebenarnya, bila sesinya ditutup belakangan. */
  tutupSesi(kode: string, id: string, pada?: string): Promise<void>
}

export function bagianDari(alasan: unknown): Record<string, Bagian> {
  const a = alasan as { bagian?: Record<string, Bagian> } | null
  return a && !Array.isArray(a) && a.bagian ? a.bagian : {}
}

/** Hari yang diisi Tes Perkembangan disimpan berjenis 'istirahat' (tanpa soal latihan), tetapi bagi anak itu hari belajar. */
export const CATATAN_TES = 'Tes Perkembangan selesai hari ini'
export const hariTes = (alasan: unknown) => JSON.stringify(alasan ?? {}).includes(CATATAN_TES)

/** Tanggal WIB sesi terakhir yang selesai. */
export function tanggalSelesaiTerakhir(sesi: readonly BarisSesi[]): string | null {
  return sesi.filter((s) => s.selesai_pada).map((s) => tanggalWibIso(s.selesai_pada as string)).sort().pop() ?? null
}

/** Riwayat benar/salah per topik, urut seperti `jawab`. Soal yang sudah ditarik dari bank tidak ikut. */
export function riwayatPerTopik(jawab: readonly BarisJawab[], topikDari: Map<string, string>): Map<string, boolean[]> {
  const r = new Map<string, boolean[]>()
  for (const j of jawab) {
    const t = topikDari.get(j.butir_id)
    if (!t) continue
    const lama = r.get(t)
    if (lama) lama.push(j.benar)
    else r.set(t, [j.benar])
  }
  return r
}

/** Nama topik yang menjadikan `topikId` sebagai prasyarat (urut nama), maks. 2. */
export function lanjutanDari(topikId: string | null, prasyarat: Map<string, string[]>, nama: Map<string, string>): string[] {
  if (!topikId) return []
  return [...prasyarat.entries()]
    .filter(([, pr]) => pr.includes(topikId))
    .map(([t]) => nama.get(t))
    .filter((x): x is string => !!x)
    .sort()
    .slice(0, 2)
}
