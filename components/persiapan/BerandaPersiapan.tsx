import type { ButirTampil, HariPekan, RingkasanRencana } from '@/lib/persiapan-tka/data'
import { KARTU_TKA } from './gaya'
import SimbolTopik from './SimbolTopik'

/**
 * Beranda Persiapan TKA (disederhanakan 24 Des 2026): hitung mundur + sapaan, satu kartu tugas hari ini dengan
 * tombolnya, lalu pekan ini. Kartu dan warna mengikuti `./gaya` (pengecualian SiapTKA di `docs/desain-siswa.md`). Komponen server murni.
 */

const LABEL = 'text-sm font-bold text-slate-600'

export function Kartu({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`${KARTU_TKA} p-5 ${className}`}>{children}</div>
}

/** Hitung mundur menuju TKA: ikon jam dan teks, tanpa tanggal dan tanpa garis kemajuan. Berupa pil putih, kecuali `polos` (di dalam kartu "Pekan ini"). */
export function HitungMundur({ hariLagi, tamat = false, polos = false }: { hariLagi: number | null; tamat?: boolean; polos?: boolean }) {
  const teks = tamat ? 'TKA sudah lewat' : hariLagi !== null && hariLagi < 0 ? 'TKA sedang berlangsung' : hariLagi === 0 ? 'Hari ini TKA dimulai' : null
  return (
    <p className={`flex w-fit items-center text-sm ${polos ? 'gap-1.5 whitespace-nowrap text-slate-700' : 'gap-[7px] rounded-full border-2 border-slate-200 bg-white py-1.5 pl-2 pr-3.5 text-slate-900'}`}>
      <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0" fill="none" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="9.5" stroke="#fdb913" />
        <path d="M12 7v5.3l3.3 2" stroke="#0f2344" />
      </svg>
      {teks ? <span className="font-extrabold">{teks}</span> : <span className="font-[600]"><span className="font-extrabold">{hariLagi} hari lagi</span> menuju TKA</span>}
    </p>
  )
}

/** Sapaan: teks saja, tanpa ikon. */
export function Sapaan({ judul, sub }: { judul: string; sub: string }) {
  return (
    <div>
      <h2 className="text-2xl leading-[30px] text-slate-900">{judul}</h2>
      <p className="mt-1 text-base text-slate-700">{sub}</p>
    </div>
  )
}

/** Kepala layar yang tidak punya kartu "Pekan ini": pil hitung mundur, lalu sapaan. */
export function KepalaPersiapan({ r, judul, sub, tamat = false }: { r: RingkasanRencana; judul: string; sub: string; tamat?: boolean }) {
  return (
    <div className="space-y-4">
      {(tamat || r.hariLagi !== null) && <HitungMundur hariLagi={r.hariLagi} tamat={tamat} />}
      <Sapaan judul={judul} sub={sub} />
    </div>
  )
}

function Lingkaran({ h }: { h: HariPekan }) {
  const gaya =
    h.status === 'selesai'
      ? 'bg-green-100 text-green-800'
      : h.status === 'istirahat'
        ? 'bg-violet-100 text-violet-800'
        : h.status === 'hariIni'
          ? 'bg-tera text-white'
          : h.status === 'lewat'
            ? 'bg-slate-100 text-slate-500'
            : 'border-2 border-[#b6c4d8] font-bold text-slate-500'
  return (
    <div className="flex flex-col items-center gap-[5px]">
      <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold ${gaya}`}>{h.angka}</span>
      <span className={`text-xs ${h.status === 'hariIni' ? 'font-extrabold text-tera' : 'font-bold text-slate-600'}`}>{h.nama}</span>
    </div>
  )
}

/** Di Beranda (`hitung`) kartu ini paling atas dan memuat hitung mundur TKA: di kanan judul, atau di bawahnya bila ada total. */
export function KartuPekan({ r, hitung = false }: { r: RingkasanRencana; hitung?: boolean }) {
  const mundur = hitung && r.hariLagi !== null && <HitungMundur hariLagi={r.hariLagi} polos />
  const total = r.hariLatihan > 0
  return (
    <Kartu className="space-y-3">
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-3">
          <p className="text-base font-extrabold text-slate-900">Pekan ini</p>
          {total ? <p className={LABEL}>Total {r.hariLatihan} hari latihan</p> : mundur}
        </div>
        {total && mundur}
      </div>
      <div className="flex justify-between">
        {r.pekan.map((h) => (
          <Lingkaran key={h.tanggal} h={h} />
        ))}
      </div>
    </Kartu>
  )
}

export function KartuFakta({ fakta }: { fakta: { isi: string; sebab: string } }) {
  return (
    <Kartu className="space-y-1.5">
      <p className={LABEL}>Tahukah kamu?</p>
      <p className="text-base font-bold leading-snug text-slate-900">{fakta.isi}</p>
      <p className="text-sm leading-relaxed text-slate-700">{fakta.sebab}</p>
    </Kartu>
  )
}

export function menitSesi(jumlah: number): number {
  return Math.max(5, Math.round((jumlah * 15) / 8 / 5) * 5)
}

/** Topik soal hari ini; pemanasan (mengulang topik lama) tidak disebut bila ada soal intinya. */
export function topikTugas(butir: ButirTampil[]): { id: string | null; nama: string }[] {
  const inti = butir.filter((b) => b.bagian !== 'pemanasan')
  const topik = new Map<string, string | null>()
  for (const b of inti.length > 0 ? inti : butir) if (b.topik && !topik.has(b.topik)) topik.set(b.topik, b.topikId)
  return [...topik].map(([nama, id]) => ({ id, nama }))
}

function BarisTopik({ id, nama }: { id: string | null; nama: string }) {
  return (
    <li className="flex min-h-[52px] items-center gap-3 rounded-xl bg-white/[0.14] px-2.5 py-2">
      <SimbolTopik topikId={id} />
      <span className="min-w-0 break-words text-base font-bold leading-[21px]">{nama}</span>
    </li>
  )
}

const PIL_KARTU = 'rounded-full bg-[#fdb913] px-3 py-[3px] text-sm font-extrabold text-[#0f2344]'

/** Satu-satunya elemen berani di layar: sapaan, tugas hari ini, dan tombolnya, terlihat tanpa menggulir. */
export function KartuTugas({ judul, sub, butir, sudah = 0, tombol, href }: { judul: string; sub: string; butir: ButirTampil[]; sudah?: number; tombol: string; href: string }) {
  const topik = topikTugas(butir)
  const sisa = topik.slice(3)
  const total = sudah + butir.length
  return (
    <div className="space-y-4 rounded-2xl bg-tera p-5 text-white">
      <div>
        <h2 className="text-2xl font-extrabold leading-[30px]">{judul}</h2>
        <p className="mt-1 text-base">{sub}</p>
        <p className="mt-2.5 flex flex-wrap gap-2">
          <span className={PIL_KARTU}>{sudah > 0 ? `Tinggal ${butir.length} soal` : `${butir.length} soal`}</span>
          <span className={PIL_KARTU}>{menitSesi(butir.length)} menit</span>
        </p>
      </div>
      {sudah > 0 && (
        <div className="h-2.5 overflow-hidden rounded-full bg-black/25">
          <div className="h-full rounded-full bg-white" style={{ width: `${(sudah / total) * 100}%` }} />
        </div>
      )}
      {topik.length > 0 && (
        // `details` supaya buka-tutupnya jalan tanpa JavaScript; topik sisanya muncul di atas tombolnya.
        <div className="group/topik">
          <ul className="space-y-2">
            {topik.slice(0, 3).map((t) => (
              <BarisTopik key={t.nama} {...t} />
            ))}
          </ul>
          {sisa.length > 0 && (
            <>
              <ul className="mt-2 hidden space-y-2 group-has-[details[open]]/topik:block">
                {sisa.map((t) => (
                  <BarisTopik key={t.nama} {...t} />
                ))}
              </ul>
              <details className="group/lain mt-2">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-bold [&::-webkit-details-marker]:hidden">
                  <span className="group-open/lain:hidden">dan {sisa.length} topik lain</span>
                  <span className="hidden group-open/lain:inline">Tampilkan lebih sedikit</span>
                  <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="group-open/lain:rotate-180">
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
              </details>
            </>
          )}
        </div>
      )}
      <a href={href} className="tebing flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 text-base font-extrabold text-slate-900" style={{ ['--tebing' as string]: 'rgba(15,23,42,0.28)' }}>
        {tombol}
      </a>
    </div>
  )
}

export function TombolUtama({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="tebing flex min-h-12 w-full items-center justify-center rounded-xl bg-tera px-5 py-3 text-base font-extrabold text-white">
      {children}
    </a>
  )
}
