import { redirect } from 'next/navigation'
import { ajakanRacik, KartuHasilAwal } from '@/components/persiapan/HasilAwal'
import RacikLatihan from '@/components/persiapan/RacikLatihan'
import Ikon3D from '@/components/ui/Ikon3D'
import { muatPosisi, statusRencana } from '@/lib/persiapan-tka/data'
import { ringkasHasilAwal } from '@/lib/persiapan-tka/hasil-awal'
import { selisihHari, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { tanggalWibIso } from '@/lib/persiapan-tka/dasar'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { bisaRacik } from '@/lib/persiapan-tka/trial'
import { umumContext } from '@/lib/umum'

export const metadata = { title: `Hasil Try Out 1 · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

/** Sesudah Try Out 1: hasil singkat, lalu satu ajakan. Yang sudah punya rencana, atau tidak bisa meracik lagi, kembali ke beranda. */
export default async function HasilTryOut1() {
  const { kode, namaPendek, studentId } = await umumContext()
  const [posisi, status] = await Promise.all([muatPosisi(kode), statusRencana(kode)])
  if (!posisi || posisi.nilaiAwal === null || status || !bisaRacik(selisihHari(tanggalWibIso(new Date().getTime()), TANGGAL_TKA_SD_2027), !!studentId)) redirect('/umum/persiapan')
  const h = ringkasHasilAwal(posisi.bidang.flatMap((b) => b.topik))
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white">
      <div className="mx-auto flex min-h-full max-w-xl flex-col">
        <div className="flex-1 px-4 pb-8 pt-8">
          <div className="text-center">
            <Ikon3D nama="memo-bk" ukuran={80} kelas="tka-muncul mx-auto" />
            <h1 className="mt-3 text-2xl leading-tight text-slate-900">Selesai, {namaPendek}!</h1>
            <p className="mb-6 mt-1 text-base text-slate-700">Jawabanmu sudah terkirim. Terima kasih sudah menyelesaikannya.</p>
          </div>
          <KartuHasilAwal nilai={posisi.nilaiAwal} h={h} />
        </div>
        <div className="sticky bottom-0 rounded-t-3xl border-t-2 border-slate-200 bg-white px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 text-center shadow-[0_-6px_16px_rgba(15,23,42,0.08)]">
          <p className="mb-3.5 text-lg font-extrabold leading-snug text-slate-900">{ajakanRacik(h)}</p>
          <RacikLatihan topik={h.latih.length > 0 ? h.latih : h.kuat} />
        </div>
      </div>
    </div>
  )
}
