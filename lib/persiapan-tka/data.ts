import { createAdminClient } from '@/lib/supabase/server-admin'
import { bersihkanPembahasan } from '@/lib/tryout/bersihkan-pembahasan'
import type { HasilPesertaRpc } from '@/lib/tryout/ringkas-hasil'
import { HARI_TES_1, tesMenahanLatihan, tesPantas } from './tes'
import { perluIngat } from './ingat-dulu'
import { BUTIR_SESI_PENDEK, hariUntukPemilih, isiMengulangDasar, modeSesudahAbsen, soalLama, tesSelesaiHariIni, type ModeAbsen } from './absen'
import { riwayatTopik, susunKabar, TITIK_TERAKHIR, type JawabanBertanggal, type JenisKabar } from './kabar'
import { UKURAN_SESI, pilihSesi, pilihTantangan, prasyaratEfektif, sudahKuat, topikAktif, type Butir, type SkorTopik } from './pemilih'
import { skorPerTopik, type BarisPeta } from './skor-topik'
import { nilaiPaket, susunPosisi, type PaketNilai, type Posisi } from './posisi'
import { namaUntukAnak } from './nama-topik'
import { nilaiButir, teksKunci } from './nilai'
import { BUTIR_SESI_RINGAN, hitungWaktu, modeMenjelangTka } from './jadwal'
import { trialHabis } from './trial'
import { hitungKemajuan, MIN_DATA, type JawabanTopik, type Tahap } from './kemajuan'

/**
 * Sisi server Persiapan TKA (Matematika SD): menyusun sesi harian dari hasil try out, menyimpannya, dan
 * menilai jawaban. Semua berjalan dengan klien admin SESUDAH pemanggil membuktikan kodenya (`umumContext`),
 * dan penulisan tetap lewat fungsi database `tka_*` (migrasi 280) yang memeriksa kode lagi dan menjaga
 * idempotensi. Kunci jawaban tidak pernah dikirim ke browser sebelum anak menjawab.
 */

export const MAPEL = 'Matematika'
export const JENJANG = 'SD'
export const VERSI_PEMILIH = 2
const KATA_SUMBER = 'SD Matematika'
const TOPIK_BANK = Array.from({ length: 19 }, (_, i) => `AC-${13 + i}`)

/**
 * Pembacaan yang gagal (jaringan, batas layanan) TIDAK boleh dianggap "datanya kosong": anak bisa melihat "paketmu belum
 * aktif" atau sesinya tertutup sendiri. Galat dilempar, dan layar galat meminta mencoba lagi.
 */
function wajib<T>(h: { data: T; error: { message: string } | null }, apa: string): T {
  if (h.error) throw new Error(`${apa} gagal dibaca: ${h.error.message}`)
  return h.data
}

export type Bagian = 'pemanasan' | 'inti' | 'ulang' | 'tantangan'

export interface ButirTampil {
  id: string
  tipe: string
  prompt: string
  opsi: unknown
  sumber: string | null
  bagian: Bagian
  /** Nama topik soal, supaya anak tahu sedang melatih apa. */
  topik: string | null
  topikId: string | null
  /** Nama topik yang bergantung pada topik soal ini (rantai prasyarat): untuk "kenapa soal ini penting" dan "berikutnya". */
  lanjutan: string[]
}

export interface TopikLemah {
  nama: string
  persen: number
}

export interface KemajuanTampil {
  nama: string
  persenTryout: number | null
  persenLatihan: number | null
  tahap: Tahap | null
  terlatih: number
}

/** Topik yang sedang dilatih beserta (paling banyak) lima jawaban terakhirnya, terlama dulu. */
export interface TopikDilatih {
  nama: string
  terakhir: boolean[]
}

export interface KabarTampil {
  jenis: JenisKabar
  nama: string
}

export interface CekAkhirTampil {
  /** 1 atau 2. */
  nomor: number
  /** Kode kuis untuk tautan mulai (/tryout/q/<kode>). */
  kode: string
  /** Id kuis untuk tautan pembahasan (/umum/tryout/<id>). */
  quizId: string
  selesai: boolean
  /** Persen benar di Tes Perkembangan; null bila belum dikerjakan. */
  persenCek: number | null
  /** Persen benar di Try Out 1 pada indikator yang sama (tanpa indikator 7 dan 18). */
  persenTryout: number | null
}

export type StatusHariPekan = 'selesai' | 'istirahat' | 'hariIni' | 'lewat' | 'depan'

export interface HariPekan {
  /** Tanggal WIB (YYYY-MM-DD). */
  tanggal: string
  /** Singkatan hari: Sen, Sel, ... */
  nama: string
  /** Tanggal dalam bulan, untuk lingkaran. */
  angka: number
  status: StatusHariPekan
}

export interface RingkasanRencana {
  /** Hari pertama rencana (YYYY-MM-DD) dan hari pertama TKA, untuk bilah "Menuju TKA". */
  mulai: string
  tanggalTka: string | null
  /** Senin sampai Minggu pekan ini (WIB) dengan status tiap hari. */
  pekan: HariPekan[]
  /** Hari kalender sejak sesi terakhir selesai (0 bila hari ini; null bila belum pernah selesai). */
  hariTerlewat: number | null
  /** Jumlah hari latihan (bukan istirahat) yang selesai dan jumlah soal yang pernah dijawab. */
  hariLatihan: number
  soalDikerjakan: number
  /** Jawaban salah berturut-turut yang paling akhir (0 bila jawaban terakhir benar). */
  salahBeruntun: number
  hariKe: number
  /** Hari menuju hari pertama TKA; null bila tanggal TKA belum diisi. */
  hariLagi: number | null
  /** Bagian waktu rencana yang sudah lewat (0–1), untuk bilah kemajuan; null bila tanggal TKA belum diisi. */
  bagianLewat: number | null
  topikLemah: TopikLemah[]
  kemajuan: KemajuanTampil[]
  dilatih: TopikDilatih[]
  /** Banyak topik yang sudah kuat (aturan yang sama dengan pemilih soal), dari `jumlahTopik`. */
  jumlahKuat: number
  jumlahTopik: number
  soalBenar: number
  /** Yang bertambah hari ini; kosong bila hari ini belum ada jawaban atau tidak ada yang berubah. */
  kabar: KabarTampil[]
  /** Hari terakhir masa gratis (YYYY-MM-DD); null bila paket penuh. */
  trialSampai: string | null
  /** Tes Perkembangan (soal baru paralel Try Out 1) yang sedang waktunya dan sudah diterbitkan admin. */
  cekAkhir: CekAkhirTampil[]
}

export type { ModeAbsen }

export type Keadaan =
  | { jenis: 'tanpa_rencana' }
  | { jenis: 'belum_ada_hasil' }
  | { jenis: 'jeda' }
  | { jenis: 'tes_menunggu'; ringkasan: RingkasanRencana }
  | { jenis: 'habis'; ringkasan: RingkasanRencana }
  | { jenis: 'tamat'; ringkasan: RingkasanRencana }
  | { jenis: 'trial_habis'; ringkasan: RingkasanRencana }
  | { jenis: 'selesai_hari_ini'; ringkasan: RingkasanRencana; istirahat: boolean; tenang?: boolean; /** Hari ini diisi Tes Perkembangan: tanpa latihan lain. */ hasilTes?: boolean; benar: number; total: number }
  | { jenis: 'sesi'; ringkasan: RingkasanRencana; sesiId: string; jenisHari: string; /** Topik hari ini yang perlu kartu "Ingat dulu". */ ingat: string[]; /** Sesi khusus sesudah anak lama tidak hadir. */ mode: ModeAbsen | null; butir: ButirTampil[]; sudahDijawab: number; total: number; sisaAlasan: number }

const hariWib = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })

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

interface BarisBank {
  id: string
  type: string
  topik_id: string
  peruntukan: string
  bloom_level: number | null
  sumber_soal: string | null
}

async function muatNamaTopik(ids: string[]): Promise<Map<string, string>> {
  if (ids.length === 0) return new Map()
  const { data } = await createAdminClient().from('topik').select('id,nama').in('id', ids)
  return new Map(((data ?? []) as { id: string; nama: string }[]).map((t) => [t.id, namaUntukAnak(t.id, t.nama)]))
}

/** Rantai prasyarat antar 19 topik latihan, dari `topik_prasyarat` (topik kelas bawah dilompati). */
async function muatPrasyarat(): Promise<Map<string, string[]>> {
  const data = wajib(await createAdminClient().from('topik_prasyarat').select('topik_id,prasyarat_id').limit(1000), 'Prasyarat')
  return prasyaratEfektif((data ?? []) as { topik_id: string; prasyarat_id: string }[], new Set(TOPIK_BANK))
}

/** Nama topik yang menjadikan `topikId` sebagai prasyarat (urut nama), maks. 2. */
function lanjutanDari(topikId: string | null, prasyarat: Map<string, string[]>, nama: Map<string, string>): string[] {
  if (!topikId) return []
  return [...prasyarat.entries()]
    .filter(([, pr]) => pr.includes(topikId))
    .map(([t]) => nama.get(t))
    .filter((x): x is string => !!x)
    .sort()
    .slice(0, 2)
}

async function muatBank(): Promise<Butir[]> {
  const admin = createAdminClient()
  const hasil: Butir[] = []
  for (let dari = 0; ; dari += 1000) {
    const data = wajib(await admin
      .from('question_bank_items')
      .select('id,type,topik_id,peruntukan,bloom_level,sumber_soal')
      .in('topik_id', TOPIK_BANK)
      .eq('status_verifikasi', 'aktif')
      .in('peruntukan', ['latihan', 'probe'])
      // Keputusan 23 Des 2026: soal isian tidak dipakai (TKA tidak punya isian), dan hanya butir yang kuncinya
      // sudah lulus pemeriksaan tiga lapis (kunci_ditinjau) yang boleh dipilih untuk anak.
      .in('type', ['mcq_single', 'true_false', 'mcq_multi', 'statement_grid'])
      .eq('kunci_ditinjau', true)
      .order('id')
      .range(dari, dari + 999), 'Bank soal')
    const baris = (data ?? []) as BarisBank[]
    for (const b of baris) {
      hasil.push({
        id: b.id,
        topikId: b.topik_id,
        peruntukan: b.peruntukan as Butir['peruntukan'],
        bloom: b.bloom_level ?? 1,
        isian: b.type === 'short_answer',
        tka: b.type === 'mcq_multi' || b.type === 'statement_grid' || /\bTKA\b/.test(b.sumber_soal ?? ''),
      })
    }
    if (baris.length < 1000) break
  }
  return hasil
}

async function muatHasilTryout(kode: string): Promise<HasilPesertaRpc | null> {
  const data = wajib(await createAdminClient().rpc('hasil_peserta_tryout', { p_kode: kode }), 'Hasil try out')
  return (data as HasilPesertaRpc | null) ?? null
}

async function muatPeta(): Promise<BarisPeta[]> {
  const data = wajib(await createAdminClient()
    .from('tka_peta_indikator_topik')
    .select('indikator,topik_id,kekuatan')
    .eq('mapel', MAPEL)
    .eq('jenjang', JENJANG), 'Peta indikator')
  return ((data ?? []) as { indikator: number; topik_id: string; kekuatan: BarisPeta['kekuatan'] }[]).map((b) => ({
    indikator: b.indikator,
    topikId: b.topik_id,
    kekuatan: b.kekuatan,
  }))
}

async function muatTrialSampai(rencanaId: string): Promise<string | null> {
  const data = wajib(await createAdminClient().from('tka_rencana').select('trial_sampai').eq('id', rencanaId).maybeSingle(), 'Masa coba')
  return (data as { trial_sampai: string | null } | null)?.trial_sampai ?? null
}

export interface ContohSoal {
  prompt: string
  topik: string
}

/**
 * Dua contoh untuk orang tua: soal TERBARU yang dijawab benar dan soal TERBARU yang belum tepat. Aturannya tetap (bukan
 * dipilih karena bagus), supaya contohnya tidak memberi kesan kemajuan yang tidak terbukti.
 */
export async function muatContohSoal(rencanaId: string): Promise<{ bisa: ContohSoal | null; belum: ContohSoal | null }> {
  const { semua } = await muatJawabanRencana(rencanaId)
  const akhir = (benar: boolean) => [...semua].reverse().find((j) => j.benar === benar)?.butirId ?? null
  const id = { bisa: akhir(true), belum: akhir(false) }
  const ids = [id.bisa, id.belum].filter((x): x is string => !!x)
  if (ids.length === 0) return { bisa: null, belum: null }
  const { data } = await createAdminClient().from('question_bank_items').select('id,prompt,topik_id').in('id', ids)
  const isi = (data ?? []) as { id: string; prompt: string; topik_id: string | null }[]
  const nama = await muatNamaTopik(isi.map((x) => x.topik_id).filter((x): x is string => !!x))
  const ambil = (x: string | null): ContohSoal | null => {
    const b = isi.find((y) => y.id === x)
    return b?.topik_id ? { prompt: b.prompt, topik: nama.get(b.topik_id) ?? '' } : null
  }
  return { bisa: ambil(id.bisa), belum: ambil(id.belum) }
}

async function skorTopikAnak(kode: string): Promise<SkorTopik[]> {
  const [hasil, peta] = await Promise.all([muatHasilTryout(kode), muatPeta()])
  return skorPerTopik(hasil?.paket ?? [], peta, KATA_SUMBER)
}

const JUDUL_TRYOUT_1 = 'Try Out TKA Matematika SD Kelas 6'
export const HARI_CEK_AKHIR_1 = HARI_TES_1
/** Nomor soal Try Out 1 yang tidak punya padanan di Tes Perkembangan (indikator 7 dan 18). */
const NOMOR_TANPA_PADANAN = new Set([7, 18])

async function persenKuis(quizId: string, learnerId: string, tanpaNomor: Set<number>): Promise<number | null> {
  const admin = createAdminClient()
  const { data: at } = await admin
    .from('attempts')
    .select('id')
    .eq('quiz_id', quizId)
    .eq('learner_id', learnerId)
    .not('submitted_at', 'is', null)
    .order('submitted_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  const attemptId = (at as { id: string } | null)?.id
  if (!attemptId) return null
  const [{ data: qs }, { data: an }] = await Promise.all([
    admin.from('questions').select('id,weight,order_index').eq('quiz_id', quizId).order('order_index'),
    admin.from('answers').select('question_id,auto_score,manual_score').eq('attempt_id', attemptId),
  ])
  const skorPer = new Map(((an ?? []) as { question_id: string; auto_score: number | null; manual_score: number | null }[]).map((a) => [a.question_id, a.manual_score ?? a.auto_score ?? 0]))
  let dapat = 0
  let maks = 0
  ;((qs ?? []) as { id: string; weight: number | null }[]).forEach((q, i) => {
    if (tanpaNomor.has(i + 1)) return
    maks += q.weight ?? 1
    dapat += skorPer.get(q.id) ?? 0
  })
  return maks > 0 ? Math.round((dapat / maks) * 100) : null
}

/**
 * Tes Perkembangan 1 muncul sejak hari ke-28 (selama masih lebih dari 7 hari menuju TKA); Tes Perkembangan 2 muncul
 * kira-kira dua minggu sebelum TKA (H-16 sampai H-8). Keduanya baru tampil setelah admin menerbitkan kuisnya
 * (judul persis "Tes Perkembangan N Matematika SD"). Menjelang TKA (H-7 dan sesudahnya) tidak ada tes baru.
 */
async function muatCekAkhir(kode: string, hariKe: number, hariLagi: number | null): Promise<CekAkhirTampil[]> {
  const yangPantas = tesPantas(hariKe, hariLagi)
  if (yangPantas.length === 0) return []
  const admin = createAdminClient()
  const learnerId = await learnerIdDariKode(kode)
  if (!learnerId) return []
  let persenTryout: number | null | undefined
  const hasil: CekAkhirTampil[] = []
  for (const nomor of yangPantas) {
    const { data: ck } = await admin.from('quizzes').select('id,share_code').eq('title', `Tes Perkembangan ${nomor} Matematika SD`).eq('status', 'published').limit(1).maybeSingle()
    const cek = ck as { id: string; share_code: string | null } | null
    if (!cek?.share_code) continue
    const persenCek = await persenKuis(cek.id, learnerId, new Set())
    if (persenCek !== null && persenTryout === undefined) {
      const { data: t1 } = await admin.from('quizzes').select('id').eq('title', JUDUL_TRYOUT_1).eq('kind', 'tryout').limit(1).maybeSingle()
      const id1 = (t1 as { id: string } | null)?.id
      persenTryout = id1 ? await persenKuis(id1, learnerId, NOMOR_TANPA_PADANAN) : null
    }
    hasil.push({ nomor, kode: cek.share_code, quizId: cek.id, selesai: persenCek !== null, persenCek, persenTryout: persenCek !== null ? (persenTryout ?? null) : null })
  }
  // Tes 1 yang terlewat tidak ditagih lagi begitu Tes 2 tiba: dua tes 75 menit berturut-turut menjelang TKA terlalu berat.
  return hasil.some((c) => c.nomor === 2) ? hasil.filter((c) => c.nomor === 2 || c.selesai) : hasil
}

/** Hari yang diisi Tes Perkembangan disimpan berjenis 'istirahat' (tanpa soal latihan), tetapi bagi anak itu hari belajar. */
const CATATAN_TES = 'Tes Perkembangan selesai hari ini'
const hariTes = (alasan: unknown) => JSON.stringify(alasan ?? {}).includes(CATATAN_TES)

async function ringkasan(kode: string, hariKe: number, mulai: string, tanggalTka: string | null, rencanaId: string): Promise<RingkasanRencana> {
  const [skor, bank, jawab, prasyarat, hasilTo, peta] = await Promise.all([skorTopikAnak(kode), muatBank(), muatJawabanRencana(rencanaId), muatPrasyarat(), muatHasilTryout(kode), muatPeta()])
  // Angka yang DITAMPILKAN sebagai "try out" hanya dari Try Out 1; `skor` mencampur semua tes dan dipakai memilih soal.
  const awal = ((hasilTo?.paket ?? []) as (PaketNilai & { judul: string })[]).filter((p) => p.judul === JUDUL_TRYOUT_1)
  const skorAwal = awal.length > 0 ? skorPerTopik(awal, peta, KATA_SUMBER) : skor
  const nama = new Map<string, string>()
  const { data } = await createAdminClient().from('topik').select('id,nama').in('id', TOPIK_BANK)
  for (const t of (data ?? []) as { id: string; nama: string }[]) nama.set(t.id, namaUntukAnak(t.id, t.nama))
  const waktu = hitungWaktu(mulai, tanggalTka, hariWib(new Date().toISOString()))

  const topikDari = new Map(bank.map((b) => [b.id, b.topikId]))
  const hariIni = hariWib(new Date().toISOString())
  const semua: (JawabanTopik & JawabanBertanggal)[] = []
  for (const j of jawab.semua) {
    const t = topikDari.get(j.butirId)
    if (t) semua.push({ topikId: t, benar: j.benar, hariIni: hariWib(j.dijawabPada) === hariIni })
  }
  // Topik yang "sedang diperkuat" = topik aktif menurut rantai prasyarat, sama dengan yang dipilih untuk sesi dan tampil di Perjalananmu.
  const riwayat = riwayatTopik(semua)
  const urut = topikAktif(skor, riwayat, prasyarat, TOPIK_BANK)
  const riwayatLama = riwayatTopik(semua, false)
  const kuatDari = (r: Map<string, boolean[]>) => new Set(TOPIK_BANK.filter((t) => sudahKuat(t, skor, r)))
  const kuat = kuatDari(riwayat)
  const kabar = susunKabar({ jawaban: semua, kuatSebelum: kuatDari(riwayatLama), kuatSesudah: kuat, aktifSebelum: topikAktif(skor, riwayatLama, prasyarat, TOPIK_BANK), aktifSesudah: urut })
  const dipantau = new Set(urut)
  const kem = hitungKemajuan(semua, skorAwal)
  for (const k of kem) if (k.terlatih >= MIN_DATA) dipantau.add(k.topikId)
  const kemajuan: KemajuanTampil[] = kem
    .filter((k) => dipantau.has(k.topikId))
    .sort((a, b) => (a.persenTryout ?? 101) - (b.persenTryout ?? 101))
    .slice(0, 6)
    .map((k) => ({ nama: nama.get(k.topikId) ?? k.topikId, persenTryout: k.persenTryout, persenLatihan: k.persenLatihan, tahap: k.tahap, terlatih: k.terlatih }))

  const hariIniWib = hariWib(new Date().toISOString())
  const { data: sesiSelesai } = await createAdminClient().from('tka_sesi_harian').select('jenis,alasan,selesai_pada').eq('rencana_id', rencanaId).not('selesai_pada', 'is', null)
  const selesaiPer = new Map<string, string>()
  for (const x of (sesiSelesai ?? []) as { jenis: string; alasan: unknown; selesai_pada: string }[]) {
    const h = hariWib(x.selesai_pada)
    if (selesaiPer.get(h) !== 'latihan') selesaiPer.set(h, x.jenis === 'istirahat' && !hariTes(x.alasan) ? 'istirahat' : 'latihan')
  }
  const terakhirSel = [...selesaiPer.keys()].sort().pop()
  return {
    mulai,
    tanggalTka,
    pekan: susunPekan(hariIniWib, selesaiPer),
    hariLatihan: [...selesaiPer.values()].filter((v) => v === 'latihan').length,
    soalDikerjakan: jawab.semua.length,
    salahBeruntun: (() => { let n = 0; for (let i = jawab.semua.length - 1; i >= 0 && !jawab.semua[i].benar; i--) n++; return n })(),
    hariTerlewat: terakhirSel ? Math.max(0, Math.round((Date.parse(hariIniWib) - Date.parse(terakhirSel)) / 86400000)) : null,
    hariKe,
    hariLagi: waktu.hariLagi,
    bagianLewat: waktu.bagianLewat,
    topikLemah: urut.map((id) => ({
      nama: nama.get(id) ?? id,
      persen: Math.round((skor.find((s) => s.topikId === id)?.skor ?? 0) * 100),
    })),
    kemajuan,
    dilatih: urut.map((id) => ({ nama: nama.get(id) ?? id, terakhir: (riwayat.get(id) ?? []).slice(-TITIK_TERAKHIR) })),
    jumlahKuat: kuat.size,
    jumlahTopik: TOPIK_BANK.length,
    soalBenar: jawab.semua.filter((j) => j.benar).length,
    kabar: kabar.map((x) => ({ jenis: x.jenis, nama: nama.get(x.topikId) ?? x.topikId })),
    trialSampai: await muatTrialSampai(rencanaId),
    cekAkhir: await muatCekAkhir(kode, hariKe, waktu.hariLagi),
  }
}

/**
 * Semua jawaban dari sesi-sesi ini, kronologis. Dibaca per 1.000 baris: itu batas satu permintaan, dan anak yang berlatih
 * tiap hari sampai TKA bisa mendekati atau melewatinya.
 */
async function muatJawabanSesi(sesiIds: string[]): Promise<BarisJawab[]> {
  if (sesiIds.length === 0) return []
  const admin = createAdminClient()
  const semua: BarisJawab[] = []
  for (let dari = 0; ; dari += 1000) {
    const data = wajib(await admin.from('tka_jawaban').select('sesi_id,butir_id,benar,alasan_salah,dijawab_pada').in('sesi_id', sesiIds).order('sesi_id').order('butir_id').range(dari, dari + 999), 'Jawaban')
    const baris = (data ?? []) as BarisJawab[]
    semua.push(...baris)
    if (baris.length < 1000) break
  }
  return semua.sort((a, b) => (a.dijawab_pada < b.dijawab_pada ? -1 : a.dijawab_pada > b.dijawab_pada ? 1 : 0))
}

/** Seluruh jawaban sebuah rencana, kronologis. */
async function muatJawabanRencana(rencanaId: string): Promise<{
  semua: { butirId: string; benar: boolean; dijawabPada: string }[]
}> {
  const admin = createAdminClient()
  const ss = wajib(await admin.from('tka_sesi_harian').select('id,hari_ke,alasan,selesai_pada').eq('rencana_id', rencanaId).order('hari_ke'), 'Sesi')
  const sesi = (ss ?? []) as { id: string; hari_ke: number; alasan: unknown; selesai_pada: string | null }[]
  if (sesi.length === 0) return { semua: [] }
  const jawab = await muatJawabanSesi(sesi.map((x) => x.id))
  return {
    semua: jawab.map((j) => ({ butirId: j.butir_id, benar: j.benar, dijawabPada: j.dijawab_pada })),
  }
}

interface BarisSesi {
  id: string
  hari_ke: number
  jenis: string
  butir_ids: string[]
  alasan: unknown
  selesai_pada: string | null
}
interface BarisJawab {
  sesi_id: string
  butir_id: string
  benar: boolean
  alasan_salah: string | null
  dijawab_pada: string
}

function bagianDari(alasan: unknown): Record<string, Bagian> {
  const a = alasan as { bagian?: Record<string, Bagian> } | null
  return a && !Array.isArray(a) && a.bagian ? a.bagian : {}
}

export async function learnerIdDariKode(kode: string): Promise<string | null> {
  const data = wajib(await createAdminClient().from('learners').select('id').eq('access_code', kode).maybeSingle(), 'Peserta')
  return (data as { id: string } | null)?.id ?? null
}

/** Status rencana Persiapan TKA anak ini, atau null bila belum pernah dibuka. */
export async function statusRencana(kode: string): Promise<'aktif' | 'jeda' | null> {
  const id = await learnerIdDariKode(kode)
  if (!id) return null
  const data = wajib(await createAdminClient().from('tka_rencana').select('status').eq('learner_id', id).eq('mapel', MAPEL).in('status', ['aktif', 'jeda']), 'Rencana')
  const status = ((data ?? []) as { status: 'aktif' | 'jeda' }[]).map((x) => x.status)
  return status.includes('aktif') ? 'aktif' : (status[0] ?? null)
}

/**
 * Apakah peserta baru bisa mengerjakan Try Out 1 SEKARANG (terbit dan jadwalnya sedang terbuka). Pendaftaran mandiri
 * hanya dibuka selama ini benar: tanpa Try Out 1, pendaftar tidak punya langkah berikutnya. Gagal dibaca = dianggap tutup.
 */
export async function tryOut1Terbuka(): Promise<boolean> {
  const admin = createAdminClient()
  const { data: q } = await admin.from('quizzes').select('id').eq('title', JUDUL_TRYOUT_1).eq('kind', 'tryout').eq('status', 'published').limit(1).maybeSingle()
  const id = (q as { id: string } | null)?.id
  if (!id) return false
  const { data, error } = await admin.rpc('jadwal_paket_berlaku', { p_quiz: id })
  if (error) return false
  const j = ((data ?? []) as { opens_at: string | null; closes_at: string | null }[])[0]
  const kini = Date.now()
  return !j || ((!j.opens_at || Date.parse(j.opens_at) <= kini) && (!j.closes_at || Date.parse(j.closes_at) >= kini))
}

/** Tautan langsung ke Try Out 1; daftar try out bila paketnya sedang tidak terbit. */
export async function tautanTryOut1(kode: string): Promise<string> {
  const { data } = await createAdminClient().from('quizzes').select('share_code').eq('title', JUDUL_TRYOUT_1).eq('kind', 'tryout').eq('status', 'published').limit(1).maybeSingle()
  const berbagi = (data as { share_code: string | null } | null)?.share_code
  return berbagi ? `/tryout/q/${berbagi}?kode=${encodeURIComponent(kode)}` : '/umum/tryout'
}

export async function muatKeadaan(kode: string): Promise<Keadaan> {
  const admin = createAdminClient()
  const learnerId = await learnerIdDariKode(kode)
  if (!learnerId) return { jenis: 'tanpa_rencana' }
  const rencana = wajib(await admin
    .from('tka_rencana')
    .select('id,hari_ke,mulai,tanggal_tka')
    .eq('learner_id', learnerId)
    .eq('mapel', MAPEL)
    .eq('status', 'aktif')
    .maybeSingle(), 'Rencana')
  if (!rencana) {
    const jeda = wajib(await admin.from('tka_rencana').select('id').eq('learner_id', learnerId).eq('mapel', MAPEL).eq('status', 'jeda').limit(1).maybeSingle(), 'Rencana')
    return jeda ? { jenis: 'jeda' } : { jenis: 'tanpa_rencana' }
  }
  const { id: rencanaId, mulai, tanggal_tka: tanggalTka } = rencana as { id: string; hari_ke: number; mulai: string; tanggal_tka: string | null }
  let hariKe = (rencana as { hari_ke: number }).hari_ke
  const rgk = (hari: number) => ringkasan(kode, hari, mulai, tanggalTka, rencanaId)

  const sesiData = wajib(await admin
    .from('tka_sesi_harian')
    .select('id,hari_ke,jenis,butir_ids,alasan,selesai_pada')
    .eq('rencana_id', rencanaId)
    .order('hari_ke'), 'Sesi')
  const semuaSesi = (sesiData ?? []) as BarisSesi[]
  const semuaJawab = await muatJawabanSesi(semuaSesi.map((s) => s.id))

  // Semua soal sudah dijawab tetapi anak menutup aplikasi sebelum menekan "Selesai": sesinya ditutup di sini. Tanpa ini
  // layar soal kosong dan harinya tidak pernah maju. Dicatat pada waktu jawaban terakhir, supaya sesi kemarin tidak
  // menghabiskan jatah hari ini.
  const terbuka = semuaSesi.find((s) => s.hari_ke === hariKe && !s.selesai_pada && s.butir_ids.length > 0)
  if (terbuka) {
    const punya = semuaJawab.filter((j) => j.sesi_id === terbuka.id)
    const terjawab = new Set(punya.map((j) => j.butir_id))
    if (terbuka.butir_ids.every((id) => terjawab.has(id))) {
      const waktuAkhir = punya.map((j) => j.dijawab_pada).sort().pop() as string
      await selesaikan(kode, terbuka.id)
      await admin.from('tka_sesi_harian').update({ selesai_pada: waktuAkhir }).eq('id', terbuka.id)
      // Lanjut dengan data di tangan, JANGAN memanggil muatKeadaan lagi: Next.js mengingat hasil GET yang sama dalam satu
      // render, jadi pembacaan ulang tetap melihat sesi yang terbuka dan pemanggilan itu berputar.
      terbuka.selesai_pada = waktuAkhir
      hariKe += 1
    }
  }

  const hariIni = hariWib(new Date().toISOString())
  // TKA sudah lewat: penutup, juga bagi yang masa gratisnya habis (jangan menawarkan paket sesudah ujiannya selesai).
  if (hitungWaktu(mulai, tanggalTka, hariIni).selesai) return { jenis: 'tamat', ringkasan: await rgk(hariKe) }
  // Masa gratis lewat dan belum lanjut: latihan baru berhenti, kemajuan tetap bisa dilihat.
  if (trialHabis(await muatTrialSampai(rencanaId), hariIni)) return { jenis: 'trial_habis', ringkasan: await rgk(hariKe) }
  // Sesi yang selesai HARI INI (WIB): satu sesi per hari, sisanya menunggu besok.
  const selesaiHariIni = semuaSesi.find((s) => s.selesai_pada && hariWib(s.selesai_pada) === hariIni)
  if (selesaiHariIni) {
    const j = semuaJawab.filter((x) => x.sesi_id === selesaiHariIni.id)
    return {
      jenis: 'selesai_hari_ini',
      ringkasan: await rgk(hariKe),
      istirahat: selesaiHariIni.jenis === 'istirahat',
      hasilTes: hariTes(selesaiHariIni.alasan),
      tenang: selesaiHariIni.jenis === 'istirahat' && modeMenjelangTka(hitungWaktu(mulai, tanggalTka, hariIni).hariLagi) === 'tenang',
      benar: j.filter((x) => x.benar).length,
      total: selesaiHariIni.butir_ids.length,
    }
  }

  let sesi = semuaSesi.find((s) => s.hari_ke === hariKe && !s.selesai_pada)
  // Tes Perkembangan yang sudah diterbitkan dan belum dikerjakan menggantikan latihan (paling lama
  // BATAS_TES_TERKUNCI_HARI hari). Sesi yang sudah dimulai boleh diselesaikan.
  if (!sesi) {
    const rk = await rgk(hariKe)
    const terakhirSelesai = semuaSesi.filter((s) => s.selesai_pada).map((s) => hariWib(s.selesai_pada as string)).sort().pop()
    const hariTertunda = terakhirSelesai ? Math.max(0, Math.round((Date.parse(hariIni) - Date.parse(terakhirSelesai)) / 86400000)) : 0
    if (rk.cekAkhir.some((c) => !c.selesai && tesMenahanLatihan(c.nomor, hariKe, rk.hariLagi, hariTertunda))) return { jenis: 'tes_menunggu', ringkasan: rk }
  }
  if (!sesi) {
    const hasil = await muatHasilTryout(kode)
    // Tes Perkembangan yang selesai HARI INI mengisi hari itu: tanpa latihan lain (dicatat sebagai hari istirahat supaya hari ke maju).
    const tesHariIni = tesSelesaiHariIni((hasil?.paket ?? []) as { judul: string; dikirim: string | null }[], hariIni, hariWib)
    if (tesHariIni) {
      const { data: tesSesi } = await admin.rpc('tka_simpan_sesi', {
        p_access_code: kode,
        p_learner_id: null,
        p_rencana: rencanaId,
        p_hari_ke: hariKe,
        p_jenis: 'istirahat',
        p_butir: [],
        p_alasan: { catatan: [`${CATATAN_TES}: tanpa latihan lain`], bagian: {}, mode: null },
        p_versi: VERSI_PEMILIH,
      })
      if (tesSesi) {
        await admin.rpc('tka_selesaikan_sesi', { p_access_code: kode, p_learner_id: null, p_sesi: tesSesi })
        // Sesi yang baru ditulis belum terbaca di render ini (GET yang sama diingat Next), jadi hari ini ditandai di sini.
        const rk = await rgk(hariKe + 1)
        const baru = rk.pekan.some((h) => h.tanggal === hariIni && h.status === 'hariIni')
        const pekan = rk.pekan.map((h) => (h.tanggal === hariIni ? { ...h, status: 'selesai' as const } : h))
        return { jenis: 'selesai_hari_ini', ringkasan: { ...rk, pekan, hariLatihan: rk.hariLatihan + (baru ? 1 : 0) }, istirahat: true, hasilTes: true, benar: 0, total: 0 }
      }
    }
    const skor = await skorTopikAnak(kode)
    if (!hasil || skor.length === 0) return { jenis: 'belum_ada_hasil' }

    const [bank, prasyarat] = await Promise.all([muatBank(), muatPrasyarat()])
    const topikDari = new Map(bank.map((b) => [b.id, b.topikId]))
    const sudahDilihat = new Set<string>()
    for (const s of semuaSesi) for (const id of s.butir_ids) sudahDilihat.add(id)
    const terakhir = new Map<string, number>()
    const salahTerakhir = new Map<string, number>()
    for (const s of semuaSesi) {
      for (const id of s.butir_ids) {
        const t = topikDari.get(id)
        if (t) terakhir.set(t, Math.max(terakhir.get(t) ?? 0, s.hari_ke))
      }
    }
    for (const j of semuaJawab) {
      const t = topikDari.get(j.butir_id)
      const hs = semuaSesi.find((s) => s.id === j.sesi_id)?.hari_ke
      if (t && hs && !j.benar) salahTerakhir.set(t, Math.max(salahTerakhir.get(t) ?? 0, hs))
    }
    // Topik kuat dari latihan: tiga jawaban terakhir di topik itu benar semua (menaikkan tingkat soal berikutnya).
    const perTopikRiwayat = new Map<string, boolean[]>()
    const hariSesi = new Map(semuaSesi.map((x) => [x.id, x.hari_ke]))
    for (const j of [...semuaJawab].sort((a, b) => (hariSesi.get(a.sesi_id) ?? 0) - (hariSesi.get(b.sesi_id) ?? 0))) {
      const t = topikDari.get(j.butir_id)
      if (t) perTopikRiwayat.set(t, [...(perTopikRiwayat.get(t) ?? []), j.benar])
    }
    const topikKuat = new Set([...perTopikRiwayat.entries()].filter(([, r]) => r.length >= 3 && r.slice(-3).every(Boolean)).map(([t]) => t))
    const jatuhTempo = [...salahTerakhir.entries()].filter(([, h]) => hariKe - h >= 3).map(([t]) => t)

    const mode = modeMenjelangTka(hitungWaktu(mulai, tanggalTka, hariIni).hariLagi)
    const terakhirSel = semuaSesi.filter((x) => x.selesai_pada).map((x) => hariWib(x.selesai_pada as string)).sort().pop()
    const hariTertundaBaru = terakhirSel ? Math.max(0, Math.round((Date.parse(hariIni) - Date.parse(terakhirSel)) / 86400000)) : 0
    // Ringan (H-7..H-4): hanya topik yang sudah pernah dikerjakan, tanpa topik baru. Tenang (H-3..ujian): tanpa soal.
    const bankSesi = mode === 'ringan' && terakhir.size > 0 ? bank.filter((b) => terakhir.has(b.topikId)) : bank
    const pilihanPenuh = pilihSesi({
      hariKe: mode === 'tenang' ? 7 : mode === 'biasa' ? hariUntukPemilih(hariKe, hariTertundaBaru) : hariKe,
      skorTopik: skor,
      butir: bankSesi,
      sudahDilihat,
      terakhirDikerjakan: terakhir,
      jatuhTempo,
      benih: Number.parseInt(learnerId.replace(/-/g, '').slice(0, 7), 16),
      topikKuat,
      riwayat: perTopikRiwayat,
      prasyarat,
      progres: hitungWaktu(mulai, tanggalTka, hariIni).bagianLewat ?? undefined,
      hariSisa: hitungWaktu(mulai, tanggalTka, hariIni).hariLagi ?? undefined,
    })
    // Sesudah tidak hadir: 3–6 hari = sesi pendek; 7 hari atau lebih = mengulang dasar (hanya soal yang pernah
    // dilihat, yang dulu salah didahulukan), tanpa soal baru. Menjelang TKA tetap memakai aturan ringan/tenang.
    let modeAbsen = modeSesudahAbsen({ menjelangTka: mode, hariIstirahat: pilihanPenuh.jenis === 'istirahat', hariTertunda: hariTertundaBaru, adaRiwayat: sudahDilihat.size > 0 })
    const salahId = new Set(semuaJawab.filter((j) => !j.benar).map((j) => j.butir_id))
    let pilihanAbsen: typeof pilihanPenuh | null = null
    if (modeAbsen === 'pendek') {
      const semua = [...pilihanPenuh.pemanasan, ...pilihanPenuh.inti, ...pilihanPenuh.ulang].slice(0, BUTIR_SESI_PENDEK)
      pilihanAbsen = { ...pilihanPenuh, pemanasan: [], inti: semua, ulang: [], alasan: [...pilihanPenuh.alasan, `tidak hadir ${hariTertundaBaru} hari: sesi pendek ${semua.length} butir`] }
    } else if (modeAbsen === 'ulang') {
      const semua = isiMengulangDasar(bank, sudahDilihat, salahId)
      pilihanAbsen = { ...pilihanPenuh, pemanasan: [], inti: [], ulang: semua, alasan: [...pilihanPenuh.alasan, `tidak hadir ${hariTertundaBaru} hari: mengulang dasar ${semua.length} butir`] }
    }
    const pilihan =
      pilihanAbsen ??
      (mode === 'ringan' && pilihanPenuh.jenis !== 'istirahat'
        ? (() => {
            const semua = [...pilihanPenuh.pemanasan, ...pilihanPenuh.inti, ...pilihanPenuh.ulang].slice(0, BUTIR_SESI_RINGAN)
            return { ...pilihanPenuh, pemanasan: [], inti: semua, ulang: [], alasan: [...pilihanPenuh.alasan, `menjelang TKA: sesi ringan ${semua.length} butir`] }
          })()
        : pilihanPenuh)
    let urut = [
      ...pilihan.pemanasan.map((b) => ({ b, bagian: 'pemanasan' as Bagian })),
      ...pilihan.inti.map((b) => ({ b, bagian: 'inti' as Bagian })),
      ...pilihan.ulang.map((b) => ({ b, bagian: 'ulang' as Bagian })),
    ]
    // Soal baru habis: ulangi soal yang dulu salah (lalu yang lain) daripada berhenti.
    let pilihanFinal = pilihan
    if (pilihan.jenis !== 'istirahat' && urut.length === 0 && sudahDilihat.size > 0) {
      const semua = soalLama(bank, sudahDilihat, salahId).slice(0, UKURAN_SESI)
      if (semua.length > 0) {
        modeAbsen = 'habis'
        pilihanFinal = { ...pilihan, pemanasan: [], inti: [], ulang: semua, alasan: [...pilihan.alasan, `soal baru habis: mengulang ${semua.length} butir`] }
        urut = semua.map((b) => ({ b, bagian: 'ulang' as Bagian }))
      }
    }
    if (pilihanFinal.jenis !== 'istirahat' && urut.length === 0) {
      return { jenis: 'habis', ringkasan: await rgk(hariKe) }
    }
    const bagian: Record<string, Bagian> = {}
    for (const x of urut) bagian[x.b.id] = x.bagian
    const sesiId = wajib(await admin.rpc('tka_simpan_sesi', {
      p_access_code: kode,
      p_learner_id: null,
      p_rencana: rencanaId,
      p_hari_ke: hariKe,
      p_jenis: pilihanFinal.jenis,
      p_butir: urut.map((x) => x.b.id),
      p_alasan: { catatan: pilihanFinal.alasan, bagian, mode: modeAbsen },
      p_versi: VERSI_PEMILIH,
    }), 'Sesi baru')
    if (!sesiId) throw new Error('Sesi baru gagal disimpan')
    if (pilihan.jenis === 'istirahat') {
      await admin.rpc('tka_selesaikan_sesi', { p_access_code: kode, p_learner_id: null, p_sesi: sesiId })
      return { jenis: 'selesai_hari_ini', ringkasan: await rgk(hariKe + 1), istirahat: true, tenang: mode === 'tenang', benar: 0, total: 0 }
    }
    // Dibaca lagi dari database: bila dua layar membuka hari yang sama bersamaan, yang tersimpan adalah pilihan layar
    // pertama, dan soal di luar pilihan itu akan ditolak saat dijawab.
    const tersimpan = wajib(await admin.from('tka_sesi_harian').select('id,hari_ke,jenis,butir_ids,alasan,selesai_pada').eq('id', sesiId as string).maybeSingle(), 'Sesi baru')
    sesi = (tersimpan as BarisSesi | null) ?? { id: sesiId as string, hari_ke: hariKe, jenis: pilihanFinal.jenis, butir_ids: urut.map((x) => x.b.id), alasan: { bagian, mode: modeAbsen }, selesai_pada: null }
  }

  const dijawab = new Set(semuaJawab.filter((j) => j.sesi_id === sesi!.id).map((j) => j.butir_id))
  const sisaAlasan = Math.max(0, 2 - semuaJawab.filter((j) => j.sesi_id === sesi!.id && j.alasan_salah).length)
  const belum = sesi.butir_ids.filter((id) => !dijawab.has(id))
  const isi = belum.length ? wajib(await admin.from('question_bank_items').select('id,type,prompt,options,sumber_soal,topik_id').in('id', belum), 'Soal') : []
  const peta = new Map(((isi ?? []) as { id: string; type: string; prompt: string; options: unknown; sumber_soal: string | null; topik_id: string | null }[]).map((x) => [x.id, x]))
  const [namaTopik, prasyaratSesi, namaSemua] = await Promise.all([
    muatNamaTopik([...new Set([...peta.values()].map((x) => x.topik_id).filter((t): t is string => !!t))]),
    muatPrasyarat(),
    muatNamaTopik(TOPIK_BANK),
  ])
  const bagian = bagianDari(sesi.alasan)
  const butir: ButirTampil[] = belum.flatMap((id) => {
    const x = peta.get(id)
    return x ? [{ id, tipe: x.type, prompt: x.prompt, opsi: x.options, sumber: x.sumber_soal, bagian: bagian[id] ?? 'inti', topikId: x.topik_id, topik: x.topik_id ? (namaTopik.get(x.topik_id) ?? null) : null, lanjutan: lanjutanDari(x.topik_id, prasyaratSesi, namaSemua) }] : []
  })
  // Soal yang tersisa sudah ditarik dari bank: tutup sesinya daripada menampilkan layar soal kosong.
  if (butir.length === 0) {
    await selesaikan(kode, sesi.id)
    const j = semuaJawab.filter((x) => x.sesi_id === sesi!.id)
    return { jenis: 'selesai_hari_ini', ringkasan: await rgk(hariKe + 1), istirahat: false, benar: j.filter((x) => x.benar).length, total: j.length }
  }
  // Kartu "Ingat dulu": topik baru, atau topik yang pada sesi terakhirnya salah ≥ 2.
  const idLama = [...new Set(semuaJawab.filter((j) => j.sesi_id !== sesi!.id).map((j) => j.butir_id))]
  const topikLama = new Map<string, string>()
  for (let i = 0; i < idLama.length; i += 200) {
    const { data: tl } = await admin.from('question_bank_items').select('id,topik_id').in('id', idLama.slice(i, i + 200))
    for (const x of (tl ?? []) as { id: string; topik_id: string | null }[]) if (x.topik_id) topikLama.set(x.id, x.topik_id)
  }
  const hariDari = new Map(semuaSesi.map((x) => [x.id, x.hari_ke]))
  const perSesi = new Map<string, Map<string, { soal: number; salah: number }>>()
  for (const j of semuaJawab) {
    const t = topikLama.get(j.butir_id)
    if (!t || j.sesi_id === sesi!.id) continue
    const m = perSesi.get(t) ?? new Map<string, { soal: number; salah: number }>()
    const c = m.get(j.sesi_id) ?? { soal: 0, salah: 0 }
    m.set(j.sesi_id, { soal: c.soal + 1, salah: c.salah + (j.benar ? 0 : 1) })
    perSesi.set(t, m)
  }
  const riwayatIngat = new Map<string, { soal: number; salah: number }[]>()
  for (const [t, m] of perSesi) riwayatIngat.set(t, [...m.entries()].sort((a, b) => (hariDari.get(a[0]) ?? 0) - (hariDari.get(b[0]) ?? 0)).map(([, v]) => v))
  const topikInti = [...peta.values()].filter((x) => bagian[x.id] !== 'pemanasan').map((x) => x.topik_id).filter((t): t is string => !!t)
  return {
    jenis: 'sesi',
    ingat: perluIngat(topikInti, riwayatIngat),
    ringkasan: await rgk(hariKe),
    sesiId: sesi.id,
    jenisHari: sesi.jenis,
    mode: ((sesi.alasan as { mode?: ModeAbsen | null } | null)?.mode ?? null) as ModeAbsen | null,
    butir,
    sudahDijawab: dijawab.size,
    // Soal yang ditarik dari bank di tengah sesi tidak ikut dihitung, supaya "Soal 5 dari 8" berakhir di angka yang benar.
    total: dijawab.size + butir.length,
    sisaAlasan,
  }
}

export interface HasilJawaban {
  benar: boolean
  kunci: string
  /** Kunci mentah untuk menandai pilihan yang benar; baru dikirim SESUDAH anak menjawab. */
  kunciAsli: unknown
  pembahasan: string | null
}

/** Menilai satu jawaban dan menyimpannya. Butir harus milik sesi anak ini; yang sudah dijawab tidak dinilai ulang. */
export async function nilaiDanSimpan(kode: string, sesiId: string, butirId: string, jawaban: unknown): Promise<HasilJawaban | null> {
  const admin = createAdminClient()
  const learnerId = await learnerIdDariKode(kode)
  if (!learnerId) return null
  const { data: sesi } = await admin
    .from('tka_sesi_harian')
    .select('id,butir_ids,alasan,selesai_pada,rencana:tka_rencana!inner(learner_id)')
    .eq('id', sesiId)
    .maybeSingle()
  const s = sesi as { butir_ids: string[]; alasan: unknown; selesai_pada: string | null; rencana: { learner_id: string } | { learner_id: string }[] } | null
  const pemilik = Array.isArray(s?.rencana) ? s?.rencana[0]?.learner_id : s?.rencana?.learner_id
  if (!s || pemilik !== learnerId || !s.butir_ids.includes(butirId)) return null

  const { data: butir } = await admin
    .from('question_bank_items')
    .select('type,correct_answer,explanation')
    .eq('id', butirId)
    .maybeSingle()
  const b = butir as { type: string; correct_answer: unknown; explanation: string | null } | null
  if (!b) return null
  const benar = nilaiButir(b.type, b.correct_answer, jawaban)
  const bagian = bagianDari(s.alasan)[butirId] ?? 'inti'
  const { error: galatSimpan } = await admin.rpc('tka_catat_jawaban', {
    p_access_code: kode,
    p_learner_id: null,
    p_sesi: sesiId,
    p_butir: butirId,
    p_bagian: bagian,
    p_jawaban: typeof jawaban === 'string' ? jawaban : JSON.stringify(jawaban),
    p_benar: benar,
  })
  // Jangan menampilkan benar/salah untuk jawaban yang tidak tersimpan: layar meminta anak mengirim ulang.
  if (galatSimpan) return null
  return { benar, kunci: teksKunci(b.type, b.correct_answer), kunciAsli: b.correct_answer, pembahasan: bersihkanPembahasan(b.explanation) }
}

export async function catatAlasan(kode: string, sesiId: string, butirId: string, alasan: string): Promise<void> {
  const admin = createAdminClient()
  const { count } = await admin.from('tka_jawaban').select('*', { count: 'exact', head: true }).eq('sesi_id', sesiId).not('alasan_salah', 'is', null)
  if ((count ?? 0) >= 2) return
  await admin.rpc('tka_catat_alasan_salah', { p_access_code: kode, p_learner_id: null, p_sesi: sesiId, p_butir: butirId, p_alasan: alasan })
}

export async function selesaikan(kode: string, sesiId: string): Promise<void> {
  const { error } = await createAdminClient().rpc('tka_selesaikan_sesi', { p_access_code: kode, p_learner_id: null, p_sesi: sesiId })
  if (error) throw new Error(`Sesi gagal diselesaikan: ${error.message}`)
}

/**
 * Satu butir tantangan untuk anak yang menjawab SEMUA butir pemanasan dengan benar. Server memeriksa syaratnya
 * sendiri (bukan percaya browser), hanya sekali per sesi, dan butirnya ditambahkan ke daftar butir sesi supaya
 * jawabannya sah dicatat.
 */
export async function tambahTantangan(kode: string, sesiId: string): Promise<ButirTampil | null> {
  const admin = createAdminClient()
  const learnerId = await learnerIdDariKode(kode)
  if (!learnerId) return null
  const { data: sesi } = await admin
    .from('tka_sesi_harian')
    .select('id,rencana_id,butir_ids,alasan,selesai_pada,rencana:tka_rencana!inner(learner_id)')
    .eq('id', sesiId)
    .maybeSingle()
  const s = sesi as {
    id: string
    rencana_id: string
    butir_ids: string[]
    alasan: unknown
    selesai_pada: string | null
    rencana: { learner_id: string } | { learner_id: string }[]
  } | null
  const pemilik = Array.isArray(s?.rencana) ? s?.rencana[0]?.learner_id : s?.rencana?.learner_id
  if (!s || pemilik !== learnerId || s.selesai_pada) return null

  const bagian = bagianDari(s.alasan)
  if (Object.values(bagian).includes('tantangan')) return null
  const idPemanasan = Object.entries(bagian).filter(([, b]) => b === 'pemanasan').map(([id]) => id)
  if (idPemanasan.length === 0) return null
  const { data: jawab } = await admin.from('tka_jawaban').select('butir_id,benar').eq('sesi_id', sesiId).in('butir_id', idPemanasan)
  const baris = (jawab ?? []) as { butir_id: string; benar: boolean }[]
  if (baris.length !== idPemanasan.length || !baris.every((x) => x.benar)) return null

  const { data: semua } = await admin.from('tka_sesi_harian').select('butir_ids').eq('rencana_id', s.rencana_id)
  const sudahDilihat = new Set<string>()
  for (const x of (semua ?? []) as { butir_ids: string[] }[]) for (const id of x.butir_ids) sudahDilihat.add(id)
  const [skor, bank] = await Promise.all([skorTopikAnak(kode), muatBank()])
  const pilih = pilihTantangan(
    { hariKe: 0, skorTopik: skor, butir: bank, sudahDilihat, terakhirDikerjakan: new Map(), jatuhTempo: [], benih: 0 },
    new Set(),
  )
  if (!pilih) return null

  const { data: isi } = await admin.from('question_bank_items').select('id,type,prompt,options,sumber_soal,topik_id').eq('id', pilih.id).maybeSingle()
  const x = isi as { id: string; type: string; prompt: string; options: unknown; sumber_soal: string | null; topik_id: string | null } | null
  if (!x) return null
  const [namaT, prasyaratT, namaSemuaT] = await Promise.all([muatNamaTopik(x.topik_id ? [x.topik_id] : []), muatPrasyarat(), muatNamaTopik(TOPIK_BANK)])
  const alasanBaru = { ...(s.alasan as object), bagian: { ...bagian, [x.id]: 'tantangan' as Bagian } }
  const { error } = await admin
    .from('tka_sesi_harian')
    .update({ butir_ids: [...s.butir_ids, x.id], alasan: alasanBaru })
    .eq('id', sesiId)
    .eq('butir_ids', `{${s.butir_ids.join(',')}}`)
  if (error) return null
  return { id: x.id, tipe: x.type, prompt: x.prompt, opsi: x.options, sumber: x.sumber_soal, bagian: 'tantangan', topikId: x.topik_id, topik: x.topik_id ? (namaT.get(x.topik_id) ?? null) : null, lanjutan: lanjutanDari(x.topik_id, prasyaratT, namaSemuaT) }
}

/** Untuk admin: ringkasan kemajuan seorang peserta yang rencananya aktif atau dijeda. */
export async function ringkasanUntukAdmin(learnerId: string): Promise<{ nama: string; kode: string; r: RingkasanRencana; contoh: { bisa: ContohSoal | null; belum: ContohSoal | null } } | null> {
  const admin = createAdminClient()
  const { data: l } = await admin.from('learners').select('name,access_code').eq('id', learnerId).maybeSingle()
  const lr = l as { name: string; access_code: string | null } | null
  if (!lr?.access_code) return null
  const { data: rc } = await admin
    .from('tka_rencana')
    .select('id,hari_ke,mulai,tanggal_tka')
    .eq('learner_id', learnerId)
    .eq('mapel', MAPEL)
    .in('status', ['aktif', 'jeda'])
    .order('dibuat_pada', { ascending: false })
    .limit(1)
    .maybeSingle()
  const r = rc as { id: string; hari_ke: number; mulai: string; tanggal_tka: string | null } | null
  if (!r) return null
  const [rk, contoh] = await Promise.all([ringkasan(lr.access_code, r.hari_ke, r.mulai, r.tanggal_tka, r.id), muatContohSoal(r.id)])
  return { nama: lr.name, kode: lr.access_code, r: rk, contoh }
}

const JUDUL_TES = /^Tes Perkembangan (\d+) Matematika SD$/

/**
 * Bahan halaman Perjalananmu: patokan awal = Try Out 1, sekarang = Tes Perkembangan terbaru yang hasilnya
 * dibuka. Topik yang sedang dilatih dihitung dengan aturan yang sama dengan pemilih sesi.
 * Null bila anak belum punya hasil Try Out 1.
 */
export async function muatPosisi(kode: string): Promise<(Posisi & { nomorTes: number | null; /** Nilai tiap Tes Perkembangan yang sudah dikerjakan, supaya kartu Tes 1 tidak memakai nilai Tes 2. */ nilaiTes: Map<number, number | null>; prasyarat: Map<string, string[]>; /** Paling banyak lima jawaban latihan terakhir per topik. */ terakhir: Map<string, boolean[]>; mulai: string | null; tanggalTka: string | null }) | null> {
  const [hasil, peta, prasyarat, nama] = await Promise.all([muatHasilTryout(kode), muatPeta(), muatPrasyarat(), muatNamaTopik(TOPIK_BANK)])
  const paket = (hasil?.paket ?? []) as (PaketNilai & { judul: string; dikirim: string })[]
  const awal = paket.find((p) => p.judul === JUDUL_TRYOUT_1) ?? null
  if (!awal) return null
  let sekarang: (typeof paket)[number] | null = null
  let nomorTes: number | null = null
  const nilaiTes = new Map<number, number | null>()
  for (const p of paket) {
    const n = Number(JUDUL_TES.exec(p.judul)?.[1])
    if (n && !nilaiTes.has(n)) nilaiTes.set(n, nilaiPaket(p))
    if (n && (nomorTes === null || n > nomorTes)) {
      nomorTes = n
      sekarang = p
    }
  }
  const skor = skorPerTopik(paket, peta, KATA_SUMBER)
  const learnerId = await learnerIdDariKode(kode)
  const riwayat = new Map<string, boolean[]>()
  let mulai: string | null = null
  let tanggalTka: string | null = null
  if (learnerId) {
    const { data: r } = await createAdminClient().from('tka_rencana').select('id,mulai,tanggal_tka').eq('learner_id', learnerId).eq('mapel', MAPEL).eq('status', 'aktif').maybeSingle()
    const rr = r as { id: string; mulai: string; tanggal_tka: string | null } | null
    const rencanaId = rr?.id
    mulai = rr?.mulai ?? null
    tanggalTka = rr?.tanggal_tka ?? null
    if (rencanaId) {
      const [bank, jawab] = await Promise.all([muatBank(), muatJawabanRencana(rencanaId)])
      const topikDari = new Map(bank.map((b) => [b.id, b.topikId]))
      for (const j of jawab.semua) {
        const t = topikDari.get(j.butirId)
        if (t) riwayat.set(t, [...(riwayat.get(t) ?? []), j.benar])
      }
    }
  }
  const aktif = topikAktif(skor, riwayat, prasyarat, TOPIK_BANK)
  return { ...susunPosisi({ awal, sekarang, peta, kataSumber: KATA_SUMBER, topikAktif: aktif, topikKuat: TOPIK_BANK.filter((t) => sudahKuat(t, skor, riwayat)), namaTopik: nama }), terakhir: new Map([...riwayat].map(([t, r]) => [t, r.slice(-TITIK_TERAKHIR)])), nomorTes, nilaiTes, prasyarat: new Map([...prasyarat].map(([k, v]) => [k, [...v]])), mulai, tanggalTka }
}
