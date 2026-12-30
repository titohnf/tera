'use client'

import { useEffect } from 'react'
import { catatSekali } from './saluran-sesi'

/** Mencatat halaman ini dibuka, lalu ketukan pada tombol daftar dan tautan WhatsApp. Tidak menggambar apa pun. */
export default function Pencatat({ halaman }: { halaman: 'depan' | 'formulir' }) {
  useEffect(() => {
    catatSekali(halaman)
    const ketuk = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? ''
      if (href === '/coba') catatSekali('tombol')
      else if (href.startsWith('https://wa.me/')) catatSekali('wa')
    }
    // Fase tangkap: tetap terbaca walau komponen lain menghentikan ketukannya.
    document.addEventListener('click', ketuk, true)
    return () => document.removeEventListener('click', ketuk, true)
  }, [halaman])
  return null
}
