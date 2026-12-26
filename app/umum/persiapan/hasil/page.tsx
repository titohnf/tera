import Link from 'next/link'
import { redirect } from 'next/navigation'
import { TOMBOL_UTAMA } from '@/components/persiapan/gaya'
import { ajakanRacik, KALIMAT_BERIKUTNYA, KartuHasil, KartuLulusDiTryOut, KepalaHasil, topikRacik } from '@/components/persiapan/HasilTryOut'
import RacikLatihan from '@/components/persiapan/RacikLatihan'
import { alamatHasil } from '@/lib/persiapan-tka/alur'
import { tanggalWibIso } from '@/lib/persiapan-tka/dasar'
import { muatPosisi, statusRencana } from '@/lib/persiapan-tka/data'
import { arahNilai, daftarHasil, masihBerlaku } from '@/lib/persiapan-tka/hasil-tryout'
import { selisihHari, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { bisaRacik, CATATAN_BAYAR_DULU, gratisMuat } from '@/lib/persiapan-tka/trial'
import { umumContext } from '@/lib/umum'

export const metadata = { title: `Hasil Try Out · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

/**
 * Hasil satu try out (`?n=` 1, 2, atau 3). Sesudah mengirim jawaban: layar penuh dengan satu langkah berikutnya. Dengan
 * `lihat=1`: hasil lama yang dibuka lagi, layar biasa tanpa tombol di dasar.
 */
export default async function HasilTryOut({ searchParams }: { searchParams: Promise<{ n?: string; lihat?: string; dari?: string }> }) {
  const q = await searchParams
  const { kode, namaPendek, studentId } = await umumContext()
  const [p, status] = await Promise.all([muatPosisi(kode), statusRencana(kode)])
  const t = p?.tryOut.find((x) => x.n === Number(q.n ?? 1))
  if (!p || !t) redirect('/umum/persiapan')
  const hariIni = tanggalWibIso(new Date().getTime())
  const namaTopik = new Map(p.topik.map((x) => [x.topikId, x.nama]))
  const nama = (id: string) => namaTopik.get(id) ?? id
  const h = daftarHasil(t.soal, p.aktif)
  const lewat = hariIni >= (p.tanggalTka ?? TANGGAL_TKA_SD_2027)
  const lihat = q.lihat === '1'
  const kartu = (
    <div className="space-y-4">
      <KartuHasil t={t} semua={p.tryOut} h={h} nama={nama} href={alamatHasil('/umum/persiapan/laporan', new URLSearchParams({ n: String(t.n), ...(lihat ? { lihat: '1' } : {}), ...(q.dari ? { dari: q.dari } : {}) }))} />
      <KartuLulusDiTryOut t={t} nama={nama} masihDiulang={!lewat && masihBerlaku(t.tanggal, hariIni)} />
    </div>
  )
  if (lihat) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl leading-7 text-slate-900">{t.nama}</h2>
        {kartu}
      </div>
    )
  }

  const racik = !status && bisaRacik(selisihHari(hariIni, TANGGAL_TKA_SD_2027))
  const turun = t.n > 1 && arahNilai(p.tryOut[0].nilai, t.nilai) === 'turun'
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-100">
      <div className="mx-auto flex min-h-full max-w-xl flex-col">
        <div className="flex-1 px-4 pb-8 pt-8">
          <KepalaHasil
            tenang={h.ragam === 'rendah' || h.ragam === 'nol' || turun}
            judul={t.n === 1 ? `Selesai, ${namaPendek}!` : `${t.nama} selesai!`}
            sub={t.n === 1 ? 'Jawabanmu sudah terkirim. Terima kasih sudah menyelesaikannya.' : `Terima kasih sudah berusaha, ${namaPendek}.`}
          />
          {kartu}
        </div>
        <div className="sticky bottom-0 rounded-t-3xl border-t-2 border-slate-200 bg-white px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 text-center">
          {racik ? (
            <>
              <p className="mb-3.5 text-lg font-extrabold leading-snug text-slate-900">{ajakanRacik(h)}</p>
              <RacikLatihan topik={topikRacik(h, nama)} catatan={!studentId && !gratisMuat(selisihHari(hariIni, TANGGAL_TKA_SD_2027)) ? CATATAN_BAYAR_DULU : null} />
            </>
          ) : (
            <>
              {status === 'aktif' && !lewat && h.latih.length > 0 && <p className="mb-3.5 text-lg font-extrabold leading-snug text-slate-900">{KALIMAT_BERIKUTNYA}</p>}
              <Link href="/umum/persiapan" className={TOMBOL_UTAMA}>Ke Beranda</Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
