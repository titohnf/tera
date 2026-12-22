/**
 * Jadwal TKA untuk Persiapan TKA — fungsi murni, tanggal sebagai "YYYY-MM-DD" (kalender WIB).
 *
 * TKA SD/MI 2027: 5–8 April 2027 (paparan Kemendikdasmen 9 Nov 2026, dikutip beberapa media; periksa
 * siaran resmi bila jadwal berubah). Tanggal yang disimpan di `tka_rencana.tanggal_tka` adalah HARI PERTAMA ujian.
 */
export const TANGGAL_TKA_SD_2027 = '2027-04-05'
/** Lama ujian utama dalam hari (5–8 April = 4 hari). Latihan berhenti sesudahnya. */
export const HARI_UJIAN = 4

const ke = (t: string) => {
  const [y, m, d] = t.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

/** Selisih hari kalender `ke - dari` (boleh negatif). */
export function selisihHari(dari: string, sampai: string): number {
  return Math.round((ke(sampai) - ke(dari)) / 86400000)
}

export interface Waktu {
  /** Hari menuju hari pertama ujian; 0 = hari ini ujian; null bila tanggal tidak diketahui. */
  hariLagi: number | null
  /** Bagian waktu rencana yang sudah lewat, 0–1; null bila tanggal tidak diketahui. */
  bagianLewat: number | null
  /** Ujian sudah lewat sepenuhnya: tidak ada lagi sesi. */
  selesai: boolean
}

export function hitungWaktu(mulai: string, tanggalTka: string | null, hariIni: string): Waktu {
  if (!tanggalTka) return { hariLagi: null, bagianLewat: null, selesai: false }
  const hariLagi = selisihHari(hariIni, tanggalTka)
  const total = Math.max(1, selisihHari(mulai, tanggalTka))
  const lewat = Math.min(1, Math.max(0, selisihHari(mulai, hariIni) / total))
  return { hariLagi, bagianLewat: lewat, selesai: hariLagi <= -HARI_UJIAN }
}

/**
 * Menjelang TKA (keputusan council 23 Des 2026), dihitung dari tanggal, bukan keputusan manual:
 * - 'biasa'  : lebih dari 7 hari lagi.
 * - 'ringan' : H-7 sampai H-4, sesi pendek (±10 menit), tanpa topik baru.
 * - 'tenang' : H-3 sampai hari ujian, tanpa soal sama sekali (istirahat dan pesan semangat).
 */
export type ModeMenjelang = 'biasa' | 'ringan' | 'tenang'
export const BUTIR_SESI_RINGAN = 5

export function modeMenjelangTka(hariLagi: number | null): ModeMenjelang {
  if (hariLagi === null || hariLagi > 7) return 'biasa'
  if (hariLagi >= 4) return 'ringan'
  return 'tenang'
}
