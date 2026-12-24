'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TAB = [
  { href: '/admin/jadwal-tryout', label: 'Jadwal' },
  { href: '/admin/peserta-tryout', label: 'Peserta' },
  { href: '/admin/hasil-tryout', label: 'Hasil' },
  { href: '/admin/rekap-tryout', label: 'Rekap Skor' },
  { href: '/admin/kehadiran-persiapan', label: 'Kehadiran Persiapan' },
  { href: '/admin/peminat-tka', label: 'Peminat TKA' },
]

/** Tab bersama halaman Try Out admin; tab aktif dari awalan alamatnya. */
export default function TabTryOut() {
  const pathname = usePathname()
  return (
    <nav aria-label="Try Out" className="mb-5 flex gap-1 border-b border-slate-200">
      {TAB.map((t) => {
        const aktif = pathname === t.href || pathname.startsWith(`${t.href}/`)
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={aktif ? 'page' : undefined}
            className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
              aktif
                ? 'border-blue-600 text-blue-700'
                : 'border-transparent text-gray-500 hover:border-slate-300 hover:text-gray-700'
            }`}
          >
            {t.label}
          </Link>
        )
      })}
    </nav>
  )
}
