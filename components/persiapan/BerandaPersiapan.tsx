import Link from 'next/link'
import type { ButirTampil, HariPekan, RingkasanRencana } from '@/lib/persiapan-tka/data'

/**
 * Beranda Persiapan TKA mengikuti desain di canvas "Persiapan TKA: alur dan layar kunci":
 * kartu Menuju TKA, kartu Perjalananmu (judul penyemangat + pekan ini), lalu kartu keadaan hari ini.
 * Komponen server murni; tombol utama berupa tautan.
 */

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
function tglPendek(iso: string): string {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${BULAN[m - 1]}`
}

const KARTU = 'rounded-[18px] bg-white p-[18px] shadow-[0_1px_3px_rgba(15,23,42,.08)] ring-1 ring-[#e6edf5]'
const LABEL = 'text-xs font-bold tracking-[.04em] text-slate-600'

export function Kartu({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`${KARTU} ${className}`}>{children}</div>
}

export function KartuMenuju({ r, tamat = false }: { r: RingkasanRencana; tamat?: boolean }) {
  const persen = Math.round((tamat ? 1 : (r.bagianLewat ?? 0)) * 100)
  const teks = tamat ? 'TKA sudah lewat' : r.hariLagi === null ? null : r.hariLagi > 0 ? `${r.hariLagi} hari lagi menuju TKA` : r.hariLagi === 0 ? 'Hari ini TKA dimulai' : 'TKA sedang berlangsung'
  return (
    <Kartu className="space-y-2.5 !py-4">
      <div className="flex items-center justify-between gap-2">
        <p className={LABEL}>MENUJU TKA</p>
        {teks && <span className="rounded-full bg-blue-100 px-[11px] py-[5px] text-xs font-extrabold text-blue-800">{teks}</span>}
      </div>
      {r.bagianLewat !== null && (
        <div>
          <div className="relative h-[18px]">
            <div className="absolute inset-x-0 top-[5px] h-2 overflow-hidden rounded-full bg-[#dbe5ef]">
              <div className="h-full rounded-full bg-blue-800" style={{ width: `${persen}%` }} />
            </div>
            <div className="absolute top-0 h-[18px] w-[18px] rounded-full border-[3px] border-blue-800 bg-white" style={{ left: `calc(${persen}% - 9px)` }} />
          </div>
          <div className="mt-0.5 flex justify-between text-[11px] font-bold text-slate-600">
            <span>{tglPendek(r.mulai)}</span>
            {r.tanggalTka && <span>TKA {tglPendek(r.tanggalTka)}</span>}
          </div>
        </div>
      )}
    </Kartu>
  )
}

function Lingkaran({ h }: { h: HariPekan }) {
  const gaya =
    h.status === 'selesai'
      ? 'bg-green-100 text-green-800'
      : h.status === 'istirahat'
        ? 'bg-violet-100 text-violet-800'
        : h.status === 'hariIni'
          ? 'bg-blue-600 text-white'
          : h.status === 'lewat'
            ? 'bg-slate-100 text-slate-400'
            : 'border-2 border-[#b6c4d8] font-bold text-slate-500'
  return (
    <div className="flex flex-col items-center gap-[5px]">
      <span className={`flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-extrabold ${gaya}`}>{h.angka}</span>
      <span className={`text-[11px] ${h.status === 'hariIni' ? 'font-extrabold text-blue-700' : 'font-bold text-slate-600'}`}>{h.nama}</span>
    </div>
  )
}

export function KartuPerjalananDesain({ r, judul, sub, pil }: { r: RingkasanRencana; judul: string; sub: string; pil?: string }) {
  const lalui = Math.max(0, r.hariKe - 1)
  return (
    <Kartu className="space-y-3">
      <p className={LABEL}>PERJALANANMU</p>
      <div>
        <p className="text-[22px] font-extrabold leading-tight text-slate-900">{judul}</p>
        <p className="mt-1 text-[13px] leading-relaxed text-slate-700">{sub}</p>
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-[9px] text-[13px] font-bold text-green-800">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12l5 5 9-10" />
        </svg>
        {pil ?? `${lalui} hari latihan sudah kamu lalui`}
      </div>
      <div className="flex justify-between pt-1">
        {r.pekan.map((h) => (
          <Lingkaran key={h.tanggal} h={h} />
        ))}
      </div>
    </Kartu>
  )
}

export function TautanDuaKartu() {
  const kelas = 'flex-1 rounded-[18px] bg-white px-2 py-3.5 text-center text-[13px] font-bold text-blue-700 shadow-[0_1px_3px_rgba(15,23,42,.08)] ring-1 ring-[#e6edf5]'
  return (
    <div className="flex gap-2.5">
      <Link href="/umum/persiapan/posisi" className={kelas}>
        Posisimu sekarang
      </Link>
      <Link href="/umum/persiapan/peta" className={kelas}>
        Peta jalanmu
      </Link>
    </div>
  )
}

const FAKTA = [
  { isi: 'Belajar sedikit tiap hari lebih awet daripada belajar lama sekali dalam sehari.', sebab: 'Itu sebabnya latihanmu hanya sekitar 15 menit.' },
  { isi: 'Soal yang pernah kamu salah akan muncul lagi beberapa hari kemudian, sampai kamu mantap.', sebab: 'Itu sebabnya ada soal ulang di latihanmu.' },
  { isi: 'Salah itu bagian dari belajar. Otak paling banyak belajar justru dari soal yang belum bisa.', sebab: 'Jadi tidak apa-apa kalau ada yang belum tepat.' },
]

export function KartuFakta({ hariKe, tenang = false }: { hariKe: number; tenang?: boolean }) {
  const f = tenang ? { isi: 'Tidur cukup dan sarapan sebelum ujian membuat kamu lebih fokus daripada belajar sampai larut.', sebab: 'Percaya pada dirimu. Semangat!' } : FAKTA[hariKe % FAKTA.length]
  return (
    <Kartu className="space-y-1.5 !py-4">
      <p className={LABEL}>TAHUKAH KAMU?</p>
      <p className="text-[15px] font-bold leading-snug text-slate-900">{f.isi}</p>
      <p className="text-[13px] leading-relaxed text-slate-700">{f.sebab}</p>
    </Kartu>
  )
}

function ChipFormat({ butir }: { butir: ButirTampil[] }) {
  const ada = new Set<string>()
  for (const b of butir) {
    if (b.tipe === 'mcq_single') ada.add('Pilihan ganda')
    else if (b.tipe === 'mcq_multi') ada.add('Pilih lebih dari satu')
    else ada.add('Benar atau salah')
  }
  return (
    <div className="flex flex-wrap gap-1.5 border-t border-slate-200 pt-2.5">
      {[...ada].map((x) => (
        <span key={x} className="rounded-full bg-slate-100 px-[11px] py-[5px] text-xs font-bold text-slate-800">
          {x}
        </span>
      ))}
    </div>
  )
}

function Daftar({ judul, butir }: { judul: string; butir: ButirTampil[] }) {
  if (butir.length === 0) return null
  const per = new Map<string, number>()
  for (const b of butir) per.set(b.topik ?? 'Latihan', (per.get(b.topik ?? 'Latihan') ?? 0) + 1)
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className={LABEL}>{judul}</span>
        <span className="text-xs font-bold text-slate-600">Soal</span>
      </div>
      <ul className="space-y-1.5">
        {[...per.entries()].map(([nama, n]) => (
          <li key={nama} className="flex items-baseline gap-2 text-sm font-semibold leading-snug">
            <span className="font-extrabold text-slate-400">•</span>
            <span className="flex-1">{nama}</span>
            <span className="shrink-0 font-extrabold text-slate-900">{n}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function menitSesi(jumlah: number): number {
  return Math.max(5, Math.round((jumlah * 15) / 8 / 5) * 5)
}

export function KartuLatihanHariIni({ butir, judul = 'Latihan hari ini' }: { butir: ButirTampil[]; judul?: string }) {
  const pemanasan = butir.filter((b) => b.bagian === 'pemanasan')
  const inti = butir.filter((b) => b.bagian === 'inti' || b.bagian === 'tantangan')
  const ulang = butir.filter((b) => b.bagian === 'ulang')
  return (
    <Kartu className="space-y-3 !py-4">
      <div className="flex items-start justify-between gap-2.5">
        <p className="text-base font-extrabold leading-snug">{judul}</p>
        <p className="pt-0.5 text-right text-[13px] font-semibold text-slate-600">Sekitar {menitSesi(butir.length)} menit</p>
      </div>
      <Daftar judul="PEMANASAN" butir={pemanasan} />
      {inti.length > 0 && (
        <div className={pemanasan.length ? 'border-t border-slate-200 pt-2.5' : ''}>
          <Daftar judul="INTI: TARGETMU" butir={inti} />
        </div>
      )}
      {ulang.length > 0 && (
        <div className="border-t border-slate-200 pt-2.5">
          <Daftar judul="MENGULANG" butir={ulang} />
        </div>
      )}
      <ChipFormat butir={butir} />
    </Kartu>
  )
}

/** Bilah tombol utama yang menempel di atas bilah bawah (tinggi 4rem). */
export function BilahTombol({ children }: { children: React.ReactNode }) {
  return <div className="sticky bottom-16 z-10 -mx-4 border-t border-slate-200 bg-white px-4 pb-3 pt-2.5 sm:-mx-6 sm:px-6">{children}</div>
}

export function TombolUtama({ href, children, kecil = false }: { href: string; children: React.ReactNode; kecil?: boolean }) {
  return (
    <a href={href} className={`block w-full rounded-[14px] bg-blue-600 text-center font-bold text-white ${kecil ? 'py-3 text-sm' : 'py-3.5 text-[15px]'}`}>
      {children}
    </a>
  )
}
