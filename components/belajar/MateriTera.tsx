'use client'

import { useEffect, useState } from 'react'

/**
 * Materi yang disusun di Tera dibaca langsung di halaman, selebar kolom, tanpa
 * bingkai: tidak ada kotak setinggi 60% layar dengan gulir sendiri.
 *
 * HTML-nya diambil dari `/api/materi/<id>` (lolos RLS di rute itu), lalu
 * DIBERSIHKAN sebelum dipasang: skrip, bingkai, formulir, dan atribut `on*`
 * dibuang, dan hanya isi `<main>` yang dipakai. Gayanya milik komponen ini
 * (dibatasi pada `.materi-tera`), bukan gaya halaman bawaan materi, supaya
 * tidak bocor ke halaman Belajar.
 */
const GAYA = `
.materi-tera{color:#1f2937;font-size:16px;line-height:1.7}
.materi-tera .lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
.materi-tera h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .6rem;color:#0f2a5f;font-weight:700}
.materi-tera section{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 1px 2px rgba(15,23,42,.06),0 0 0 1px rgba(15,23,42,.04)}
.materi-tera h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91;font-weight:700}
.materi-tera h3{font-size:1rem;margin:.9rem 0 .3rem;font-weight:600}
.materi-tera p{margin:.4rem 0}
.materi-tera ul{list-style:disc;padding-left:1.25rem;margin:.4rem 0}
.materi-tera ol{list-style:decimal;padding-left:1.25rem;margin:.4rem 0}
.materi-tera li{margin:.2rem 0}
.materi-tera table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem;display:block;overflow-x:auto}
.materi-tera th,.materi-tera td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}
.materi-tera th{background:#eef2fb}
.materi-tera .kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.materi-tera .rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
.materi-tera code{background:#eef2f7;border-radius:4px;padding:1px 5px;font-size:.9em}
.materi-tera pre{background:#0f172a;color:#e2e8f0;padding:10px 12px;border-radius:8px;overflow:auto;font-size:.9rem;margin:.6rem 0}
.materi-tera pre code{background:none;padding:0}
.materi-tera details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
.materi-tera summary{cursor:pointer;font-weight:600}
.materi-tera .catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
`

function bersihkan(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const isi = doc.querySelector('main') ?? doc.body
  isi.querySelectorAll('script,iframe,object,embed,form,link,style,base,meta').forEach((e) => e.remove())
  isi.querySelectorAll('*').forEach((e) => {
    for (const a of Array.from(e.attributes)) {
      const n = a.name.toLowerCase()
      if (n.startsWith('on') || ((n === 'href' || n === 'src') && /^\s*javascript:/i.test(a.value))) e.removeAttribute(a.name)
    }
  })
  return isi.innerHTML
}

export default function MateriTera({ id, judul }: { id: string; judul: string }) {
  const [html, setHtml] = useState<string | null>(null)
  const [gagal, setGagal] = useState(false)

  useEffect(() => {
    let batal = false
    fetch(`/api/materi/${id}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => { if (!batal) setHtml(bersihkan(t)) })
      .catch(() => { if (!batal) setGagal(true) })
    return () => { batal = true }
  }, [id])

  if (gagal) return <p className="text-sm text-gray-500">Materi “{judul}” belum bisa dimuat. Coba muat ulang halaman.</p>
  if (html === null) return <div className="h-32 animate-pulse rounded-lg bg-slate-100" aria-label="Memuat materi" />
  return (
    <>
      <style>{GAYA}</style>
      <article className="materi-tera" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  )
}
