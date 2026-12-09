'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Materi Tera sebagai STORY layar penuh, meniru kebiasaan siswa di Instagram/
 * WhatsApp Story: satu kartu = satu layar, ketuk sisi kanan layar (atau geser ke
 * kiri) untuk lanjut, ketuk sisi kiri (atau geser ke kanan) untuk mundur, dengan
 * bilah progres bersegmen di atas. Tiap bagian materi (tujuan, konsep, contoh,
 * rangkuman, cek pemahaman) satu kartu; kartu yang lebih tinggi dari layar
 * bergulir sendiri di dalamnya.
 *
 * Story menutupi area di bawah header (`fixed`) sejak render pertama, termasuk
 * saat HTML-nya masih diambil, jadi halaman hero topik tidak sempat terlihat.
 * Ia hanya tampil ketika tab Materi aktif (tab lain menyembunyikannya). Kartu
 * terakhir mengajak siswa ke Paket Soal lewat `KonteksKeSoal`, dan memuat bahan
 * lain topik itu (`akhir`).
 *
 * HTML-nya diambil dari `/api/materi/<id>` (lolos RLS di rute itu), lalu
 * DIBERSIHKAN sebelum dipasang: skrip, bingkai, formulir, dan atribut `on*`
 * dibuang. Gayanya milik komponen ini (dibatasi pada `.materi-tera`).
 */
export type TautanTopik = { keSoal: () => void; berikutnya: { judul: string; buka: () => void } | null }
export const KonteksKeSoal = createContext<TautanTopik | null>(null)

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

.materi-tera{font-size:17px}
.materi-tera section{box-shadow:none;padding:0;margin:0;background:transparent}
.materi-tera h2{font-size:1.3rem}
@keyframes munculNaik{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.materi-tera>*{animation:munculNaik .45s ease-out both}
.materi-tera>*:nth-child(2){animation-delay:.08s}.materi-tera>*:nth-child(3){animation-delay:.16s}.materi-tera>*:nth-child(4){animation-delay:.24s}.materi-tera>*:nth-child(n+5){animation-delay:.32s}
.materi-tera .baris{background:#f4f7ff;border-radius:12px;padding:10px 12px;margin:.5rem 0}
.materi-tera .baris-judul{font-weight:700;color:#1d3f91;margin-bottom:.15rem}
.materi-tera .baris-isi{display:grid;grid-template-columns:auto 1fr;column-gap:.6rem;row-gap:.1rem;font-size:.95em}
.materi-tera .baris-isi .lbl{color:#64748b}
.materi-besar{font-size:19px;line-height:1.75}
.materi-besar h2{font-size:1.5rem}
.materi-besar2{font-size:22px;line-height:1.7}
.materi-besar2 h2{font-size:1.7rem}
@keyframes dariKanan{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
@keyframes dariKiri{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
.kartu-maju{animation:dariKanan .2s ease-out}
.kartu-mundur{animation:dariKiri .2s ease-out}
@media (prefers-reduced-motion:reduce){.kartu-maju,.kartu-mundur,.materi-tera>*{animation:none}}
`

/** Tabel diubah menjadi daftar kartu per baris: tabel berat dirender (dan menggulir ke samping) di ponsel. */
function tabelJadiKartu(isi: Element, doc: Document) {
  isi.querySelectorAll('table').forEach((t) => {
    const baris = Array.from(t.querySelectorAll('tr'))
    if (baris.length === 0) { t.remove(); return }
    const kepala = Array.from(baris[0].children).map((c) => c.textContent?.trim() ?? '')
    const adaKepala = baris[0].querySelector('th') !== null
    const badan = adaKepala ? baris.slice(1) : baris
    const wadah = doc.createElement('div')
    for (const r of badan) {
      const sel = Array.from(r.children).map((c) => c.textContent?.trim() ?? '')
      if (sel.length === 0) continue
      const kartu = doc.createElement('div'); kartu.className = 'baris'
      const judul = doc.createElement('div'); judul.className = 'baris-judul'; judul.textContent = sel[0]
      kartu.appendChild(judul)
      if (sel.length > 1) {
        const isiK = doc.createElement('div'); isiK.className = 'baris-isi'
        sel.slice(1).forEach((v, k) => {
          const l = doc.createElement('span'); l.className = 'lbl'; l.textContent = (adaKepala ? kepala[k + 1] : '') + (adaKepala ? ':' : '•')
          const n = doc.createElement('span'); n.textContent = v
          isiK.append(l, n)
        })
        kartu.appendChild(isiK)
      }
      wadah.appendChild(kartu)
    }
    t.replaceWith(wadah)
  })
}

/** Pecah halaman materi menjadi kartu: judul + tujuan di kartu pertama, tiap bagian berikutnya satu kartu. */
function bersihkan(html: string): { html: string; judul: string; pendek?: boolean; sangatPendek?: boolean }[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const isi = doc.querySelector('main') ?? doc.body
  isi.querySelectorAll('script,iframe,object,embed,form,link,style,base,meta').forEach((e) => e.remove())
  isi.querySelectorAll('*').forEach((e) => {
    for (const a of Array.from(e.attributes)) {
      const n = a.name.toLowerCase()
      if (n.startsWith('on') || ((n === 'href' || n === 'src') && /^\s*javascript:/i.test(a.value))) e.removeAttribute(a.name)
    }
  })
  tabelJadiKartu(isi, doc)
  const catatan = isi.querySelector('.catatan')?.outerHTML ?? ''
  isi.querySelector('.catatan')?.remove()
  const awal = ['.lencana', 'h1'].map((q) => isi.querySelector(q)?.outerHTML ?? '').join('')
  const bagian = Array.from(isi.querySelectorAll(':scope > section')).map((e) => ({
    html: e.outerHTML,
    judul: e.querySelector('h2')?.textContent?.trim() || 'Materi',
    pendek: (e.textContent?.length ?? 0) < 380,
    sangatPendek: (e.textContent?.length ?? 0) < 200,
  }))
  if (bagian.length === 0) return [{ html: isi.innerHTML, judul: 'Materi', pendek: false }]
  bagian[0].html = awal + bagian[0].html
  bagian[bagian.length - 1].html += catatan
  return bagian
}

/** Ilustrasi tema (statis) untuk kartu yang belum punya gambar khusus, menurut jenis kartunya. */
function SeniKartu({ judul, k }: { judul: string; k: number }) {
  const j = judul.toLowerCase()
  const jenis = k === 0 || j.includes('tujuan') ? 'tujuan' : j.includes('contoh') ? 'contoh' : j.includes('rangkuman') ? 'rangkuman' : j.includes('cek') ? 'cek' : 'konsep'
  const bingkai = { viewBox: '0 0 200 110', role: 'img', xmlns: 'http://www.w3.org/2000/svg', className: 'mx-auto mb-3 h-auto w-full max-w-[230px]' } as const
  if (jenis === 'tujuan')
    return (
      <svg {...bingkai} aria-label="Sasaran belajar">
        <circle cx="100" cy="58" r="44" fill="#dbe7ff" stroke="#3b6fd8" strokeWidth="3" />
        <circle cx="100" cy="58" r="30" fill="#fff" stroke="#3b6fd8" strokeWidth="3" />
        <circle cx="100" cy="58" r="16" fill="#fde0e0" stroke="#d64545" strokeWidth="3" />
        <circle cx="100" cy="58" r="5" fill="#d64545" />
        <line x1="100" y1="58" x2="152" y2="14" stroke="#7c4dcc" strokeWidth="4" strokeLinecap="round" />
        <polygon points="152,14 138,16 150,28" fill="#7c4dcc" />
        <path d="M156 10l12-4M156 10l4 12" stroke="#7c4dcc" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  if (jenis === 'contoh')
    return (
      <svg {...bingkai} aria-label="Contoh soal">
        <rect x="46" y="12" width="84" height="88" rx="10" fill="#fff1c9" stroke="#d49a00" strokeWidth="3" />
        <path d="M60 36h56M60 52h56M60 68h36" stroke="#d49a00" strokeWidth="4" strokeLinecap="round" />
        <g transform="rotate(35 140 60)"><rect x="128" y="22" width="16" height="64" rx="3" fill="#7c4dcc" /><polygon points="128,86 144,86 136,102" fill="#f4c28a" /><rect x="128" y="22" width="16" height="10" fill="#d64545" /></g>
      </svg>
    )
  if (jenis === 'rangkuman')
    return (
      <svg {...bingkai} aria-label="Daftar rangkuman">
        <rect x="52" y="8" width="96" height="94" rx="10" fill="#fff" stroke="#d64545" strokeWidth="3" />
        {[28, 52, 76].map((y) => (
          <g key={y}>
            <rect x="64" y={y - 8} width="16" height="16" rx="4" fill="#d9f3e3" stroke="#2e9e5b" strokeWidth="2.5" />
            <path d={`M67 ${y}l4 4 7-8`} stroke="#2e9e5b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M90 ${y}h46`} stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    )
  if (jenis === 'cek')
    return (
      <svg {...bingkai} aria-label="Pertanyaan">
        <rect x="24" y="16" width="86" height="50" rx="14" fill="#eadffb" stroke="#7c4dcc" strokeWidth="3" />
        <polygon points="46,66 62,66 48,82" fill="#eadffb" stroke="#7c4dcc" strokeWidth="3" strokeLinejoin="round" />
        <text x="67" y="52" fontSize="34" fontWeight="700" textAnchor="middle" fill="#7c4dcc">?</text>
        <rect x="96" y="46" width="80" height="46" rx="14" fill="#d9f3e3" stroke="#2e9e5b" strokeWidth="3" />
        <polygon points="150,92 164,92 158,104" fill="#d9f3e3" stroke="#2e9e5b" strokeWidth="3" strokeLinejoin="round" />
        <path d="M120 70l10 10 18-22" stroke="#2e9e5b" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  return (
    <svg {...bingkai} aria-label="Gagasan">
      <circle cx="100" cy="46" r="30" fill="#fff1c9" stroke="#d49a00" strokeWidth="3" />
      <rect x="86" y="74" width="28" height="16" rx="4" fill="#eef1f6" stroke="#64748b" strokeWidth="3" />
      <path d="M90 96h20" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <path d="M90 46c0-8 20-8 20 0s-8 6-10 16" stroke="#d49a00" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M100 8v-6M62 20l-5-4M138 20l5-4M52 48h-7M148 48h7" stroke="#d49a00" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Pembungkus layar penuh di bawah header — dipakai juga saat memuat, supaya hero topik tak sempat tampak. */
const LAYAR = 'fixed inset-x-0 bottom-0 top-14 z-20 bg-slate-100'

export default function MateriTera({ id, judul, akhir }: { id: string; judul: string; akhir?: ReactNode }) {
  const tautan = useContext(KonteksKeSoal)
  const keSoal = tautan?.keSoal ?? null
  const berikutnya = tautan?.berikutnya ?? null
  const [kartu, setKartu] = useState<{ html: string; judul: string; pendek?: boolean; sangatPendek?: boolean }[] | null>(null)
  const [gagal, setGagal] = useState(false)
  const [i, setI] = useState(0)
  const [daftar, setDaftar] = useState(false)
  const [arah, setArah] = useState<'maju' | 'mundur'>('maju')
  const sentuh = useRef<{ x: number; y: number; t: number } | null>(null)

  useEffect(() => {
    let batal = false
    fetch(`/api/materi/${id}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => { if (!batal) { setKartu(bersihkan(t)); setI(0) } })
      .catch(() => { if (!batal) setGagal(true) })
    return () => { batal = true }
  }, [id])

  // Jumlah kartu = bagian materi + satu kartu penutup.
  const total = (kartu?.length ?? 0) + 1
  function ke(k: number) {
    if (k < 0 || k >= total || k === i) return
    setArah(k > i ? 'maju' : 'mundur')
    setI(k)
  }

  if (gagal) {
    return (
      <div className={LAYAR}>
        <p className="p-6 text-center text-sm text-gray-500">Materi “{judul}” belum bisa dimuat. Coba muat ulang halaman.</p>
      </div>
    )
  }
  if (kartu === null) {
    return (
      <div className={LAYAR}>
        <div className="mx-auto h-full max-w-xl px-4 pb-3 pt-2.5 sm:px-6" aria-label="Memuat materi">
          <div className="mb-3 h-1.5 rounded-full bg-slate-200" />
          <div className="h-[calc(100%-1rem)] animate-pulse rounded-2xl bg-white shadow-kartu" />
        </div>
      </div>
    )
  }

  return (
    <div className={LAYAR}>
      <style>{GAYA}</style>
      <div
        className="relative mx-auto flex h-full w-full max-w-xl select-none flex-col px-4 pb-1 pt-3 sm:px-6"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); ke(i + 1) }
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); ke(i - 1) }
        }}
      >
        {/* Berpindah kartu HANYA dengan geseran (kiri = lanjut, kanan = mundur), titik, atau Daftar —
            bukan ketukan, supaya menyentuh layar tidak memindahkan kartu tanpa sengaja. */}
        <div
          key={i}
          style={{ touchAction: 'pan-y' }}
          className={`relative min-h-0 flex-1 overflow-y-auto rounded-2xl bg-white shadow-kartu ${arah === 'maju' ? 'kartu-maju' : 'kartu-mundur'}`}
          onPointerDown={(e) => { sentuh.current = { x: e.clientX, y: e.clientY, t: Date.now() } }}
          onPointerCancel={() => { sentuh.current = null }}
          onPointerUp={(e) => {
            const a = sentuh.current; sentuh.current = null
            if (!a) return
            const dx = e.clientX - a.x, dy = e.clientY - a.y
            const el = e.target as HTMLElement
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
              // Tabel lebar bergulir ke samping sendiri; geserannya bukan perintah pindah.
              if (el.closest('pre')) return
              ke(dx < 0 ? i + 1 : i - 1)
              return
            }
          }}
        >
          {i < kartu.length ? (
            <>
              <div className="flex min-h-full flex-col p-5">
                <div className="my-auto">
                  {!kartu[i].html.includes('class="gambar"') && kartu[i].pendek && <SeniKartu judul={kartu[i].judul} k={i} />}
                  <article className={`materi-tera ${kartu[i].sangatPendek ? 'materi-besar2' : kartu[i].pendek ? 'materi-besar' : ''}`} dangerouslySetInnerHTML={{ __html: kartu[i].html }} />
                </div>
              </div>
              {i === 0 && (
                <div className="pointer-events-none sticky bottom-0 bg-gradient-to-t from-white to-transparent px-5 pb-3 pt-6 text-center text-xs font-semibold text-gray-400">
                  ← Geser untuk lanjut
                </div>
              )}
            </>
          ) : (
            <div className="flex min-h-full flex-col justify-center p-5 text-center">
              <p className="text-3xl" aria-hidden>🎉</p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">Selesai membaca!</h2>
              <p className="mt-1 text-gray-600">Sekarang coba kerjakan soalnya.</p>
              {berikutnya && (
                <button
                  type="button"
                  onClick={berikutnya.buka}
                  className="mt-4 flex min-h-12 w-full flex-col items-center justify-center rounded-xl bg-blue-600 px-3 py-2 text-white shadow-kartu transition hover:bg-blue-700"
                >
                  <span className="text-xs font-medium opacity-80">Materi berikutnya</span>
                  <span className="text-base font-semibold leading-tight">{berikutnya.judul} →</span>
                </button>
              )}
              {keSoal && (
                <button
                  type="button"
                  onClick={keSoal}
                  className={`mt-2 h-12 w-full rounded-xl text-base font-semibold shadow-kartu transition ${berikutnya ? 'bg-white text-gray-800 ring-1 ring-slate-200 hover:bg-slate-50' : 'mt-4 bg-blue-600 text-white hover:bg-blue-700'}`}
                >
                  Kerjakan Paket Soal
                </button>
              )}
              <button
                type="button"
                onClick={() => ke(0)}
                className="mt-2 h-11 w-full rounded-xl text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                Baca ulang dari awal
              </button>
              {akhir && <div className="mt-4 space-y-2.5 text-left">{akhir}</div>}
            </div>
          )}
        </div>

        {/* Bilah bawah: Daftar (kiri), titik posisi (tengah), Soal (kanan) — satu baris. */}
        <div className="flex h-14 shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setDaftar(true)}
            className="flex h-10 items-center gap-1.5 rounded-full bg-white px-3 text-sm font-semibold text-gray-700 shadow-kartu transition hover:bg-slate-50"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            Daftar
          </button>
          <div className="flex min-w-0 flex-1 items-center justify-center" role="group" aria-label={`Kartu ${i + 1} dari ${total}`}>
            {Array.from({ length: total }, (_, k) => (
              <button
                key={k}
                type="button"
                aria-label={`Ke kartu ${k + 1}`}
                aria-current={k === i}
                onClick={() => ke(k)}
                className="flex h-8 w-3.5 items-center justify-center"
              >
                <span className={`block rounded-full transition-all ${k === i ? 'h-2.5 w-2.5 bg-blue-600' : 'h-2 w-2 bg-slate-300'}`} />
              </button>
            ))}
          </div>
          {keSoal ? (
            <button
              type="button"
              onClick={keSoal}
              className="flex h-10 items-center gap-1 rounded-full bg-white px-3 text-sm font-semibold text-gray-700 shadow-kartu transition hover:bg-slate-50"
            >
              Soal
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
            </button>
          ) : <span className="w-[72px]" />}
        </div>

        {daftar && (
          <div className="absolute inset-0 z-10 flex items-end bg-slate-900/40" onClick={() => setDaftar(false)}>
            <div
              className="max-h-[75%] w-full overflow-y-auto rounded-t-2xl bg-white p-4 shadow-xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Daftar bagian materi"
            >
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">Bagian materi</h2>
                <button type="button" onClick={() => setDaftar(false)} className="rounded-lg px-2 py-1 text-sm font-semibold text-gray-500 hover:bg-slate-100">Tutup</button>
              </div>
              <ol className="space-y-1">
                {[...kartu.map((x) => x.judul), 'Selesai'].map((j, k) => (
                  <li key={k}>
                    <button
                      type="button"
                      onClick={() => { ke(k); setDaftar(false) }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${k === i ? 'bg-blue-50 text-blue-700' : 'text-gray-800 hover:bg-slate-50'}`}
                    >
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${k === i ? 'bg-blue-600 text-white' : 'bg-slate-100 text-gray-500'}`}>{k + 1}</span>
                      {j}
                    </button>
                  </li>
                ))}
              </ol>
              {berikutnya && (
                <button type="button" onClick={berikutnya.buka} className="mt-3 h-11 w-full rounded-xl bg-blue-600 px-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                  Materi berikutnya: {berikutnya.judul}
                </button>
              )}
              {keSoal && (
                <button type="button" onClick={keSoal} className="mt-2 h-11 w-full rounded-xl bg-white text-sm font-semibold text-gray-800 ring-1 ring-slate-200 transition hover:bg-slate-50">
                  Kerjakan Paket Soal
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
