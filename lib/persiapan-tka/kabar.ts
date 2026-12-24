/**
 * "Yang bertambah hari ini": kabar kemajuan yang benar-benar terjadi di sesi hari ini — fungsi MURNI.
 * Tidak ada kabar yang dikarang: bila tidak ada yang berubah, daftarnya kosong dan layarnya cukup menampilkan hasil sesi.
 */
export type JenisKabar = 'kuat' | 'terbuka' | 'bangkit' | 'pertama'
export interface Kabar {
  jenis: JenisKabar
  topikId: string
}

export interface JawabanBertanggal {
  topikId: string
  benar: boolean
  hariIni: boolean
}

export const MAKS_KABAR = 3
/** Berapa jawaban terakhir per topik yang ditampilkan sebagai lingkaran; sama dengan jendela penguasaan di pemilih soal. */
export const TITIK_TERAKHIR = 5

export function riwayatTopik(jawaban: readonly JawabanBertanggal[], denganHariIni = true): Map<string, boolean[]> {
  const per = new Map<string, boolean[]>()
  for (const j of jawaban) if (denganHariIni || !j.hariIni) per.set(j.topikId, [...(per.get(j.topikId) ?? []), j.benar])
  return per
}

/** `jawaban` urut dari yang terlama. `kuat*` dan `aktif*` dihitung pemanggil dengan aturan pemilih soal, sebelum dan sesudah hari ini. */
export function susunKabar(m: {
  jawaban: readonly JawabanBertanggal[]
  kuatSebelum: ReadonlySet<string>
  kuatSesudah: ReadonlySet<string>
  aktifSebelum: readonly string[]
  aktifSesudah: readonly string[]
}): Kabar[] {
  const lama = riwayatTopik(m.jawaban, false)
  const benarHariIni = [...new Set(m.jawaban.filter((j) => j.hariIni && j.benar).map((j) => j.topikId))]
  if (!m.jawaban.some((j) => j.hariIni)) return []
  const kuat = benarHariIni.filter((t) => m.kuatSesudah.has(t) && !m.kuatSebelum.has(t))
  const terbuka = kuat.length > 0 ? m.aktifSesudah.filter((t) => !m.aktifSebelum.includes(t) && !lama.has(t)) : []
  const sisa = benarHariIni.filter((t) => !kuat.includes(t))
  const bangkit = sisa.filter((t) => lama.get(t)?.at(-1) === false)
  const pertama = sisa.filter((t) => !lama.has(t))
  const jadi = (jenis: JenisKabar, ids: string[]) => ids.map((topikId): Kabar => ({ jenis, topikId }))
  return [...jadi('kuat', kuat), ...jadi('terbuka', terbuka), ...jadi('bangkit', bangkit), ...jadi('pertama', pertama)].slice(0, MAKS_KABAR)
}
