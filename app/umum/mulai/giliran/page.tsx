import Link from 'next/link'
import { GambarTugas, JUDUL_LANGKAH, LayarLangkah, TautanBesar, TOMBOL_TEKS } from '@/components/persiapan/LayarPenuh'
import { umumContext } from '@/lib/umum'

export const metadata = { title: 'Mulai dari Try Out 1' }
export const dynamic = 'force-dynamic'

const LANGKAH = [
  ['Kerjakan Try Out 1', '30 soal, paling lama 75 menit'],
  ['Lihat hasilmu', 'Mana yang sudah kuat, mana yang belum'],
  ['Mulai latihan harian', 'Sekitar 15 menit, disusun dari hasilmu'],
]

/** Aba-aba sebelum Try Out 1: orang tua selesai mendaftar, sekarang giliran anaknya. */
export default async function GiliranAnak() {
  const { namaPendek } = await umumContext()
  return (
    <LayarLangkah
      dasar={
        <>
          <p className="mb-3.5 text-base text-slate-600">Siapkan kertas, pensil, dan tempat yang tenang.</p>
          <TautanBesar href="/umum/persiapan/mulai-tryout" luar>Kerjakan Try Out 1</TautanBesar>
          <Link href="/umum/persiapan" className={TOMBOL_TEKS}>Nanti Saja</Link>
        </>
      }
    >
      <GambarTugas />
      <h1 className={JUDUL_LANGKAH}>Halo, {namaPendek}!</h1>
      <p className="mt-2 text-lg leading-snug text-slate-700">Sebelum mulai latihan, kerjakan Try Out 1 dulu. Dari hasilnya, kami tahu materi mana yang perlu kamu latih.</p>
      <ol className="mt-6 w-full rounded-3xl border-2 border-slate-200 bg-white p-5 text-left text-slate-900">
        {LANGKAH.map(([judul, isi], i) => (
          <li key={judul} className="flex gap-3.5">
            <span className="flex flex-col items-center" aria-hidden>
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-lg font-extrabold ${i === 0 ? 'bg-tera text-white' : 'bg-slate-100 text-slate-600'}`}>{i + 1}</span>
              {i < 2 && <span className="my-1 w-[3px] flex-1 rounded bg-slate-200" />}
            </span>
            <span className={`pt-1 ${i < 2 ? 'pb-4' : ''}`}>
              <span className="block text-lg font-extrabold leading-snug">{judul}</span>
              <span className="block text-base leading-snug text-slate-600">{isi}</span>
            </span>
          </li>
        ))}
      </ol>
    </LayarLangkah>
  )
}
