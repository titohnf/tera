import type { ButirTampil, HariPekan, RingkasanRencana } from '@/lib/persiapan-tka/tipe'
import { tanggalLengkap } from '@/lib/persiapan-tka/tanggal'
import { KARTU_TKA } from './gaya'
import SimbolTopik from './SimbolTopik'

/**
 * Beranda Persiapan TKA (disederhanakan 24 Des 2026): hitung mundur + sapaan, satu kartu tugas hari ini dengan
 * tombolnya, lalu progres topik. Kartu dan warna mengikuti `./gaya` (pengecualian SiapTKA di `docs/desain-siswa.md`). Komponen server murni.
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

const GAYA_HARI: Record<HariPekan['status'], string> = {
  selesai: 'bg-[#d2f3ef] text-teal-tka',
  istirahat: 'bg-violet-100 text-violet-800',
  hariIni: 'bg-tera text-white',
  lewat: 'bg-slate-100 text-slate-600',
  depan: 'border-2 border-[#b6c4d8] text-slate-500',
}
const SEBUT_HARI: Record<HariPekan['status'], string> = { selesai: ', latihan selesai', istirahat: ', istirahat', hariIni: '', lewat: ', terlewat', depan: '' }

function Lingkaran({ h, dipilih }: { h: HariPekan; dipilih: boolean }) {
  return (
    <>
      <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold ${GAYA_HARI[h.status]} ${dipilih ? 'shadow-[0_0_0_2px_#fff,0_0_0_4px_#0f2344]' : ''}`}>{h.angka}</span>
      <span className={`text-xs font-extrabold leading-4 ${h.ini ? 'text-tera' : 'text-slate-600'}`}>{h.nama}</span>
    </>
  )
}

/** Senin sampai Minggu pekan ini. Di Beranda (`hitung`) judulnya hitung mundur TKA, dan tanggalnya bisa ditekan (`onPilih`). */
export function KartuPekan({ r, hitung = false, dipilih = null, onPilih }: { r: RingkasanRencana; hitung?: boolean; dipilih?: string | null; onPilih?: (tanggal: string) => void }) {
  const kelas = 'flex min-w-0 flex-1 flex-col items-center gap-[7px] py-1'
  return (
    <div className={`${KARTU_TKA} space-y-2.5 px-3.5 py-4`}>
      <div className="px-1.5">{hitung && r.hariLagi !== null ? <HitungMundur hariLagi={r.hariLagi} polos /> : (
        <p className="flex items-baseline justify-between gap-3 text-slate-900"><span className="text-base font-extrabold">Pekan ini</span><span className="text-sm font-extrabold text-slate-600">Total {r.hariLatihan} hari latihan</span></p>
      )}</div>
      <div className="flex justify-between" role={onPilih ? 'group' : undefined} aria-label={onPilih ? 'Pilih tanggal' : undefined}>
        {r.pekan.map((h) => {
          const aktif = h.tanggal === dipilih
          return onPilih ? (
            <button key={h.tanggal} type="button" aria-pressed={h.ini ? dipilih === null : aktif} aria-label={`${tanggalLengkap(h.tanggal)}${h.ini ? ', hari ini' : ''}${SEBUT_HARI[h.status]}`} onClick={() => onPilih(h.tanggal)} className={kelas}><Lingkaran h={h} dipilih={aktif} /></button>
          ) : (
            <div key={h.tanggal} className={kelas}><Lingkaran h={h} dipilih={false} /></div>
          )
        })}
      </div>
    </div>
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

/**
 * Topik soal hari ini; pemanasan (mengulang topik lama) tidak disebut bila ada soal intinya. Di latihan pertama belum ada
 * topik lama: pemanasannya justru topik yang dijanjikan di layar rencana, jadi ikut disebut.
 */
export function topikTugas(butir: ButirTampil[], pertama = false): { id: string | null; nama: string }[] {
  const inti = pertama ? [] : butir.filter((b) => b.bagian !== 'pemanasan')
  const topik = new Map<string, string | null>()
  for (const b of inti.length > 0 ? inti : butir) if (b.topik && !topik.has(b.topik)) topik.set(b.topik, b.topikId)
  return [...topik].map(([nama, id]) => ({ id, nama }))
}

function BarisTopik({ id, nama }: { id: string | null; nama: string }) {
  return (
    <li className="flex min-h-[52px] items-center gap-3 rounded-xl bg-white/[0.09] px-2.5 py-2">
      <SimbolTopik topikId={id} />
      <span className="min-w-0 break-words text-base font-bold leading-[21px]">{nama}</span>
    </li>
  )
}

const PIL_KARTU = 'rounded-full bg-[#fdb913] px-3 py-[3px] text-sm font-extrabold text-[#0f2344]'

/** Satu-satunya elemen berani di layar: sapaan, tugas hari ini, dan tombolnya, terlihat tanpa menggulir. */
export function KartuTugas({ judul, sub, butir, sudah = 0, pertama, tombol, href }: { judul: string; sub: string; butir: ButirTampil[]; sudah?: number; pertama?: boolean; tombol: string; href: string }) {
  const topik = topikTugas(butir, pertama)
  const sisa = topik.slice(3)
  const total = sudah + butir.length
  return (
    <div className="space-y-4 rounded-2xl bg-tera p-5 text-white">
      <div>
        <h2 className="text-2xl font-extrabold leading-[30px]">{judul}</h2>
        <p className="mt-1.5 text-base leading-6 text-[#e4eeff]">{sub}</p>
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
