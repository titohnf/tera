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
export const KonteksKeSoal = createContext<(() => void) | null>(null)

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
@keyframes dariKanan{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
@keyframes dariKiri{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
.kartu-maju{animation:dariKanan .2s ease-out}
.kartu-mundur{animation:dariKiri .2s ease-out}
@media (prefers-reduced-motion:reduce){.kartu-maju,.kartu-mundur{animation:none}}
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

/** Pembungkus layar penuh di bawah header — dipakai juga saat memuat, supaya hero topik tak sempat tampak. */
const LAYAR = 'fixed inset-x-0 bottom-0 top-14 z-20 bg-slate-100'

export default function MateriTera({ id, judul, akhir }: { id: string; judul: string; akhir?: ReactNode }) {
  const keSoal = useContext(KonteksKeSoal)
  const [kartu, setKartu] = useState<string[] | null>(null)
  const [gagal, setGagal] = useState(false)
  const [i, setI] = useState(0)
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
        className="mx-auto flex h-full w-full max-w-xl select-none flex-col px-4 pb-3 sm:px-6"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); ke(i + 1) }
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); ke(i - 1) }
        }}
      >
        {/* Titik posisi (bukan garis: garis terkesan berpindah sendiri). Ketuk titik untuk lompat. */}
        <div className="flex items-center justify-center gap-1 py-2" role="group" aria-label={`Kartu ${i + 1} dari ${total}`}>
          {Array.from({ length: total }, (_, k) => (
            <button
              key={k}
              type="button"
              aria-label={`Ke kartu ${k + 1}`}
              aria-current={k === i}
              onClick={() => ke(k)}
              className="flex h-5 w-4 items-center justify-center"
            >
              <span className={`block rounded-full transition-all ${k === i ? 'h-2.5 w-2.5 bg-blue-600' : 'h-2 w-2 bg-slate-300'}`} />
            </button>
          ))}
        </div>

        {/* Ketuk sisi kiri (±35%) = mundur, sisi kanan = lanjut; geser kiri/kanan juga.
            Ketukan pada kendali di dalam kartu (ketuk jawaban, tombol, tautan) bukan perintah pindah. */}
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
              if (el.closest('table,pre')) return
              ke(dx < 0 ? i + 1 : i - 1)
              return
            }
            if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && Date.now() - a.t < 600) {
              if (el.closest('summary,details,button,a,input')) return
              const r = e.currentTarget.getBoundingClientRect()
              ke((e.clientX - r.left) / r.width < 0.35 ? i - 1 : i + 1)
            }
          }}
        >
          {i < kartu.length ? (
            <>
              <div className="flex min-h-full flex-col p-5">
                <article className="materi-tera my-auto" dangerouslySetInnerHTML={{ __html: kartu[i] }} />
              </div>
              {i === 0 && (
                <div className="pointer-events-none sticky bottom-0 bg-gradient-to-t from-white to-transparent px-5 pb-3 pt-6 text-center text-xs font-semibold text-gray-400">
                  Ketuk sisi kanan layar atau geser untuk lanjut →
                </div>
              )}
            </>
          ) : (
            <div className="flex min-h-full flex-col justify-center p-5 text-center">
              <p className="text-3xl" aria-hidden>🎉</p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">Selesai membaca!</h2>
              <p className="mt-1 text-gray-600">Sekarang coba kerjakan soalnya.</p>
              {keSoal && (
                <button
                  type="button"
                  onClick={keSoal}
                  className="mt-4 h-12 w-full rounded-xl bg-blue-600 text-base font-semibold text-white shadow-kartu transition hover:bg-blue-700"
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
      </div>
    </div>
  )
}
