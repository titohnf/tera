import TombolSalin from '@/components/persiapan/TombolSalin'
import { ALAMAT_PRODUK } from '@/lib/persiapan-tka/merek'
import { tanggalPanjang } from '@/lib/persiapan-tka/trial'
import { namaSaluran, SALURAN_TIM, type Kejadian, type RekapKunjungan as Rekap } from '@/lib/persiapan-tka/kunjungan'

const TAUTAN: [string, string][] = [['WhatsApp', 'wa'], ['Instagram', 'instagram'], ['TikTok', 'tiktok'], ['Facebook', 'facebook']]
const persen = (n: number, dari: number, nama = 'pengunjung') => (dari > 0 ? `${Math.round((n / dari) * 100)}% dari ${nama}` : undefined)
const SALAH: [Kejadian, string][] = [['salah-nama', 'nama anak'], ['salah-sekolah', 'sekolah'], ['salah-wali', 'nama orang tua'], ['salah-wa', 'nomor WhatsApp'], ['salah-setuju', 'izin belum dicentang'], ['sudah-ada', 'anak sudah terdaftar'], ['salah-lain', 'sebab lain']]

/** Pengunjung per hari. Satu seri, jadi tanpa keterangan warna; angka tiap hari ada di sorotan dan di tabelnya. */
function GrafikHarian({ harian }: { harian: Rekap['harian'] }) {
  const maks = Math.max(1, ...harian.map((h) => h.depan))
  return (
    <div className="mt-5 border-t border-slate-200 pt-4">
      <h3 className="text-sm font-medium text-gray-900">Pengunjung per hari</h3>
      <p className="mt-1 text-sm text-gray-600">Paling ramai: {Math.max(...harian.map((h) => h.depan))} pengunjung</p>
      <div aria-hidden="true" className="mt-2 flex h-28 items-end border-b border-slate-300">
        {harian.map((h, i) => (
          <div key={h.hari} className="group relative flex h-full min-w-0 flex-1 items-end justify-center px-px hover:bg-slate-100">
            {h.depan > 0 && <div className="w-full max-w-6 rounded-t bg-blue-600" style={{ height: `${Math.max(3, (h.depan / maks) * 100)}%` }} />}
            <div className={`pointer-events-none absolute bottom-full z-10 mb-1 hidden whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-md group-hover:block ${i < harian.length / 2 ? 'left-0' : 'right-0'}`}>
              <span className="block text-gray-600">{tanggalPanjang(h.hari)}</span>
              {h.depan} pengunjung, {h.daftar} mendaftar
            </div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-1 flex justify-between text-sm text-gray-600">
        <span>{tanggalPanjang(harian[0].hari)}</span>
        <span>{tanggalPanjang(harian[harian.length - 1].hari)}</span>
      </div>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-gray-700">Lihat sebagai tabel</summary>
        <table className="mt-2 w-full max-w-sm tabular-nums text-gray-900">
          <thead>
            <tr className="text-right text-gray-600">
              <th scope="col" className="py-1 text-left font-normal">Tanggal</th>
              <th scope="col" className="py-1 font-normal">Pengunjung</th>
              <th scope="col" className="py-1 font-normal">Mendaftar</th>
            </tr>
          </thead>
          <tbody className="text-right">
            {harian.filter((h) => h.depan > 0 || h.daftar > 0).map((h) => (
              <tr key={h.hari}>
                <th scope="row" className="py-1 text-left font-normal">{tanggalPanjang(h.hari)}</th>
                <td className="py-1">{h.depan}</td>
                <td className="py-1">{h.daftar}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  )
}

/** Dari pengunjung halaman depan sampai membayar, 30 hari terakhir. `r: null` = belum bisa dibaca; jangan tampilkan nol. */
export default function RekapKunjungan({ r, hari }: { r: Rekap | null; hari: number }) {
  if (!r) return <p className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">Rekap kunjungan belum bisa dibaca. Coba muat ulang halaman ini.</p>
  const t = r.total
  const angka: { label: string; n: number; ket?: string }[] = [
    { label: 'Membuka halaman depan', n: t.depan },
    { label: 'Melihat cara kerja', n: t['lihat-cara'], ket: persen(t['lihat-cara'], t.depan) },
    { label: 'Melihat biaya', n: t['lihat-biaya'], ket: persen(t['lihat-biaya'], t.depan) },
    { label: 'Melihat tanya jawab', n: t['lihat-tanya'], ket: persen(t['lihat-tanya'], t.depan) },
    { label: 'Menekan tombol daftar', n: t.tombol, ket: persen(t.tombol, t.depan) },
    { label: 'Mengetuk WhatsApp admin', n: t.wa },
    { label: 'Membuka formulir', n: t.formulir },
    { label: 'Mulai mengisi', n: t.isi, ket: persen(t.isi, t.formulir, 'pembuka formulir') },
    { label: 'Mendaftar', n: t.daftar, ket: persen(t.daftar, t.formulir, 'pembuka formulir') },
  ]
  const salah = SALAH.filter(([k]) => t[k] > 0).sort((a, b) => t[b[0]] - t[a[0]])
  const alat = ([['HP atau tablet', r.perangkat.hp], ['Laptop', r.perangkat.laptop]] as const).filter(([, a]) => a.depan + a.formulir + a.daftar > 0)
  return (
    <section aria-labelledby="rekap-kunjungan" className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 id="rekap-kunjungan" className="font-medium text-gray-900">Pengunjung halaman depan</h2>
      <p className="mt-0.5 text-sm text-gray-500">{hari} hari terakhir. Dihitung sekali per kunjungan, jadi orang yang datang dua kali terhitung dua.</p>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
        {angka.map((a) => (
          <div key={a.label} className="flex flex-col">
            <dt className="text-sm text-gray-700">{a.label}</dt>
            <dd className="text-2xl font-semibold tabular-nums text-gray-900">{a.n}</dd>
            {a.ket && <dd className="text-sm text-gray-500">{a.ket}</dd>}
          </div>
        ))}
      </dl>
      {(salah.length > 0 || alat.length > 0) && (
        <div className="mt-5 space-y-1 border-t border-slate-200 pt-4 text-sm text-gray-700">
          {salah.length > 0 && <p><span className="font-medium text-gray-900">Pendaftaran tertahan karena:</span> {salah.map(([k, nama]) => `${nama} (${t[k]})`).join(', ')}</p>}
          {alat.map(([nama, a]) => <p key={nama}><span className="font-medium text-gray-900">{nama}:</span> {a.depan} pengunjung, {a.formulir} membuka formulir, {a.daftar} mendaftar</p>)}
        </div>
      )}
      {t.depan > 0 && <GrafikHarian harian={r.harian} />}
      {r.saluran.length > 0 && (
        <div className="mt-5 overflow-x-auto border-t border-slate-200 pt-4">
          <table className="w-full text-sm text-gray-900">
            <caption className="mb-2 text-left font-medium">Asal pengunjung</caption>
            <thead>
              <tr className="text-right text-gray-600">
                <th scope="col" className="py-1.5 pr-3 text-left font-normal">Dari</th>
                <th scope="col" className="px-3 py-1.5 font-normal">Pengunjung</th>
                <th scope="col" className="px-3 py-1.5 font-normal">Formulir</th>
                <th scope="col" className="px-3 py-1.5 font-normal">Mendaftar</th>
                <th scope="col" className="px-3 py-1.5 font-normal">Try out</th>
                <th scope="col" className="px-3 py-1.5 font-normal">Latihan</th>
                <th scope="col" className="py-1.5 pl-3 font-normal">Membayar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-right tabular-nums">
              {r.saluran.map((s) => (
                <tr key={s.saluran}>
                  <th scope="row" className="py-2 pr-3 text-left font-normal">{namaSaluran(s.saluran)}</th>
                  <td className="px-3 py-2">{s.depan}</td>
                  <td className="px-3 py-2">{s.formulir}</td>
                  <td className="px-3 py-2">{s.daftar}</td>
                  <td className="px-3 py-2">{s.tryOut}</td>
                  <td className="px-3 py-2">{s.latihan}</td>
                  <td className="py-2 pl-3">{s.bayar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <details className="mt-4 border-t border-slate-200 pt-4 text-sm">
        <summary className="cursor-pointer font-medium text-gray-900">Tautan untuk disebar</summary>
        <p className="mt-2 text-gray-600">Pakai tautan sesuai tempat menyebarnya, supaya asal pengunjungnya terbaca di tabel.</p>
        <ul className="mt-2 divide-y divide-slate-200">
          {[...TAUTAN, ['Perangkat tim', SALURAN_TIM]].map(([nama, s]) => {
            const alamat = `${ALAMAT_PRODUK}/?utm_source=${s}`
            return (
              <li key={s} className="flex items-center justify-between gap-3 py-2">
                <div className="min-w-0">
                  <p className="text-gray-900">{nama}</p>
                  <p className="break-all text-gray-600">{alamat}</p>
                  {s === SALURAN_TIM && <p className="text-gray-600">Buka sekali di HP dan laptop tim. Sesudah itu kunjungan dari peramban tersebut tidak dihitung.</p>}
                </div>
                <TombolSalin nilai={alamat} label={`Salin tautan ${nama}`} />
              </li>
            )
          })}
        </ul>
      </details>
    </section>
  )
}
