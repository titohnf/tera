import { hitungWaktu } from './jadwal.ts'
import { topikAktif, urutanTopik } from './pemilih.ts'
import { jalurDasar } from './jalur-dasar.ts'
import { pilihLayarHasil } from './layar-hasil.ts'
import { nilaiPaket, type PaketNilai } from './nilai-paket.ts'
import { keadaanTopik, susunTopik } from './putaran.ts'
import { skorPerTopik } from './skor-topik.ts'
import { hariTes, JUDUL_TRYOUT_1, KATA_SUMBER, riwayatPerTopik, selisihTanggal, tanggalWibIso, TOPIK_BANK, type BarisJawab, type BarisSesi, type HasilTryout, type Statik } from './dasar.ts'
import { hasilHari } from './progres.ts'
import { nomorTesDari } from './judul-tes.ts'
import type { CekAkhirTampil, HariPekan, HasilHari, RingkasanRencana, StatusHariPekan } from './tipe.ts'

const NAMA_HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

/** Senin sampai Minggu pekan yang memuat `hariIni` (YYYY-MM-DD, WIB). `selesaiPer`: tanggal -> 'latihan' | 'istirahat'. */
export function susunPekan(hariIni: string, selesaiPer: ReadonlyMap<string, string>, isi: { hasil?: (tanggal: string) => HasilHari | null; tryOut?: ReadonlySet<string> } = {}): HariPekan[] {
  const d = new Date(`${hariIni}T00:00:00Z`)
  const sejakSenin = (d.getUTCDay() + 6) % 7
  return Array.from({ length: 7 }, (_, i) => {
    const t = new Date(d.getTime() + (i - sejakSenin) * 86400000)
    const tanggal = t.toISOString().slice(0, 10)
    const jenis = selesaiPer.get(tanggal)
    const status: StatusHariPekan = jenis === 'istirahat' ? 'istirahat' : jenis ? 'selesai' : tanggal === hariIni ? 'hariIni' : tanggal < hariIni ? 'lewat' : 'depan'
    return { tanggal, nama: NAMA_HARI[t.getUTCDay()], angka: t.getUTCDate(), status, ini: tanggal === hariIni, hasil: isi.hasil?.(tanggal) ?? null, tryOut: isi.tryOut?.has(tanggal) ?? false }
  })
}

/** Tanggal WIB yang sesinya selesai, dan isinya. Hari yang diisi try out terhitung hari latihan. */
export function hariSelesai(sesi: readonly BarisSesi[]): Map<string, 'latihan' | 'istirahat'> {
  const per = new Map<string, 'latihan' | 'istirahat'>()
  for (const x of sesi) {
    if (!x.selesai_pada) continue
    const h = tanggalWibIso(x.selesai_pada)
    if (per.get(h) !== 'latihan') per.set(h, x.jenis === 'istirahat' && !hariTes(x.alasan) ? 'istirahat' : 'latihan')
  }
  return per
}
export const jumlahHariLatihan = (per: ReadonlyMap<string, string>) => [...per.values()].filter((v) => v === 'latihan').length

function salahBeruntun(jawab: readonly BarisJawab[]): number {
  let n = 0
  while (n < jawab.length && !jawab[jawab.length - 1 - n].benar) n++
  return n
}

export interface BahanRingkasan {
  hariKe: number
  mulai: string
  tanggalTka: string | null
  trialSampai: string | null
  belumMulai?: boolean
  siswaBimbel?: boolean
  buktiDikirim?: boolean
  sesi: readonly BarisSesi[]
  jawab: readonly BarisJawab[]
  hasil: HasilTryout
  statik: Statik
  cekAkhir: CekAkhirTampil[]
  /** Hari ini (WIB, YYYY-MM-DD). */
  hariIni: string
}

/** Ringkasan kemajuan dari data yang sudah di tangan: MURNI, tanpa membaca apa pun lagi. */
export function susunRingkasan(b: BahanRingkasan): RingkasanRencana {
  const { peta, prasyarat, nama, topikDari } = b.statik
  const paket = b.hasil?.paket ?? []
  const skor = skorPerTopik(paket, peta, KATA_SUMBER)
  const awal = (paket as (PaketNilai & { judul: string })[]).find((p) => p.judul === JUDUL_TRYOUT_1) ?? null
  const waktu = hitungWaktu(b.mulai, b.tanggalTka, b.hariIni)

  // Topik yang sedang dilatih = topik aktif menurut rantai prasyarat, sama dengan yang dipilih untuk sesi.
  const riwayat = riwayatPerTopik(b.jawab, topikDari)
  const urut = topikAktif(skor, riwayat, prasyarat, TOPIK_BANK)

  const selesaiPer = hariSelesai(b.sesi)
  const terakhir = [...selesaiPer.keys()].sort().pop()
  const hariTryOut = new Set((paket as { judul: string; dikirim: string | null }[]).flatMap((p) => (p.dikirim && (p.judul === JUDUL_TRYOUT_1 || nomorTesDari(p.judul)) ? [tanggalWibIso(p.dikirim)] : [])))
  const keadaan = keadaanTopik(b.jawab, topikDari)
  const topik = susunTopik(b)
  return {
    mulai: b.mulai,
    tanggalTka: b.tanggalTka,
    pekan: susunPekan(b.hariIni, selesaiPer, { hasil: (t) => hasilHari(b.jawab, t, topikDari, nama), tryOut: hariTryOut }),
    hariLatihan: jumlahHariLatihan(selesaiPer),
    soalDikerjakan: b.jawab.length,
    salahBeruntun: salahBeruntun(b.jawab),
    hariTerlewat: terakhir ? selisihTanggal(terakhir, b.hariIni) : null,
    hariKe: b.hariKe,
    hariLagi: waktu.hariLagi,
    bagianLewat: waktu.bagianLewat,
    topikAktif: urut.map((id) => nama.get(id) ?? id),
    topik,
    urutanTopik: urutanTopik(skor, riwayat, prasyarat, TOPIK_BANK),
    layarHasil: pilihLayarHasil({ topik: keadaan, hariIni: b.hariIni, nama, aktif: urut }),
    ulanganHariIni: Math.max(0, b.jawab.filter((j) => j.bagian !== 'tantangan' && tanggalWibIso(j.dijawab_pada) === b.hariIni).length - topik.reduce((n, t) => n + t.tambahHariIni, 0)),
    jalurDasar: jalurDasar({ nilaiAwal: nilaiPaket(awal), sesi: b.sesi, jawab: b.jawab, topik: keadaan }),
    trialSampai: b.siswaBimbel ? null : b.trialSampai,
    belumMulai: !!b.belumMulai,
    siswaBimbel: !!b.siswaBimbel,
    buktiDikirim: !!b.buktiDikirim,
    cekAkhir: b.cekAkhir,
  }
}
