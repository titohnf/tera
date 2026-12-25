'use client'

import { tautanWaAdmin } from '@/lib/kontak'

/** Muat ulang penuh, bukan `reset`: data halaman berasal dari server, dan tab lama sesudah pembaruan aplikasi juga tertolong. */
export default function GalatPersiapan() {
  return (
    <div className="space-y-3.5 rounded-2xl border-2 border-b-4 border-slate-200 border-b-slate-300 bg-white p-5">
      <p className="text-xl font-extrabold leading-tight text-slate-900">Latihan hari ini belum bisa dibuka</p>
      <p className="text-sm leading-relaxed text-slate-700">Jawabanmu yang sudah masuk aman. Coba lagi sebentar lagi.</p>
      <button type="button" onClick={() => window.location.reload()} className="w-full tebing rounded-xl bg-tera px-4 py-3 text-base font-extrabold text-white">
        Coba Lagi
      </button>
      <p className="text-center text-base text-slate-700">
        Masih belum bisa?{' '}
        <a href={tautanWaAdmin('Halo Bimbel Tera, latihan SiapTKA belum bisa dibuka.')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-tera-tua underline underline-offset-4">Hubungi admin</a>
      </p>
    </div>
  )
}
