/**
 * Langkah menuju TKA: empat fase menurut tanggal rencana — fungsi MURNI.
 * Fase 1 Menguatkan dasar (sampai 2 minggu), 2 Membuka topik lanjutan (sampai Tes Perkembangan 1, hari ke-28 atau H-30),
 * 3 Latihan soal format TKA (sampai ±12 hari sebelum TKA; Tes 2 di H-16), 4 Tenang menuju TKA (H-11 sampai H-1).
 */
import { H_TES_1, HARI_TES_1, jadwalTes, MIN_PROGRAM_PENUH } from './tes.ts'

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
/** Kurang dari ini jarak antar try out dirapatkan dan langkahnya tiga, bukan empat. Sama dengan syarat di `tes.ts`. */
export const HARI_RENCANA_PENUH = MIN_PROGRAM_PENUH

/** Apakah waktunya terlalu pendek untuk rencana empat langkah. */
export const rencanaRingkas = (mulai: string, tanggalTka: string) => lamaProgram(mulai, tanggalTka) < HARI_RENCANA_PENUH
const lamaProgram = (mulai: string, tanggalTka: string) => Math.round((hari(tanggalTka) - hari(mulai)) / 86400000)

/** Lama dalam kata: dibulatkan, karena layarnya belum bertanggal. */
const lama = (n: number) => (n < 7 ? `${n} hari` : n < 10 ? '1 minggu' : n < 13 ? '10 hari' : `${Math.round(n / 7)} minggu`)
const TENANG = 'Tanpa topik baru, dan latihannya makin ringan.'

/**
 * Perkiraan tanggal Try Out 2, dihitung ulang tiap hari: hari latihan ke-28 bila sejak hari latihan berikutnya anak tidak absen
 * lagi, paling lambat H-30. Rencana ringkas memakai harinya di `jadwalTes`. `hariKe` = nomor hari latihan berikutnya.
 */
export function perkiraanTryOut2(a: { hariIni: string; mulai: string; hariKe: number; selesaiHariIni: boolean; tanggalTka: string }): string {
  const besok = a.selesaiHariIni ? tambahHari(a.hariIni, 1) : a.hariIni
  const berikut = besok < a.mulai ? a.mulai : besok
  if (rencanaRingkas(a.mulai, a.tanggalTka)) {
    const pada = tambahHari(a.tanggalTka, -jadwalTes(lamaProgram(a.mulai, a.tanggalTka)).dua)
    return pada > berikut ? pada : berikut
  }
  const buka = tambahHari(berikut, Math.max(0, HARI_TES_1 - a.hariKe))
  const batas = tambahHari(a.tanggalTka, -H_TES_1)
  return buka < batas ? buka : batas > berikut ? batas : berikut
}

/** Tanggal Try Out 3 dijadwalkan. */
export const tanggalTryOut3 = (mulai: string, tanggalTka: string) => tambahHari(tanggalTka, -jadwalTes(lamaProgram(mulai, tanggalTka)).tiga)

/** `tryOut2`: tanggal Try Out 2 dikerjakan, atau perkiraannya. Tanpa itu dihitung dari tanggal mulai. */
export function susunFase(mulai: string, tanggalTka: string, tryOut2?: string | null): FasePeta[] {
  const akhir = tambahHari(tanggalTka, -1)
  const tenangDari = tambahHari(tanggalTka, -HARI_TENANG)
  if (rencanaRingkas(mulai, tanggalTka)) {
    // Fase pertama berakhir di hari Try Out 2, fase kedua di hari Try Out 3 (atau saat fase tenang tiba).
    const panjang = lamaProgram(mulai, tanggalTka)
    const { dua, tiga } = jadwalTes(panjang)
    const batas = Math.min(tiga, HARI_TENANG + 1)
    const fase: Omit<FasePeta, 'no'>[] = []
    if (panjang >= dua) {
      fase.push({ judul: 'Menguatkan yang paling perlu', isi: 'Kita mulai dari topik yang paling kamu perlukan.', rentang: `${lama(panjang - dua + 1)} pertama`, tes: 1, dari: mulai, sampai: tambahHari(tanggalTka, -dua) })
      fase.push({ judul: 'Latihan soal format TKA', isi: 'Makin sering bertemu bentuk soal seperti di TKA.', rentang: `${lama(dua - batas)} berikutnya`, tes: 2, dari: tambahHari(tanggalTka, 1 - dua), sampai: tambahHari(tanggalTka, -batas) })
    }
    const tenang = panjang >= dua ? batas - 1 : panjang
    fase.push({ judul: 'Tenang menuju TKA', isi: TENANG, rentang: panjang >= dua ? `Sekitar ${lama(tenang)} terakhir` : 'Sampai hari TKA', dari: tambahHari(tanggalTka, -tenang), sampai: akhir })
    return fase.map((f, i) => ({ no: i + 1, ...f }))
  }
  // Dua fase pertama berakhir saat Try Out 2 dibuka: hari ke-28 atau H-30, mana yang lebih dulu.
  const selisih = (t: string) => Math.round((hari(t) - hari(mulai)) / 86400000)
  const sebelumTes = tryOut2 ? Math.max(2, Math.min(selisih(tryOut2) + 1, selisih(tenangDari) - 1)) : Math.min(HARI_TES_1, selisih(tanggalTka) - H_TES_1)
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
