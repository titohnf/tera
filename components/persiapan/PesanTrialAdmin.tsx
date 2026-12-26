import TombolPesanWa from '@/components/admin/TombolPesanWa'
import { HARGA_PAKET, tanggalPanjang, type PesanTrial } from '@/lib/persiapan-tka/trial'

export interface KeadaanPesan {
  judul: string
  pesan: PesanTrial[]
  /** Pesan yang gilirannya sekarang; null bila belum ada yang jatuh tempo. */
  sekarang: PesanTrial | null
}

/** Pesan SiapTKA untuk orang tua: yang jatuh tempo ditonjolkan. Pesan yang menyebut harga ditahan selama harga belum ditetapkan. */
export default function PesanTrialAdmin({ t, wa, learnerId, dibuka }: { t: KeadaanPesan; wa: string | null; learnerId: string; dibuka: Record<string, string | null> }) {
  return (
    <div className="mt-3 rounded-xl bg-slate-50 p-4 text-sm text-gray-700">
      <p className="font-medium text-gray-900">{t.judul}</p>
      {HARGA_PAKET === null && <p className="mt-1 text-amber-800">Harga paket belum ditetapkan, jadi pesan yang menyebut harga belum bisa dikirim.</p>}
      {!wa && <p className="mt-1 text-amber-800">Nomor WhatsApp orang tua belum diisi.</p>}
      <ul className="mt-2 divide-y divide-slate-200">
        {t.pesan.map((x) => {
          const kini = x === t.sekarang && !dibuka[x.kunci]
          const bisa = !!wa && !(x.butuhHarga && HARGA_PAKET === null)
          return (
            <li key={x.kunci} className="py-2">
              <details>
                <summary className="cursor-pointer">
                  <span className={kini ? 'font-semibold text-gray-900' : ''}>{tanggalPanjang(x.tanggal)}: {x.judul}</span>
                  {kini && <span className="ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-800">giliran ini</span>}
                </summary>
                <p className="mt-2 whitespace-pre-line rounded-lg bg-white p-3 leading-relaxed ring-1 ring-slate-200">{x.teks}</p>
              </details>
              {bisa && (
                <TombolPesanWa href={`https://wa.me/${wa}?text=${encodeURIComponent(x.teks)}`} learnerId={learnerId} kunci={x.kunci} nama="Pesan" dibuka={dibuka[x.kunci]}>
                  Kirim lewat WhatsApp
                </TombolPesanWa>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
