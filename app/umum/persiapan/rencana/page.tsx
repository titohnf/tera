import Link from 'next/link'
import { redirect } from 'next/navigation'
import LangkahTka from '@/components/persiapan/LangkahTka'
import { GambarKalender, JUDUL_LANGKAH, LayarLangkah, TautanUtama, TOMBOL_TEKS } from '@/components/persiapan/LayarPenuh'
import { muatKeadaan, muatPosisi } from '@/lib/persiapan-tka/data'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { rencanaRingkas, susunFase } from '@/lib/persiapan-tka/peta'
import { LAMA_TRIAL_HARI, tanggalPanjang } from '@/lib/persiapan-tka/trial'
import { umumContext } from '@/lib/umum'

export const metadata = { title: `Rencana latihan · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

/** Hasil racikan: langkah sampai TKA tanpa tanggal, dan kapan latihan pertamanya. Hanya selama latihannya belum dimulai. */
export default async function RencanaLatihan() {
  const { kode } = await umumContext()
  const [k, posisi] = await Promise.all([muatKeadaan(kode), muatPosisi(kode)])
  const besok = k.jenis === 'menunggu_besok'
  if ((k.jenis !== 'sesi' && k.jenis !== 'menunggu_besok') || !k.ringkasan.belumMulai || !k.ringkasan.tanggalTka) redirect('/umum/persiapan')
  const r = k.ringkasan
  const tka = k.ringkasan.tanggalTka
  const topik = (posisi?.aktif ?? []).flatMap((id) => posisi?.topik.find((t) => t.topikId === id) ?? [])
  const ringkas = rencanaRingkas(r.mulai, tka)
  return (
    <LayarLangkah
      dasar={
        <>
          <p className="text-lg font-extrabold leading-snug">{besok ? 'Latihan pertamamu mulai besok' : r.siswaBimbel ? `Latihan pertamamu ${k.butir.length} soal` : 'Beri tahu orang tuamu dulu, ya'}</p>
          <p className="mb-3.5 mt-0.5 text-base text-slate-600">
            {r.siswaBimbel ? (besok ? `${k.butir.length} soal, sekitar 15 menit.` : 'Kerjakan sekarang, atau nanti lewat Sora.') : `Gratis ${LAMA_TRIAL_HARI} hari. Setelah itu, lanjut kalau ${besok ? 'orang tuamu' : 'mereka'} setuju.`}
          </p>
          {besok ? (
            <TautanUtama href="/umum/persiapan">Ke Beranda</TautanUtama>
          ) : (
            <>
              <TautanUtama href="/umum/persiapan?mulai=1">Mulai Berlatih Sekarang</TautanUtama>
              <Link href="/umum/persiapan" className={TOMBOL_TEKS}>Nanti Saja</Link>
            </>
          )}
        </>
      }
    >
      <GambarKalender />
      <h1 className={JUDUL_LANGKAH}>Ini rencana latihanmu!</h1>
      <p className="mt-2 text-lg leading-snug text-slate-700">{ringkas && r.hariLagi !== null ? `TKA tinggal ${r.hariLagi} hari, jadi kita pilih yang paling kamu perlukan.` : 'Diracik dari hasil Try Out 1 kamu.'}</p>
      <div className="mt-5 w-full rounded-3xl border-2 border-slate-200 bg-white p-5 text-left text-slate-900">
        <h2 className="mb-3 text-base">Langkah menuju TKA, {tanggalPanjang(tka)}</h2>
        <LangkahTka
          fase={susunFase(r.mulai, tka, posisi?.tryOut2Pada)}
          awalan={besok ? 'mulai besok' : 'mulai hari ini'}
          isi={
            topik.length > 0 && (
              <>
                <p className="mt-2 text-base text-slate-700">Sekitar 15 menit sehari, mulai dari:</p>
                <ul className="list-disc pl-[18px] text-base font-bold">{topik.map((t) => <li key={t.topikId}>{t.nama}</li>)}</ul>
              </>
            )
          }
        />
      </div>
    </LayarLangkah>
  )
}
