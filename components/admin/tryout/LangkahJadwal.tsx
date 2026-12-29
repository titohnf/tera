import Link from 'next/link'

export interface Langkah {
  teks: string
  ket?: string
  selesai: boolean
  href?: string
}

/** Urutan kerja satu jadwal try out. Langkah pertama yang belum selesai ditandai sebagai yang berikutnya. */
export default function LangkahJadwal({ langkah }: { langkah: Langkah[] }) {
  const berikut = langkah.findIndex((l) => !l.selesai)
  return (
    <ol className="grid gap-x-6 gap-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
      {langkah.map((l, i) => (
        <li key={l.teks} aria-current={i === berikut ? 'step' : undefined} className="flex gap-3 text-sm">
          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${l.selesai ? 'bg-green-100 text-green-800' : i === berikut ? 'bg-blue-600 text-white' : 'bg-slate-100 text-gray-700'}`}>
            {l.selesai ? <><span aria-hidden>✓</span><span className="sr-only">Selesai:</span></> : i + 1}
          </span>
          <span>
            {l.href ? <Link href={l.href} className="font-medium text-blue-700 hover:underline">{l.teks}</Link> : <span className="font-medium text-gray-900">{l.teks}</span>}
            {l.ket && <span className="block text-gray-600">{l.ket}</span>}
          </span>
        </li>
      ))}
    </ol>
  )
}
