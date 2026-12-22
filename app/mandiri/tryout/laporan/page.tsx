import { mandiriContext } from '@/lib/mandiri'
import { createClient } from '@/lib/supabase/server'
import { NOMOR_WA_ADMIN } from '@/lib/kontak'
import HasilView from '@/components/tryout/hasil/HasilView'
import { ringkas, type HasilPesertaRpc } from '@/lib/tryout/ringkas-hasil'

export const metadata = { title: 'Laporan' }
export const dynamic = 'force-dynamic'

/** Laporan hasil try out untuk akun mandiri: komponen dan data yang sama dengan peserta berkode dan akun keluarga, tanpa ajakan berlangganan. */
export default async function LaporanMandiri() {
  await mandiriContext()
  const { data } = await (await createClient()).rpc('hasil_tryout_saya')
  const hasil = (data as HasilPesertaRpc | null) ?? null
  const nama = hasil?.nama ?? ''
  const paket = (hasil?.paket ?? []).map((p) => ringkas(p, nama, ''))
  if (paket.length === 0) {
    return (
      <div className="rounded-xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Belum ada laporan try out</p>
        <p className="mt-1 text-sm text-gray-600">Laporan muncul di sini setelah kamu mengerjakan try out dan hasilnya dibuka.</p>
      </div>
    )
  }
  return <HasilView mode="langganan" nama={nama} kode="" paket={paket} waAdmin={NOMOR_WA_ADMIN} sapaan="kamu" hrefPerkembangan="/mandiri/tryout/laporan/perkembangan" />
}
