import Link from 'next/link'

/**
 * Pintu ke laporan hasil try out, ditaruh di halaman Try Out (bukan kartu sendiri di beranda): laporan itu
 * bagian dari try out. Dipasang hanya bila sudah ada hasil yang dibuka.
 */
export default function TautanLaporan({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between gap-3 rounded-xl border border-[#1b4f94] bg-white px-4 py-3 text-[#1b4f94] shadow-sm transition-colors hover:bg-blue-50"
    >
      <span>
        <span className="block text-base font-semibold">Laporan hasil try out</span>
        <span className="block text-sm text-gray-600">Perkembangan nilai dan bagian materi yang perlu diperkuat.</span>
      </span>
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}
