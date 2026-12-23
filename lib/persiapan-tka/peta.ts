/**
 * Peta jalan: empat fase menurut tanggal rencana dan pengelompokan topik — fungsi MURNI.
 * Fase 1 Menguatkan dasar (2 minggu pertama), 2 Membuka topik lanjutan (sampai Tes Perkembangan 1, hari ke-28),
 * 3 Latihan soal format TKA (sampai ±12 hari sebelum TKA; Tes 2 di H-16), 4 Tenang menuju TKA (H-11 sampai H-1).
 */
import type { TopikPosisi } from './posisi'

export interface FasePeta {
  no: 1 | 2 | 3 | 4
  judul: string
  isi: string
  /** Tanggal "YYYY-MM-DD", inklusif. */
  dari: string
  sampai: string
}

const hari = (t: string) => {
  const [y, m, d] = t.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}
export const tambahHari = (t: string, n: number) => new Date(hari(t) + n * 86400000).toISOString().slice(0, 10)

export function susunFase(mulai: string, tanggalTka: string): FasePeta[] {
  const f2dari = tambahHari(mulai, 14)
  const f4dari = tambahHari(tanggalTka, -11)
  return [
    { no: 1, judul: 'Menguatkan dasar', isi: 'Mulai dari topik yang tidak menunggu topik lain.', dari: mulai, sampai: tambahHari(f2dari, -1) },
    { no: 2, judul: 'Membuka topik lanjutan', isi: 'Topik yang bergantung pada dasar fase 1 mulai dilatih, satu per satu setelah prasyaratnya kuat.', dari: f2dari, sampai: tambahHari(mulai, 27) },
    { no: 3, judul: 'Latihan soal format TKA', isi: 'Soal pilih banyak dan benar-salah seperti di TKA, dengan porsi yang makin besar.', dari: tambahHari(mulai, 28), sampai: tambahHari(f4dari, -1) },
    { no: 4, judul: 'Tenang menuju TKA', isi: 'Tanpa topik baru. Beban makin ringan menjelang hari ujian.', dari: f4dari, sampai: tambahHari(tanggalTka, -1) },
  ]
}

/** Nomor fase yang sedang berjalan pada `hariIni` (sebelum rencana mulai = 1, sesudahnya = 4). */
export function faseSekarang(fase: readonly FasePeta[], hariIni: string): number {
  for (const f of fase) if (hariIni <= f.sampai) return f.no
  return 4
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
