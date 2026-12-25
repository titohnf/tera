'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import type { StatusTopik, TopikTampil } from '@/lib/persiapan-tka/tipe'
import { putaranLulus, STATUS_TOPIK, topikBerstatus } from '@/lib/persiapan-tka/progres'
import { JUDUL_KARTU, KARTU_TKA, TOMBOL_KEDUA } from './gaya'
import { ATURAN_PUTARAN, BarisHasil, GarisTopik, NamaTopik } from './Putaran'

export interface TryOutTopik {
  nama: string
  /** Hasil per id topik; topik yang tidak ada di sini tidak punya soal di try out. */
  hasil: Record<string, { benar: number; soal: number }>
}

const ISI: Record<StatusTopik, { kartu: string; judul: string; kosong: string; catatan: string }> = {
  belum: { kartu: 'Belum mulai', judul: 'Topik yang belum dimulai', kosong: 'Semua topik sudah mulai kamu latih.', catatan: 'Topik ini kita latih berikutnya.' },
  sedang: { kartu: 'Sedang dilatih', judul: 'Topik yang sedang dilatih', kosong: 'Belum ada topik yang sedang dilatih.', catatan: ATURAN_PUTARAN },
  lulus: { kartu: 'Lulus latihan', judul: 'Topik yang lulus latihan', kosong: 'Belum ada. Topik lulus latihan kalau benar 8 dari 10 soal.', catatan: 'Seminggu sesudah lulus, kita cek ingatanmu. Masih ingat? Topiknya jadi kuat.' },
  kuat: { kartu: 'Sudah kuat', judul: 'Topik yang sudah kuat', kosong: 'Belum ada. Kita cek seminggu sesudah topik lulus latihan.', catatan: 'Topik ini masih kamu ingat saat dicek lagi.' },
}
const PERTAMA = 3

/**
 * Kartu "Progres topik": empat jumlah yang bisa ditekan, lalu topiknya. Di Beranda paling banyak tiga topik per status; di
 * Detail Progres (`lengkap`) semuanya, beserta hasil tiap topik di try out terakhir.
 */
export default function KartuProgres({ topik, urutan, belumMulai = false, lengkap = false, tryOut = null, lewat = false }: { topik: TopikTampil[]; /** Id topik menurut giliran dilatihnya. */ urutan: string[]; belumMulai?: boolean; lengkap?: boolean; tryOut?: TryOutTopik | null; /** TKA sudah lewat: tidak ada lagi yang dijanjikan. */ lewat?: boolean }) {
  const [status, setStatus] = useState<StatusTopik>(belumMulai ? 'belum' : 'sedang')
  const id = useId()
  const semua = topikBerstatus(topik, status, urutan, lengkap)
  const tampil = belumMulai && status === 'belum' ? semua.slice(0, PERTAMA) : semua
  const sisa = topik.length - PERTAMA
  const isi = ISI[status]
  const kosong = status === 'sedang' && belumMulai ? 'Belum ada. Mulai dari latihan pertamamu.' : isi.kosong
  const catatan = status !== 'belum' ? (lewat && status === 'lulus' ? null : isi.catatan) : lewat ? null : belumMulai ? `Tiga topik ini dilatih lebih dulu. Lalu ${sisa} topik lain.` : isi.catatan
  return (
    <section className={`${KARTU_TKA} p-5`} aria-label="Progres topik">
      <h2 className={JUDUL_KARTU}>Progres topik</h2>
      <div role="group" aria-label="Pilih status topik" className="mt-4 grid grid-cols-2 gap-2">
        {STATUS_TOPIK.map((s) => {
          const aktif = s === status
          return (
            <button key={s} type="button" aria-pressed={aktif} aria-controls={id} onClick={() => setStatus(s)} className={`min-h-[68px] rounded-xl border-2 px-3 py-[9px] text-left text-slate-900 ${aktif ? 'border-tera! bg-[#eaf2ff]' : 'border-slate-200! bg-white active:bg-slate-100'}`}>
              <span className="block text-[22px] font-extrabold leading-[26px] tabular-nums">{topik.filter((t) => t.status === s).length}</span>
              <span className="block text-sm font-bold leading-5">{ISI[s].kartu}</span>
            </button>
          )
        })}
      </div>
      <div id={id} aria-live="polite">
        <h3 className="mt-6 flex items-center gap-3 text-base font-bold! leading-6 text-slate-600">
          <span className="shrink-0">{isi.judul}</span>
          <span aria-hidden className="h-0.5 flex-1 bg-slate-200" />
        </h3>
        {tampil.length === 0 ? (
          <p className="mt-3 text-base leading-6 text-slate-700">{kosong}</p>
        ) : (
          <>
            <ul className="divide-y divide-slate-200">
              {tampil.map((t) => <li key={t.topikId}><BarisTopik t={t} tryOut={lengkap && !belumMulai ? tryOut : null} lengkap={lengkap} /></li>)}
            </ul>
            <div className="mt-1 text-sm leading-[22px] text-slate-600">
              {catatan && <p>{catatan}</p>}
              {lengkap && !belumMulai && tryOut && <p>Di try out, satu topik paling banyak 5 soal. Ada topik yang tidak diuji.</p>}
            </div>
          </>
        )}
      </div>
      {!lengkap && <Link href="/umum/persiapan/perjalanan" className={`${TOMBOL_KEDUA} mt-5`}>Lihat Detail Progres</Link>}
    </section>
  )
}

function BarisTopik({ t, tryOut, lengkap }: { t: TopikTampil; tryOut: TryOutTopik | null; lengkap: boolean }) {
  const lulus = lengkap && (t.status === 'lulus' || t.status === 'kuat') ? putaranLulus(t) : null
  const hasil = tryOut?.hasil[t.topikId]
  const isi = (
    <>
      <NamaTopik nama={t.nama} panah={t.status !== 'belum'} tebal={t.status !== 'belum'} />
      {t.status === 'sedang' && <GarisTopik t={t} />}
      {lulus && <BarisHasil kiri="Latihan" benar={lulus.benar} soal={lulus.soal} />}
      {tryOut && (hasil ? <BarisHasil kiri={tryOut.nama} benar={hasil.benar} soal={hasil.soal} /> : <p className="mt-1.5 flex justify-between gap-3 text-sm leading-5 text-slate-700"><span>{tryOut.nama}</span><span>tidak ada soalnya</span></p>)}
    </>
  )
  if (t.status === 'belum') return <div className="py-3">{isi}</div>
  return <Link href={`/umum/persiapan/perjalanan/${t.topikId}${lengkap ? '' : '?dari=siaptka'}`} className="-mx-2 block rounded-lg px-2 py-3.5 transition active:bg-slate-100">{isi}</Link>
}
