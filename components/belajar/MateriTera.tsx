'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Materi yang disusun di Tera dibaca langsung di halaman, tanpa bingkai, dan
 * disajikan sebagai KARTU YANG DIGESER: tiap bagian (tujuan, konsep, contoh,
 * rangkuman, cek pemahaman) satu kartu. Halaman panjang yang harus digulir
 * membuat anak malas membaca; satu kartu per layar lebih ringan. Geser kiri/
 * kanan, ketuk Lanjut/Kembali, atau panah keyboard.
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

.materi-kartu{animation:kartuMasuk .18s ease-out}
@keyframes kartuMasuk{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.materi-kartu{animation:none}}
`

/** Pecah halaman materi menjadi kartu: judul + tujuan di kartu pertama, tiap bagian berikutnya satu kartu. */
function bersihkan(html: string): string[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const isi = doc.querySelector('main') ?? doc.body
  isi.querySelectorAll('script,iframe,object,embed,form,link,style,base,meta').forEach((e) => e.remove())
  isi.querySelectorAll('*').forEach((e) => {
    for (const a of Array.from(e.attributes)) {
      const n = a.name.toLowerCase()
      if (n.startsWith('on') || ((n === 'href' || n === 'src') && /^\s*javascript:/i.test(a.value))) e.removeAttribute(a.name)
    }
  })
  const catatan = isi.querySelector('.catatan')?.outerHTML ?? ''
  isi.querySelector('.catatan')?.remove()
  const awal = ['.lencana', 'h1'].map((q) => isi.querySelector(q)?.outerHTML ?? '').join('')
  const bagian = Array.from(isi.querySelectorAll(':scope > section')).map((e) => e.outerHTML)
  if (bagian.length === 0) return [isi.innerHTML]
  bagian[0] = awal + bagian[0]
  bagian[bagian.length - 1] += catatan
  return bagian
}

export default function MateriTera({ id, judul }: { id: string; judul: string }) {
  const [kartu, setKartu] = useState<string[] | null>(null)
  const [gagal, setGagal] = useState(false)
  const [i, setI] = useState(0)
  const sentuh = useRef<{ x: number; y: number } | null>(null)
  const atas = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let batal = false
    fetch(`/api/materi/${id}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => { if (!batal) { setKartu(bersihkan(t)); setI(0) } })
      .catch(() => { if (!batal) setGagal(true) })
    return () => { batal = true }
  }, [id])

  const total = kartu?.length ?? 0
  function pindah(ke: number) {
    if (ke < 0 || ke >= total) return
    setI(ke)
    // Kartu baru mulai dari atasnya, bukan dari posisi gulir kartu sebelumnya.
    atas.current?.scrollIntoView({ block: 'nearest' })
    if (atas.current && atas.current.getBoundingClientRect().top < 0) atas.current.scrollIntoView({ block: 'start' })
  }

  if (gagal) return <p className="text-sm text-gray-500">Materi “{judul}” belum bisa dimuat. Coba muat ulang halaman.</p>
  if (kartu === null) return <div className="h-32 animate-pulse rounded-lg bg-slate-100" aria-label="Memuat materi" />

  return (
    <div
      ref={atas}
      className="scroll-mt-16 outline-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') pindah(i + 1)
        if (e.key === 'ArrowLeft') pindah(i - 1)
      }}
      onTouchStart={(e) => { sentuh.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
      onTouchEnd={(e) => {
        const a = sentuh.current; sentuh.current = null
        if (!a) return
        // Tabel yang lebar bergulir ke samping sendiri: geserannya bukan perintah pindah kartu.
        if ((e.target as HTMLElement).closest('table,pre')) return
        const dx = e.changedTouches[0].clientX - a.x, dy = e.changedTouches[0].clientY - a.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) pindah(dx < 0 ? i + 1 : i - 1)
      }}
    >
      <style>{GAYA}</style>
      <div className="mb-2 flex items-center gap-2" aria-label={`Kartu ${i + 1} dari ${total}`}>
        <div className="flex flex-1 gap-1">
          {kartu.map((_, k) => (
            <button
              key={k}
              type="button"
              aria-label={`Ke kartu ${k + 1}`}
              onClick={() => pindah(k)}
              className={`h-1.5 flex-1 rounded-full transition ${k <= i ? 'bg-blue-600' : 'bg-slate-300'}`}
            />
          ))}
        </div>
        <span className="text-xs font-medium tabular-nums text-gray-500">{i + 1}/{total}</span>
      </div>

      <article key={i} className="materi-tera materi-kartu" dangerouslySetInnerHTML={{ __html: kartu[i] }} />

      <div className="sticky bottom-0 -mx-4 mt-3 flex gap-2 bg-gradient-to-t from-slate-100 via-slate-100 to-transparent px-4 pb-3 pt-4 sm:-mx-6 sm:px-6">
        <button
          type="button"
          onClick={() => pindah(i - 1)}
          disabled={i === 0}
          className="h-11 flex-1 rounded-xl bg-white text-sm font-semibold text-gray-700 shadow-kartu transition disabled:opacity-40"
        >
          Kembali
        </button>
        <button
          type="button"
          onClick={() => pindah(i + 1)}
          disabled={i === total - 1}
          className="h-11 flex-[2] rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-kartu transition hover:bg-blue-700 disabled:bg-slate-300"
        >
          {i === total - 1 ? 'Selesai membaca' : 'Lanjut'}
        </button>
      </div>
    </div>
  )
}
