import { createAdminClient } from '@/lib/supabase/server-admin'
import { learnerAnak } from '@/lib/belajar/sesi'
import { judulDenganAcara } from '@/lib/tryout/judul'
import { labelTryOut } from '@/lib/tryout/label'
import { muatTryOut, tryOutSiswa, type DataTryOut } from '@/lib/reports/tryout-data'
import type { MasukanTryOut } from '@/lib/tryout/riwayat-kemampuan'

type Percobaan = { attemptId: string; dikirim: string; jadwalPaketId: string | null }

/** SEMUA percobaan seorang anak yang hasilnya sudah dibuka admin, terbaru dulu (satu paket bisa muncul lebih dari sekali, satu per jadwal). */
async function riwayatLearner(learnerId: string | null): Promise<(Percobaan & { quizId: string })[]> {
  return learnerId ? await tryOutSiswa(learnerId) : []
}

/** Cohort yang dianalisis untuk sebuah percobaan: jadwalnya, atau 'tanpa' bila tidak terikat jadwal. */
const jadwalDari = (p: { jadwalPaketId: string | null }) => p.jadwalPaketId ?? 'tanpa'

const riwayatAnak = async (studentId: string) => riwayatLearner(await learnerAnak(studentId))

function nilaiDari(data: DataTryOut, attemptId: string): number | null {
  const saya = data.percobaan.find((x) => x.id === attemptId)
  if (!saya || saya.skor === null || data.bobotTotal <= 0) return null
  return (saya.skor / data.bobotTotal) * 100
}

/**
 * Skor akhir (0–100) tiap try out yang sudah dikerjakan dan dibuka hasilnya. Kunci: id try out (percobaan
 * terbaru) dan, untuk percobaan di sebuah jadwal, `jp:<id paket-di-jadwal>`.
 */
export async function muatNilaiAnak(studentId: string): Promise<Record<string, number | null>> {
  const hasil: Record<string, number | null> = {}
  const terlihat = new Set<string>()
  for (const r of await riwayatAnak(studentId)) {
    const data = await muatTryOut(r.quizId, { jadwal: jadwalDari(r) })
    if (!data) continue
    const nilai = nilaiDari(data, r.attemptId)
    if (!terlihat.has(r.quizId)) { hasil[r.quizId] = nilai; terlihat.add(r.quizId) }
    if (r.jadwalPaketId) hasil[`jp:${r.jadwalPaketId}`] = nilai
  }
  return hasil
}

/** Bahan analisis per topik untuk halaman Laporan Try Out (akun keluarga saja). */
export async function muatMasukanAnak(studentId: string): Promise<MasukanTryOut[]> {
  const masukan: MasukanTryOut[] = []
  for (const r of await riwayatAnak(studentId)) {
    const data = await muatTryOut(r.quizId, { jadwal: jadwalDari(r) })
    if (!data || !data.percobaan.some((x) => x.id === r.attemptId)) continue
    const t = { judul: data.judul, dikirim: r.dikirim, jadwalNama: data.jadwalNama }
    masukan.push({
      quizId: r.quizId,
      // Paket yang sama di dua jadwal: nama jadwal membedakan keduanya di riwayat.
      judul: judulDenganAcara(t),
      label: labelTryOut(t),
      jenjang: data.jenjang,
      mapel: data.mapel,
      urut: data.urut,
      dikirim: r.dikirim,
      attemptId: r.attemptId,
      jadwalPaketId: r.jadwalPaketId,
      nilai: nilaiDari(data, r.attemptId),
      soal: data.soal,
      skor: data.skor,
      teks: {},
    })
  }
  return masukan
}

/**
 * Satu try out beserta soal, jawaban, kunci, dan pembahasan milik seorang learner; null bila belum dikerjakan atau hasilnya
 * belum dibuka. `jadwalPaketId` memilih percobaan di jadwal tertentu; kosong = percobaan terbaru.
 */
export async function muatDetailLearner(learnerId: string | null, quizId: string, jadwalPaketId?: string | null): Promise<DetailTryOut | null> {
  const riwayat = await riwayatLearner(learnerId)
  const p = riwayat.find((r) => r.quizId === quizId && (jadwalPaketId ? r.jadwalPaketId === jadwalPaketId : true))
  if (!p) return null
  const data = await muatTryOut(quizId, { denganTeks: true, attemptId: p.attemptId, jadwal: jadwalDari(p) })
  if (!data) return null
  // Waktu mulai mengerjakan; lama pengerjaannya = dikirim − mulai.
  const admin = createAdminClient()
  const { data: percobaan } = await admin.from('attempts').select('started_at').eq('id', p.attemptId).maybeSingle()
  const mulai = (percobaan as { started_at: string | null } | null)?.started_at ?? null

  return { data: { ...data, judul: judulDenganAcara({ judul: data.judul, dikirim: p.dikirim, jadwalNama: data.jadwalNama }) }, attemptId: p.attemptId, nilai: nilaiDari(data, p.attemptId), dikirim: p.dikirim, mulai }
}

export interface DetailTryOut {
  data: DataTryOut
  attemptId: string
  nilai: number | null
  dikirim: string
  mulai: string | null
}

/** Untuk akun keluarga dan siswa (kode): learner-nya dicari lewat anak. */
export async function muatDetailAnak(studentId: string, quizId: string, jadwalPaketId?: string | null): Promise<DetailTryOut | null> {
  return muatDetailLearner(await learnerAnak(studentId), quizId, jadwalPaketId)
}

/** Untuk peserta umum: learner-nya dicari lewat kode peserta (yang sudah divalidasi pemanggil). */
export async function muatDetailPesertaKode(kode: string, quizId: string, jadwalPaketId?: string | null): Promise<DetailTryOut | null> {
  const { data } = await createAdminClient().from('learners').select('id').eq('access_code', kode).maybeSingle()
  return muatDetailLearner((data as { id: string } | null)?.id ?? null, quizId, jadwalPaketId)
}

/** Untuk akun mandiri: learner-nya adalah yang terpaut ke profil akun itu. */
export async function muatDetailAkun(profileId: string, quizId: string, jadwalPaketId?: string | null): Promise<DetailTryOut | null> {
  const { data } = await createAdminClient().from('learners').select('id').eq('profile_id', profileId).maybeSingle()
  return muatDetailLearner((data as { id: string } | null)?.id ?? null, quizId, jadwalPaketId)
}
