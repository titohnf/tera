import { mandiriContext } from '@/lib/mandiri'
import { createClient } from '@/lib/supabase/server'
import { PerkembanganHalaman } from '@/components/tryout/hasil/HasilView'
import { ringkas, type HasilPesertaRpc } from '@/lib/tryout/ringkas-hasil'

export const metadata = { title: 'Perkembangan per topik' }
export const dynamic = 'force-dynamic'

/** Perkembangan tiap topik di semua try out satu mapel untuk akun mandiri. `?mapel=` memilih mapelnya. */
export default async function PerkembanganMandiri({ searchParams }: { searchParams: Promise<{ mapel?: string }> }) {
  await mandiriContext()
  const { mapel } = await searchParams
  const { data } = await (await createClient()).rpc('hasil_tryout_saya')
  const hasil = (data as HasilPesertaRpc | null) ?? null
  const paket = (hasil?.paket ?? []).map((p) => ringkas(p, hasil?.nama ?? '', ''))
  if (!mapel || paket.length === 0) return <p className="rounded-xl bg-white p-4 text-sm text-gray-600 shadow ring-1 ring-gray-900/5">Perkembangan belum bisa ditampilkan.</p>
  return <PerkembanganHalaman paket={paket} mapel={mapel} kembali="/mandiri/tryout/laporan" />
}
