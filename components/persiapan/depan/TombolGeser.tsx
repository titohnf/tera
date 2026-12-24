'use client'

import { useEffect, useState } from 'react'

/** Tombol mundur/maju dan posisi untuk deretan kartu yang digeser di HP. `untuk` = id wadah yang bergulir ke samping. */
export default function TombolGeser({ untuk, kartu, jumlah, nama }: { untuk: string; kartu: string; jumlah: number; nama: string }) {
  const [ke, setKe] = useState(0)

  useEffect(() => {
    const wadah = document.getElementById(untuk)
    if (!wadah) return
    const hitung = () => {
      const ujung = wadah.scrollWidth - wadah.clientWidth
      setKe(wadah.scrollLeft >= ujung - 4 && ujung > 0 ? jumlah - 1 : Math.min(jumlah - 1, Math.round(wadah.scrollLeft / langkah(wadah, kartu))))
    }
    wadah.addEventListener('scroll', hitung, { passive: true })
    return () => wadah.removeEventListener('scroll', hitung)
  }, [untuk, kartu, jumlah])

  const geser = (arah: 1 | -1) => {
    const wadah = document.getElementById(untuk)
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches
    wadah?.scrollBy({ left: arah * langkah(wadah, kartu), behavior: tenang ? 'instant' : 'smooth' })
  }

  return (
    <div className="g-tombol" role="group" aria-label={`Geser ${nama}`}>
      <button type="button" aria-label="Sebelumnya" disabled={ke === 0} onClick={() => geser(-1)}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M12.500 4.500L7 10l5.500 5.500" /></svg>
      </button>
      <span><b>{ke + 1}</b> dari {jumlah}</span>
      <button type="button" aria-label="Berikutnya" disabled={ke === jumlah - 1} onClick={() => geser(1)}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M7.500 4.500L13 10l-5.500 5.500" /></svg>
      </button>
    </div>
  )
}

/** Jarak antara awal dua kartu bersebelahan. */
function langkah(wadah: HTMLElement, kartu: string) {
  const [a, b] = wadah.querySelectorAll<HTMLElement>(kartu)
  return a && b ? b.getBoundingClientRect().left - a.getBoundingClientRect().left : wadah.clientWidth
}
