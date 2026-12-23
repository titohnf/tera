import Link from 'next/link'
import { umumContext } from '@/lib/umum'
import { muatPosisi } from '@/lib/persiapan-tka/data'
import type { BidangPosisi, TopikPosisi } from '@/lib/persiapan-tka/posisi'

export const metadata = { title: 'Posisimu · Persiapan TKA' }
export const dynamic = 'force-dynamic'

const BIRU = '#2563eb'

/** Batang persen dengan garis penanda patokan awal (dan target bila ada). */
function Batang({ persen, awal, target }: { persen: number | null; awal?: number | null; target?: number | null }) {
  return (
    <div className="relative h-2 rounded-full bg-gray-200">
      <div className="h-full rounded-full" style={{ width: `${persen ?? 0}%`, background: BIRU }} />
      {awal != null && <span className="absolute -top-1 h-4 w-0.5 bg-gray-900" style={{ left: `${awal}%` }} />}
      {target != null && <span className="absolute -top-1 h-4 w-0.5 bg-gray-400" style={{ left: `${target}%` }} />}
    </div>
  )
}

function BarisTopik({ t }: { t: TopikPosisi }) {
  const nilai = t.sekarang ?? t.awal
  return (
    <li className="py-2.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-gray-800">{t.nama}</span>
        <span className="shrink-0 text-sm font-semibold tabular-nums text-gray-900">{nilai === null ? '–' : `${nilai}%`}</span>
      </div>
      <div className="mt-1.5">
        <Batang persen={nilai} awal={t.sekarang !== null ? t.awal : null} target={t.target} />
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {t.status === 'dilatih' && `Sedang dilatih · target ${t.target}%`}
        {t.status === 'menunggu' && 'Menunggu giliran'}
        {t.status === 'tercapai' && 'Sudah kuat'}
        {t.status === 'belum-ada-data' && 'Belum ada soalnya di try out'}
      </p>
    </li>
  )
}

function KartuBidang({ b }: { b: BidangPosisi }) {
  const ada = b.topik.filter((t) => t.status !== 'belum-ada-data')
  if (ada.length === 0) return null
  const nilai = b.sekarang ?? b.awal
  return (
    <details className="group rounded-2xl bg-white shadow ring-1 ring-gray-900/5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-gray-900">{b.nama}</p>
          <div className="mt-2">
            <Batang persen={nilai} awal={b.sekarang !== null ? b.awal : null} />
          </div>
        </div>
        <span className="text-base font-bold tabular-nums text-gray-900">{nilai === null ? '–' : `${nilai}%`}</span>
        <span className="text-gray-400 transition group-open:rotate-90" aria-hidden>›</span>
      </summary>
      <ul className="divide-y divide-gray-100 px-4 pb-2">
        {ada.map((t) => (
          <BarisTopik key={t.topikId} t={t} />
        ))}
      </ul>
    </details>
  )
}

export default async function PosisiPage() {
  const { kode } = await umumContext()
  const p = await muatPosisi(kode)

  if (!p || p.nilaiAwal === null) {
    return (
      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Posisimu belum bisa ditampilkan</p>
        <p className="mt-1 text-sm text-gray-600">Posisimu dihitung dari hasil Try Out pertama. Selesaikan Try Out itu dulu, lalu kembali ke sini.</p>
        <Link href="/umum/persiapan" className="mt-3 inline-block text-sm font-medium text-blue-700 hover:underline">Kembali ke latihan</Link>
      </div>
    )
  }

  const nilai = p.nilaiSekarang ?? p.nilaiAwal
  const kategori = p.nilaiSekarang !== null ? p.kategoriSekarang : p.kategoriAwal
  const dilatih = p.bidang.flatMap((b) => b.topik).filter((t) => t.status === 'dilatih')

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">Posisimu</h1>
        <p className="mt-0.5 text-sm text-gray-500">Matematika SD · {p.nomorTes ? `setelah Tes Perkembangan ${p.nomorTes}` : 'dari Try Out pertama'}</p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <div className="flex items-baseline justify-between">
          <p className="text-4xl font-bold tabular-nums text-gray-900">{nilai}</p>
          <p className="text-sm font-semibold text-gray-700">{kategori}</p>
        </div>
        <div className="mt-3">
          <Batang persen={nilai} awal={p.nilaiSekarang !== null ? p.nilaiAwal : null} />
        </div>
        {p.nilaiSekarang !== null && (
          <p className="mt-2 text-xs text-gray-500">Garis hitam: patokan awalmu, {p.nilaiAwal}.</p>
        )}
        {p.turun && (
          <p className="mt-3 text-sm text-gray-600">
            Nilai kali ini lebih rendah dari patokan awal. Itu wajar: soalnya baru dan tingkatnya naik. Latihan harian tetap jalan, dan topik yang masih lemah akan dilatih lagi.
          </p>
        )}
        {p.semuaTercapai && <p className="mt-3 text-sm text-gray-600">Semua topik yang diujikan sudah kuat. Latihan berikutnya untuk menjaga dan mengasah soal format TKA.</p>}
      </div>

      <div className="space-y-3">
        {p.bidang.map((b) => (
          <KartuBidang key={b.nama} b={b} />
        ))}
      </div>

      {dilatih.length > 0 && (
        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
          <p className="text-base font-semibold text-gray-900">Targetmu</p>
          <p className="mt-1 text-sm text-gray-600">{dilatih.length} topik dilatih lebih dulu. Topik lain menyusul begitu dasarnya kuat.</p>
          <ul className="mt-2 space-y-1 text-sm text-gray-800">
            {dilatih.map((t) => (
              <li key={t.topikId} className="flex justify-between gap-3">
                <span>{t.nama}</span>
                <span className="tabular-nums text-gray-600">{t.sekarang ?? t.awal}% → {t.target}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link href="/umum/persiapan" className="block rounded-xl py-3 text-center text-sm font-semibold text-white" style={{ background: BIRU }}>
        Mulai berlatih sekarang
      </Link>
    </div>
  )
}
