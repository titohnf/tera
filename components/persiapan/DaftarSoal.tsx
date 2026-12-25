'use client'

import { useId, useState } from 'react'
import { ringkasIsiSoal } from '@/components/belajar/IsiSoal'
import RumusTeks from '@/components/belajar/RumusTeks'
import { tanpaPenandaPertanyaan } from '@/lib/belajar/teks-soal'
import type { KelompokTerjawab, SoalTerjawab } from '@/lib/persiapan-tka/data'
import { rentangTanggal } from '@/lib/persiapan-tka/tanggal'
import { SoalDibaca } from './AkhirSesi'
import { KARTU_TKA } from './gaya'
import { BarPutaran, KotakSoal, namaPutaran } from './Putaran'

const Panah = ({ buka }: { buka: boolean }) => (
  <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#62748e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 shrink-0 ${buka ? 'rotate-90' : ''}`}><path d="M7.5 5l5 5-5 5" /></svg>
)

function BarisSoal({ h }: { h: SoalTerjawab }) {
  const [buka, setBuka] = useState(false)
  const id = useId()
  const benar = h.umpan.benar
  return (
    <li>
      <button type="button" aria-expanded={buka} aria-controls={id} onClick={() => setBuka(!buka)} className="flex min-h-11 w-full items-start gap-3 py-3 text-left text-base leading-6 text-[#1e2939]">
        <span role="img" aria-label={benar ? 'Benar.' : 'Belum tepat.'} className={`mt-px flex h-[22px] w-7 shrink-0 items-center justify-center rounded-md ${benar ? 'bg-teal-tka' : 'border-2 border-red-700 bg-white'}`}>
          <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke={benar ? '#fff' : '#c10007'} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={benar ? 'M4 10.5l4 4 8-9' : 'M5.5 5.5l9 9M14.5 5.5l-9 9'} /></svg>
        </span>
        {/* Saat terbuka, soal utuhnya tampil tepat di bawah: cuplikannya tidak diulang. */}
        <span className={`min-w-0 flex-1 ${buka ? 'font-extrabold text-slate-900' : 'line-clamp-2 break-words'}`}>{buka ? (benar ? 'Jawabanmu benar' : 'Jawabanmu belum tepat') : <RumusTeks text={ringkasIsiSoal(tanpaPenandaPertanyaan(h.butir.prompt))} />}</span>
        <Panah buka={buka} />
      </button>
      <div id={id}>{buka && <div className="pb-4.5"><SoalDibaca h={h} denganTopik={false} /></div>}</div>
    </li>
  )
}

function KartuKelompok({ k, terbuka }: { k: KelompokTerjawab; terbuka: boolean }) {
  const [buka, setBuka] = useState(terbuka)
  const id = useId()
  const tanggal = rentangTanggal(k.dari, k.sampai)
  const nama = k.jenis === 'cek' ? 'Cek ingatan' : k.jenis === 'latihan' ? 'Latihan 5 soal' : namaPutaran(k.nomor)
  const jumlah = k.soal.length
  const benar = k.soal.filter((s) => s.umpan.benar).length
  return (
    <section className={`${KARTU_TKA} px-5 ${buka ? 'pb-2 pt-5' : 'py-5'}`}>
      <h3 className={`text-base font-normal! ${buka ? '-mx-5 border-b-2 border-slate-200 px-5 pb-3.5' : ''}`}>
        <button type="button" aria-expanded={buka} aria-controls={id} onClick={() => setBuka(!buka)} className="block w-full text-left">
          <span className="flex items-start justify-between gap-3">
            <span className="min-w-0">
              <span className="block font-extrabold leading-6 text-slate-900">{nama || tanggal}</span>
              {nama && <span className="mt-0.5 block text-sm leading-5 text-slate-600">{tanggal}</span>}
            </span>
            <span className="flex shrink-0 gap-2 text-sm leading-6 text-slate-700"><span><strong className="font-extrabold">{benar} benar</strong> dari {jumlah} soal</span><Panah buka={buka} /></span>
          </span>
          {k.jenis === 'putaran' ? <BarPutaran benar={benar} soal={jumlah} /> : <span className="mt-2.5 block"><KotakSoal isi={Array.from({ length: k.penuh }, (_, i) => (i < jumlah ? i < benar : null))} awalan={`${jumlah} dari ${k.penuh} soal.`} /></span>}
        </button>
      </h3>
      <div id={id}>{buka && <ul className="divide-y divide-slate-200">{k.soal.map((h) => <BarisSoal key={`${h.sesiId}-${h.butir.id}`} h={h} />)}</ul>}</div>
    </section>
  )
}

/** Soal satu topik per putaran: yang terbaru terbuka, yang belum tepat di atas. */
export default function DaftarSoal({ kelompok }: { kelompok: KelompokTerjawab[] }) {
  return kelompok.map((k, i) => <KartuKelompok key={`${k.jenis}-${k.nomor}-${k.dari}-${i}`} k={k} terbuka={i === 0} />)
}
