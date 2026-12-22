import { anakOrRedirect } from '@/lib/keluarga'
import { muatHasilKeluarga } from '@/lib/tryout/hasil-keluarga'
import { NOMOR_WA_ADMIN } from '@/lib/kontak'
import HasilView from '@/components/tryout/hasil/HasilView'

export const metadata = { title: 'Laporan' }
export const dynamic = 'force-dynamic'

/** Laporan hasil try out untuk siswa bimbel sendiri: komponen dan data yang sama dengan laporan orang tua, bersudut pandang "kamu". */
export default async function LaporanSiswa({ params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params
  const { anak } = await anakOrRedirect(studentId)
  const paket = await muatHasilKeluarga(studentId, anak.full_name)
  if (paket.length === 0) {
    return (
      <div className="rounded-xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Belum ada laporan try out</p>
        <p className="mt-1 text-sm text-gray-600">Laporan muncul di sini setelah kamu mengerjakan try out dan hasilnya dibuka oleh tutor.</p>
      </div>
    )
  }
  return <HasilView mode="langganan" sapaan="kamu" nama={anak.full_name} kode="" paket={paket} waAdmin={NOMOR_WA_ADMIN} hrefPerkembangan={`/siswa/${studentId}/tryout/laporan/perkembangan`} />
}
