import { alihkanKeTampilanSiswa, umumContext } from '@/lib/umum'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { PerkembanganHalaman } from '@/components/tryout/hasil/HasilView'
import { ringkas, type HasilPesertaRpc } from '@/lib/tryout/ringkas-hasil'

export const metadata = { title: 'Perkembangan per topik' }
export const dynamic = 'force-dynamic'

/** Perkembangan tiap topik di semua try out satu mapel untuk peserta berkode. `?mapel=` memilih mapelnya. */
export default async function PerkembanganUmum({ searchParams }: { searchParams: Promise<{ mapel?: string; dari?: string }> }) {
  const { kode, nama, studentId } = await umumContext()
  const { mapel, dari } = await searchParams
  if (dari !== 'siaptka') await alihkanKeTampilanSiswa(studentId, (id) => `/siswa/${id}/tryout`)
  const { data } = await createAdminClient().rpc('hasil_peserta_tryout', { p_kode: kode })
  const paket = (((data as HasilPesertaRpc | null) ?? null)?.paket ?? []).map((p) => ringkas(p, nama, kode))
  if (!mapel || paket.length === 0) return <p className="rounded-xl bg-white p-4 text-sm text-gray-600 shadow ring-1 ring-gray-900/5">Perkembangan belum bisa ditampilkan.</p>
  return <PerkembanganHalaman paket={paket} mapel={mapel} kembali={`/umum/tryout/laporan${dari === 'siaptka' ? '?dari=siaptka' : ''}`} />
}
