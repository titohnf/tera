import { GambarKunci, JUDUL_LANGKAH, Konfeti, LayarLangkah } from '@/components/persiapan/LayarPenuh'
import { TOMBOL_UTAMA } from '@/components/persiapan/gaya'
import TombolSalin from '@/components/persiapan/TombolSalin'
import UnduhKode from '@/components/persiapan/UnduhKode'
import { ALAMAT_PRODUK, NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { umumContext } from '@/lib/umum'

export const metadata = { title: 'Kode masuk' }
export const dynamic = 'force-dynamic'

/** Layar pertama sesudah mendaftar: kodenya harus tersimpan dulu, karena itu satu-satunya jalan masuk lagi. */
export default async function KodeMasuk() {
  const { kode, nama, namaPendek } = await umumContext()
  const pesan = `Kode masuk ${NAMA_PRODUK} untuk ${nama}: ${kode}\nMasuk di ${ALAMAT_PRODUK}`
  return (
    <LayarLangkah
      dasar={
        <>
          <UnduhKode kode={kode} nama={namaPendek} lanjut="/umum/persiapan/mulai-tryout" className={TOMBOL_UTAMA}>Unduh Kode Dan Lanjut</UnduhKode>
          <p className="mb-1 mt-4 text-base text-slate-600">Kode ini juga ada di menu Profil.</p>
        </>
      }
    >
      <Konfeti />
      <GambarKunci />
      <h1 className={JUDUL_LANGKAH}>Hore, {namaPendek} terdaftar!</h1>
      <div className="relative mt-6 w-full rounded-3xl border-2 border-slate-200 bg-white text-slate-900">
        <div className="px-5 pb-4 pt-5">
          <p className="text-base font-extrabold text-slate-600">Kode masuk {namaPendek}</p>
          <p className="mt-1 pl-[5px] text-[clamp(2.25rem,13vw,3.25rem)] font-black leading-tight tracking-[5px] text-tera-tua">{kode}</p>
        </div>
        <div className="relative flex h-6 items-center" aria-hidden>
          <span className="absolute -left-0.5 h-6 w-[13px] rounded-r-full border-2 border-l-0 border-slate-200 bg-slate-100" />
          <span className="mx-6 flex-1 border-t-[3px] border-dashed border-slate-300" />
          <span className="absolute -right-0.5 h-6 w-[13px] rounded-l-full border-2 border-r-0 border-slate-200 bg-slate-100" />
        </div>
        <div className="px-5 pb-5 pt-3">
          <div className="flex gap-2.5">
            <a href={`https://wa.me/?text=${encodeURIComponent(pesan)}`} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-1 items-center justify-center rounded-xl border-2 border-slate-300 text-base font-extrabold text-tera-tua active:bg-slate-100">
              Kirim Ke WhatsApp
            </a>
            <TombolSalin nilai={kode} label="Salin kode masuk" />
          </div>
          <p className="mt-3.5 text-base text-slate-600">Rahasia, jangan dibagikan ke grup.</p>
        </div>
      </div>
    </LayarLangkah>
  )
}
