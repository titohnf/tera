import { jenjangPeserta } from '@/lib/tryout/jenjang-anak'
import { jadwalSudahDikirim, learnerDariKode } from '@/lib/tryout/jadwal'
import { alihkanKeTampilanSiswa, umumContext } from '@/lib/umum'
import { redirect } from 'next/navigation'
import { pulangDariTryOut } from '@/lib/persiapan-tka/data'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { createClient } from '@/lib/supabase/server'
import { nilaiDariHasil } from '@/lib/tryout/nilai-hasil'
import DaftarTryOut, { paketTryOutTerbit } from '@/components/tryout/DaftarTryOut'
import type { HasilTryOut } from '@/components/tryout/HasilPeserta'
import TautanLaporan from '@/components/tryout/TautanLaporan'

export const metadata = { title: 'Try Out' }
export const dynamic = 'force-dynamic'

export default async function TryOutUmum({ searchParams }: { searchParams: Promise<{ dari?: string }> }) {
  const { kode, studentId } = await umumContext()
  // Dibuka sendiri dari kartu "Try out bersama" di beranda SiapTKA: bukan sedang pulang dari mengerjakan.
  const pulang = (await searchParams).dari === 'siaptka' ? null : await pulangDariTryOut(kode)
  if (pulang) redirect(pulang)
  await alihkanKeTampilanSiswa(studentId, (id) => `/siswa/${id}/tryout`)
  const supabase = await createClient()
  const [selesaiJadwal, semuaPaket, { data }, { data: penguji }, jenjang] = await Promise.all([learnerDariKode(kode).then(jadwalSudahDikirim), paketTryOutTerbit(supabase), createAdminClient().rpc('hasil_peserta_tryout', { p_kode: kode }), supabase.rpc('peserta_penguji', { p_kode: kode }), jenjangPeserta(kode)])
  // Hanya try out yang ditujukan untuk jenjang peserta; jenjang yang belum diisi menampilkan semuanya.
  const paket = semuaPaket.filter((p) => !jenjang || p.jenjang === jenjang || p.jenjang === 'Lainnya')
  return (
    <div className="space-y-5">
      {((data as HasilTryOut | null)?.paket.length ?? 0) > 0 && <TautanLaporan href="/umum/tryout/laporan" />}
      <DaftarTryOut
        paket={paket}
        hasil={(data as HasilTryOut | null) ?? null}
        nilai={nilaiDariHasil((data as HasilTryOut | null) ?? null)}
        petunjukMasuk="Tekan Mulai, periksa datamu, lalu kerjakan."
        hrefHasil={(id, j) => `/umum/tryout/${id}${j ? `?j=${j}` : ''}`}
        kode={kode}
        lewatiJadwal={penguji === true}
        selesaiJadwal={selesaiJadwal}
      />
    </div>
  )
}
