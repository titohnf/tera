import { selisihHari } from './jadwal.ts'
import { masihPerluTawaran } from './trial.ts'

/** Baru ditawari sesudah sekian hari latihan, supaya anak sempat merasakan dulu. */
export const HARI_LATIHAN_BANNER = 3
/** Hari-hari terakhir masa gratis: mulai hari ke-11, sama dengan pesan "Tawaran lanjut" ke orang tua. */
export const SISA_HARI_BANNER = 3

/**
 * Kapan banner bayar tampil di Beranda (permintaan pemilik 29 Des 2026: hanya di kondisi tertentu). Fungsi MURNI.
 * - Sesudah latihan hari itu selesai, mulai hari latihan ke-3.
 * - Empat hari terakhir masa gratis, juga sebelum latihan.
 * Tidak pernah sebelum soal pertama, sesudah bukti bayar dikirim, menjelang TKA, atau bagi yang tidak punya masa gratis.
 */
export function bannerTampil(r: { trialSampai: string | null; buktiDikirim: boolean; soalDikerjakan: number; hariLatihan: number; hariLagi: number | null }, hariIni: string, baruSelesaiLatihan: boolean): boolean {
  if (r.trialSampai === null || r.buktiDikirim || r.soalDikerjakan === 0 || !masihPerluTawaran(r.hariLagi)) return false
  const sisa = selisihHari(hariIni, r.trialSampai)
  if (sisa < 0) return false
  return sisa <= SISA_HARI_BANNER || (baruSelesaiLatihan && r.hariLatihan >= HARI_LATIHAN_BANNER)
}
