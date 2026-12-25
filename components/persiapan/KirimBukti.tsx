'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import { tandaiBuktiDikirim } from '@/lib/actions/daftar-tka'

/** Membuka WhatsApp dengan pesan bukti, sekaligus menandai pembayarannya "sedang diperiksa". WhatsApp tetap terbuka walau penandaannya gagal. */
export default function KirimBukti({ href, className, tandai = true }: { href: string; className: string; tandai?: boolean }) {
  const router = useRouter()
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        if (!tandai) return
        startTransition(async () => {
          await tandaiBuktiDikirim().catch(() => {})
          router.refresh()
        })
      }}
    >
      Kirim Bukti Lewat WhatsApp
    </a>
  )
}
