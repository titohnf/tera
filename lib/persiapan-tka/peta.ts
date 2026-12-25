/**
 * Peta jalan: empat fase menurut tanggal rencana dan pengelompokan topik — fungsi MURNI.
 * Fase 1 Menguatkan dasar (sampai 2 minggu), 2 Membuka topik lanjutan (sampai Tes Perkembangan 1, hari ke-28 atau H-30),
 * 3 Latihan soal format TKA (sampai ±12 hari sebelum TKA; Tes 2 di H-16), 4 Tenang menuju TKA (H-11 sampai H-1).
 */
import type { TopikPosisi } from './posisi'
import { H_TES_1, HARI_TES_1, MIN_PROGRAM_TES_1 } from './tes.ts'

export interface FasePeta {
  no: number
  judul: string
  isi: string
  /** Lamanya dalam kata, untuk layar yang belum boleh menyebut tanggal (latihan pertama belum dikerjakan). */
  rentang: string
  /** Try out di ujung fase ini: 1 = Try Out 2, 2 = Try Out 3. */
  tes?: 1 | 2
  /** Tanggal "YYYY-MM-DD", inklusif. */
  dari: string
  sampai: string
}

const hari = (t: string) => {
  const [y, m, d] = t.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}
export const tambahHari = (t: string, n: number) => new Date(hari(t) + n * 86400000).toISOString().slice(0, 10)

/** Fase tenang dimulai H-11. */
const HARI_TENANG = 11
/** Kurang dari ini tidak ada Try Out 2: dipakai rencana ringkas. Sama dengan syarat di `tes.ts`, supaya layar tidak menjanjikan yang tidak dibuka. */
export const HARI_RENCANA_PENUH = MIN_PROGRAM_TES_1

/** Apakah waktunya terlalu pendek untuk rencana empat langkah (Try Out 2 tidak sempat dikerjakan). */
export const rencanaRingkas = (mulai: string, tanggalTka: string) => (hari(tanggalTka) - hari(mulai)) / 86400000 < HARI_RENCANA_PENUH

const lama = (n: number) => (n % 7 === 0 ? `${n / 7} minggu` : `${n} hari`)
const TENANG = 'Tanpa topik baru, dan latihannya makin ringan.'

export function susunFase(mulai: string, tanggalTka: string): FasePeta[] {
  const akhir = tambahHari(tanggalTka, -1)
  const tenangDari = tambahHari(tanggalTka, -HARI_TENANG)
  if (rencanaRingkas(mulai, tanggalTka)) {
    // Sisa waktu sebelum fase tenang dibagi kira-kira 60 : 40. Fase yang tidak kebagian hari tidak ditulis.
    const sisa = Math.max(0, Math.round((hari(tenangDari) - hari(mulai)) / 86400000))
    const satu = Math.ceil(sisa * 0.55)
    const dua = sisa - satu
    const fase: Omit<FasePeta, 'no'>[] = []
    if (satu > 0) fase.push({ judul: 'Menguatkan yang paling perlu', isi: 'Kita mulai dari topik yang paling kamu perlukan.', rentang: `${lama(satu)} pertama`, dari: mulai, sampai: tambahHari(mulai, satu - 1) })
    if (dua > 0) fase.push({ judul: 'Latihan soal format TKA', isi: 'Makin sering bertemu bentuk soal seperti di TKA.', rentang: `${lama(dua)} berikutnya`, tes: 2, dari: tambahHari(mulai, satu), sampai: tambahHari(tenangDari, -1) })
    fase.push({ judul: 'Tenang menuju TKA', isi: TENANG, rentang: sisa > 0 ? 'Sekitar 10 hari terakhir' : 'Sampai hari TKA', dari: sisa > 0 ? tenangDari : mulai, sampai: akhir })
    return fase.map((f, i) => ({ no: i + 1, ...f }))
  }
  // Dua fase pertama berakhir saat Try Out 2 dibuka: hari ke-28 atau H-30, mana yang lebih dulu.
  const sebelumTes = Math.min(HARI_TES_1, Math.round((hari(tanggalTka) - hari(mulai)) / 86400000) - H_TES_1)
  const satu = Math.ceil(sebelumTes / 2)
  const f2dari = tambahHari(mulai, satu)
  return [
    { no: 1, judul: 'Menguatkan dasar', isi: 'Kita mulai dari dasar yang dipakai di banyak soal.', rentang: `${lama(satu)} pertama`, dari: mulai, sampai: tambahHari(f2dari, -1) },
    { no: 2, judul: 'Membuka topik lanjutan', isi: 'Topik baru dibuka satu per satu setelah dasarnya kuat.', rentang: `${lama(sebelumTes - satu)} berikutnya`, tes: 1, dari: f2dari, sampai: tambahHari(mulai, sebelumTes - 1) },
    { no: 3, judul: 'Latihan soal format TKA', isi: 'Makin sering bertemu bentuk soal seperti di TKA.', rentang: 'Sampai menjelang TKA', tes: 2, dari: tambahHari(mulai, sebelumTes), sampai: tambahHari(tenangDari, -1) },
    { no: 4, judul: 'Tenang menuju TKA', isi: TENANG, rentang: 'Sekitar 10 hari terakhir', dari: tenangDari, sampai: akhir },
  ]
}

/** Nomor fase yang sedang berjalan pada `hariIni` (sebelum rencana mulai = 1, sesudahnya = 4). */
export function faseSekarang(fase: readonly FasePeta[], hariIni: string): number {
  for (const f of fase) if (hariIni <= f.sampai) return f.no
  return fase.length
}

export interface TopikMenunggu {
  topik: TopikPosisi
  /** Nama prasyarat yang belum kuat; kosong = hanya menunggu giliran (batas tiga topik). */
  menunggu: string[]
}

export interface KelompokTopik {
  kuat: TopikPosisi[]
  dilatih: TopikPosisi[]
  /** Topik menunggu yang prasyaratnya sedang dilatih atau sudah kuat: dibuka di fase 2. */
  fase2: TopikMenunggu[]
  /** Topik menunggu yang bergantung pada topik yang belum dilatih: fase 3. */
  fase3: TopikMenunggu[]
}

export function kelompokkanTopik(topik: readonly TopikPosisi[], prasyarat: ReadonlyMap<string, readonly string[]>): KelompokTopik {
  const per = new Map(topik.map((t) => [t.topikId, t]))
  const hasil: KelompokTopik = { kuat: [], dilatih: [], fase2: [], fase3: [] }
  for (const t of topik) {
    if (t.status === 'tercapai') hasil.kuat.push(t)
    else if (t.status === 'dilatih') hasil.dilatih.push(t)
    else if (t.status === 'menunggu') {
      const belum = (prasyarat.get(t.topikId) ?? []).map((id) => per.get(id)).filter((p): p is TopikPosisi => !!p && p.status !== 'tercapai' && p.status !== 'belum-ada-data')
      const menunggu = belum.map((p) => p.nama)
      const hanyaDilatih = belum.every((p) => p.status === 'dilatih')
      ;(hanyaDilatih ? hasil.fase2 : hasil.fase3).push({ topik: t, menunggu })
    }
  }
  return hasil
}
