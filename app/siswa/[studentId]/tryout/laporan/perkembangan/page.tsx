import { anakOrRedirect } from '@/lib/keluarga'
import { muatHasilKeluarga } from '@/lib/tryout/hasil-keluarga'
import { PerkembanganHalaman } from '@/components/tryout/hasil/HasilView'

export const metadata = { title: 'Perkembangan per topik' }
export const dynamic = 'force-dynamic'

/** Perkembangan tiap topik di semua try out satu mapel untuk siswa bimbel. `?mapel=` memilih mapelnya. */
export default async function PerkembanganSiswa({ params, searchParams }: { params: Promise<{ studentId: string }>; searchParams: Promise<{ mapel?: string }> }) {
  const { studentId } = await params
  const { mapel } = await searchParams
  const { anak } = await anakOrRedirect(studentId)
  const paket = await muatHasilKeluarga(studentId, anak.full_name)
  if (!mapel || paket.length === 0) return <p className="rounded-xl bg-white p-4 text-sm text-gray-600 shadow ring-1 ring-gray-900/5">Perkembangan belum bisa ditampilkan.</p>
  return <PerkembanganHalaman paket={paket} mapel={mapel} kembali={`/siswa/${studentId}/tryout/laporan`} />
}
