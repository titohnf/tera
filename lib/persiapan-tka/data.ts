import { cookies } from 'next/headers'
import { ingatSebentar } from '@/lib/ingat-sebentar'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { bersihkanPembahasan } from '@/lib/tryout/bersihkan-pembahasan'
import { jenjangAnak, jenjangPeserta } from '@/lib/tryout/jenjang-anak'
import { bagianDari, JENJANG, JUDUL_TRYOUT_1, KATA_SUMBER, MAPEL, riwayatPerTopik, tanggalWibIso, TOPIK_BANK, type Anak, type BarisJawab, type IsiSoal, type HasilTryout, type Rencana, type Statik } from './dasar'
import { susunCekAkhir, susunKeadaan, tampilkanButir } from './keadaan'
import { bagianTepat, nilaiButir, teksKunci } from './nilai'
import type { PaketHasil, SoalHasil } from '@/lib/tryout/ringkas-hasil'
import { perkiraanTryOut2 } from './peta'
import { soalPerPutaran, type KelompokSoal } from './progres'
import { pilihTantangan, topikAktif, urutanTopik } from './pemilih'
import { nilaiPaket } from './nilai-paket'
import { topikLulusDiTryout, type TopikLulusDiTryout } from './hasil-tryout'
import { susunTopik } from './putaran'
import { hariSelesai, jumlahHariLatihan, susunRingkasan } from './ringkasan'
import { bankUntukAnak } from './soal-simulasi'
import { labelTryOut } from '@/lib/tryout/label'
import { skorPerTopik } from './skor-topik'
import { anakDariId, anakDariKode, hasilTryout, isiSoal, statik, sumberSupabase, tutupSesi, wajib } from './sumber'
import type { Bagian, ButirTampil, ContohSoal, HasilJawaban, Keadaan, RingkasanRencana, TopikTampil } from './tipe'
import { nomorTesDari } from './judul-tes'
import { kosongKedaluwarsa } from './alur'

/**
 * Pintu Persiapan TKA (Matematika SD) untuk halaman dan aksi. Bacaan database ada di `sumber.ts`; aturannya murni dan
 * diuji di `keadaan.ts`, `ringkasan.ts`, `susun-sesi.ts`, dan `pemilih.ts`. Kunci jawaban tidak pernah dikirim ke
 * browser sebelum anak menjawab.
 */
export type * from './tipe'

export const muatKeadaan = (kode: string): Promise<Keadaan> => susunKeadaan(kode, sumberSupabase)

export async function learnerIdDariKode(kode: string): Promise<string | null> {
  const data = wajib(await createAdminClient().from('learners').select('id').eq('access_code', kode).maybeSingle(), 'Peserta')
  return (data as { id: string } | null)?.id ?? null
}

/** Status rencana Persiapan TKA anak ini, atau null bila belum pernah dibuka. */
export async function statusRencana(kode: string): Promise<'aktif' | 'jeda' | null> {
  const data = wajib(await createAdminClient().from('tka_rencana').select('status,learners!inner(access_code)').eq('learners.access_code', kode).eq('mapel', MAPEL).in('status', ['aktif', 'jeda']), 'Rencana')
  const status = ((data ?? []) as unknown as { status: 'aktif' | 'jeda' }[]).map((x) => x.status)
  return status.includes('aktif') ? 'aktif' : (status[0] ?? null)
}

/**
 * Apakah peserta baru bisa mengerjakan Try Out 1 SEKARANG (terbit dan jadwalnya sedang terbuka). Pendaftaran mandiri
 * hanya dibuka selama ini benar: tanpa Try Out 1, pendaftar tidak punya langkah berikutnya. Gagal dibaca = dianggap tutup.
 */
export async function tryOut1Terbuka(): Promise<boolean> {
  try {
    const jadwal = await jadwalTryOut1()
    if (!jadwal) return false
    const kini = Date.now()
    return (!jadwal.buka || Date.parse(jadwal.buka) <= kini) && (!jadwal.tutup || Date.parse(jadwal.tutup) >= kini)
  } catch {
    return false
  }
}

const jadwalTryOut1 = ingatSebentar(async (): Promise<{ buka: string | null; tutup: string | null } | null> => {
  const admin = createAdminClient()
  const q = wajib(await admin.from('quizzes').select('id').eq('title', JUDUL_TRYOUT_1).eq('kind', 'tryout').eq('status', 'published').limit(1).maybeSingle(), 'Try Out 1') as { id: string } | null
  if (!q) return null
  const j = ((wajib(await admin.rpc('jadwal_paket_berlaku', { p_quiz: q.id }), 'Jadwal Try Out 1') ?? []) as { opens_at: string | null; closes_at: string | null }[])[0]
  return { buka: j?.opens_at ?? null, tutup: j?.closes_at ?? null }
}, 60_000)

/** Apakah berandanya SiapTKA (bukan beranda peserta try out jenjang lain). Paketnya baru untuk Matematika SD. */
export async function pesertaSiapTka(kode: string, studentId: string | null): Promise<boolean> {
  // Siswa bimbel: jenjangnya dari kelas di profilnya, supaya siswa SMP dan SMA tidak mendarat di Matematika SD.
  const [status, jenjang] = await Promise.all([statusRencana(kode), studentId ? jenjangAnak(studentId) : jenjangPeserta(kode)])
  return status !== null || jenjang === 'SD' || (await muatPosisi(kode)) !== null
}

/** Penanda "berangkat ke try out dari SiapTKA", berisi waktu berangkatnya. */
export const COOKIE_BERANGKAT = 'siaptka_berangkat'

/**
 * Aplikasi try out mengantar anak kembali ke halaman try out umum. Bila ia berangkat dari SiapTKA dan sudah mengirim
 * jawabannya, antar ke layar hasilnya di SiapTKA.
 */
export async function pulangDariTryOut(kode: string): Promise<string | null> {
  const berangkat = Number((await cookies()).get(COOKIE_BERANGKAT)?.value)
  if (!Number.isFinite(berangkat) || berangkat <= 0) return null
  const hasil = await hasilTryout(kode)
  const terkirim = (hasil?.paket ?? []).find((p) => (p.judul === JUDUL_TRYOUT_1 || nomorTesDari(p.judul) !== null) && Date.parse(p.dikirim) >= berangkat)
  const ditahan = (hasil?.menunggu ?? []).some((p) => p.judul === JUDUL_TRYOUT_1)
  if (!terkirim) return ditahan ? '/umum/persiapan' : null
  // Hasilnya diantar sekali, tepat sesudah dikirim. Membuka aplikasi lagi nanti mendarat di beranda.
  const baru = Date.now() - Date.parse(terkirim.dikirim) < 15 * 60_000
  return baru ? `/umum/persiapan/hasil?n=${(nomorTesDari(terkirim.judul) ?? 0) + 1}` : '/umum/persiapan'
}

/** Simulasi Matematika SD terbaru yang pernah dikerjakan anak. */
const simulasiDari = (hasil: HasilTryout) => (hasil?.paket ?? []).find((p) => p.judul !== JUDUL_TRYOUT_1 && nomorTesDari(p.judul) === null && p.judul.includes(`${MAPEL} ${JENJANG}`)) ?? null

/** Sebutannya bagi anak: nama acaranya, mis. "Try Out Bersama Desember". */
const labelSimulasi = (p: PaketHasil) => labelTryOut({ judul: p.judul, dikirim: p.dikirim, jadwalNama: p.jadwal_nama })

/** Untuk anak yang belum Try Out 1: pernahkah ia mengerjakan try out lain, dan nilai Simulasi Matematika SD-nya. */
export async function tryOutLain(kode: string): Promise<{ simulasi: { label: string; nilai: number | null } | null } | null> {
  const hasil = await hasilTryout(kode)
  if ((hasil?.paket ?? []).length === 0) return null
  const s = simulasiDari(hasil)
  return { simulasi: s && { label: labelSimulasi(s), nilai: nilaiPaket(s) } }
}

/** Simulasi Matematika SD terbaru anak ini, dengan soalnya. */
export async function simulasiAnak(kode: string): Promise<{ quizId: string; label: string; nilai: number | null; soal: SoalHasil[] } | null> {
  const s = simulasiDari(await hasilTryout(kode))
  return s && { quizId: s.quiz_id, label: labelSimulasi(s), nilai: nilaiPaket(s), soal: s.soal }
}

export interface TryOutBerjalan {
  dijawab: number
  jumlahSoal: number
  sisaMenit: number
}

/**
 * Try out yang pernah dibuka tetapi waktunya habis tanpa SATU pun jawaban (mis. orang tua hanya melihat-lihat) dianggap belum
 * pernah dimulai. Tanpa ini, percobaan lamanya dilanjutkan dengan sisa waktu nol dan langsung terkirim kosong. Barisnya
 * dihapus, bukan digeser waktunya: salinan di HP lama memuat waktu mulai yang lama. Yang sudah berisi jawaban tidak disentuh.
 */
export async function lepasTryOutKosong(kode: string, kodeKuis: string): Promise<void> {
  try {
    const admin = createAdminClient()
    const { data } = await admin
      .from('attempts')
      .select('id,started_at,answers(count),quizzes!inner(share_code,settings),learners!inner(access_code)')
      .eq('learners.access_code', kode)
      .eq('quizzes.share_code', kodeKuis)
      .is('submitted_at', null)
    const baris = (data ?? []) as unknown as { id: string; started_at: string; answers: { count: number }[]; quizzes: { settings: { time_limit_minutes?: number | null } | null } }[]
    const kosong = baris.filter((a) => a.answers[0]?.count === 0 && kosongKedaluwarsa(a.started_at, a.quizzes.settings?.time_limit_minutes, Date.now())).map((a) => a.id)
    if (kosong.length > 0) await admin.from('attempts').delete().in('id', kosong).is('submitted_at', null)
  } catch {
    // Gagal melepas tidak menahan anak: ia tetap diantar ke try out.
  }
}

/** Try Out 1 yang sudah dimulai, belum dikirim, dan waktunya masih ada; null bila tidak ada (atau gagal dibaca: anak tetap bisa mulai). */
export async function tryOut1Berjalan(kode: string): Promise<TryOutBerjalan | null> {
  try {
    const admin = createAdminClient()
    const { data } = await admin
      .from('attempts')
      .select('started_at,answers(count),quizzes!inner(title,settings,questions(count)),learners!inner(access_code)')
      .eq('learners.access_code', kode)
      .eq('quizzes.title', JUDUL_TRYOUT_1)
      .is('submitted_at', null)
      .order('started_at', { ascending: false })
      .limit(1)
      .maybeSingle()
    const a = data as unknown as { started_at: string; answers: { count: number }[]; quizzes: { settings: { time_limit_minutes?: number | null } | null; questions: { count: number }[] } } | null
    const batas = a?.quizzes.settings?.time_limit_minutes
    if (!a || !batas) return null
    const sisaMenit = Math.floor((Date.parse(a.started_at) + batas * 60_000 - Date.now()) / 60_000)
    return sisaMenit > 0 ? { dijawab: a.answers[0]?.count ?? 0, jumlahSoal: a.quizzes.questions[0]?.count ?? 0, sisaMenit } : null
  } catch {
    return null
  }
}

/** Tautan langsung ke Try Out 1; daftar try out bila paketnya sedang tidak terbit. */
export async function tautanTryOut1(kode: string): Promise<string> {
  const { data } = await createAdminClient().from('quizzes').select('share_code').eq('title', JUDUL_TRYOUT_1).eq('kind', 'tryout').eq('status', 'published').limit(1).maybeSingle()
  const berbagi = (data as { share_code: string | null } | null)?.share_code
  return berbagi ? `/tryout/q/${berbagi}?kode=${encodeURIComponent(kode)}` : '/umum/tryout'
}

/**
 * Menilai satu jawaban dan menyimpannya. Butir harus milik sesi anak ini; yang sudah dijawab tidak dinilai ulang.
 * Kepemilikan diperiksa di sini lewat kode, lalu sekali lagi oleh `tka_catat_jawaban`.
 */
export async function nilaiDanSimpan(kode: string, sesiId: string, butirId: string, jawaban: unknown): Promise<HasilJawaban | null> {
  const admin = createAdminClient()
  const [{ data: sesi }, { data: butir }] = await Promise.all([
    admin
      .from('tka_sesi_harian')
      .select('butir_ids,alasan,tka_rencana!inner(learners!inner(access_code))')
      .eq('id', sesiId)
      .eq('tka_rencana.learners.access_code', kode)
      .maybeSingle(),
    admin.from('question_bank_items').select('type,correct_answer,explanation').eq('id', butirId).maybeSingle(),
  ])
  const s = sesi as unknown as { butir_ids: string[]; alasan: unknown } | null
  const b = butir as { type: string; correct_answer: unknown; explanation: string | null } | null
  if (!s || !b || !s.butir_ids.includes(butirId)) return null
  const benar = nilaiButir(b.type, b.correct_answer, jawaban)
  const { error } = await admin.rpc('tka_catat_jawaban', {
    p_access_code: kode,
    p_learner_id: null,
    p_sesi: sesiId,
    p_butir: butirId,
    p_bagian: bagianDari(s.alasan)[butirId] ?? 'inti',
    p_jawaban: typeof jawaban === 'string' ? jawaban : JSON.stringify(jawaban),
    p_benar: benar,
  })
  // Jangan menampilkan benar/salah untuk jawaban yang tidak tersimpan: layar meminta anak mengirim ulang.
  if (error) return null
  return { benar, sebagian: benar ? null : bagianTepat(b.type, b.correct_answer, jawaban), kunci: teksKunci(b.type, b.correct_answer), kunciAsli: b.correct_answer, pembahasan: bersihkanPembahasan(b.explanation) }
}

export interface SoalTerjawab {
  sesiId: string
  butir: ButirTampil
  nilai: unknown
  umpan: HasilJawaban
  /** Tanggal WIB dijawab. */
  tanggal: string
}

const nilaiTersimpan = (tipe: string, teks: string | null): unknown => {
  if (teks === null || tipe === 'mcq_single' || tipe === 'true_false') return teks
  try {
    return JSON.parse(teks)
  } catch {
    return teks
  }
}

/** Soal yang SUDAH dijawab anak ini (jadi kuncinya boleh dikirim), beserta jawabannya, urut waktu menjawab. */
export async function soalTerjawab(kode: string, pilih: (j: BarisJawab) => boolean): Promise<SoalTerjawab[]> {
  const [anak, st] = await Promise.all([anakDariKode(kode), statik()])
  const jawab = (anak?.rencana.find((r) => r.status === 'aktif') ?? anak?.rencana[0])?.jawab.filter(pilih) ?? []
  if (jawab.length === 0) return []
  const admin = createAdminClient()
  const baris = <T,>(tabel: 'tka_jawaban' | 'question_bank_items', kolom: string, kunci: string, id: string[]) =>
    Promise.all(Array.from({ length: Math.ceil(id.length / 100) }, (_, i) => admin.from(tabel).select(kolom).in(kunci, id.slice(i * 100, (i + 1) * 100)))).then((h) => h.flatMap((x) => (wajib(x, 'Soal yang sudah dikerjakan') ?? []) as unknown as T[]))
  const [isi, tersimpan] = await Promise.all([
    baris<IsiSoal & { correct_answer: unknown; explanation: string | null }>('question_bank_items', 'id,type,prompt,options,sumber_soal,topik_id,correct_answer,explanation', 'id', [...new Set(jawab.map((j) => j.butir_id))]),
    baris<{ sesi_id: string; butir_id: string; jawaban: string | null }>('tka_jawaban', 'sesi_id,butir_id,jawaban', 'sesi_id', [...new Set(jawab.map((j) => j.sesi_id))]),
  ])
  const soal = new Map(isi.map((x) => [x.id, x]))
  const teks = new Map(tersimpan.map((x) => [`${x.sesi_id}:${x.butir_id}`, x.jawaban]))
  return jawab.flatMap((j) => {
    const x = soal.get(j.butir_id)
    if (!x) return []
    const nilai = nilaiTersimpan(x.type, teks.get(`${j.sesi_id}:${j.butir_id}`) ?? null)
    return [{
      sesiId: j.sesi_id,
      butir: tampilkanButir(x, (j.bagian as Bagian | undefined) ?? 'inti', st),
      nilai,
      umpan: { benar: j.benar, sebagian: j.benar ? null : bagianTepat(x.type, x.correct_answer, nilai), kunci: teksKunci(x.type, x.correct_answer), kunciAsli: x.correct_answer, pembahasan: bersihkanPembahasan(x.explanation) },
      tanggal: tanggalWibIso(j.dijawab_pada),
    }]
  })
}

export interface KelompokTerjawab extends Omit<KelompokSoal, 'jawab'> {
  /** Yang belum tepat dulu. */
  soal: SoalTerjawab[]
}

/** Soal satu topik yang sudah dijawab, per putaran, terbaru dulu. Null bila topiknya tidak dikenal. */
export async function soalTopik(kode: string, topikId: string): Promise<{ nama: string; kelompok: KelompokTerjawab[] } | null> {
  const [anak, st] = await Promise.all([anakDariKode(kode), statik()])
  const nama = TOPIK_BANK.includes(topikId) ? st.nama.get(topikId) : undefined
  if (!nama) return null
  const kelompok = soalPerPutaran((anak?.rencana.find((r) => r.status === 'aktif') ?? anak?.rencana[0])?.jawab ?? [], st.topikDari, topikId)
  const kunci = (j: BarisJawab) => `${j.sesi_id}:${j.butir_id}`
  const milik = new Set(kelompok.flatMap((k) => k.jawab.map(kunci)))
  const isi = new Map((await soalTerjawab(kode, (j) => milik.has(kunci(j)))).map((s) => [`${s.sesiId}:${s.butir.id}`, s]))
  return { nama, kelompok: kelompok.map(({ jawab, ...k }) => ({ ...k, soal: jawab.flatMap((j) => isi.get(kunci(j)) ?? []).sort((a, b) => Number(a.umpan.benar) - Number(b.umpan.benar)) })) }
}

export async function catatAlasan(kode: string, sesiId: string, butirId: string, alasan: string): Promise<void> {
  const admin = createAdminClient()
  const { count } = await admin.from('tka_jawaban').select('*', { count: 'exact', head: true }).eq('sesi_id', sesiId).not('alasan_salah', 'is', null)
  if ((count ?? 0) >= 2) return
  await admin.rpc('tka_catat_alasan_salah', { p_access_code: kode, p_learner_id: null, p_sesi: sesiId, p_butir: butirId, p_alasan: alasan })
}

export const selesaikan = (kode: string, sesiId: string): Promise<void> => tutupSesi(kode, sesiId)

/**
 * Satu butir tantangan untuk anak yang menjawab SEMUA butir pemanasan dengan benar. Server memeriksa syaratnya
 * sendiri (bukan percaya browser), hanya sekali per sesi, dan butirnya ditambahkan ke daftar butir sesi supaya
 * jawabannya sah dicatat.
 */
export async function tambahTantangan(kode: string, sesiId: string): Promise<ButirTampil | null> {
  const [anak, st, hasil] = await Promise.all([anakDariKode(kode), statik(), hasilTryout(kode)])
  const rencana = anak?.rencana.find((r) => r.sesi.some((s) => s.id === sesiId))
  const s = rencana?.sesi.find((x) => x.id === sesiId)
  if (!rencana || !s || s.selesai_pada) return null
  const bagian = bagianDari(s.alasan)
  if (Object.values(bagian).includes('tantangan')) return null
  const pemanasan = Object.keys(bagian).filter((id) => bagian[id] === 'pemanasan')
  const benar = new Set(rencana.jawab.filter((j) => j.sesi_id === sesiId && j.benar).map((j) => j.butir_id))
  if (pemanasan.length === 0 || !pemanasan.every((id) => benar.has(id))) return null

  const pilih = pilihTantangan(
    { hariKe: 0, skorTopik: skorPerTopik(hasil?.paket ?? [], st.peta, KATA_SUMBER), butir: bankUntukAnak(st.bank, hasil, KATA_SUMBER), sudahDilihat: new Set(rencana.sesi.flatMap((x) => x.butir_ids)), terakhirDikerjakan: new Map(), jatuhTempo: [], benih: 0 },
    new Set(),
  )
  const x = pilih ? (await isiSoal([pilih.id]))[0] : undefined
  if (!x) return null
  const { error } = await createAdminClient()
    .from('tka_sesi_harian')
    .update({ butir_ids: [...s.butir_ids, x.id], alasan: { ...(s.alasan as object), bagian: { ...bagian, [x.id]: 'tantangan' as Bagian } } })
    .eq('id', sesiId)
    .eq('butir_ids', `{${s.butir_ids.join(',')}}`)
  return error ? null : tampilkanButir(x, 'tantangan', st)
}

/**
 * Dua contoh untuk orang tua: soal TERBARU yang dijawab benar dan soal TERBARU yang belum tepat. Aturannya tetap (bukan
 * dipilih karena bagus), supaya contohnya tidak memberi kesan kemajuan yang tidak terbukti.
 */
async function contohSoal(rencana: Rencana, st: Statik): Promise<{ bisa: ContohSoal | null; belum: ContohSoal | null }> {
  const id = (benar: boolean) => rencana.jawab.findLast((j) => j.benar === benar)?.butir_id
  const bisa = id(true)
  const belum = id(false)
  const isi = await isiSoal([bisa, belum].filter((x): x is string => !!x))
  const ambil = (x: string | undefined): ContohSoal | null => {
    const b = isi.find((y) => y.id === x)
    return b?.topik_id ? { prompt: b.prompt, topik: st.nama.get(b.topik_id) ?? '' } : null
  }
  return { bisa: ambil(bisa), belum: ambil(belum) }
}

export interface RingkasanAnak {
  nama: string
  kode: string
  r: RingkasanRencana
  contoh: { bisa: ContohSoal | null; belum: ContohSoal | null }
  /** Tanggal rencananya diracik (WIB). */
  dibuat: string
  berhentiBimbel: string | null
}

async function ringkasanAnak(anak: Anak | null, hasilDari: (kode: string) => Promise<HasilTryout>): Promise<RingkasanAnak | null> {
  const rencana = anak?.rencana[0]
  if (!anak?.kode || !rencana) return null
  const hariIni = tanggalWibIso(Date.now())
  const { hari_ke: hariKe, mulai, tanggal_tka: tanggalTka, trial_sampai: trialSampai, sesi, jawab } = rencana
  const st = await statik()
  const [hasil, contoh, cekAkhir] = await Promise.all([
    hasilDari(anak.kode),
    contohSoal(rencana, st),
    susunCekAkhir(sumberSupabase, anak.learnerId, { hariKe, mulai, tanggalTka, hariIni }),
  ])
  return { nama: anak.nama, kode: anak.kode, r: susunRingkasan({ hariKe, mulai, tanggalTka, trialSampai, belumMulai: rencana.menunggu_mulai, siswaBimbel: anak.siswaBimbel, buktiDikirim: !!rencana.bukti_dikirim_pada, sesi, jawab, hasil, statik: st, cekAkhir, hariIni }), contoh, dibuat: tanggalWibIso(rencana.dibuat_pada), berhentiBimbel: rencana.berhenti_bimbel_pada }
}

/** Untuk halaman orang tua: ringkasan kemajuan pemilik kode yang rencananya aktif atau dijeda. Hanya membaca. */
export async function ringkasanDariKode(kode: string): Promise<RingkasanAnak | null> {
  const [anak] = await Promise.all([anakDariKode(kode), hasilTryout(kode), statik()])
  return ringkasanAnak(anak, hasilTryout)
}

/** Untuk admin: ringkasan yang sama, dari id peserta. */
export const ringkasanUntukAdmin = async (learnerId: string): Promise<RingkasanAnak | null> => ringkasanAnak(await anakDariId(learnerId), hasilTryout)

export interface TryOutSelesai {
  n: 1 | 2 | 3
  nama: string
  quizId: string
  nilai: number
  /** Tanggal WIB dikirim. */
  tanggal: string
  soal: SoalHasil[]
  /** Hasilnya di topik yang sudah lulus latihan pada hari itu; null untuk Try Out 1 atau bila soalnya terlalu sedikit. */
  lulus: TopikLulusDiTryout | null
}

export interface PosisiAnak {
  /** Nilai Try Out 1. */
  nilaiAwal: number | null
  /** Try Out 1, 2, dan 3 yang sudah dikerjakan dan hasilnya sudah dibuka, urut. */
  tryOut: TryOutSelesai[]
  /** Simulasi Matematika SD terbaru yang pernah dikerjakan. */
  simulasi: { quizId: string; label: string; nilai: number | null } | null
  /** Semua topik dengan status latihannya, dan gilirannya. */
  topik: TopikTampil[]
  urutanTopik: string[]
  aktif: string[]
  hariLatihan: number
  /** Perkiraan tanggal Try Out 2, atau tanggalnya bila sudah dikerjakan; null bila belum punya rencana. */
  tryOut2Pada: string | null
  mulai: string | null
  tanggalTka: string | null
  /** Belum ada latihan yang dikerjakan: langkahnya ditampilkan tanpa tanggal. */
  belumMulai: boolean
  /** Tanggal WIB Try Out 1 dikirim. */
  tryOut1Pada: string
}

/**
 * Hasil semua try out SiapTKA dan status semua topik, untuk Detail Progres, layar hasil, dan halaman orang tua. Topik yang
 * sedang dilatih dihitung dengan aturan yang sama dengan pemilih sesi.
 * Null bila anak belum punya hasil Try Out 1.
 */
export async function muatPosisi(kode: string): Promise<PosisiAnak | null> {
  const [hasil, st, anak] = await Promise.all([hasilTryout(kode), statik(), anakDariKode(kode)])
  const paket = hasil?.paket ?? []
  const awal = paket.find((p) => p.judul === JUDUL_TRYOUT_1) ?? null
  if (!awal) return null
  const skor = skorPerTopik(paket, st.peta, KATA_SUMBER)
  const rencana = anak?.rencana.find((r) => r.status === 'aktif') ?? anak?.rencana[0]
  const hariIni = tanggalWibIso(Date.now())
  const selesai = hariSelesai(rencana?.sesi ?? [])
  const statusPada = (tanggal: string) => new Map(susunTopik({ jawab: (rencana?.jawab ?? []).filter((j) => tanggalWibIso(j.dijawab_pada) <= tanggal), statik: st, hariIni: tanggal }).map((t) => [t.topikId, t.status]))
  const tryOut = ([1, 2, 3] as const).flatMap((n): TryOutSelesai[] => {
    const p = n === 1 ? awal : paket.find((x) => nomorTesDari(x.judul) === n - 1)
    const nilai = p ? nilaiPaket(p) : null
    if (!p || nilai === null) return []
    const tanggal = tanggalWibIso(p.dikirim)
    return [{ n, nama: `Try Out ${n}`, quizId: p.quiz_id, nilai, tanggal, soal: p.soal, lulus: n === 1 ? null : topikLulusDiTryout(p.soal, statusPada(tanggal)) }]
  })
  const simulasi = simulasiDari(hasil)
  const riwayat = riwayatPerTopik(rencana?.jawab ?? [], st.topikDari)
  const aktif = topikAktif(skor, riwayat, st.prasyarat, TOPIK_BANK)
  return {
    nilaiAwal: nilaiPaket(awal),
    tryOut,
    simulasi: simulasi && { quizId: simulasi.quiz_id, label: labelSimulasi(simulasi), nilai: nilaiPaket(simulasi) },
    topik: susunTopik({ jawab: rencana?.jawab ?? [], statik: st, hariIni }),
    urutanTopik: urutanTopik(skor, riwayat, st.prasyarat, TOPIK_BANK),
    aktif,
    hariLatihan: jumlahHariLatihan(selesai),
    tryOut2Pada: !rencana?.tanggal_tka ? null : (tryOut.find((t) => t.n === 2)?.tanggal ?? perkiraanTryOut2({ hariIni, mulai: rencana.mulai, hariKe: rencana.hari_ke, selesaiHariIni: selesai.has(hariIni), tanggalTka: rencana.tanggal_tka })),
    mulai: rencana?.mulai ?? null,
    belumMulai: rencana?.menunggu_mulai ?? true,
    tryOut1Pada: tanggalWibIso(awal.dikirim),
    tanggalTka: rencana?.tanggal_tka ?? null,
  }
}
