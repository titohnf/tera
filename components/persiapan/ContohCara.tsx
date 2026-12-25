import RumusTeks from '@/components/belajar/RumusTeks'
import { contohCara, type ContohCara as Isi, type DiagramBatang } from '@/lib/persiapan-tka/contoh-cara'
import { kartuIngat } from '@/lib/persiapan-tka/ingat-dulu'
import { KARTU_TKA } from './gaya'
import { IsiIngat } from './KartuIngat'

function Diagram({ d }: { d: DiagramBatang }) {
  const y = (n: number) => 146 - (n / d.maks) * 130
  const kolom = 246 / d.batang.length
  const lebar = Math.min(42, kolom * 0.6)
  return (
    <svg viewBox="0 0 280 176" role="img" aria-label={d.alt} className="mb-3 block h-auto w-full">
      {Array.from({ length: d.maks / d.jarak + 1 }, (_, i) => i * d.jarak).map((n) => (
        <g key={n}>
          <line x1="30" x2="276" y1={y(n)} y2={y(n)} stroke={n === 0 ? '#62748e' : '#c3d4ee'} strokeWidth="1.5" />
          <text x="22" y={y(n) + 4} textAnchor="end" fontSize="12" fontWeight="700" fill="#314158">{n}</text>
        </g>
      ))}
      {d.batang.map((b, i) => {
        const tengah = 30 + kolom * (i + 0.5)
        return (
          <g key={b.nama}>
            <rect x={tengah - lebar / 2} y={y(b.nilai)} width={lebar} height={146 - y(b.nilai)} rx="3" fill="#0060f0" />
            <text x={tengah} y="165" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172b">{b.nama}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** Soal contoh, langkah bernomor, lalu simpulannya. */
export function IsiContoh({ c }: { c: Isi }) {
  return (
    <>
      <div className="mt-4 rounded-xl bg-blue-50 px-4 py-3.5 text-base leading-[26px] text-slate-900">
        {c.diagram && <Diagram d={c.diagram} />}
        {c.soal}
      </div>
      <ol>
        {c.langkah.map((l, i) => (
          <li key={l.judul} className="mt-4 flex gap-3">
            <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-extrabold text-tera-tua">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="font-extrabold leading-7 text-slate-900">{l.judul}</p>
              <p className="text-base leading-6 text-slate-700">{l.isi}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 flex items-center gap-2.5 rounded-xl bg-[#d2f3ef] px-4 py-3 text-base font-extrabold text-teal-tka">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden><path d="M4 10.5l4 4 8-9" /></svg>
        {c.simpulan}
      </p>
    </>
  )
}

export const adaContoh = (topikId: string, ke: number) => contohCara(topikId, ke) !== null || kartuIngat(topikId) !== null

/** Isi bantuan sebuah topik: contoh bernomor, atau ringkasannya bila contohnya belum ditulis. */
export function IsiBantuan({ topikId, ke }: { topikId: string; ke: number }) {
  const c = contohCara(topikId, ke)
  return c ? <IsiContoh c={c} /> : <div className="mt-4"><IsiIngat topikId={topikId} /></div>
}

/** Layar sebelum soal pertama sebuah topik. */
export default function LayarContoh({ topikId, nama, ke }: { topikId: string; nama: string; ke: number }) {
  const contoh = contohCara(topikId, ke) !== null
  const inti = kartuIngat(topikId)?.inti
  return (
    <div className={`${KARTU_TKA} p-5`}>
      <p className="text-sm font-extrabold text-tera-tua">{contoh ? 'Lihat contohnya dulu' : 'Baca dulu sebelum mulai'}</p>
      <h2 className="mt-1 text-xl leading-7 text-slate-900">{nama}</h2>
      <p className="mt-1 text-base leading-6 text-slate-700">{contoh || !inti ? 'Baca pelan-pelan, lalu giliranmu.' : <RumusTeks text={inti} />}</p>
      <IsiBantuan topikId={topikId} ke={ke} />
    </div>
  )
}
