import Link from 'next/link'
import { KARTU_TEKAN, TombolTebing } from '@/components/ui/desain'
import { umumContext } from '@/lib/umum'
import { muatPosisi } from '@/lib/persiapan-tka/data'
import { faseSekarang, kelompokkanTopik, susunFase, tambahHari, type TopikMenunggu } from '@/lib/persiapan-tka/peta'

export const metadata = { title: 'Peta jalanmu · Persiapan TKA' }
export const dynamic = 'force-dynamic'

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
const tgl = (t: string) => `${Number(t.slice(8))} ${BULAN[Number(t.slice(5, 7)) - 1]}`
const hariIniWib = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10)

type Status = 'kuat' | 'dilatih' | 'menunggu'
function Titik({ s }: { s: Status }) {
  if (s === 'kuat')
    return (
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#0060f0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-label="kuat">
        <path d="M4 10.5l4 4 8-9" />
      </svg>
    )
  return (
    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center" aria-label={s === 'dilatih' ? 'sedang dilatih' : 'menunggu'}>
      <span className="h-2.5 w-2.5 rounded-full" style={s === 'dilatih' ? { background: '#0060f0' } : { border: '2px solid #94a3b8' }} />
    </span>
  )
}

function Baris({ s, nama, sub, kanan }: { s: Status; nama: string; sub?: string; kanan?: string }) {
  return (
    <li className="flex items-start gap-2.5 border-t border-gray-200 py-2.5">
      <Titik s={s} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold leading-snug text-gray-900">{nama}</p>
        {sub && <p className="mt-0.5 text-sm text-gray-600">{sub}</p>}
      </div>
      {kanan && <span className="shrink-0 text-xs font-semibold text-gray-700">{kanan}</span>}
    </li>
  )
}

const subMenunggu = (m: TopikMenunggu) => (m.menunggu.length > 0 ? `Dibuka setelah ${m.menunggu.join(' dan ')}` : 'Menunggu giliran')

function Tes({ judul, tanggal }: { judul: string; tanggal: string }) {
  return (
    <div className="my-1 mb-4 ml-[26px] flex items-center gap-2 rounded-xl border-[1.5px] border-dashed border-gray-400 px-3 py-2 text-sm font-bold text-gray-700">
      <span className="flex-1">{judul}</span>
      <span className="text-xs font-semibold text-gray-600">{tanggal}</span>
    </div>
  )
}

function Fase({ no, tanggal, judul, isi, sekarang, terakhir, children }: { no: number; tanggal: string; judul: string; isi: string; sekarang: boolean; terakhir?: boolean; children?: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <div className="flex w-3.5 shrink-0 flex-col items-center pt-1">
        {sekarang ? <span className="h-3.5 w-3.5 rounded-full" style={{ background: '#0060f0', boxShadow: '0 0 0 4px #dbe5ef' }} /> : <span className="h-3.5 w-3.5 rounded-full border-2 border-gray-400 bg-white" />}
        {!terakhir && <div className="mt-1 w-0.5 flex-1 bg-gray-300" />}
      </div>
      <div className="min-w-0 flex-1 pb-4">
        <p className="text-sm font-bold text-gray-600">
          Langkah {no} · {tanggal}
          {sekarang && <span className="ml-2 font-bold" style={{ color: '#0060f0' }}>Kamu di sini</span>}
        </p>
        <p className="mt-0.5 text-base font-bold text-gray-900">{judul}</p>
        <p className="mt-0.5 text-sm text-gray-600">{isi}</p>
        {children && sekarang && <ul className="mt-2">{children}</ul>}
        {children && !sekarang && (
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center text-sm font-bold text-tera-tua">
              <span className="group-open:hidden">Lihat isinya</span>
              <span className="hidden group-open:inline">Tutup</span>
            </summary>
            <ul>{children}</ul>
          </details>
        )}
      </div>
    </div>
  )
}

export default async function PetaPage() {
  const { kode } = await umumContext()
  const p = await muatPosisi(kode)

  if (!p || !p.mulai || !p.tanggalTka) {
    return (
      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Peta jalanmu belum bisa ditampilkan</p>
        <p className="mt-1 text-sm text-gray-600">Peta disusun dari hasil Try Out pertama dan tanggal TKA. Salah satunya belum ada.</p>
        <Link href="/umum/persiapan" className="mt-3 inline-block text-sm font-medium text-tera-tua hover:underline">Kembali ke latihan</Link>
      </div>
    )
  }

  const fase = susunFase(p.mulai, p.tanggalTka)
  const kini = faseSekarang(fase, hariIniWib())
  const k = kelompokkanTopik(p.bidang.flatMap((b) => b.topik), p.prasyarat)
  const rentang = (n: number) => `${tgl(fase[n - 1].dari)} – ${tgl(fase[n - 1].sampai)}`
  const acuan = (t: { sekarang: number | null; awal: number | null }) => t.sekarang ?? t.awal

  return (
    <div className="space-y-4">
      <div>
        <p className="mt-0.5 text-sm text-gray-600">Dari posisimu sekarang sampai hari TKA, {tgl(p.tanggalTka)}.</p>
      </div>

      <div className="flex items-center gap-4 px-1 text-sm text-gray-600">
        <span className="flex items-center gap-1"><Titik s="kuat" />kuat</span>
        <span className="flex items-center gap-1"><Titik s="dilatih" />sedang dilatih</span>
        <span className="flex items-center gap-1"><Titik s="menunggu" />menunggu</span>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <Fase no={1} tanggal={rentang(1)} judul={fase[0].judul} isi={fase[0].isi} sekarang={kini === 1}>
          {k.dilatih.map((t) => (
            <Baris key={t.topikId} s="dilatih" nama={t.nama} sub={`Awal ${acuan(t)}%`} kanan={t.target ? `target ${t.target}%` : undefined} />
          ))}
          {k.kuat.length > 0 && <Baris s="kuat" nama={`${k.kuat.length} topik lain sudah kuat`} sub="Cukup diulang sesekali" />}
        </Fase>
        <Fase no={2} tanggal={rentang(2)} judul={fase[1].judul} isi={fase[1].isi} sekarang={kini === 2}>
          {k.fase2.map((m) => (
            <Baris key={m.topik.topikId} s="menunggu" nama={m.topik.nama} sub={subMenunggu(m)} />
          ))}
        </Fase>
        <Tes judul="Tes Perkembangan 1" tanggal={tgl(fase[1].sampai)} />
        <Fase no={3} tanggal={rentang(3)} judul={fase[2].judul} isi={fase[2].isi} sekarang={kini === 3}>
          {k.fase3.map((m) => (
            <Baris key={m.topik.topikId} s="menunggu" nama={m.topik.nama} sub={subMenunggu(m)} />
          ))}
        </Fase>
        <Tes judul="Tes Perkembangan 2" tanggal={`± ${tgl(tambahHari(p.tanggalTka, -16))}`} />
        <Fase no={4} tanggal={rentang(4)} judul={fase[3].judul} isi={fase[3].isi} sekarang={kini === 4} terakhir>
          <Baris s="menunggu" nama="Menguatkan topik yang masih lemah" sub="Tiga sampai empat hari pertama" />
          <Baris s="menunggu" nama="Mengulang yang sudah kuat" sub="Lalu ringan dan tenang" />
          <Baris s="menunggu" nama="Lembar sakti: rumus ringkas" sub="Tiga hari terakhir, tanpa soal" />
        </Fase>
      </div>

      <p className="px-1 text-sm leading-relaxed text-gray-600">
        Urutannya mengikuti hasil latihanmu. Topik disebut kuat bila sudah benar 70% atau lebih.
      </p>
      <div className="flex gap-3">
        <Link href="/umum/persiapan/posisi" className={`flex w-full items-center justify-center text-base font-bold text-slate-800 ${KARTU_TEKAN}`}>Lihat posisimu</Link>
        <TombolTebing href="/umum/persiapan">Mulai berlatih</TombolTebing>
      </div>
    </div>
  )
}
