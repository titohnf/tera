'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { racikLatihan } from '@/lib/actions/daftar-tka'
import { TOMBOL_UTAMA } from './gaya'

/** Lama satu baris bahan tampil. Rencananya sendiri jadi dalam sekejap; layarnya menunggu sampai bahannya terbaca. */
const JEDA_MS = 1300

/** Tombol "Racik Latihan" dan layar meraciknya: topik anak dimasukkan satu per satu, lalu pindah ke rencananya. */
export default function RacikLatihan({ topik, catatan }: { topik: string[]; catatan?: string | null }) {
  const router = useRouter()
  const [tahap, setTahap] = useState<'siap' | 'racik' | 'galat'>('siap')
  const [ke, setKe] = useState(0)
  const bahan: [string, string][] = [...topik.slice(0, 3).map((t): [string, string] => ['Menambahkan soal', t]), ['Mengatur waktunya', 'Sekitar 15 menit sehari']]
  const jumlah = bahan.length

  useEffect(() => {
    if (tahap !== 'racik') return
    const jam = setInterval(() => setKe((n) => Math.min(n + 1, jumlah - 1)), JEDA_MS)
    return () => clearInterval(jam)
  }, [tahap, jumlah])

  async function racik() {
    setKe(0)
    setTahap('racik')
    // Tanpa prefetch: sebelum rencananya jadi, alamat itu mengalihkan ke beranda, dan pengalihannya ikut tersimpan.
    const [hasil] = await Promise.all([racikLatihan().catch(() => ({ ok: false })), new Promise((r) => setTimeout(r, JEDA_MS * jumlah))])
    if (hasil.ok) router.replace('/umum/persiapan/rencana')
    else setTahap('galat')
  }

  return (
    <>
      {tahap === 'galat' && <p role="alert" className="mb-3 text-base font-semibold text-red-700">Latihanmu belum jadi. Periksa internetmu, lalu coba lagi.</p>}
      <button type="button" onClick={racik} disabled={tahap === 'racik'} className={TOMBOL_UTAMA}>
        {tahap === 'galat' ? 'Coba Lagi' : 'Racik Latihan'}
      </button>
      {catatan && <p className="mt-2.5 text-sm leading-5 text-slate-600">{catatan}</p>}
      {tahap === 'racik' && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-tera px-8 text-center text-white">
          <svg width="190" height="176" viewBox="0 0 190 176" aria-hidden className="overflow-visible">
            <g className="tka-sendok"><path d="M112 104L152 26" stroke="#d98a00" strokeWidth="13" strokeLinecap="round" /><path d="M111 101L151 23" stroke="#ffd02e" strokeWidth="10" strokeLinecap="round" /></g>
            <g className="tka-simbol" fill="none" strokeWidth="9" strokeLinecap="round">
              <path d="M50 32v26M37 45h26" stroke="#7ff0c4" /><path d="M81 12l18 18M99 12L81 30" stroke="#ff8fb1" /><path d="M80 66h26" stroke="#ffd02e" />
              <g fill="#ffd02e" stroke="none"><circle cx="93" cy="53" r="5" /><circle cx="93" cy="79" r="5" /></g>
            </g>
            <path d="M18 98h154c0 40-26 68-58 68H76c-32 0-58-28-58-68Z" fill="#a9c8f5" /><path d="M18 92h154c0 40-26 68-58 68H76c-32 0-58-28-58-68Z" fill="#fff" /><rect x="10" y="84" width="170" height="18" rx="9" fill="#dbeafe" />
          </svg>
          <h1 role="status" className="mb-4 mt-7 text-3xl font-black! text-white">Meracik latihanmu…</h1>
          <div key={ke} className="tka-naik min-h-16">
            <p className="text-base font-bold text-blue-100">{bahan[ke][0]}</p>
            <p className="mt-0.5 text-xl font-extrabold leading-snug">{bahan[ke][1]}</p>
          </div>
        </div>
      )}
    </>
  )
}
