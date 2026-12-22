/**
 * Skor per TOPIK dari hasil try out, untuk pemilih sesi harian — fungsi MURNI.
 *
 * Hasil try out dikenal per soal dengan nomor indikator TKA; pemilih butuh skor per topik Misi.
 * Jembatannya tabel `tka_peta_indikator_topik` (migrasi 280). Aturan yang disengaja:
 * - Hanya soal berindikator dari mapel/jenjang yang diminta (sumber memuat "SD Matematika", dst.).
 * - Bobot pemetaan: langsung 1, sebagian 0,5, kosong 0,25. Topik yang hanya terhubung "kosong" ke
 *   indikator yang gagal tetap tampak lemah, tetapi tidak mengalahkan topik yang jelas lemah.
 * - `jumlahButir` = banyaknya soal yang menyumbang (bukan bobot), karena ambang "data cukup" di
 *   pemilih bicara soal. Banyak try out digabung: lebih banyak soal = skor lebih stabil.
 */
import type { SkorTopik } from './pemilih'

export interface SoalBerindikator {
  bobot: number
  skor: number
  kompetensi: { indikator: { nomor: number | null }; sumber?: string } | null
}

export interface PaketBerskor {
  soal: readonly SoalBerindikator[]
}

export interface BarisPeta {
  indikator: number
  topikId: string
  kekuatan: 'langsung' | 'sebagian' | 'kosong'
}

const BOBOT_PETA: Record<BarisPeta['kekuatan'], number> = { langsung: 1, sebagian: 0.5, kosong: 0.25 }

/** `kataSumber` mis. "SD Matematika": harus muncul di `kompetensi.sumber` soal itu. */
export function skorPerTopik(paket: readonly PaketBerskor[], peta: readonly BarisPeta[], kataSumber: string): SkorTopik[] {
  const perIndikator = new Map<number, BarisPeta[]>()
  for (const b of peta) perIndikator.set(b.indikator, [...(perIndikator.get(b.indikator) ?? []), b])

  const akum = new Map<string, { bobotSkor: number; bobotTotal: number; jumlah: number }>()
  for (const p of paket) {
    for (const s of p.soal) {
      const nomor = s.kompetensi?.indikator.nomor
      if (nomor == null || s.bobot <= 0) continue
      if (!(s.kompetensi?.sumber ?? '').includes(kataSumber)) continue
      const baris = perIndikator.get(nomor)
      if (!baris) continue
      const pecahan = Math.min(1, Math.max(0, s.skor / s.bobot))
      for (const b of baris) {
        const w = BOBOT_PETA[b.kekuatan]
        const a = akum.get(b.topikId) ?? { bobotSkor: 0, bobotTotal: 0, jumlah: 0 }
        a.bobotSkor += w * pecahan
        a.bobotTotal += w
        a.jumlah += 1
        akum.set(b.topikId, a)
      }
    }
  }
  return [...akum.entries()]
    .map(([topikId, a]) => ({ topikId, skor: a.bobotTotal > 0 ? a.bobotSkor / a.bobotTotal : 0, jumlahButir: a.jumlah }))
    .sort((x, y) => x.topikId.localeCompare(y.topikId))
}
