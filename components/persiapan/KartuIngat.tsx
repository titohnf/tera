import { kartuIngat } from '@/lib/persiapan-tka/ingat-dulu'

/** Kartu "Ingat dulu" yang bisa dibuka (<details>, tanpa JavaScript). Tidak tampil bila topik tak punya kartu. */
export default function KartuIngat({ topikId, nama, label = 'INGAT DULU', terbuka = false }: { topikId: string | null; nama: string | null; label?: string; terbuka?: boolean }) {
  const k = kartuIngat(topikId)
  if (!k) return null
  return (
    <details open={terbuka} className="group rounded-[18px] border border-[#e6edf5] bg-white px-5 py-4 shadow-[0_1px_3px_rgba(15,23,42,.08)]">
      <summary className="cursor-pointer list-none space-y-1">
        <p className="text-xs font-bold tracking-[.04em] text-slate-600">{label}</p>
        {nama && <p className="text-base font-extrabold leading-snug text-slate-900">{nama}</p>}
        <p className="text-[13px] leading-relaxed text-slate-700">{k.inti}</p>
        <span className="inline-block text-sm font-bold text-blue-700 group-open:hidden">Baca dulu</span>
      </summary>
      <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-800">
          {k.langkah.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <div className="rounded-xl bg-blue-50 px-3 py-2.5 text-sm leading-relaxed text-slate-800">
          <p className="text-[11px] font-bold tracking-[.04em] text-blue-700">CONTOH</p>
          {k.contoh.map((c) => (
            <div key={c.soal} className="mt-1 first:mt-0">
              <p>{c.soal}</p>
              <p className="font-bold">{c.jawab}</p>
            </div>
          ))}
        </div>
      </div>
    </details>
  )
}
