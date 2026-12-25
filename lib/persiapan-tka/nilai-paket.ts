import type { PaketBerskor } from './skor-topik.ts'

export interface PaketNilai extends PaketBerskor {
  soal: PaketBerskor['soal'] & readonly { bobot: number; skor: number }[]
}

/** Nilai 0–100 seluruh soal paket (jumlah skor / jumlah bobot). */
export function nilaiPaket(p: PaketNilai | null): number | null {
  if (!p) return null
  let skor = 0
  let bobot = 0
  for (const s of p.soal) {
    if (s.bobot <= 0) continue
    skor += Math.min(s.bobot, Math.max(0, s.skor))
    bobot += s.bobot
  }
  return bobot > 0 ? Math.round((skor / bobot) * 100) : null
}
