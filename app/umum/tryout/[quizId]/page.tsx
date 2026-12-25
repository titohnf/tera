import { notFound } from 'next/navigation'
import { alihkanKeTampilanSiswa, umumContext } from '@/lib/umum'
import DetailPembahasan from '@/components/tryout/DetailPembahasan'
import { muatDetailPesertaKode } from '@/lib/tryout/hasil-anak'

export const metadata = { title: 'Detail dan Pembahasan Try Out' }
export const dynamic = 'force-dynamic'

/** Peserta umum (masuk dengan kode): soal berurutan nomor dengan jawaban, kunci, dan pembahasan. */
export default async function PembahasanTryOutUmum({ params, searchParams }: { params: Promise<{ quizId: string }>; searchParams: Promise<{ j?: string; dari?: string }> }) {
  const { quizId } = await params
  const { j, dari } = await searchParams
  const { kode, studentId } = await umumContext()
  if (dari !== 'siaptka') await alihkanKeTampilanSiswa(studentId, (id) => `/siswa/${id}/tryout/${quizId}${j ? `?j=${j}` : ''}`)
  const d = await muatDetailPesertaKode(kode, quizId, j)
  if (!d) notFound()
  return (
    <div className="space-y-4">
      <DetailPembahasan data={d.data} attemptId={d.attemptId} nilai={d.nilai} dikirim={d.dikirim} mulai={d.mulai} />
    </div>
  )
}
