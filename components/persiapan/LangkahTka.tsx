import { namaTes } from '@/lib/persiapan-tka/judul-tes'
import type { FasePeta } from '@/lib/persiapan-tka/peta'

/**
 * Langkah menuju TKA TANPA tanggal, untuk anak yang belum mengerjakan latihan pertamanya: rencananya baru berjalan saat ia
 * mulai. `awalan` = keterangan di langkah pertama ("mulai besok"); `isi` = tambahan di bawahnya.
 */
export default function LangkahTka({ fase, awalan, isi }: { fase: FasePeta[]; awalan: string; isi?: React.ReactNode }) {
  const ringkas = !fase.some((f) => f.tes === 1)
  return (
    <ol>
      {fase.map((f, i) => (
        <li key={f.no} className="flex gap-3 text-left">
          <span className="flex flex-col items-center" aria-hidden>
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${i === 0 ? 'bg-tera text-white' : 'border-2 border-slate-300 text-slate-600'}`}>{f.no}</span>
            {i < fase.length - 1 && <span className="w-0.5 flex-1 bg-slate-300" />}
          </span>
          <div className={`min-w-0 flex-1 ${i < fase.length - 1 ? 'pb-5' : ''}`}>
            <p className="text-base font-extrabold leading-6 text-slate-900">{f.judul}{i === 0 && <span className="text-tera-tua"> · {awalan}</span>}</p>
            <p className="text-sm text-slate-600">{f.rentang}</p>
            {i === 0 && isi}
            {f.tes && <p className="mt-2 inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-700">{ringkas ? 'Try out terakhir' : namaTes(f.tes)}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
