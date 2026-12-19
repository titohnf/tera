'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/** Memuat ulang halaman server tiap beberapa detik, selama tab terlihat. */
export function SegarkanOtomatis({ detik = 5 }: { detik?: number }) {
  const router = useRouter()
  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) router.refresh()
    }, detik * 1000)
    return () => clearInterval(id)
  }, [router, detik])
  return null
}
