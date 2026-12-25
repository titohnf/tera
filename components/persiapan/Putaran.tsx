import type { TopikTampil } from '@/lib/persiapan-tka/data'
import { SOAL_PUTARAN } from '@/lib/persiapan-tka/putaran'

/** Bagian kecil yang menampilkan hasil putaran dan soal. Tanpa state, dipakai di server maupun di layar sesi. */

export const ATURAN_PUTARAN = '1 putaran = 10 soal. Target lulus: 8 soal benar.'

/** Bar menyambung: hijau benar, merah belum tepat, abu-abu belum dikerjakan. Angkanya selalu ditulis di dekatnya. */
export function BarPutaran({ benar, soal, dari = SOAL_PUTARAN, batas = dari === SOAL_PUTARAN, kelas = 'mt-2.5' }: { benar: number; soal: number; dari?: number; /** Menyebut batas lulus untuk pembaca layar: hanya untuk putaran. */ batas?: boolean; kelas?: string }) {
  const isi = [[benar, 'bg-teal-tka'], [soal - benar, 'bg-[#ef6b6b]'], [dari - soal, 'bg-[#dbe3ec]']] as const
  return (
    <div role="img" aria-label={`${benar} benar, ${soal - benar} belum tepat, ${Math.max(0, dari - soal)} belum dikerjakan.${batas ? ' Batas lulus: 8 benar.' : ''}`} className={`flex h-3.5 gap-0.5 overflow-hidden rounded-full bg-white ${kelas}`}>
      {isi.map(([n, warna]) => (n > 0 ? <span key={warna} className={warna} style={{ flex: n }} /> : null))}
    </div>
  )
}

export type IsiKotak = boolean | 'sedang' | null
const sebut = (x: IsiKotak) => (x === true ? 'benar' : x === false ? 'belum tepat' : x === 'sedang' ? 'sedang dikerjakan' : null)

/** Satu kotak untuk tiap soal, menurut urutannya. */
export function KotakSoal({ isi, awalan }: { isi: IsiKotak[]; /** Kalimat pembuka untuk pembaca layar, misalnya "Soal 2 dari 8." */ awalan: string }) {
  const rinci = isi.flatMap((x, i) => (sebut(x) ? [`soal ${i + 1} ${sebut(x)}`] : [])).join(', ')
  return (
    <div role="img" aria-label={`${awalan} ${rinci}`} className="grid gap-1" style={{ gridTemplateColumns: `repeat(${isi.length}, minmax(0, 1fr))` }}>
      {isi.map((x, i) => (
        <span key={i} className={`flex h-[22px] items-center justify-center rounded-md ${x === true ? 'bg-teal-tka' : x === false ? 'border-2 border-red-700 bg-white' : x === 'sedang' ? 'border-2 border-tera bg-white' : 'bg-[#dbe3ec]'}`}>
          {typeof x === 'boolean' && (
            <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke={x ? '#fff' : '#c10007'} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={x ? 'M4 10.5l4 4 8-9' : 'M5.5 5.5l9 9M14.5 5.5l-9 9'} /></svg>
          )}
        </span>
      ))}
    </div>
  )
}

/** Baris 14px: keterangan di kiri, "4 benar dari 7 soal" di kanan. */
export function BarisHasil({ kiri, benar, soal, kelas = 'mt-1.5' }: { kiri: React.ReactNode; benar: number; soal: number; kelas?: string }) {
  return (
    <p className={`flex justify-between gap-3 text-sm leading-5 text-slate-700 ${kelas}`}>
      <span className="min-w-0">{kiri}</span>
      <span className="shrink-0"><strong className="font-extrabold">{benar} benar</strong> dari {soal} soal</span>
    </p>
  )
}

/** Mulai putaran keempat nomornya tidak ditulis: angka besar terbaca sebagai "sudah gagal berkali-kali". */
export const namaPutaran = (nomor: number) => (nomor <= 3 ? `Putaran ${nomor}` : '')

const kosong = (tanda: boolean[], dari: number): IsiKotak[] => Array.from({ length: dari }, (_, i) => tanda[i] ?? null)

/** Garis kemajuan yang sedang berjalan (atau putaran terakhir) sebuah topik. */
export function GarisTopik({ t }: { t: TopikTampil }) {
  const g = t.garis
  if (!g) return null
  const nomor = t.putaran.at(-1)?.nomor ?? 1
  return (
    <>
      <BarisHasil kiri={g.jenis === 'cek' ? 'Cek ingatan' : g.jenis === 'latihan' ? 'Latihan 5 soal' : namaPutaran(nomor)} benar={g.benar} soal={g.soal} />
      {g.jenis === 'putaran' ? <BarPutaran benar={g.benar} soal={g.soal} /> : <div className="mt-2.5"><KotakSoal isi={kosong(g.tanda, g.dari)} awalan={`${g.soal} dari ${g.dari} soal.`} /></div>}
    </>
  )
}

/** Hasil topik di akhir sesi: yang baru berakhir hari ini didahulukan daripada yang sedang berjalan. */
export function GarisHariIni({ t }: { t: TopikTampil }) {
  const h = t.hasilHariIni
  if (h?.jenis === 'ganti') return <p className="mt-1.5 flex justify-between gap-3 text-sm leading-5 text-slate-700"><span>{`${namaPutaran(h.nomor) || 'Putaran ini'} selesai`}</span><span>10 soal</span></p>
  if (h?.jenis === 'lulus' || h?.jenis === 'gagal') return <><BarisHasil kiri={namaPutaran(h.nomor)} benar={h.benar} soal={SOAL_PUTARAN} /><BarPutaran benar={h.benar} soal={SOAL_PUTARAN} /></>
  if (h && 'tanda' in h) return <><BarisHasil kiri={h.jenis === 'latihan' ? 'Latihan 5 soal' : 'Cek ingatan'} benar={h.tanda.filter(Boolean).length} soal={h.tanda.length} /><div className="mt-2.5"><KotakSoal isi={h.tanda} awalan={`${h.tanda.length} soal.`} /></div></>
  return <GarisTopik t={t} />
}

const LABEL = { lulus: ['Lulus latihan', 'bg-violet-100 text-violet-800'], kuat: ['Sudah kuat', 'bg-[#d2f3ef] text-teal-tka'] } as const
export function LabelStatus({ status }: { status: keyof typeof LABEL }) {
  const [teks, gaya] = LABEL[status]
  return <span className={`inline-block rounded-full px-3 py-0.5 text-sm font-extrabold ${gaya}`}>{teks}</span>
}

/** Nama topik dengan panah di kanan. */
export function NamaTopik({ nama, panah = true, tebal = true }: { nama: string; panah?: boolean; tebal?: boolean }) {
  return (
    <span className={`flex items-start justify-between gap-3 leading-[22px] text-slate-900 ${tebal ? 'font-extrabold' : 'font-bold'}`}>
      <span className="min-w-0">{nama}</span>
      {panah && <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#62748e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M7.5 5l5 5-5 5" /></svg>}
    </span>
  )
}
