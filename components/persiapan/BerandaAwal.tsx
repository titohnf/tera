import Link from 'next/link'
import Ikon3D, { type NamaIkon3D } from '@/components/ui/Ikon3D'
import { KARTU_TEKAN } from '@/components/ui/desain'
import { LAMA_TRIAL_HARI, tambahHari } from '@/lib/persiapan-tka/trial'
import { TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import type { ButirTampil, TryOutBerjalan } from '@/lib/persiapan-tka/data'
import { HitungMundur, Kartu, menitSesi, topikTugas } from './BerandaPersiapan'

/** Beranda sebelum latihan harian berjalan: belum try out, hasil belum dibuka, atau menunggu latihan besok. */

export function KepalaAwal({ hariLagi, judul, sub, ikon = 'memo-bk' }: { hariLagi: number; judul: string; sub: string; ikon?: NamaIkon3D }) {
  return (
    <div className="space-y-4">
      <HitungMundur hariLagi={hariLagi} tanggalTka={TANGGAL_TKA_SD_2027} persen={0} />
      <Sapaan judul={judul} sub={sub} ikon={ikon} />
    </div>
  )
}

export function Sapaan({ judul, sub, ikon }: { judul: string; sub: string; ikon: NamaIkon3D }) {
  return (
    <div className="flex items-center gap-3">
      <Ikon3D nama={ikon} ukuran={52} />
      <div className="min-w-0">
        <h2 className="text-xl leading-tight text-slate-900">{judul}</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{sub}</p>
      </div>
    </div>
  )
}

export function KartuTryOut1({ berjalan = null }: { berjalan?: TryOutBerjalan | null }) {
  return (
    <div className="rounded-2xl border-b-4 border-tera-tua bg-tera p-5 text-white">
      <p className="text-2xl font-extrabold leading-tight">Try Out 1</p>
      <p className="mt-1 text-base font-bold">{berjalan ? `Sudah ${berjalan.dijawab} dari ${berjalan.jumlahSoal} soal, sisa ${berjalan.sisaMenit} menit` : '30 soal, paling lama 75 menit'}</p>
      <p className="mb-4 mt-3 text-base leading-relaxed">{berjalan ? 'Waktunya tetap berjalan walaupun halamannya ditutup.' : 'Dari hasilnya, kami tahu topik mana yang perlu kamu latih.'}</p>
      <a href="/umum/persiapan/mulai-tryout" className="tebing flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 text-base font-extrabold text-slate-900" style={{ ['--tebing' as string]: 'rgba(15,23,42,0.28)' }}>
        {berjalan ? 'Lanjutkan Try Out 1' : 'Kerjakan Try Out 1'}
      </a>
    </div>
  )
}

export function KartuSetelahItu({ latihan }: { latihan: string | null }) {
  const langkah = [['Lihat hasilmu', 'Mana yang sudah kuat, mana yang belum'], ...(latihan ? [['Mulai latihan harian', latihan]] : [])]
  return (
    <Kartu>
      <p className="mb-3 text-base font-extrabold text-slate-900">Setelah itu</p>
      <ol start={2} className="divide-y divide-slate-200">
        {langkah.map(([judul, isi], i) => (
          <li key={judul} className="flex gap-3 py-3 first:pt-0 last:pb-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 text-sm font-extrabold text-slate-600" aria-hidden>{i + 2}</span>
            <span>
              <span className="block text-base font-extrabold leading-7 text-slate-900">{judul}</span>
              <span className="block text-sm text-slate-600">{isi}</span>
            </span>
          </li>
        ))}
      </ol>
    </Kartu>
  )
}

export function KartuBesok({ butir }: { butir: ButirTampil[] }) {
  const topik = topikTugas(butir)
  return (
    <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-5 text-slate-900">
      <span className="inline-block rounded-full bg-tera px-3 py-1 text-sm font-extrabold text-white">Besok</span>
      <p className="mt-2.5 text-2xl font-extrabold leading-tight">Latihan pertamamu</p>
      <p className="mb-3 mt-1 text-base font-bold">{butir.length} soal, sekitar {menitSesi(butir.length)} menit</p>
      <ul className="list-disc pl-[18px] text-base leading-relaxed">{topik.slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul>
      {topik.length > 3 && <p className="ml-[18px] mt-0.5 text-sm font-bold text-slate-700">dan {topik.length - 3} topik lain</p>}
    </div>
  )
}

export function BarisTautan({ href, judul, isi }: { href: string; judul: string; isi: string }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-4 py-3.5 ${KARTU_TEKAN}`}>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-extrabold text-slate-900">{judul}</span>
        <span className="block text-sm text-slate-600">{isi}</span>
      </span>
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 text-slate-500" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 5 7 7-7 7" /></svg>
    </Link>
  )
}

const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

/** Tujuh hari sejak latihan pertamanya, supaya anak melihat ke depan, bukan hari-hari yang sudah lewat. */
export function KartuPekanPertama({ mulai }: { mulai: string }) {
  return (
    <Kartu className="space-y-3">
      <p className="text-base font-extrabold text-slate-900">Pekan pertamamu</p>
      <div className="flex justify-between">
        {Array.from({ length: 7 }, (_, i) => {
          const t = tambahHari(mulai, i)
          return (
            <div key={t} className="flex flex-col items-center gap-[5px]">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-extrabold ${i === 0 ? 'border-tera bg-blue-50 text-tera-tua' : 'border-[#b6c4d8] text-slate-500'}`}>{Number(t.slice(8))}</span>
              <span className={`text-xs ${i === 0 ? 'font-extrabold text-tera-tua' : 'font-bold text-slate-600'}`}>{i === 0 ? 'Besok' : HARI[new Date(`${t}T00:00:00Z`).getUTCDay()]}</span>
            </div>
          )
        })}
      </div>
    </Kartu>
  )
}

export function BarisGratisMenunggu() {
  return <p className="text-center text-sm font-semibold text-slate-600">{LAMA_TRIAL_HARI} hari gratismu mulai dihitung dari latihan pertama</p>
}
