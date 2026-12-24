'use client'

import { type ReactNode, useRef } from 'react'
import TombolGeser from './TombolGeser'

export interface Metode {
  label: string
  judul: string
  isi: string
  ilus: ReactNode
  teori: string
  /** Yang benar-benar dilakukan aplikasi. */
  terapan: string[]
  riset: string
  sumber: { nama: string; url: string }
}

/** Kartu yang seluruh permukaannya membuka jendela penjelasan. Di HP jendelanya menempel di bawah layar. */
export default function KartuMetode({ metode }: { metode: Metode[] }) {
  const jendela = useRef<(HTMLDialogElement | null)[]>([])
  return (
    <>
      <div className="ld-kartukartu" id="geser-metode">
        {metode.map((m, i) => (
          <article key={m.label} className="ld-kartu" data-gerak="">
            <span className="k-ilus" aria-hidden="true">{m.ilus}</span>
            <div>
              <p className="k-label" lang="en">{m.label}</p>
              <h3>{m.judul}</h3>
              <p>{m.isi}</p>
              <button type="button" className="k-buka" aria-haspopup="dialog" aria-label={`Lihat caranya: ${m.judul}`} onClick={() => jendela.current[i]?.showModal()}>
                <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path className="k-panah" d="M4 10h12M11 5l5 5-5 5" /><path className="k-tambah" d="M10 4v12M4 10h12" /></svg>
              </button>
            </div>
          </article>
        ))}
      </div>
      <TombolGeser untuk="geser-metode" kartu=".ld-kartu" jumlah={metode.length} nama="empat cara belajar" />
      {metode.map((m, i) => (
        <dialog
          key={m.label}
          ref={(e) => { jendela.current[i] = e }}
          className="w-jendela"
          aria-labelledby={`metode-${i}`}
          onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
        >
          <div className="w-isi">
            <button type="button" className="w-tutup" aria-label="Tutup" onClick={() => jendela.current[i]?.close()}>
              <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
            </button>
            <p className="w-label" lang="en">{m.label}</p>
            <h3 id={`metode-${i}`}>{m.judul}</h3>
            <p>{m.teori}</p>
            <h4>Di SiapTKA</h4>
            <ul>{m.terapan.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="w-riset">{m.riset} Sumber: <a href={m.sumber.url} target="_blank" rel="noopener noreferrer">{m.sumber.nama}</a></p>
          </div>
        </dialog>
      ))}
    </>
  )
}
