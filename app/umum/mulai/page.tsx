import Link from 'next/link'
import { GambarKunci, Konfeti, LayarLangkah, TOMBOL_TEKS } from '@/components/persiapan/LayarPenuh'
import { TOMBOL_KEDUA, TOMBOL_WA } from '@/components/persiapan/gaya'
import TombolSalin from '@/components/persiapan/TombolSalin'
import UnduhKode from '@/components/persiapan/UnduhKode'
import { NAMA_PRODUK, tautanMasuk } from '@/lib/persiapan-tka/merek'
import { pesanKeHpAnak } from '@/lib/tryout/pesan-kode'
import { umumContext } from '@/lib/umum'

export const metadata = { title: 'Kode masuk' }
export const dynamic = 'force-dynamic'

/**
 * Layar pertama sesudah mendaftar. Yang memegang HP biasanya orang tuanya, sedangkan yang mengerjakan anaknya, sering di HP
 * lain dan di waktu lain. Jadi tempat mengerjakannya ditanyakan, bukan langsung diantar ke try out.
 */
export default async function KodeMasuk() {
  const { kode, nama, namaPendek } = await umumContext()
  const pesan = pesanKeHpAnak({ nama, kode, alamat: tautanMasuk(kode), produk: NAMA_PRODUK })
  return (
    <LayarLangkah
      padat
      dasar={
        <>
          <h2 className="text-lg font-extrabold leading-[26px] text-slate-900">Try Out 1 dikerjakan di mana?</h2>
          <p className="mb-3.5 mt-0.5 text-base text-slate-700">Dikerjakan {namaPendek} sendiri, hanya sekali.</p>
          <a href={`https://wa.me/?text=${encodeURIComponent(pesan)}`} target="_blank" rel="noopener noreferrer" className={TOMBOL_WA}>Kirim Ke HP Anak</a>
          {/* `<a>`: tujuannya diteruskan ke aplikasi try out, di luar router ini. */}
          <a href="/umum/persiapan/mulai-tryout" className={`mt-3.5 ${TOMBOL_KEDUA}`}>Kerjakan Di Sini</a>
          <Link href="/umum/persiapan" className={TOMBOL_TEKS}>Nanti Saja</Link>
        </>
      }
    >
      <Konfeti />
      <GambarKunci ukuran={72} />
      <h1 className="mt-2 text-[1.75rem] font-black! leading-[34px] text-slate-900">Hore, {namaPendek} terdaftar!</h1>
      <div className="relative mt-4 w-full rounded-3xl border-2 border-slate-200 bg-white text-slate-900">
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
            <UnduhKode kode={kode} nama={namaPendek} className={`flex-1 ${TOMBOL_KEDUA}`}>Unduh Kode</UnduhKode>
            <TombolSalin nilai={kode} label="Salin kode masuk" />
          </div>
          <p className="mt-3.5 text-base text-slate-600">Rahasia, jangan dibagikan ke grup. Kode ini juga ada di menu Profil.</p>
        </div>
      </div>
    </LayarLangkah>
  )
}
