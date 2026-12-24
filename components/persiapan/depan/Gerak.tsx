'use client'

import { useEffect } from 'react'
import { mulaiPeragaan } from './gerak-peragaan'

/**
 * Menghidupkan halaman depan tanpa ikut menggambarnya: menandai segmen yang sudah terlihat, menjalankan peragaan tablet,
 * dan menyembunyikan tombol lekat HP selama ada tombol lain di layar. Tanpa JavaScript halamannya tetap utuh terbaca.
 */
export default function Gerak() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const akar = document.querySelector('.ld-akar')
    if (!akar) return
    const muncul = new IntersectionObserver((l) => l.forEach((x) => {
      if (!x.isIntersecting) return
      x.target.setAttribute('data-main', '1')
      muncul.unobserve(x.target)
    }), { threshold: 0.35 })
    akar.querySelectorAll('[data-gerak]').forEach((e) => muncul.observe(e))

    const lekat = akar.querySelector('.ld-lekat')
    const tampak = new Set<Element>()
    const tombol = new IntersectionObserver((l) => {
      l.forEach((x) => (x.isIntersecting ? tampak.add(x.target) : tampak.delete(x.target)))
      lekat?.toggleAttribute('data-sembunyi', tampak.size > 0)
    })
    akar.querySelectorAll('.ld-ajak,.a-kata,.k-form').forEach((e) => tombol.observe(e))

    const alur = akar.querySelector<HTMLElement>('.a-alur')
    const henti = alur ? mulaiPeragaan(alur) : undefined
    return () => {
      muncul.disconnect()
      tombol.disconnect()
      henti?.()
    }
  }, [])
  return null
}
