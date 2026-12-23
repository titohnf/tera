/**
 * Kemajuan anak per topik dan pesan ringkasan — fungsi MURNI.
 *
 * Ini gambaran kemajuan LATIHAN, bukan prediksi nilai TKA. Tahap dihitung dari `JENDELA` jawaban terakhir
 * per topik; ambangnya konstanta di bawah supaya mudah disetel pemilik.
 */
import type { SkorTopik } from './pemilih'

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

export interface HasilCekTopik {
  topikId: string
  persenTryout: number | null
  persenCek: number
  soal: number
}

/** Jawaban sesi cek dikelompokkan per topik, dibandingkan dengan skor try out topik yang sama. */
export function hitungHasilCek(jawabanCek: readonly JawabanTopik[], dasar: readonly SkorTopik[]): HasilCekTopik[] {
  const per = new Map<string, boolean[]>()
  for (const j of jawabanCek) per.set(j.topikId, [...(per.get(j.topikId) ?? []), j.benar])
  return [...per.entries()]
    .map(([topikId, b]) => ({
      topikId,
      persenTryout: dasar.find((d) => d.topikId === topikId) ? Math.round((dasar.find((d) => d.topikId === topikId)!.skor) * 100) : null,
      persenCek: Math.round((b.filter(Boolean).length / b.length) * 100),
      soal: b.length,
    }))
    .sort((a, b) => a.topikId.localeCompare(b.topikId))
}

export const LABEL_TAHAP: Record<Tahap, string> = { mulai: 'Mulai dilatih', lancar: 'Makin lancar', kuat: 'Sudah kuat' }

export interface MasukanPesan {
  nama: string
  hariKe: number
  hariLagi: number | null
  /** Nama topik + data kemajuannya, urut dari yang paling perlu perhatian. */
  topik: { nama: string; kemajuan: KemajuanTopik }[]
  cek: { hari: number; topik: { nama: string; persenTryout: number | null; persenCek: number }[] } | null
  /** Tes Perkembangan yang sudah dikerjakan (soal baru, indikator sama dengan Try Out 1). */
  tes?: { nomor: number; persenTes: number; persenTryout: number | null }[]
}

/** Teks WhatsApp untuk orang tua. Jujur bahwa ini kemajuan latihan, bukan nilai TKA. */
export function susunPesanKemajuan(m: MasukanPesan): string {
  const baris: string[] = []
  baris.push(`Assalamu'alaikum Bapak/Ibu. Ringkasan latihan Persiapan TKA ${m.nama}:`)
  baris.push(`• Sudah menjalani ${Math.max(0, m.hariKe - 1)} hari latihan${m.hariLagi !== null && m.hariLagi > 0 ? `, ${m.hariLagi} hari lagi menuju TKA` : ''}.`)
  const bergerak = m.topik.filter((t) => t.kemajuan.tahap === 'lancar' || t.kemajuan.tahap === 'kuat')
  const dilatih = m.topik.filter((t) => t.kemajuan.tahap === 'mulai' || t.kemajuan.tahap === null)
  if (bergerak.length > 0) baris.push(`• Mulai lancar: ${bergerak.map((t) => t.nama).join('; ')}.`)
  if (dilatih.length > 0) baris.push(`• Masih terus dilatih: ${dilatih.map((t) => t.nama).join('; ')}.`)
  if (m.cek && m.cek.topik.length > 0) {
    baris.push(`• Cek kemajuan (hari ke-${m.cek.hari}):`)
    for (const t of m.cek.topik) baris.push(`   - ${t.nama}: ${t.persenTryout !== null ? `${t.persenTryout}% di try out → ` : ''}${t.persenCek}% di cek`)
  }
  for (const t of m.tes ?? []) {
    const banding = t.persenTryout === null ? '' : t.persenTes > t.persenTryout ? ` (di try out pertama: ${t.persenTryout}%, naik ${t.persenTes - t.persenTryout} poin)` : t.persenTes < t.persenTryout ? ` (di try out pertama: ${t.persenTryout}%; soalnya baru dan lebih bervariasi, jadi angkanya bisa bergerak naik turun)` : ` (sama dengan try out pertama: ${t.persenTryout}%)`
    baris.push(`• Tes Perkembangan ${t.nomor}: soal baru dijawab benar ${t.persenTes}%${banding}.`)
  }
  baris.push('Catatan: ini gambaran kemajuan latihan dari soal-soal yang dikerjakan, bukan prediksi nilai TKA.')
  return baris.join('\n')
}
