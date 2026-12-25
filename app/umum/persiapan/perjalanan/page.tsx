import Link from 'next/link'
import { Kartu } from '@/components/persiapan/BerandaPersiapan'
import { BarisTautan } from '@/components/persiapan/BerandaAwal'
import { KARTU_TKA } from '@/components/persiapan/gaya'
import GrafikNilai from '@/components/persiapan/GrafikNilai'
import KartuProgres from '@/components/persiapan/KartuProgres'
import LangkahTka from '@/components/persiapan/LangkahTka'
import { umumContext } from '@/lib/umum'
import { tanggalWibIso } from '@/lib/persiapan-tka/dasar'
import { muatPosisi } from '@/lib/persiapan-tka/data'
import { hasilPerBidang, hasilPerTopik, menujuKategori } from '@/lib/persiapan-tka/hasil-tryout'
import { faseSekarang, susunFase, tambahHari } from '@/lib/persiapan-tka/peta'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { tanggalPendek } from '@/lib/persiapan-tka/tanggal'

export const metadata = { title: `Detail Progres · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

/** Batang persen dengan garis penanda patokan awal. */
function Batang({ persen, awal }: { persen: number; awal: number | null }) {
  return (
    <div className="relative h-2.5 rounded-full bg-slate-200">
      <div className="h-full rounded-full bg-tera" style={{ width: `${persen}%` }} />
      {awal !== null && <span className="absolute -top-1 h-[18px] w-0.5 bg-slate-900" style={{ left: `${awal}%` }} />}
    </div>
  )
}

/** "Detail Progres": hari latihan, nilai try out, semua topik, lalu langkah sampai TKA. */
export default async function DetailProgres() {
  const { kode } = await umumContext()
  const p = await muatPosisi(kode)
  const akhir = p?.tryOut.at(-1)
  if (!p || !akhir) {
    return (
      <Kartu className="space-y-2">
        <p className="text-base font-extrabold text-slate-900">Progresmu dimulai dari Try Out 1</p>
        <p className="text-base leading-relaxed text-slate-700">Selesaikan Try Out 1 dulu, lalu kembali ke sini.</p>
        <Link href="/umum/persiapan" className="flex min-h-11 items-center text-base font-bold text-tera-tua underline underline-offset-4">Kembali Ke Beranda</Link>
      </Kartu>
    )
  }

  const hariIni = tanggalWibIso(new Date().getTime())
  const lewat = p.tanggalTka !== null && hariIni >= p.tanggalTka
  const fase = p.mulai && p.tanggalTka ? susunFase(p.mulai, p.tanggalTka, p.tryOut2Pada) : null
  const kini = fase ? faseSekarang(fase, hariIni) : 0
  const ringkas = !!fase && !fase.some((f) => f.tes === 1)
  const kerjakan = (n: number) => p.tryOut.find((t) => t.n === n)
  const namaTo = (n: number) => (n === 3 && ringkas ? 'Try out terakhir' : `Try Out ${n}`)
  const titik = [1, 2, 3]
    .filter((n) => kerjakan(n) || (!lewat && !(ringkas && n === 2)))
    .map((n) => ({ nama: namaTo(n), nilai: kerjakan(n)?.nilai ?? null, href: `/umum/persiapan/hasil?n=${n}&lihat=1&dari=progres` }))
  const awalBidang = new Map(hasilPerBidang(p.tryOut[0].soal).map((b) => [b.nama, b.persen]))
  const labelTes = (tes: 1 | 2) => {
    const t = kerjakan(tes + 1)
    return t ? `${namaTo(tes + 1)}, ${tanggalPendek(t.tanggal)}` : `${namaTo(tes + 1)}, sekitar ${tanggalPendek(tes === 1 ? (p.tryOut2Pada ?? hariIni) : tambahHari(p.tanggalTka as string, -16))}`
  }

  return (
    <div className="space-y-4">
      {!p.belumMulai && (
        <p className={`${KARTU_TKA} flex items-center justify-between gap-3 px-5 py-4 text-base font-extrabold leading-6 text-slate-900`}>
          <span>Total hari latihan</span>
          <span className="shrink-0">{p.hariLatihan} hari</span>
        </p>
      )}
      <GrafikNilai titik={titik} catatan={[menujuKategori(akhir.nilai), ...(p.belumMulai && !lewat ? ['Progres harianmu mulai terlihat di sini setelah latihan pertama.'] : [])]} />
      <KartuProgres topik={p.topik} urutan={p.urutanTopik} belumMulai={p.belumMulai} lengkap lewat={lewat} tryOut={{ nama: namaTo(akhir.n), hasil: Object.fromEntries(hasilPerTopik(akhir.soal)) }} />

      {fase && p.tanggalTka && (
        <Kartu>
          <h2 className="text-base text-slate-900">Langkah menuju TKA, {tanggalPendek(p.tanggalTka)}</h2>
          {p.belumMulai ? (
            <div className="mt-3"><LangkahTka fase={fase} awalan="mulai dari sini" isi={<p className="mt-1 text-sm leading-relaxed text-slate-700">{fase[0].isi}</p>} /></div>
          ) : (
            <ol className="mt-3">
              {fase.map((f) => {
                const sekarang = !lewat && f.no === kini
                const sudah = lewat || f.no < kini
                return (
                  <li key={f.no} className="flex gap-3">
                    <div className="flex w-6 shrink-0 flex-col items-center">
                      <span className={`flex h-6 w-6 items-center justify-center rounded-full text-sm font-extrabold ${sekarang ? 'bg-tera text-white' : sudah ? 'bg-teal-tka text-white' : 'border-2 border-slate-300 text-slate-600'}`}>{sudah ? '✓' : f.no}</span>
                      {f.no < fase.length && <span className={`w-0.5 flex-1 ${sudah ? 'bg-teal-tka' : 'bg-slate-300'}`} />}
                    </div>
                    <div className={`min-w-0 flex-1 ${f.no < fase.length ? 'pb-5' : ''}`}>
                      <p className="text-base font-extrabold leading-6 text-slate-900">{f.judul}{sekarang && <span className="text-tera-tua"> · kamu di sini</span>}</p>
                      <p className="text-sm text-slate-600">{tanggalPendek(f.dari)} – {tanggalPendek(f.sampai)}</p>
                      {sekarang && <p className="mt-1 text-sm leading-relaxed text-slate-700">{f.isi}</p>}
                      {f.tes && (kerjakan(f.tes + 1) || !lewat) && <p className="mt-2 inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-700">{labelTes(f.tes)}</p>}
                    </div>
                  </li>
                )
              })}
            </ol>
          )}
        </Kartu>
      )}

      <Kartu className="py-3!">
        <details className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-base font-extrabold text-slate-900 [&::-webkit-details-marker]:hidden">
            Nilai try out per bidang
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#62748e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 group-open:rotate-90"><path d="M7.5 5l5 5-5 5" /></svg>
          </summary>
          <div className="space-y-4 border-t border-slate-200 pb-2 pt-3">
            {hasilPerBidang(akhir.soal).map((b) =>
              b.persen === null ? null : (
                <div key={b.nama}>
                  <div className="mb-1.5 flex justify-between gap-3 text-base text-slate-900"><span className="font-bold">{b.nama}</span><span className="font-extrabold tabular-nums">{b.persen}%</span></div>
                  <Batang persen={b.persen} awal={akhir.n > 1 ? (awalBidang.get(b.nama) ?? null) : null} />
                </div>
              ),
            )}
            <p className="text-sm leading-[22px] text-slate-600">{akhir.n > 1 && 'Garis hitam: hasil Try Out 1. '}Persen soal yang benar di try out terakhirmu. Tiap bidang hanya beberapa soal, jadi ini gambaran kasar.</p>
          </div>
        </details>
      </Kartu>

      {p.simulasi && <BarisTautan href="/umum/persiapan/laporan?n=simulasi&lihat=1&dari=progres" judul="Hasil Simulasi" isi={p.simulasi.nilai === null ? 'Lihat nilai dan pembahasannya' : `Nilaimu ${p.simulasi.nilai} dari 100`} />}
    </div>
  )
}
