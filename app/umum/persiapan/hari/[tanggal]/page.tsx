import { redirect } from 'next/navigation'
import { SoalDibaca } from '@/components/persiapan/AkhirSesi'
import { Kartu, Sapaan } from '@/components/persiapan/BerandaPersiapan'
import { TOMBOL_KEDUA } from '@/components/persiapan/gaya'
import { tanggalWibIso } from '@/lib/persiapan-tka/dasar'
import { soalTerjawab } from '@/lib/persiapan-tka/data'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { hariTanggal } from '@/lib/persiapan-tka/tanggal'
import { umumContext } from '@/lib/umum'

export const metadata = { title: `Soal yang belum tepat · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

/** Soal yang belum tepat pada satu tanggal, dibuka dari tanggal di Beranda. */
export default async function SoalSatuHari({ params }: { params: Promise<{ tanggal: string }> }) {
  const [{ tanggal }, { kode }] = await Promise.all([params, umumContext()])
  const soal = /^\d{4}-\d{2}-\d{2}$/.test(tanggal) ? await soalTerjawab(kode, (j) => !j.benar && tanggalWibIso(j.dijawab_pada) === tanggal) : []
  if (soal.length === 0) redirect('/umum/persiapan')
  return (
    <div className="space-y-4">
      <Sapaan judul={hariTanggal(tanggal)} sub={`${soal.length} soal belum tepat. Baca pembahasannya pelan-pelan.`} />
      {soal.map((h) => <Kartu key={`${h.sesiId}-${h.butir.id}`}><SoalDibaca h={h} /></Kartu>)}
      <a href="/umum/persiapan" className={TOMBOL_KEDUA}>Selesai Membaca</a>
    </div>
  )
}
