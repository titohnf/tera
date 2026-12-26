import Link from 'next/link'
import { redirect } from 'next/navigation'
import { KARTU_TKA, TOMBOL_KEDUA, TOMBOL_UTAMA } from '@/components/persiapan/gaya'
import { ajakanRacik, KALIMAT_BERIKUTNYA, topikRacik } from '@/components/persiapan/HasilTryOut'
import PanelBawah from '@/components/persiapan/PanelBawah'
import { BarisHasil, BarPutaran, NamaTopik } from '@/components/persiapan/Putaran'
import RacikLatihan from '@/components/persiapan/RacikLatihan'
import { alamatHasil } from '@/lib/persiapan-tka/alur'
import { tanggalWibIso } from '@/lib/persiapan-tka/dasar'
import { muatPosisi, simulasiAnak, statusRencana } from '@/lib/persiapan-tka/data'
import { daftarHasil, hasilPerBidang, kalimatBenar, menujuKategori, namaDiKalimat, nasionalDari, topikNomor } from '@/lib/persiapan-tka/hasil-tryout'
import { selisihHari, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { bisaRacik, CATATAN_BAYAR_DULU, gratisMuat } from '@/lib/persiapan-tka/trial'
import { umumContext } from '@/lib/umum'

export const metadata = { title: `Laporan Try Out TKA · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

/** Batang persen; garis merah = rata-rata siswa se-Indonesia. */
function Batang({ persen, nasional, warna }: { persen: number; nasional: number | null; warna: string }) {
  return (
    <span className="relative block h-3.5 rounded-full bg-slate-200">
      <span className={`block h-full rounded-full ${warna}`} style={{ width: `${persen}%` }} />
      {nasional !== null && <span aria-hidden className="absolute -top-[3px] -ml-[1.5px] h-5 w-[3px] rounded-sm bg-[#e7000b] shadow-[0_0_0_1.5px_#fff]" style={{ left: `${nasional}%` }} />}
    </span>
  )
}

function Kepala({ judul, nilai, benar, menuju }: { judul: string; nilai: number; benar: string; menuju: string | null }) {
  return (
    <>
      <div className="-mx-5 border-b-2 border-slate-200 px-5 pb-3.5">
        <h2 className="text-sm leading-5 text-tera-tua">{judul}</h2>
        <p className="text-lg font-extrabold leading-[26px] text-slate-900">Matematika</p>
      </div>
      <p className="mt-3.5 flex items-baseline gap-2"><span className="text-6xl font-extrabold tabular-nums text-slate-900">{nilai}</span><span className="text-sm leading-5 text-slate-600">dari 100</span></p>
      <p className="mt-2 text-base leading-[26px] text-slate-900">{benar}</p>
      {menuju && <p className="mt-2"><span className="inline-block rounded-full bg-blue-50 px-2.5 py-1 text-sm font-bold leading-5 text-tera-tua">{menuju}</span></p>}
    </>
  )
}

/** Laporan satu try out (`?n=` 1, 2, 3, atau `simulasi`): nilai, persen tiap bidang, dan topiknya. Tiap topik membuka pembahasannya. */
export default async function LaporanSiapTka({ searchParams }: { searchParams: Promise<{ n?: string; lihat?: string; dari?: string }> }) {
  const q = await searchParams
  const { kode, studentId } = await umumContext()
  const asal = new URLSearchParams(Object.entries(q).filter((x): x is [string, string] => typeof x[1] === 'string'))
  const hariIni = tanggalWibIso(new Date().getTime())
  const lewat = hariIni >= TANGGAL_TKA_SD_2027

  if (q.n === 'simulasi') {
    const s = await simulasiAnak(kode)
    if (!s || s.nilai === null) redirect('/umum/persiapan')
    return (
      <section className={`${KARTU_TKA} p-5`}>
        <Kepala judul="Hasil Simulasi TKA SD" nilai={s.nilai} benar={kalimatBenar(s.soal)} menuju={null} />
        <p className="mt-3 text-base leading-6 text-slate-700">Ini nilai Simulasi. Soalnya berbeda dari Try Out 1, jadi nilainya tidak dibandingkan.</p>
        <Link href={alamatHasil(`/umum/tryout/${s.quizId}`, asal)} className={`${TOMBOL_KEDUA} mt-4`}>Lihat Pembahasan</Link>
      </section>
    )
  }

  const [p, status] = await Promise.all([muatPosisi(kode), statusRencana(kode)])
  const t = p?.tryOut.find((x) => x.n === Number(q.n ?? 1))
  if (!p || !t) redirect('/umum/persiapan')
  const namaTopik = new Map(p.topik.map((x) => [x.topikId, x.nama]))
  const nama = (id: string) => namaTopik.get(id) ?? id
  const h = daftarHasil(t.soal, p.aktif)
  // Patokan nasional diambil per indikator soal Try Out 1; soal Try Out 2 dan 3 buatan sendiri, jadi tidak punya.
  const nasional = t.n === 1 ? nasionalDari(t.soal) : null
  const racik = !status && bisaRacik(selisihHari(hariIni, TANGGAL_TKA_SD_2027))
  const berikutnya = status === 'aktif' && !lewat && h.latih.length > 0
  const bidang = hasilPerBidang(t.soal)
  return (
    <div className={`space-y-4 ${q.lihat === '1' ? '' : racik || berikutnya ? 'pb-20' : 'pb-4'}`}>
      <section className={`${KARTU_TKA} p-5`}>
        <Kepala judul={`Hasil ${namaDiKalimat(t.nama)} TKA SD`} nilai={t.nilai} benar={kalimatBenar(t.soal)} menuju={lewat ? null : menujuKategori(t.nilai)} />
        <div className="mt-4.5"><Batang persen={t.nilai} nasional={nasional} warna="bg-tera" /></div>
        {nasional !== null && <p className="mt-3 flex items-center gap-[7px] text-sm leading-5 text-slate-600"><span aria-hidden className="h-3.5 w-[3px] rounded-sm bg-[#e7000b]" />Rata-rata siswa se-Indonesia {nasional}*</p>}
        <h2 className="-mx-5 mt-4 border-t-2 border-slate-200 px-5 pb-3.5 pt-4 text-base text-slate-900">Persentase benar per bidang</h2>
        {bidang.map((b, i) =>
          b.persen === null ? null : (
            <details key={b.nama} open className="group -mx-5 border-t-2 border-slate-200 px-5 py-4">
              <summary className="block cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2.5 text-lg font-extrabold leading-[26px] text-slate-900">
                  <span className="min-w-0 flex-1">{i + 1}. {b.nama}</span>
                  <span className="tabular-nums">{b.persen}%</span>
                  <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 rotate-180 group-open:rotate-0"><path d="M5 12l5-5 5 5" /></svg>
                </span>
                <span className="mt-2.5 block"><Batang persen={b.persen} nasional={t.n === 1 ? nasionalDari(t.soal.filter((s) => b.topik.some((x) => x.topikId === topikNomor(s.nomor)))) : null} warna="bg-teal-tka" /></span>
              </summary>
              <ul className="mt-2 divide-y divide-slate-200">
                {b.topik.map((x) => (
                  <li key={x.topikId}>
                    <Link href={alamatHasil(`/umum/tryout/${t.quizId}`, asal, { n: String(t.n), topik: x.topikId })} className="-mx-2 block rounded-lg px-2 py-3.5 transition active:bg-slate-100">
                      <NamaTopik nama={nama(x.topikId)} />
                      <BarisHasil kiri={t.nama} benar={x.benar} soal={x.soal} />
                      <BarPutaran benar={x.benar} soal={x.soal} dari={x.soal} batas={false} />
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ),
        )}
        {nasional !== null && <p className="-mx-5 border-t-2 border-slate-200 px-5 pt-4 text-sm leading-5 text-slate-600">*Dari data portal TKA.</p>}
      </section>
      <Link href={alamatHasil(`/umum/tryout/${t.quizId}`, asal, { n: String(t.n) })} className={TOMBOL_KEDUA}>Lihat Semua Pembahasan</Link>
      {q.lihat !== '1' && (
        <PanelBawah>
          {racik ? (
            <div className="text-center">
              <p className="mb-3 text-lg font-extrabold leading-snug text-slate-900">{ajakanRacik(h)}</p>
              <RacikLatihan topik={topikRacik(h, nama)} catatan={!studentId && !gratisMuat(selisihHari(hariIni, TANGGAL_TKA_SD_2027)) ? CATATAN_BAYAR_DULU : null} />
            </div>
          ) : (
            <>
              {berikutnya && <p className="text-center text-lg font-extrabold leading-6 text-slate-900">{KALIMAT_BERIKUTNYA}</p>}
              <Link href="/umum/persiapan" className={TOMBOL_UTAMA}>Ke Beranda</Link>
            </>
          )}
        </PanelBawah>
      )}
    </div>
  )
}
