import Link from 'next/link'
import { JUDUL_KARTU, KARTU_TKA } from './gaya'

const Y = (n: number) => 150 - n * 1.3
/** Ruang di kiri untuk nama batas, supaya titik pertama tidak menimpanya. */
const KIRI = 36
const KATEGORI = [[55, 'Memadai'], [70, 'Baik'], [85, 'Istimewa']] as const

export interface TitikNilai {
  nama: string
  /** Null: belum dikerjakan. */
  nilai: number | null
  /** Layar hasilnya; tanpa ini namanya tidak bisa ditekan. */
  href?: string
}

/** Nilai Try Out 1, 2, dan 3 sebagai garis. Angkanya selalu tertulis; nama di bawahnya membuka layar hasil. */
export default function GrafikNilai({ judul = 'Nilai try out', titik, catatan = [] }: { judul?: string; titik: TitikNilai[]; /** Di bawah garis: "13 poin lagi menuju Baik", lalu keterangan biasa. */ catatan?: string[] }) {
  const lebar = (310 - KIRI) / titik.length
  const isi = titik.flatMap((t, i) => (t.nilai === null ? [] : [{ ...t, nilai: t.nilai, x: KIRI + lebar * (i + 0.5), y: Y(t.nilai) }]))
  return (
    <section className={`${KARTU_TKA} px-5 pt-5 ${catatan.length > 0 ? 'pb-2' : 'pb-3'}`}>
      <h2 className={`${JUDUL_KARTU} flex items-baseline justify-between gap-3`}>
        <span>{judul}</span>
        <span className="text-sm font-normal text-slate-600">dari 100</span>
      </h2>
      <svg role="img" aria-label={`Grafik garis nilai try out dari 100. ${isi.map((t) => `${t.nama}: ${t.nilai}`).join(', ')}.`} viewBox="0 12 310 144" className="mt-3 block h-auto w-full">
        <line x1="0" y1="150" x2="310" y2="150" stroke="#cbd5e1" strokeWidth="1.5" />
        {KATEGORI.map(([n, nama]) => (
          <g key={nama}>
            <line x1="0" y1={Y(n)} x2="310" y2={Y(n)} stroke="#cbd5e1" strokeDasharray="4 4" />
            <text x="0" y={Y(n) - 5} fill="#45556c" fontSize="12">{nama} {n}</text>
          </g>
        ))}
        {isi.length > 1 && <polyline points={isi.map((t) => `${t.x},${t.y}`).join(' ')} fill="none" stroke="#0060f0" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />}
        {isi.map((t, i) => {
          const akhir = i === isi.length - 1
          // Angka di bawah titik; nilai yang sangat rendah tidak punya tempat di bawahnya.
          const atas = t.nilai < 24
          return (
            <g key={t.nama}>
              <circle cx={t.x} cy={t.y} r={akhir ? 7 : 5} fill="#0060f0" stroke="#fff" strokeWidth="2" />
              <text x={t.x} y={atas ? t.y - 14 : t.y + (akhir ? 30 : 24)} textAnchor="middle" fill={akhir ? '#0048b8' : '#314158'} fontSize={akhir ? 24 : 18} fontWeight="800" stroke="#fff" strokeWidth="4" paintOrder="stroke">{t.nilai}</text>
            </g>
          )
        })}
      </svg>
      <div className="grid" style={{ gridTemplateColumns: `repeat(${titik.length}, minmax(0, 1fr))`, paddingLeft: `${(KIRI / 310) * 100}%` }}>
        {titik.map((t) =>
          t.nilai !== null && t.href ? (
            <Link key={t.nama} href={t.href} aria-label={`${t.nama}, nilai ${t.nilai} dari 100. Lihat hasilnya`} className="flex min-h-11 items-center justify-center gap-0.5 whitespace-nowrap rounded-lg text-sm font-bold text-slate-900 transition active:bg-slate-100">
              {t.nama}
              <svg aria-hidden width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#62748e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M7.5 5l5 5-5 5" /></svg>
            </Link>
          ) : (
            <span key={t.nama} className={`flex min-h-11 items-center justify-center whitespace-nowrap text-sm ${t.nilai !== null ? 'font-bold text-slate-900' : 'text-slate-500'}`}>{t.nama}</span>
          ),
        )}
      </div>
      {catatan.length > 0 && (
        <div className="-mx-5 border-t border-slate-200 px-5 pb-1 pt-3 text-sm leading-5 text-slate-700">
          {catatan.map((c, i) => <p key={c} className={i === 0 ? 'font-bold' : 'mt-1'}>{c}</p>)}
        </div>
      )}
    </section>
  )
}
