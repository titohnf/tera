'use client'

import { useEffect } from 'react'
import { SEGMEN } from '@/lib/persiapan-tka/kunjungan'
import { catatSekali, ingatContoh } from './saluran-sesi'

/** Segmen dianggap dilihat bila tampak selama ini, supaya yang hanya terlewat saat halaman meluncur tidak terhitung. */
const LAMA_LIHAT_MS = 1000

/** Mencatat halaman ini dibuka, segmen yang dilihat, dan ketukan pada tombol daftar dan tautan WhatsApp. Tidak menggambar apa pun. */
export default function Pencatat({ halaman, topik = '' }: { halaman: 'depan' | 'formulir' | 'contoh'; topik?: string }) {
  useEffect(() => {
    if (halaman === 'contoh') {
      ingatContoh(topik)
      catatSekali('contoh', topik)
    } else catatSekali(halaman)
    const ketuk = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? ''
      // Tombol daftar di contoh soal dihitung terpisah, supaya persentase halaman depan tidak ikut naik.
      if (href === '/coba') {
        if (halaman === 'contoh') catatSekali('contoh-daftar', topik)
        else catatSekali('tombol')
      }
      else if (href.startsWith('https://wa.me/')) catatSekali('wa')
    }
    // Fase tangkap: tetap terbaca walau komponen lain menghentikan ketukannya.
    document.addEventListener('click', ketuk, true)

    const waktu = new Map<Element, ReturnType<typeof setTimeout>>()
    const lihat = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((l) => l.forEach((x) => {
      clearTimeout(waktu.get(x.target))
      if (!x.isIntersecting) return
      waktu.set(x.target, setTimeout(() => {
        catatSekali(SEGMEN[x.target.id])
        lihat?.unobserve(x.target)
      }, LAMA_LIHAT_MS))
    }), { rootMargin: '0px 0px -40% 0px' })
    if (halaman === 'depan') for (const id of Object.keys(SEGMEN)) {
      const e = document.getElementById(id)
      if (e) lihat?.observe(e)
    }
    return () => {
      document.removeEventListener('click', ketuk, true)
      lihat?.disconnect()
      waktu.forEach((w) => clearTimeout(w))
    }
  }, [halaman, topik])
  return null
}
