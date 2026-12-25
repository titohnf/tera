import Link from 'next/link'
import { KARTU } from '@/components/ui/desain'
import type { HasilAwal as Hasil } from '@/lib/persiapan-tka/hasil-awal'

const TAMPIL = 3

function Bagian({ judul, topik, naik = false, catatan }: { judul: string; topik: string[]; naik?: boolean; catatan?: string }) {
  if (topik.length === 0) return null
  return (
    <div className="flex gap-3">
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${naik ? 'bg-amber-700' : 'bg-teal-700'}`} aria-hidden>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d={naik ? 'M10 16V4M5 9l5-5 5 5' : 'M4 10.5l4 4 8-9'} /></svg>
      </span>
      <div className="min-w-0 flex-1">
        <p className="mb-1 text-base font-extrabold leading-7 text-slate-900">{judul}</p>
        <ul className="list-disc space-y-1 pl-[18px] text-base leading-snug text-slate-700">
          {topik.slice(0, TAMPIL).map((t) => <li key={t}>{t}</li>)}
        </ul>
        {(catatan || topik.length > TAMPIL) && <p className="mt-1 text-sm font-bold text-slate-600">{catatan ?? `dan ${topik.length - TAMPIL} topik lain`}</p>}
      </div>
    </div>
  )
}

/** Nilai Try Out 1 dan ringkasannya: yang sudah kuat dulu, lalu yang dilatih. Rincian per topik tinggal satu ketukan. */
export function KartuHasilAwal({ nilai, h }: { nilai: number; h: Hasil }) {
  const rendah = h.ragam === 'rendah'
  return (
    <div className={`${KARTU} px-5 pt-6 text-center`}>
      <p className="text-base font-bold text-slate-600">Titik awalmu</p>
      <p className="text-6xl font-extrabold tabular-nums text-tera-tua">{nilai}</p>
      <p className="mt-1 text-base text-slate-600">dari 100</p>
      <div className="mt-5 space-y-4 border-t border-slate-300 pt-5 text-left">
        <Bagian judul={h.ragam === 'sempurna' ? 'Semua topik sudah kuat' : rendah ? 'Sudah mulai bisa' : 'Sudah kuat'} topik={h.kuat} />
        <Bagian judul={rendah ? 'Kita mulai dari sini' : 'Perlu dilatih'} topik={h.latih} naik catatan={rendah ? 'Topik lain menyusul setelah dasarnya kuat.' : undefined} />
      </div>
      <Link href="/umum/tryout/laporan?dari=siaptka" className="mt-4 flex min-h-[52px] items-center justify-center border-t border-slate-300 text-base font-extrabold text-tera-tua">
        Lihat Hasil Per Topik ›
      </Link>
    </div>
  )
}

export const ajakanRacik = (h: Hasil) =>
  h.ragam === 'sempurna' ? 'Yuk, jaga terus dengan latihan soal bentuk TKA!' : h.ragam === 'rendah' ? 'Kita mulai pelan-pelan dari soal yang ringan, ya!' : 'Yuk, ubah topik yang perlu dilatih jadi latihan harianmu!'
