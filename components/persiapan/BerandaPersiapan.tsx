import Link from 'next/link'
import Ikon3D, { type NamaIkon3D } from '@/components/ui/Ikon3D'
import { KARTU, KARTU_TEKAN } from '@/components/ui/desain'
import type { ButirTampil, HariPekan, RingkasanRencana } from '@/lib/persiapan-tka/data'

/**
 * Beranda Persiapan TKA (disederhanakan 24 Des 2026): hitung mundur + sapaan, satu kartu tugas hari ini dengan
 * tombolnya, lalu pekan ini. Kartu dan warna mengikuti `docs/desain-siswa.md`. Komponen server murni.
 */

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
function tglPendek(iso: string): string {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${BULAN[m - 1]}`
}

const LABEL = 'text-sm font-bold text-slate-600'

export function Kartu({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`${KARTU} p-5 ${className}`}>{children}</div>
}

/** Kepala layar: hitung mundur satu baris, lalu sapaan. Bukan kartu, supaya kartu pertama yang terlihat adalah tugas hari ini. */
export function KepalaPersiapan({ r, judul, sub, ikon, tamat = false }: { r: RingkasanRencana; judul: string; sub: string; ikon: NamaIkon3D; tamat?: boolean }) {
  const persen = Math.round((tamat ? 1 : (r.bagianLewat ?? 0)) * 100)
  const teks = tamat ? 'TKA sudah lewat' : r.hariLagi === null ? null : r.hariLagi > 0 ? `${r.hariLagi} hari lagi menuju TKA` : r.hariLagi === 0 ? 'Hari ini TKA dimulai' : 'TKA sedang berlangsung'
  return (
    <div className="space-y-4">
      {teks && (
        <div>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <p className="font-extrabold text-slate-900">{teks}</p>
            {r.tanggalTka && <p className="font-semibold text-slate-600">{tglPendek(r.tanggalTka)}</p>}
          </div>
          {r.bagianLewat !== null && (
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-tosca" style={{ width: `${persen}%` }} />
            </div>
          )}
        </div>
      )}
      <div className="flex items-center gap-3">
        <Ikon3D nama={ikon} ukuran={52} />
        <div className="min-w-0">
          <h2 className="text-xl leading-tight text-slate-900">{judul}</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">{sub}</p>
        </div>
      </div>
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

export function KartuPekan({ r }: { r: RingkasanRencana }) {
  return (
    <Kartu className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-base font-extrabold text-slate-900">Pekan ini</p>
        {r.hariLatihan > 0 && <p className={LABEL}>Total {r.hariLatihan} hari latihan</p>}
      </div>
      <div className="flex justify-between">
        {r.pekan.map((h) => (
          <Lingkaran key={h.tanggal} h={h} />
        ))}
      </div>
    </Kartu>
  )
}

export function TautanDuaKartu() {
  const kelas = `flex min-h-14 flex-1 items-center justify-center px-2 text-center text-sm font-bold text-tera-tua ${KARTU_TEKAN}`
  return (
    <div>
    <div className="flex gap-3">
      <Link href="/umum/persiapan/posisi" className={kelas}>
        Posisimu sekarang
      </Link>
      <Link href="/umum/persiapan/peta" className={kelas}>
        Peta jalanmu
      </Link>
    </div>
      <Link href="/umum/persiapan/orang-tua" className={`mt-3 ${kelas}`}>
        Kemajuan untuk orang tua
      </Link>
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

/** Satu-satunya elemen berani di layar: tugas hari ini beserta tombolnya, terlihat tanpa menggulir. */
export function KartuTugas({ judul, butir, sudah = 0, tombol, href }: { judul: string; butir: ButirTampil[]; sudah?: number; tombol: string; href: string }) {
  const inti = butir.filter((b) => b.bagian !== 'pemanasan')
  const topik = [...new Set((inti.length > 0 ? inti : butir).map((b) => b.topik).filter((t): t is string => !!t))]
  const total = sudah + butir.length
  return (
    <div className="space-y-4 rounded-2xl border-b-4 border-tera-tua bg-tera p-5 text-white">
      <div>
        <p className="text-2xl font-extrabold leading-tight">{judul}</p>
        <p className="mt-1 text-base font-semibold">
          {sudah > 0 ? `Tinggal ${butir.length} soal` : `${butir.length} soal`}, sekitar {menitSesi(butir.length)} menit
        </p>
      </div>
      {sudah > 0 && (
        <div className="h-2.5 overflow-hidden rounded-full bg-black/25">
          <div className="h-full rounded-full bg-white" style={{ width: `${(sudah / total) * 100}%` }} />
        </div>
      )}
      {topik.length > 0 && (
        <ul className="space-y-1 text-base leading-snug">
          {topik.slice(0, 3).map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden>•</span>
              <span className="min-w-0 break-words">{t}</span>
            </li>
          ))}
          {topik.length > 3 && <li className="pl-4 text-sm font-semibold">dan {topik.length - 3} topik lain</li>}
        </ul>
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
