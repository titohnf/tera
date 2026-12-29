'use client'

import { useState } from 'react'

/** Menyalin satu nilai (nomor rekening, nominal). Bila peramban menolak, nilainya tetap terbaca di sebelah tombol. */
export default function TombolSalin({ nilai, label }: { nilai: string; label: string }) {
  const [tersalin, setTersalin] = useState(false)
  async function salin() {
    try {
      await navigator.clipboard.writeText(nilai)
      setTersalin(true)
      setTimeout(() => setTersalin(false), 2000)
    } catch {}
  }
  return (
    <button type="button" onClick={salin} aria-label={label} className="min-h-11 shrink-0 rounded-xl border-2 border-slate-300 bg-white px-4 text-sm font-extrabold text-tera-tua active:bg-slate-100">
      <span aria-live="polite">{tersalin ? 'Tersalin' : 'Salin'}</span>
    </button>
  )
}
