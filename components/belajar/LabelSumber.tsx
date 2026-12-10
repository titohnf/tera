import { adalahSoalTka } from '@/lib/belajar/teks-soal'

/**
 * Asal soal. Soal TKA berbanner (jelas, ditulis "TKA"); sumber lain cukup baris kecil yang tenang.
 * Tanpa label (sumber null) tidak merender apa pun.
 */
export default function LabelSumber({ sumber }: { sumber?: string | null }) {
  if (!sumber) return null
  if (adalahSoalTka(sumber)) {
    return (
      <div className="mb-2 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-900 ring-1 ring-blue-100">
        <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-white">TKA</span>
        <span className="font-medium">{sumber}</span>
      </div>
    )
  }
  return <p className="mb-1.5 text-[11px] leading-snug text-gray-400">Sumber: {sumber}</p>
}
