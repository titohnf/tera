import Link from 'next/link'
import { rupiah, tanggalPanjang } from '@/lib/persiapan-tka/trial'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { TOMBOL_KEDUA } from './gaya'

/** Ajakan melanjutkan paket, selama masa gratis. Yang memutuskan dan membayar orang tua, jadi tombolnya ke halaman mereka. */
export default function BannerLanjut({ sampai, harga }: { sampai: string; harga: number }) {
  return (
    <section aria-label={`Lanjutkan ${NAMA_PRODUK}`} className="space-y-3.5 rounded-2xl border-2 border-blue-200 bg-blue-50 p-5">
      <div>
        <h2 className="text-lg font-extrabold leading-snug text-slate-900">Suka latihan di {NAMA_PRODUK}?</h2>
        <p className="mt-1 text-base leading-relaxed text-slate-700">Yuk, lanjutkan sampai TKA supaya latihanmu tidak terputus. Masa gratismu sampai {tanggalPanjang(sampai)}.</p>
        <p className="mt-2 text-base font-extrabold text-slate-900">{rupiah(harga)}, sekali bayar sampai TKA</p>
      </div>
      <Link href="/umum/persiapan/orang-tua" className={TOMBOL_KEDUA}>Tunjukkan Ke Orang Tua</Link>
    </section>
  )
}
