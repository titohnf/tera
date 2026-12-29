import Link from 'next/link'
import { LAMA_TRIAL_HARI, tambahHari } from '@/lib/persiapan-tka/trial'
import type { ButirTampil, TryOutBerjalan } from '@/lib/persiapan-tka/data'
import { HitungMundur, Kartu, menitSesi, Sapaan, topikTugas } from './BerandaPersiapan'
import { KARTU_TKA_TEKAN } from './gaya'
import { GambarKalender } from './LayarPenuh'
import PanahKartu from './PanahKartu'

/** Beranda sebelum latihan harian berjalan: belum try out, hasil belum dibuka, atau menunggu latihan besok. */

export function KepalaAwal({ hariLagi, judul, sub }: { hariLagi: number; judul: string; sub: string }) {
  return (
    <div className="space-y-4">
      <HitungMundur hariLagi={hariLagi} />
      <Sapaan judul={judul} sub={sub} />
    </div>
  )
}

/** Kartu biru untuk try out yang waktunya dikerjakan sekarang. */
export function KartuTryOut({ n = 1, nama = `Try Out ${n}`, isi = 'Hanya sekali. Dari hasilnya, kami tahu topik mana yang perlu kamu latih.', berjalan = null }: { n?: number; nama?: string; isi?: string; berjalan?: TryOutBerjalan | null }) {
  const tombol = nama.replace(/(^|\s)\p{Ll}/gu, (x) => x.toUpperCase())
  return (
    <div className="rounded-2xl bg-tera p-5 text-white">
      <p className="text-2xl font-extrabold leading-tight">{nama}</p>
      <p className="mt-1 text-base font-bold">{berjalan ? `Sudah ${berjalan.dijawab} dari ${berjalan.jumlahSoal} soal, sisa ${berjalan.sisaMenit} menit` : '30 soal, paling lama 75 menit'}</p>
      <p className="mb-4 mt-3 text-base leading-relaxed text-[#e4eeff]">{berjalan ? 'Waktunya tetap berjalan walaupun halamannya ditutup.' : isi}</p>
      <a href={`/umum/persiapan/mulai-tryout?n=${n}`} className="tebing flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 text-base font-extrabold text-slate-900" style={{ ['--tebing' as string]: 'rgba(15,23,42,0.28)' }}>
        {berjalan ? 'Lanjutkan' : 'Kerjakan'} {tombol}
      </a>
    </div>
  )
}

export function KartuSetelahItu({ latihan }: { latihan: string | null }) {
  const langkah = [['Lihat hasilmu', 'Mana yang sudah benar, mana yang perlu dilatih'], ...(latihan ? [['Mulai latihan harian', latihan]] : [])]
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
  const topik = topikTugas(butir, true)
  return (
    <Kartu className="text-slate-900">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-block rounded-full bg-tera px-3 py-1 text-sm font-extrabold text-white">Besok</span>
          <p className="mt-2.5 text-2xl font-extrabold leading-tight">Latihan pertamamu</p>
          <p className="mt-1 text-base font-bold">{butir.length} soal, sekitar {menitSesi(butir.length)} menit</p>
        </div>
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-200"><GambarKalender ukuran={46} /></span>
      </div>
      <ul className="list-disc pl-[18px] text-base leading-relaxed">{topik.slice(0, 3).map((t) => <li key={t.nama}>{t.nama}</li>)}</ul>
      {topik.length > 3 && <p className="ml-[18px] mt-0.5 text-sm font-bold text-slate-700">dan {topik.length - 3} topik lain</p>}
    </Kartu>
  )
}

export function BarisTautan({ href, judul, isi }: { href: string; judul: string; isi: string }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-4 py-3.5 ${KARTU_TKA_TEKAN}`}>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-extrabold text-slate-900">{judul}</span>
        <span className="block text-sm text-slate-600">{isi}</span>
      </span>
      <PanahKartu />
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
