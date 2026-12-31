'use client'
/* eslint-disable @next/next/no-img-element -- ikon kecil */

import Link from 'next/link'
import { useState } from 'react'
import { NAMA_PRODUK, PEMILIK_PRODUK } from '@/lib/persiapan-tka/merek'

/** Bilah atas halaman depan: tautan berjajar di laptop, menu lipat di HP. */
export default function Kepala({ biaya, luar }: { biaya: boolean; luar?: boolean }) {
  const [buka, setBuka] = useState(false)
  // Di luar halaman depan, tautan bagian harus kembali dulu ke sana.
  const dasar = luar ? '/' : ''
  const kait = (
    <>
      <a className="j-kait" href={`${dasar}#cara`}>Cara kerja</a>
      {biaya && <a className="j-kait" href={`${dasar}#biaya`}>Biaya</a>}
      <a className="j-kait" href={`${dasar}#tanya`}>Tanya jawab</a>
      <Link className="j-kait" href="/contoh-soal" aria-current={luar ? 'page' : undefined}>Contoh Soal</Link>
      <Link className="tebing j-ajak" href="/login">Masuk</Link>
    </>
  )
  return (
    <div className="j-atas" data-buka={buka ? '' : undefined}>
      <header>
        <div className="ld-isi j-baris">
          <Link className="j-merek" href="/">
            <img src="/logo-icon.png" alt="" />
            <b>{NAMA_PRODUK}</b>
            <small>{PEMILIK_PRODUK}</small>
          </Link>
          <nav className="j-nav" aria-label="Utama">{kait}</nav>
          <button className="j-tombol" type="button" aria-label="Menu" aria-expanded={buka} onClick={() => setBuka(!buka)}>
            <svg className="j-buka" aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            <svg className="j-tutup" aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <nav className="j-lipat" aria-label="Menu" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setBuka(false) }}>{kait}</nav>
      </header>
    </div>
  )
}
