import { anakOrRedirect } from '@/lib/keluarga'
import { PerkembanganHalaman } from '@/components/tryout/hasil/HasilView'
import { muatHasilKeluarga } from '@/lib/tryout/hasil-keluarga'

export const metadata = { title: 'Perkembangan per topik' }
export const dynamic = 'force-dynamic'

/** Perkembangan tiap topik di semua try out satu mapel untuk akun keluarga. `?mapel=` memilih mapelnya. */
export default async function PerkembanganKeluargaPage({
  params,
  searchParams,
}: {
  params: Promise<{ studentId: string }>
  searchParams: Promise<{ mapel?: string; kembali?: string }>
}) {
  const { studentId } = await params
  const { mapel, kembali } = await searchParams
  const { anak } = await anakOrRedirect(studentId)
  const paket = await muatHasilKeluarga(studentId, anak.full_name)
  if (!mapel || paket.length === 0) {
    return <p className="rounded-xl bg-white p-4 text-sm text-gray-600 shadow-kartu">Perkembangan belum bisa ditampilkan.</p>
  }
  return <PerkembanganHalaman paket={paket} mapel={mapel} kembali={kembali ?? `/keluarga/${studentId}/tryout`} />
}
