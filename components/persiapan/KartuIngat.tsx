import RumusTeks from '@/components/belajar/RumusTeks'
import { KARTU } from '@/components/ui/desain'
import { kartuIngat } from '@/lib/persiapan-tka/ingat-dulu'

/** Isi ringkasan satu topik: langkah lalu contoh. */
function IsiIngat({ topikId }: { topikId: string | null }) {
  const k = kartuIngat(topikId)
  if (!k) return null
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-blue-50 px-4 py-3 text-base leading-relaxed text-slate-900">
        <p className="text-sm font-bold text-tera-tua">Contoh</p>
        {k.contoh.map((c) => (
          <div key={c.soal} className="mt-1.5">
            <p><RumusTeks text={c.soal} /></p>
            <p className="font-bold"><RumusTeks text={c.jawab} /></p>
          </div>
        ))}
      </div>
      <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-800">
        {k.langkah.map((l) => (
          <li key={l}><RumusTeks text={l} /></li>
        ))}
      </ul>
    </div>
  )
}

/** Layar "Ingat dulu" di dalam sesi, tepat sebelum soal pertama topiknya. */
export function LayarIngat({ topikId, nama }: { topikId: string; nama: string | null }) {
  const k = kartuIngat(topikId)
  if (!k) return null
  return (
    <div className={`${KARTU} space-y-4 p-5`}>
      <div>
        <p className="text-sm font-bold text-tera">Ingat dulu sebelum mulai</p>
        {nama && <h2 className="mt-1 text-xl leading-snug text-slate-900">{nama}</h2>}
        <p className="mt-1 text-base leading-relaxed text-slate-700"><RumusTeks text={k.inti} /></p>
      </div>
      <IsiIngat topikId={topikId} />
    </div>
  )
}

/** Ringkasan yang bisa dibuka sesudah menjawab salah (<details>, tanpa JavaScript). Tidak tampil bila topik tak punya kartu. */
export default function KartuIngat({ topikId, nama }: { topikId: string | null; nama: string | null }) {
  const k = kartuIngat(topikId)
  if (!k) return null
  return (
    <details className={`group ${KARTU} px-5 py-4`}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3">
        <span className="min-w-0">
          <span className="block text-base font-extrabold leading-snug text-slate-900">Baca lagi ringkasannya</span>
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
