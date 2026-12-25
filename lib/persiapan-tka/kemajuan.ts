/** Pesan ringkasan latihan untuk orang tua, disalin admin — fungsi MURNI. Bukan perkiraan nilai TKA. */
import { NAMA_PRODUK } from './merek.ts'
import { namaTes } from './judul-tes.ts'

export interface MasukanPesan {
  nama: string
  hariLatihan: number
  soal: number
  hariLagi: number | null
  /** Nama topik yang sedang dilatih. */
  topik: string[]
  contoh: string | null
  /** Tes Perkembangan yang sudah dikerjakan (soal baru, indikator sama dengan Try Out 1). */
  tes?: { nomor: number; persenTes: number; persenTryout: number | null }[]
}

/**
 * Teks WhatsApp untuk orang tua: fakta latihan saja. Persen per topik sengaja tidak dibandingkan dengan try out: tiap topik
 * hanya diuji 1–3 soal dan yang dilatih justru yang terendah, jadi angkanya hampir selalu tampak naik walau kemampuan tetap.
 */
export function susunPesanKemajuan(m: MasukanPesan): string {
  const baris: string[] = [`Assalamu'alaikum Bapak/Ibu. Ringkasan latihan ${NAMA_PRODUK} Matematika ${m.nama}:`]
  baris.push(`• Sudah berlatih ${m.hariLatihan} hari dan mengerjakan ${m.soal} soal${m.hariLagi !== null && m.hariLagi > 0 ? `, ${m.hariLagi} hari lagi menuju TKA` : ''}.`)
  if (m.topik.length > 0) baris.push(`• Sedang dilatih: ${m.topik.join('; ')}.`)
  if (m.contoh) baris.push(`• ${m.contoh}`)
  for (const t of m.tes ?? []) baris.push(`• ${namaTes(t.nomor)} (soal baru): ${t.persenTes} dari 100${t.persenTryout === null ? '' : `, Try Out 1: ${t.persenTryout}`}. Satu tes bisa naik atau turun beberapa poin karena kebetulan.`)
  baris.push('Catatan: ini gambaran latihan, bukan perkiraan nilai TKA.')
  return baris.join('\n')
}
