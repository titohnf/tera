import { redirect } from 'next/navigation'
import DaftarSoal from '@/components/persiapan/DaftarSoal'
import { Kartu } from '@/components/persiapan/BerandaPersiapan'
import { soalTopik } from '@/lib/persiapan-tka/data'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { umumContext } from '@/lib/umum'

export const metadata = { title: `Soal yang sudah kamu kerjakan · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

export default async function SoalSatuTopik({ params }: { params: Promise<{ topikId: string }> }) {
  const [{ topikId }, { kode }] = await Promise.all([params, umumContext()])
  const t = await soalTopik(kode, topikId)
  if (!t) redirect('/umum/persiapan/perjalanan')
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl leading-7 text-slate-900">{t.nama}</h2>
        <p className="mt-1 text-base leading-6 text-slate-700">Lihat lagi soal dan pembahasannya. Ini tidak mengubah hasil latihanmu.</p>
      </div>
      {t.kelompok.length > 0 ? <DaftarSoal kelompok={t.kelompok} /> : <Kartu><p className="text-base leading-6 text-slate-700">Belum ada soal topik ini yang kamu kerjakan.</p></Kartu>}
    </div>
  )
}
