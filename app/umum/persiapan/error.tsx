'use client'

export default function GalatPersiapan({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="space-y-3.5 rounded-[18px] border border-[#e6edf5] bg-white p-5">
      <p className="text-xs font-bold tracking-[.04em] text-slate-600">TIDAK BISA MEMUAT</p>
      <p className="text-[22px] font-extrabold leading-tight text-slate-900">Latihan hari ini belum bisa dibuka</p>
      <p className="text-[13px] leading-relaxed text-slate-700">Jawabanmu yang sudah masuk aman. Coba lagi sebentar lagi.</p>
      <button type="button" onClick={reset} className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white">
        Coba lagi
      </button>
    </div>
  )
}
