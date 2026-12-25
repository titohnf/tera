import GambarIngat from './GambarIngat'
import RumusTeks from '@/components/belajar/RumusTeks'
import { KARTU_TKA } from './gaya'
import { kartuIngat } from '@/lib/persiapan-tka/ingat-dulu'

/** Isi ringkasan satu topik: gambar dan contoh, lalu tiga langkah terpenting. */
export function IsiIngat({ topikId }: { topikId: string | null }) {
  const k = kartuIngat(topikId)
  if (!k) return null
  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-blue-50 px-4 py-3 text-base leading-relaxed text-slate-900">
        <GambarIngat topikId={topikId} />
        {k.contoh.slice(0, 1).map((c) => (
          <div key={c.soal} className="mt-2">
            <p><RumusTeks text={c.soal} /></p>
            <p className="font-bold"><RumusTeks text={c.jawab} /></p>
          </div>
        ))}
      </div>
      <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-800">
        {k.utama.map((i) => <li key={i}><RumusTeks text={k.langkah[i]} /></li>)}
      </ul>
    </div>
  )
}

/** Ringkasan yang bisa dibuka sesudah menjawab salah (<details>, tanpa JavaScript). Tidak tampil bila topik tak punya kartu. */
export default function KartuIngat({ topikId, nama }: { topikId: string | null; nama: string | null }) {
  if (!kartuIngat(topikId)) return null
  return (
    <details className={`group ${KARTU_TKA} px-5 py-4`}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block text-base font-extrabold leading-snug text-slate-900">Baca ringkasannya</span>
          {nama && <span className="block text-sm text-slate-600">{nama}</span>}
        </span>
        <span className="text-xl text-slate-500 transition group-open:rotate-90" aria-hidden>›</span>
      </summary>
      <div className="mt-3 border-t border-slate-200 pt-3">
        <IsiIngat topikId={topikId} />
      </div>
    </details>
  )
}
