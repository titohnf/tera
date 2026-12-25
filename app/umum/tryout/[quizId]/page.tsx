import Link from 'next/link'
import { notFound } from 'next/navigation'
import { alihkanKeTampilanSiswa, umumContext } from '@/lib/umum'
import { TOMBOL_KEDUA } from '@/components/persiapan/gaya'
import DetailPembahasan, { susunItem } from '@/components/tryout/DetailPembahasan'
import PenelusurSoal from '@/components/tryout/PenelusurSoal'
import { alamatHasil } from '@/lib/persiapan-tka/alur'
import { muatPosisi } from '@/lib/persiapan-tka/data'
import { hasilPerTopik, topikNomor } from '@/lib/persiapan-tka/hasil-tryout'
import { muatDetailPesertaKode } from '@/lib/tryout/hasil-anak'

export const metadata = { title: 'Detail dan Pembahasan Try Out' }
export const dynamic = 'force-dynamic'

/**
 * Peserta umum (masuk dengan kode): soal berurutan nomor dengan jawaban, kunci, dan pembahasan. Dari laporan SiapTKA
 * (`?n=`), siswa bimbel pun tetap di SiapTKA; `topik` menyisakan soal satu topik saja.
 */
export default async function PembahasanTryOutUmum({ params, searchParams }: { params: Promise<{ quizId: string }>; searchParams: Promise<{ j?: string; n?: string; topik?: string; lihat?: string; dari?: string }> }) {
  const { quizId } = await params
  const { j, n, topik, lihat, dari } = await searchParams
  const { kode, studentId } = await umumContext()
  if (!n) await alihkanKeTampilanSiswa(studentId, (id) => `/siswa/${id}/tryout/${quizId}${j ? `?j=${j}` : ''}`)
  const [d, posisi] = await Promise.all([muatDetailPesertaKode(kode, quizId, j), n && topik ? muatPosisi(kode) : null])
  if (!d) notFound()
  const t = posisi?.tryOut.find((x) => x.quizId === quizId)
  const hasil = topik ? t && hasilPerTopik(t.soal).get(topik) : undefined
  if (t && hasil) {
    const milik = new Set(t.soal.filter((s) => topikNomor(s.nomor) === topik).map((s) => s.id))
    const asal = new URLSearchParams(Object.entries({ n, lihat, dari }).filter((x): x is [string, string] => typeof x[1] === 'string'))
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl leading-7 text-slate-900">{posisi?.topik.find((x) => x.topikId === topik)?.nama}</h2>
          <p className="mt-1 text-base leading-6 text-slate-700">{t.nama}: {hasil.benar} benar dari {hasil.soal} soal</p>
        </div>
        <PenelusurSoal items={susunItem(d.data, d.attemptId, milik)} />
        <Link href={alamatHasil(`/umum/tryout/${quizId}`, asal)} className={TOMBOL_KEDUA}>Lihat Semua Pembahasan</Link>
      </div>
    )
  }
  return (
    <div className="space-y-4">
      {/* Pindah dari satu topik ke semua soal: kuncinya berbeda supaya mulai lagi dari soal pertama. */}
      <DetailPembahasan key="semua" data={d.data} attemptId={d.attemptId} nilai={d.nilai} dikirim={d.dikirim} mulai={d.mulai} />
    </div>
  )
}
