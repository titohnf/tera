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
export type TautanTopik = { keSoal: () => void; keDaftar?: () => void; sibuk?: boolean; catat?: (kartu: string, soal: string, pilihan: string, benar: boolean) => void; berikutnya: { judul: string; buka: () => void } | null }
export const KonteksKeSoal = createContext<TautanTopik | null>(null)

const GAYA = `
.materi-tera{color:#1f2937;font-size:16px;line-height:1.7;font-feature-settings:'calt' 0,'liga' 0;font-variant-ligatures:none}
.materi-tera .kicker{display:block;font-size:.72rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#3b6fd8;margin:0 0 2px}
.materi-tera .lencana{display:block;font-size:.72rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#3b6fd8;margin:0 0 2px}
.materi-tera h1{font-size:1.02rem;line-height:1.4;margin:.15rem 0 .5rem;color:#475569;font-weight:600;overflow-wrap:anywhere;min-height:4.3rem;margin-bottom:.9rem}
.materi-tera section{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 1px 2px rgba(15,23,42,.06),0 0 0 1px rgba(15,23,42,.04)}
.materi-tera h2{font-size:1.25rem;margin:.1rem 0 .5rem;color:#1d3f91;font-weight:700}
.materi-tera h3{font-size:1rem;margin:.9rem 0 .3rem;font-weight:600}
.materi-tera p{margin:0 0 .95rem}
.materi-tera p:last-child{margin-bottom:0}
.materi-tera ul{list-style:disc;padding-left:1.25rem;margin:.4rem 0}
.materi-tera ol{list-style:decimal;padding-left:1.25rem;margin:.4rem 0}
.materi-tera li{margin:.2rem 0}
.materi-tera table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem;display:block;overflow-x:auto}
.materi-tera th,.materi-tera td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}
.materi-tera th{background:#eef2fb}
.materi-tera .kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.materi-tera .rumus{background:#e8f6ec;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
.materi-tera code{background:#eef2f7;border-radius:4px;padding:1px 5px;font-size:.9em}
.materi-tera pre{background:#0f172a;color:#e2e8f0;padding:10px 12px;border-radius:8px;overflow:auto;font-size:.9rem;margin:.6rem 0}
.materi-tera pre code{background:none;padding:0}
.materi-tera summary{cursor:pointer;font-weight:600}
.materi-tera .catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}

.materi-tera section{box-shadow:none;padding:0;margin:0;background:transparent}
@keyframes munculNaik{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.materi-tera>*{animation:munculNaik .45s ease-out both}
.materi-tera>*:nth-child(2){animation-delay:.08s}.materi-tera>*:nth-child(3){animation-delay:.16s}.materi-tera>*:nth-child(4){animation-delay:.24s}.materi-tera>*:nth-child(n+5){animation-delay:.32s}
.materi-tera figure.gambar{margin:0 0 1.1rem;text-align:center}
.materi-tera figure.gambar svg{width:100%;height:auto;max-height:380px}
.materi-tera figure.gambar img{width:100%;height:auto;max-height:300px;object-fit:cover;border-radius:12px}
.materi-tera figure.gambar figcaption.k,.materi-tera figure.gambar figcaption:has(.ket){font-size:.7rem;line-height:1.4;color:#64748b}
.materi-tera figure.gambar figcaption .ket{font-weight:600;color:#475569}
.materi-tera figure.gambar figcaption .ket::after{content:' · '}
.materi-tera figure.gambar figcaption .kredit a{color:inherit;text-decoration:underline}
.materi-tera figure.gambar figcaption{font-size:.8rem;color:#64748b;margin-top:.35rem}
.materi-tera ul.langkah{list-style:none;padding:0;margin:.5rem 0;counter-reset:l}
.materi-tera ul.langkah li{counter-increment:l;position:relative;min-width:0;overflow-wrap:anywhere;background:#f5f8ff;border:1px solid #dbe5fb;border-radius:14px;padding:10px 12px 10px 3.1rem;margin:.45rem 0}
.materi-tera ul.langkah li::before{content:counter(l);position:absolute;left:12px;top:10px;width:1.7rem;height:1.7rem;border-radius:999px;background:#3b6fd8;color:#fff;font-weight:700;display:grid;place-items:center;font-size:.9rem}
.materi-tera .mc .mc-sumber{font-size:.72rem;color:#8a94a6;margin:.6rem 0 0}
.materi-tera p.hook{margin:.8rem 0 .2rem;font-size:1rem;font-weight:500;line-height:1.55;color:#475569}
.materi-tera p.hook .hj{display:block;margin-bottom:.35rem;font-size:1.4rem;font-weight:800;line-height:1.25;color:#1e3a8a}
.materi-tera ul.centang{list-style:none;padding:0;margin:.5rem 0}
.materi-tera ul.centang li{position:relative;min-width:0;overflow-wrap:anywhere;background:#f2fbf6;border:1px solid #cdebd9;border-radius:14px;padding:10px 12px 10px 3.05rem;margin:.45rem 0}
.materi-tera ul.centang li::before{content:'✓';position:absolute;left:12px;top:10px;width:1.6rem;height:1.6rem;border-radius:999px;background:#2e9e5b;color:#fff;font-weight:700;display:grid;place-items:center;font-size:.9rem}
.materi-tera p.tanya{background:#e3ebff;border:1px solid #c9d9f7;border-radius:16px 16px 16px 4px;padding:10px 14px;margin:.5rem 2rem .4rem 0}
.materi-tera p.jawab{background:#e8f7ee;border:1px solid #c7e8d3;border-radius:16px 16px 4px 16px;padding:10px 14px;margin:.4rem 0 .4rem 2rem}
.materi-tera figure.kecil{margin:0 0 .4rem;text-align:left}
.materi-tera figure.kecil svg{width:44px;height:44px}
.materi-tera .lx{margin:.7rem 0 1.1rem}
.materi-tera ol.lx-daftar{list-style:none;padding:0;margin:.4rem 0 0;counter-reset:s}
.materi-tera li.lx-l{display:none;counter-increment:s;gap:.65rem;align-items:flex-start;background:#fffaf0;border:1px solid #f1dfae;border-radius:12px;padding:8px 12px;margin:.35rem 0}
.materi-tera li.lx-l.tampil{display:flex;animation:munculNaik .35s ease-out both}
.materi-tera li.lx-l::before{content:counter(s);flex:none;width:1.5rem;height:1.5rem;border-radius:999px;background:#d49a00;color:#fff;font-weight:700;display:grid;place-items:center;font-size:.8rem;margin-top:.1rem}
.materi-tera li.lx-akhir{background:#e8f7ee;border-color:#c7e8d3}
.materi-tera li.lx-akhir::before{content:'✓';background:#2e9e5b}
.materi-tera .sumber{display:flex;align-items:center;gap:.5rem;margin:0 0 .6rem;padding:8px 12px;border-radius:12px;background:#e8f0fe;border:1px solid #c5d6fa;color:#1d3f91;font-size:.85rem;font-weight:600}
.materi-tera .sumber b{font-size:1rem}
.materi-tera button.lx-lanjut{display:block;margin:.8rem 0 0 auto;background:#3b6fd8;color:#fff;font-weight:700;border:0;border-radius:999px;padding:10px 22px;font-size:1rem}
.materi-tera button.lx-btn{margin-top:.4rem;background:#3b6fd8;color:#fff;font-weight:600;border:0;border-radius:999px;padding:8px 18px;font-size:.95rem}
.materi-tera .mc{margin:.9rem 0}
.materi-tera .mc-tanya{font-weight:600;margin:0 0 .4rem}
.materi-tera button.opsi{display:flex;width:100%;gap:.65rem;align-items:center;text-align:left;background:#fff;border:2px solid #e5e7eb;border-radius:12px;padding:8px 12px;margin:.3rem 0;font:inherit;color:inherit}
.materi-tera button.opsi b{flex:none;width:1.6rem;height:1.6rem;border-radius:999px;background:#f3f4f6;color:#4b5563;display:grid;place-items:center;font-size:.85rem}
.materi-tera button.opsi:active:not([disabled]){background:#f9fafb}
.materi-tera button.opsi.benar{background:#e8f7ee;border-color:#2e9e5b}
.materi-tera button.opsi.benar b{background:#2e9e5b;color:#fff}
.materi-tera button.opsi.salah{background:#fdecec;border-color:#d64545}
.materi-tera button.opsi.salah b{background:#d64545;color:#fff}
.materi-tera .mc-umpan{margin:.4rem 0 0;font-size:.95rem;font-weight:500;line-height:1.55}
.materi-tera .mc.coba{background:#f6f9ff;border:1px solid #d3e0f9;border-radius:16px;padding:12px;margin:.9rem 0}
.materi-tera .mc-tag{display:flex;align-items:center;gap:.4rem;margin:0 0 .35rem;color:#3b6fd8;font-size:.85rem;font-weight:700}
.materi-tera .mc-tag::before{content:'';flex:none;width:1rem;height:1rem;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 20h9'/%3E%3Cpath d='M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 20h9'/%3E%3Cpath d='M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z'/%3E%3C/svg%3E") center/contain no-repeat}
.materi-tera .sb{margin:.55rem 0;border-radius:14px;overflow:hidden;border:1px solid #e5e7ef}
.materi-tera .sb p{display:flex;gap:.6rem;align-items:flex-start;margin:0;padding:8px 12px}
.materi-tera .sb-s span{text-decoration:line-through;text-decoration-color:#d64545;text-decoration-thickness:2px}.materi-tera .sb-s{background:#fdecec}.materi-tera .sb-b{background:#e8f7ee}
.materi-tera .sb p>b{flex:none;width:1.4rem;height:1.4rem;border-radius:999px;color:#fff;display:grid;place-items:center;font-size:.8rem;margin-top:.1rem}
.materi-tera .sb-s>b{background:#d64545}.materi-tera .sb-b>b{background:#2e9e5b}
.materi-tera .mc-umpan.ya{color:#1f7a45}.materi-tera .mc-umpan.tidak{color:#b23a3a}
.materi-tera details{border:1px solid #d9deea;border-radius:12px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
.materi-tera summary{cursor:pointer;font-weight:600}
.materi-tera .baris{background:#f4f7ff;border-radius:12px;padding:10px 12px;margin:.5rem 0}
.materi-tera .baris-judul{font-weight:700;color:#1d3f91;margin-bottom:.15rem}
.materi-tera .baris-isi{display:grid;grid-template-columns:auto 1fr;column-gap:.6rem;row-gap:.1rem;font-size:.95em}
.materi-tera .baris-isi .lbl{color:#64748b}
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
function bersihkan(html: string): { html: string; judul: string; pendek?: boolean }[] {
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
  isi.querySelector('.catatan')?.remove()
  // Halaman 1: label mapel/kelas + nama topik (subjudul kecil) di semua topik, supaya seragam dan nama panjang yang terpotong di bilah judul tetap terbaca.
  const awal = ['.lencana', 'h1'].map((q) => isi.querySelector(q)?.outerHTML ?? '').join('')
  // Cek pemahaman tidak ditampilkan: latihannya ada di Paket Soal.
  const bagian = Array.from(isi.querySelectorAll(':scope > section')).filter((e) => e.querySelector('h2')?.textContent?.trim() !== 'Cek pemahaman').map((e) => {
    // Label kecil di atas judul kartu (data-kicker): memberi konteks "kartu ini bagian dari apa".
    const label = e.getAttribute('data-kicker')
    if (label) {
      const p = doc.createElement('p')
      p.className = 'kicker'
      p.textContent = label
      e.insertBefore(p, e.firstChild)
    }
    return e
  }).map((e) => ({
    html: e.outerHTML,
    judul: e.querySelector('h2')?.textContent?.trim() || 'Materi',
    pendek: (e.textContent?.length ?? 0) < 380,
  }))
  if (bagian.length === 0) return [{ html: isi.innerHTML, judul: 'Materi', pendek: false }]
  bagian[0].html = awal + bagian[0].html
  return bagian
}

/** Pembungkus layar penuh di bawah header — dipakai juga saat memuat, supaya hero topik tak sempat tampak. */
const LAYAR = 'fixed inset-x-0 bottom-0 top-14 z-20 bg-slate-100'

export default function MateriTera({ id, judul, akhir }: { id: string; judul: string; akhir?: ReactNode }) {
  const tautan = useContext(KonteksKeSoal)
  const keSoal = tautan?.keSoal ?? null
  const sibukSoal = tautan?.sibuk ?? false
  const catat = tautan?.catat ?? null
  const berikutnya = tautan?.berikutnya ?? null
  const [kartu, setKartu] = useState<{ html: string; judul: string; pendek?: boolean }[] | null>(null)
  const [gagal, setGagal] = useState(false)
  const [i, setI] = useState(0)
  const [daftar, setDaftar] = useState(false)
  const [arah, setArah] = useState<'maju' | 'mundur'>('maju')
  const sentuh = useRef<{ x: number; y: number; t: number } | null>(null)

  useEffect(() => {
    let batal = false
    fetch(`/api/materi/${id}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => {
        if (batal) return
        const k = bersihkan(t)
        setKartu(k)
        // Tautan "Baca lagi" dari halaman hasil membuka bagian tertentu: #bagian=<judul>.
        const m = /bagian=([^&]*)/.exec(window.location.hash)
        const dituju = m ? k.findIndex((x) => x.judul === decodeURIComponent(m[1])) : -1
        setI(dituju > 0 ? dituju : 0)
      })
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

  // Daftar ringkas: soal "Coba:" ikut bagian induknya, dan "Contoh n" digabung jadi satu entri.
  const bagianDaftar: { label: string; dari: number; sampai: number }[] = []
  kartu.forEach((x, k) => {
    const akhirE = bagianDaftar[bagianDaftar.length - 1]
    if (/^Coba: /.test(x.judul) && akhirE) { akhirE.sampai = k; return }
    if (/^Contoh \d+$/.test(x.judul)) {
      if (akhirE?.label === 'Contoh soal') { akhirE.sampai = k; return }
      bagianDaftar.push({ label: 'Contoh soal', dari: k, sampai: k }); return
    }
    bagianDaftar.push({ label: x.judul, dari: k, sampai: k })
  })
  bagianDaftar.push({ label: 'Selesai', dari: kartu.length, sampai: kartu.length })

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
          onClick={(e) => {
            const lb = (e.target as HTMLElement).closest('button.lx-btn') as HTMLElement | null
            if (lb) {
              const lx = lb.closest('.lx')
              const sisa = Array.from(lx?.querySelectorAll('.lx-l:not(.tampil)') ?? [])
              sisa[0]?.classList.add('tampil')
              const tinggal = sisa.length - 1
              if (tinggal <= 0) lb.remove()
              else lb.textContent = tinggal === 1 ? 'Lihat jawaban' : `Lihat langkah ${(lx?.querySelectorAll('.lx-l.tampil').length ?? 0) + 1}`
              return
            }
            const lj = (e.target as HTMLElement).closest('button.lx-lanjut')
            if (lj) { ke(i + 1); return }
            const tb = (e.target as HTMLElement).closest('button.opsi') as HTMLElement | null
            const lxb = tb?.closest('.lx') as HTMLElement | null
            if (tb && lxb && !lxb.classList.contains('selesai')) {
              // Contoh soal: salah boleh mencoba lagi; benar baru membuka tombol Lanjut.
              const u0 = lxb.querySelector('.mc-umpan') as HTMLElement | null
              if (tb.getAttribute('data-benar') !== '1') {
                tb.classList.add('salah'); tb.setAttribute('disabled', '')
                if (u0) { u0.textContent = 'Belum tepat. Coba pilihan lain, atau lihat langkahnya dulu.'; u0.className = 'mc-umpan tidak'; u0.removeAttribute('hidden') }
                return
              }
              lxb.classList.add('selesai')
              lxb.querySelectorAll('button.opsi').forEach((x) => x.setAttribute('disabled', ''))
              tb.classList.add('benar')
              lxb.querySelectorAll('.lx-l').forEach((x) => x.classList.add('tampil'))
              lxb.querySelector('button.lx-btn')?.remove()
              if (u0) { u0.textContent = 'Benar! 🎉'; u0.className = 'mc-umpan ya'; u0.removeAttribute('hidden') }
              if (i < total - 1) {
                const b = document.createElement('button'); b.type = 'button'; b.className = 'lx-lanjut'; b.textContent = 'Lanjut →'
                lxb.appendChild(b)
              }
              return
            }
            const blok = tb?.closest('.mc, .lx')
            if (!tb || !blok || blok.classList.contains('selesai')) return
            blok.classList.add('selesai')
            const benar = tb.getAttribute('data-benar') === '1'
            blok.querySelectorAll('button.opsi').forEach((x) => {
              x.setAttribute('disabled', '')
              if (x.getAttribute('data-benar') === '1') x.classList.add('benar')
            })
            if (!benar) tb.classList.add('salah')
            // Soal "Coba jawab" dicatat (catatan belajar untuk tutor/keluarga); contoh soal .lx tidak.
            if (blok.classList.contains('coba') && catat) {
              const soalTeks = blok.querySelector('.mc-tanya')?.textContent ?? ''
              const pilihanTeks = tb.querySelector('span')?.textContent ?? ''
              catat((kartu[i]?.judul ?? '').replace(/^Coba: /, ''), soalTeks, pilihanTeks, benar)
            }
            const u = blok.querySelector('.mc-umpan')
            if (u) {
              const kunci = blok.querySelector('button.opsi.benar span')?.textContent ?? ''
              const jelas = blok.getAttribute('data-jelas')
              u.textContent = jelas ? `${benar ? 'Benar! ' : 'Belum tepat. '}${jelas}` : benar ? 'Benar! 🎉' : `Belum tepat. Jawaban yang benar: ${kunci}`
              u.className = `mc-umpan ${benar ? 'ya' : 'tidak'}`
              u.removeAttribute('hidden')
            }
          }}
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
                <div className={i === 0 ? '' : 'my-auto'}>
                  <article className="materi-tera" dangerouslySetInnerHTML={{ __html: kartu[i].html }} />
                </div>
              </div>
              {i === 0 && (
                <div className="pointer-events-none sticky bottom-0 -mt-12 flex h-12 items-end justify-center bg-gradient-to-t from-white via-white/90 to-transparent px-5 pb-2 text-center text-sm font-semibold text-slate-500">
                  ← Geser untuk lanjut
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
                  disabled={sibukSoal}
                  className="mt-4 h-12 w-full rounded-xl bg-blue-600 text-base font-semibold text-white shadow-kartu transition hover:bg-blue-700 disabled:opacity-60"
                >
                  {sibukSoal ? 'Membuka soal…' : 'Kerjakan Paket Soal'}
                </button>
              )}
              {berikutnya && (
                <button
                  type="button"
                  onClick={berikutnya.buka}
                  className={`${keSoal ? 'mt-2' : 'mt-4'} flex min-h-12 w-full flex-col items-center justify-center rounded-xl bg-white px-3 py-2 text-gray-800 shadow-kartu ring-1 ring-slate-200 transition hover:bg-slate-50`}
                >
                  <span className="text-xs font-medium text-gray-500">Materi berikutnya</span>
                  <span className="text-base font-semibold leading-tight">{berikutnya.judul} →</span>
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
            {total <= 10 ? (
              Array.from({ length: total }, (_, k) => (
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
              ))
            ) : (
              // Materi panjang: titik terlalu banyak dan menyerempet tombol, jadi pakai bilah kemajuan.
              <div className="flex w-full flex-col items-center gap-1.5 px-1">
                <span className="text-xs font-semibold tabular-nums text-slate-500">{Math.min(i + 1, total)} / {total}</span>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${(Math.min(i + 1, total) / total) * 100}%` }} />
                </div>
              </div>
            )}
          </div>
          {keSoal ? (
            <button
              type="button"
              onClick={tautan?.keDaftar ?? keSoal}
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
                {bagianDaftar.map((e, n) => {
                  const aktif = i >= e.dari && i <= e.sampai
                  return (
                    <li key={n}>
                      <button
                        type="button"
                        onClick={() => { ke(e.dari); setDaftar(false) }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${aktif ? 'bg-blue-50 text-blue-700' : 'text-gray-800 hover:bg-slate-50'}`}
                      >
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${aktif ? 'bg-blue-600 text-white' : 'bg-slate-100 text-gray-500'}`}>{n + 1}</span>
                        {e.label}
                      </button>
                    </li>
                  )
                })}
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
