import { BUTIR_SESI_PENDEK, hariUntukPemilih, isiMengulangDasar, modeSesudahAbsen, soalLama, type ModeAbsen } from './absen.ts'
import { BUTIR_SESI_RINGAN, hitungWaktu, modeMenjelangTka } from './jadwal.ts'
import { rapikanIsi, soalLamaBoleh } from './isi-putaran.ts'
import { SOAL_ULANGAN_KUAT } from './hasil-tryout.ts'
import { jalurDasar } from './jalur-dasar.ts'
import { keadaanTopik } from './putaran.ts'
import { pilihSesi, UKURAN_SESI, type Butir, type SkorTopik } from './pemilih.ts'
import { riwayatPerTopik, selisihTanggal, tanggalSelesaiTerakhir, type BarisJawab, type BarisSesi, type Statik } from './dasar.ts'
import type { Bagian } from './tipe.ts'

export interface BahanSesi {
  learnerId: string
  hariKe: number
  hariIni: string
  mulai: string
  tanggalTka: string | null
  sesi: readonly BarisSesi[]
  jawab: readonly BarisJawab[]
  skor: SkorTopik[]
  /** Nilai Try Out 1 (0–100), penentu jalur dasar. */
  nilaiAwal: number | null
  statik: Statik
  /** Topik kuat yang hasilnya di try out terbaru di bawah setengah: beberapa soalnya muncul sekali lagi. */
  ulangTryout?: readonly string[]
}

export interface RancanganSesi {
  jenis: string
  butirIds: string[]
  bagian: Record<string, Bagian>
  catatan: string[]
  mode: ModeAbsen | null
  /** Tiga hari terakhir sebelum TKA: tanpa soal. */
  tenang: boolean
}

/** Soal ulangan sebuah topik kuat: yang belum pernah dilihat, tingkat sedang dulu. */
function soalUlangan(bank: readonly Butir[], tertutup: ReadonlySet<string>, topikId: string): Butir[] {
  const jauh = (b: Butir) => (b.bloom === 3 || b.bloom === 4 ? 0 : b.bloom <= 2 ? 1 : 2)
  return bank
    .filter((b) => b.topikId === topikId && b.peruntukan !== 'ujian' && !tertutup.has(b.id))
    .sort((a, b) => jauh(a) - jauh(b) || (a.id < b.id ? -1 : 1))
    .slice(0, SOAL_ULANGAN_KUAT)
}

/** Menyusun isi sesi hari ini dari riwayat anak: MURNI. Null bila benar-benar tidak ada soal yang bisa diberikan. */
export function susunSesiBaru(m: BahanSesi): RancanganSesi | null {
  const { bank, topikDari, prasyarat } = m.statik
  const sudahDilihat = new Set<string>()
  const terakhir = new Map<string, number>()
  for (const s of m.sesi) {
    for (const id of s.butir_ids) {
      sudahDilihat.add(id)
      const t = topikDari.get(id)
      if (t) terakhir.set(t, Math.max(terakhir.get(t) ?? 0, s.hari_ke))
    }
  }
  const hariSesi = new Map(m.sesi.map((x) => [x.id, x.hari_ke]))
  const salahTerakhir = new Map<string, number>()
  for (const j of m.jawab) {
    const t = topikDari.get(j.butir_id)
    const h = hariSesi.get(j.sesi_id)
    if (t && h && !j.benar) salahTerakhir.set(t, Math.max(salahTerakhir.get(t) ?? 0, h))
  }
  const riwayat = riwayatPerTopik([...m.jawab].sort((a, b) => (hariSesi.get(a.sesi_id) ?? 0) - (hariSesi.get(b.sesi_id) ?? 0)), topikDari)
  // Topik kuat dari latihan: tiga jawaban terakhir di topik itu benar semua (menaikkan tingkat soal berikutnya).
  const topikKuat = new Set([...riwayat].filter(([, r]) => r.length >= 3 && r.slice(-3).every(Boolean)).map(([t]) => t))
  const jatuhTempo = [...salahTerakhir].filter(([, h]) => m.hariKe - h >= 3).map(([t]) => t)

  const waktu = hitungWaktu(m.mulai, m.tanggalTka, m.hariIni)
  const menjelang = modeMenjelangTka(waktu.hariLagi)
  const selesaiTerakhir = tanggalSelesaiTerakhir(m.sesi)
  const hariTertunda = selesaiTerakhir ? selisihTanggal(selesaiTerakhir, m.hariIni) : 0
  const topik = keadaanTopik(m.jawab, topikDari)
  const soalLamaLagi = soalLamaBoleh({ bank, jawab: m.jawab, sudahDilihat, topik, hariIni: m.hariIni })
  const tertutup = new Set([...sudahDilihat].filter((id) => !soalLamaLagi.has(id)))
  const benih = Number.parseInt(m.learnerId.replace(/-/g, '').slice(0, 7), 16)
  let pilihan = pilihSesi({
    hariKe: menjelang === 'tenang' ? 7 : menjelang === 'biasa' ? hariUntukPemilih(m.hariKe, hariTertunda) : m.hariKe,
    skorTopik: m.skor,
    // Ringan (H-7..H-4): hanya topik yang sudah pernah dikerjakan, tanpa topik baru. Tenang (H-3..ujian): tanpa soal.
    butir: menjelang === 'ringan' && terakhir.size > 0 ? bank.filter((b) => terakhir.has(b.topikId)) : bank,
    sudahDilihat: tertutup,
    terakhirDikerjakan: terakhir,
    jatuhTempo,
    benih,
    topikKuat,
    riwayat,
    prasyarat,
    progres: waktu.bagianLewat ?? undefined,
    hariSisa: waktu.hariLagi ?? undefined,
  })
  const istirahat = pilihan.jenis === 'istirahat'

  // Sesudah tidak hadir: 3–6 hari = sesi pendek; 7 hari atau lebih = mengulang dasar (hanya soal yang pernah
  // dilihat, yang dulu salah didahulukan), tanpa soal baru. Menjelang TKA tetap memakai aturan ringan/tenang.
  let mode = modeSesudahAbsen({ menjelangTka: menjelang, hariIstirahat: istirahat, hariTertunda, adaRiwayat: sudahDilihat.size > 0 })
  const salahId = new Set(m.jawab.filter((j) => !j.benar).map((j) => j.butir_id))
  const semuaPilihan = () => [...pilihan.pemanasan, ...pilihan.inti, ...pilihan.ulang]
  if (mode === 'pendek') {
    const isi = semuaPilihan().slice(0, BUTIR_SESI_PENDEK)
    pilihan = { ...pilihan, pemanasan: [], inti: isi, ulang: [], alasan: [...pilihan.alasan, `tidak hadir ${hariTertunda} hari: sesi pendek ${isi.length} butir`] }
  } else if (mode === 'ulang') {
    const isi = isiMengulangDasar(bank, sudahDilihat, salahId)
    pilihan = { ...pilihan, pemanasan: [], inti: [], ulang: isi, alasan: [...pilihan.alasan, `tidak hadir ${hariTertunda} hari: mengulang dasar ${isi.length} butir`] }
  } else if (menjelang === 'ringan' && !istirahat) {
    const isi = semuaPilihan().slice(0, BUTIR_SESI_RINGAN)
    pilihan = { ...pilihan, pemanasan: [], inti: isi, ulang: [], alasan: [...pilihan.alasan, `menjelang TKA: sesi ringan ${isi.length} butir`] }
  }
  // Topik kuat yang meleset di try out: 3 soal baru di ujung sesi, satu topik per sesi. Tidak dihitung ke putaran.
  const soalUlang = !istirahat && mode === null && menjelang === 'biasa' ? (m.ulangTryout ?? []).map((t) => soalUlangan(bank, tertutup, t)).find((x) => x.length > 0) : undefined
  if (soalUlang) {
    const simpan = semuaPilihan().filter((b) => b.topikId !== soalUlang[0].topikId).slice(0, UKURAN_SESI - soalUlang.length)
    const milik = (l: Butir[]) => l.filter((b) => simpan.includes(b))
    pilihan = { ...pilihan, pemanasan: milik(pilihan.pemanasan), inti: [...milik(pilihan.inti), ...milik(pilihan.ulang), ...soalUlang], ulang: [], alasan: [...pilihan.alasan, `${soalUlang[0].topikId}: ${soalUlang.length} soal ulangan sesudah try out`] }
  }
  // Soal baru ditukar supaya tingkatnya cocok dengan tempatnya di putaran atau cek ingatan. Sesi mengulang dibiarkan.
  if (!istirahat && mode !== 'ulang' && semuaPilihan().length > 0) {
    const { butir, asal, catatan } = rapikanIsi({
      pilihan: semuaPilihan(),
      bank,
      sudahDilihat: tertutup,
      soalLama: soalLamaLagi,
      topik,
      riwayat,
      hariIni: m.hariIni,
      progres: waktu.bagianLewat ?? Math.min(1, (m.hariKe - 1) / 95),
      batasiTerbuka: pilihan.jenis === 'biasa' && !jalurDasar({ nilaiAwal: m.nilaiAwal, sesi: m.sesi, jawab: m.jawab, topik }),
      benih: benih + m.hariKe,
    })
    const a = pilihan.pemanasan.length
    const i = a + pilihan.inti.length
    const bagianDi = (dari: number, sampai: number) => butir.filter((_, k) => asal[k] >= dari && asal[k] < sampai)
    // Label "ulang" = soal lama yang tidak dihitung ke putaran. Soal lama yang memang boleh dihitung lagi masuk bagian inti.
    const hanyaUlangan = (b: Butir) => tertutup.has(b.id)
    pilihan = {
      ...pilihan,
      pemanasan: bagianDi(0, a).filter((b) => !hanyaUlangan(b)),
      inti: [...bagianDi(a, i).filter((b) => !hanyaUlangan(b)), ...bagianDi(i, Infinity).filter((b) => soalLamaLagi.has(b.id))],
      ulang: [...bagianDi(i, Infinity).filter((b) => !hanyaUlangan(b) && !soalLamaLagi.has(b.id)), ...butir.filter(hanyaUlangan)],
      alasan: [...pilihan.alasan, ...catatan],
    }
  }
  // Soal baru habis: ulangi soal yang dulu salah (lalu yang lain) daripada berhenti.
  if (!istirahat && semuaPilihan().length === 0) {
    const isi = soalLama(bank, sudahDilihat, salahId).slice(0, UKURAN_SESI)
    if (isi.length === 0) return null
    mode = 'habis'
    pilihan = { ...pilihan, pemanasan: [], inti: [], ulang: isi, alasan: [...pilihan.alasan, `soal baru habis: mengulang ${isi.length} butir`] }
  }
  const bagian: Record<string, Bagian> = {}
  for (const nama of ['pemanasan', 'inti', 'ulang'] as const) for (const b of pilihan[nama]) bagian[b.id] = nama
  return { jenis: pilihan.jenis, butirIds: semuaPilihan().map((b) => b.id), bagian, catatan: pilihan.alasan, mode, tenang: menjelang === 'tenang' }
}
