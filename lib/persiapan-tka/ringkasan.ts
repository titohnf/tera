import { hitungWaktu } from './jadwal.ts'
import { riwayatTopik, susunKabar, TITIK_TERAKHIR, type JawabanBertanggal } from './kabar.ts'
import { hitungKemajuan, MIN_DATA, type JawabanTopik } from './kemajuan.ts'
import { sudahKuat, topikAktif } from './pemilih.ts'
import { jalurDasar } from './jalur-dasar.ts'
import { pilihLayarHasil } from './layar-hasil.ts'
import { nilaiPaket, type PaketNilai } from './posisi.ts'
import { keadaanTopik, susunTopik } from './putaran.ts'
import { skorPerTopik } from './skor-topik.ts'
import { hariTes, JUDUL_TRYOUT_1, KATA_SUMBER, selisihTanggal, tanggalWibIso, TOPIK_BANK, type BarisJawab, type BarisSesi, type HasilTryout, type Statik } from './dasar.ts'
import type { CekAkhirTampil, HariPekan, KemajuanTampil, RingkasanRencana, StatusHariPekan } from './tipe.ts'

const NAMA_HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

/** Senin sampai Minggu pekan yang memuat `hariIni` (YYYY-MM-DD, WIB). `selesaiPer`: tanggal -> 'latihan' | 'istirahat'. */
export function susunPekan(hariIni: string, selesaiPer: Map<string, string>): HariPekan[] {
  const d = new Date(`${hariIni}T00:00:00Z`)
  const sejakSenin = (d.getUTCDay() + 6) % 7
  return Array.from({ length: 7 }, (_, i) => {
    const t = new Date(d.getTime() + (i - sejakSenin) * 86400000)
    const tanggal = t.toISOString().slice(0, 10)
    const jenis = selesaiPer.get(tanggal)
    const status: StatusHariPekan = jenis === 'istirahat' ? 'istirahat' : jenis ? 'selesai' : tanggal === hariIni ? 'hariIni' : tanggal < hariIni ? 'lewat' : 'depan'
    return { tanggal, nama: NAMA_HARI[t.getUTCDay()], angka: t.getUTCDate(), status }
  })
}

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
  // Angka yang DITAMPILKAN sebagai "try out" hanya dari Try Out 1; `skor` mencampur semua tes dan dipakai memilih soal.
  const awal = (paket as (PaketNilai & { judul: string })[]).filter((p) => p.judul === JUDUL_TRYOUT_1)
  const skorAwal = awal.length > 0 ? skorPerTopik(awal, peta, KATA_SUMBER) : skor
  const waktu = hitungWaktu(b.mulai, b.tanggalTka, b.hariIni)

  const semua: (JawabanTopik & JawabanBertanggal)[] = []
  for (const j of b.jawab) {
    const t = topikDari.get(j.butir_id)
    if (t) semua.push({ topikId: t, benar: j.benar, hariIni: tanggalWibIso(j.dijawab_pada) === b.hariIni })
  }
  // Topik yang "sedang diperkuat" = topik aktif menurut rantai prasyarat, sama dengan yang dipilih untuk sesi dan tampil di Perjalananmu.
  const riwayat = riwayatTopik(semua)
  const riwayatLama = riwayatTopik(semua, false)
  const urut = topikAktif(skor, riwayat, prasyarat, TOPIK_BANK)
  const kuatDari = (r: Map<string, boolean[]>) => new Set(TOPIK_BANK.filter((t) => sudahKuat(t, skor, r)))
  const kuat = kuatDari(riwayat)
  const kabar = susunKabar({ jawaban: semua, kuatSebelum: kuatDari(riwayatLama), kuatSesudah: kuat, aktifSebelum: topikAktif(skor, riwayatLama, prasyarat, TOPIK_BANK), aktifSesudah: urut })
  const dipantau = new Set(urut)
  const kem = hitungKemajuan(semua, skorAwal)
  for (const k of kem) if (k.terlatih >= MIN_DATA) dipantau.add(k.topikId)
  const kemajuan: KemajuanTampil[] = kem
    .filter((k) => dipantau.has(k.topikId))
    .sort((a, c) => (a.persenTryout ?? 101) - (c.persenTryout ?? 101))
    .slice(0, 6)
    .map((k) => ({ nama: nama.get(k.topikId) ?? k.topikId, persenTryout: k.persenTryout, persenLatihan: k.persenLatihan, tahap: k.tahap, terlatih: k.terlatih }))

  const selesaiPer = new Map<string, string>()
  for (const x of b.sesi) {
    if (!x.selesai_pada) continue
    const h = tanggalWibIso(x.selesai_pada)
    if (selesaiPer.get(h) !== 'latihan') selesaiPer.set(h, x.jenis === 'istirahat' && !hariTes(x.alasan) ? 'istirahat' : 'latihan')
  }
  const terakhir = [...selesaiPer.keys()].sort().pop()
  const keadaan = keadaanTopik(b.jawab, topikDari)
  const topik = susunTopik(b)
  return {
    mulai: b.mulai,
    tanggalTka: b.tanggalTka,
    pekan: susunPekan(b.hariIni, selesaiPer),
    hariLatihan: [...selesaiPer.values()].filter((v) => v === 'latihan').length,
    soalDikerjakan: b.jawab.length,
    salahBeruntun: salahBeruntun(b.jawab),
    hariTerlewat: terakhir ? selisihTanggal(terakhir, b.hariIni) : null,
    hariKe: b.hariKe,
    hariLagi: waktu.hariLagi,
    bagianLewat: waktu.bagianLewat,
    topikLemah: urut.map((id) => ({
      nama: nama.get(id) ?? id,
      persen: Math.round((skor.find((s) => s.topikId === id)?.skor ?? 0) * 100),
    })),
    kemajuan,
    topik,
    layarHasil: pilihLayarHasil({ topik: keadaan, hariIni: b.hariIni, nama, aktif: urut }),
    ulanganHariIni: Math.max(0, b.jawab.filter((j) => j.bagian !== 'tantangan' && tanggalWibIso(j.dijawab_pada) === b.hariIni).length - topik.reduce((n, t) => n + t.tambahHariIni, 0)),
    jalurDasar: jalurDasar({ nilaiAwal: nilaiPaket(awal[0] ?? null), sesi: b.sesi, jawab: b.jawab, topik: keadaan }),
    dilatih: urut.map((id) => ({ nama: nama.get(id) ?? id, terakhir: (riwayat.get(id) ?? []).slice(-TITIK_TERAKHIR) })),
    jumlahKuat: kuat.size,
    jumlahTopik: TOPIK_BANK.length,
    soalBenar: b.jawab.filter((j) => j.benar).length,
    kabar: kabar.map((x) => ({ jenis: x.jenis, nama: nama.get(x.topikId) ?? x.topikId })),
    trialSampai: b.siswaBimbel ? null : b.trialSampai,
    belumMulai: !!b.belumMulai,
    siswaBimbel: !!b.siswaBimbel,
    buktiDikirim: !!b.buktiDikirim,
    cekAkhir: b.cekAkhir,
  }
}
