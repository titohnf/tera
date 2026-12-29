'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Deretan tab untuk beberapa halaman admin yang satu urusan; tab aktif dari awalan alamatnya. */
export default function TabHalaman({ label, tab }: { label: string; tab: { href: string; label: string }[] }) {
  const pathname = usePathname()
  return (
    <nav aria-label={label} className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-200">
      {tab.map((t) => {
        const aktif = pathname === t.href || pathname.startsWith(`${t.href}/`)
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={aktif ? 'page' : undefined}
            className={`-mb-px shrink-0 border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
              aktif ? 'border-blue-600 text-blue-700' : 'border-transparent text-gray-600 hover:border-slate-300 hover:text-gray-900'
            }`}
          >
            {t.label}
          </Link>
        )
      })}
    </nav>
  )
}
