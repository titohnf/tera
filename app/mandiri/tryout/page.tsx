import { mandiriContext } from '@/lib/mandiri'
import { jadwalSudahDikirim, learnerDariProfil } from '@/lib/tryout/jadwal'
import { createClient } from '@/lib/supabase/server'
import { nilaiDariHasil } from '@/lib/tryout/nilai-hasil'
import DaftarTryOut, { paketTryOutTerbit } from '@/components/tryout/DaftarTryOut'
import type { HasilTryOut } from '@/components/tryout/HasilPeserta'
import TautanLaporan from '@/components/tryout/TautanLaporan'

export const metadata = { title: 'Try Out' }
export const dynamic = 'force-dynamic'

/** Try Out untuk akun mandiri. Terbuka untuk semua akun, berlangganan atau tidak. */
export default async function TryOutMandiri() {
  const konteks = await mandiriContext()
  const supabase = await createClient()
  const selesaiJadwal = await jadwalSudahDikirim(await learnerDariProfil(konteks.user.id))
  const [paket, { data }, { data: penguji }] = await Promise.all([paketTryOutTerbit(supabase), supabase.rpc('hasil_tryout_saya'), supabase.rpc('akun_penguji')])
  return (
    <div className="space-y-5">
      {((data as HasilTryOut | null)?.paket.length ?? 0) > 0 && <TautanLaporan href="/mandiri/tryout/laporan" />}
      <DaftarTryOut
        paket={paket}
        hasil={(data as HasilTryOut | null) ?? null}
        nilai={nilaiDariHasil((data as HasilTryOut | null) ?? null)}
        petunjukMasuk="Tekan Mulai, periksa datamu, lalu kerjakan."
        hrefHasil={(id, j) => `/mandiri/tryout/${id}${j ? `?j=${j}` : ''}`}
        lewatiJadwal={penguji === true}
        selesaiJadwal={selesaiJadwal}
      />
    </div>
  )
}
