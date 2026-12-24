/**
 * Kemajuan anak per topik dan pesan ringkasan — fungsi MURNI.
 *
 * Ini gambaran kemajuan LATIHAN, bukan prediksi nilai TKA. Tahap dihitung dari `JENDELA` jawaban terakhir
 * per topik; ambangnya konstanta di bawah supaya mudah disetel pemilik.
 */
import type { SkorTopik } from './pemilih'
import { NAMA_PRODUK } from './merek.ts'
import { namaTes } from './judul-tes.ts'

export const JENDELA = 10
/** Kurang dari ini: data terlalu sedikit untuk menyebut tahap apa pun. */
export const MIN_DATA = 5
/** Butir minimum (dari jendela) sebelum boleh disebut "kuat". */
export const MIN_KUAT = 8
export const AMBANG_LANCAR = 0.7
export const AMBANG_KUAT = 0.85

export type Tahap = 'mulai' | 'lancar' | 'kuat'

export interface JawabanTopik {
  topikId: string
  benar: boolean
}

export interface KemajuanTopik {
  topikId: string
  /** Persen benar di try out (0–100), null bila topik tidak ada di hasil try out. */
  persenTryout: number | null
  /** Jumlah jawaban latihan di topik ini (seluruhnya). */
  terlatih: number
  /** Persen benar dari jendela terakhir; null bila data < MIN_DATA. */
  persenLatihan: number | null
  tahap: Tahap | null
}

export function tentukanTahap(benar: number, n: number): Tahap | null {
  if (n < MIN_DATA) return null
  const r = benar / n
  if (r >= AMBANG_KUAT && n >= MIN_KUAT) return 'kuat'
  if (r >= AMBANG_LANCAR) return 'lancar'
  return 'mulai'
}

/** `jawaban` urut dari yang terlama ke terbaru. */
export function hitungKemajuan(jawaban: readonly JawabanTopik[], dasar: readonly SkorTopik[]): KemajuanTopik[] {
  const per = new Map<string, boolean[]>()
  for (const j of jawaban) per.set(j.topikId, [...(per.get(j.topikId) ?? []), j.benar])
  const ids = new Set<string>([...dasar.map((d) => d.topikId), ...per.keys()])
  return [...ids]
    .map((topikId) => {
      const semua = per.get(topikId) ?? []
      const jendela = semua.slice(-JENDELA)
      const benar = jendela.filter(Boolean).length
      const d = dasar.find((x) => x.topikId === topikId)
      return {
        topikId,
        persenTryout: d ? Math.round(d.skor * 100) : null,
        terlatih: semua.length,
        persenLatihan: jendela.length >= MIN_DATA ? Math.round((benar / jendela.length) * 100) : null,
        tahap: tentukanTahap(benar, jendela.length),
      }
    })
    .sort((a, b) => a.topikId.localeCompare(b.topikId))
}

export const LABEL_TAHAP: Record<Tahap, string> = { mulai: 'Mulai dilatih', lancar: 'Makin lancar', kuat: 'Sudah kuat' }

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
