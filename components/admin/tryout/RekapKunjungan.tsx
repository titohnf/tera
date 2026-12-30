import TombolSalin from '@/components/persiapan/TombolSalin'
import { ALAMAT_PRODUK } from '@/lib/persiapan-tka/merek'
import { namaSaluran, SALURAN_TIM, type RekapKunjungan as Rekap } from '@/lib/persiapan-tka/kunjungan'

const TAUTAN: [string, string][] = [['WhatsApp', 'wa'], ['Instagram', 'instagram'], ['TikTok', 'tiktok'], ['Facebook', 'facebook']]
const persen = (n: number, dari: number) => (dari > 0 ? `${Math.round((n / dari) * 100)}% dari pengunjung` : undefined)

/** Dari pengunjung halaman depan sampai membayar, 30 hari terakhir. `r: null` = belum bisa dibaca; jangan tampilkan nol. */
export default function RekapKunjungan({ r, hari }: { r: Rekap | null; hari: number }) {
  if (!r) return <p className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">Rekap kunjungan belum bisa dibaca. Coba muat ulang halaman ini.</p>
  const t = r.total
  const angka: { label: string; n: number; ket?: string }[] = [
    { label: 'Membuka halaman depan', n: t.depan },
    { label: 'Menekan tombol daftar', n: t.tombol, ket: persen(t.tombol, t.depan) },
    { label: 'Membuka formulir', n: t.formulir },
    { label: 'Mendaftar', n: t.daftar, ket: t.formulir > 0 ? `${Math.round((t.daftar / t.formulir) * 100)}% dari pembuka formulir` : undefined },
    { label: 'Membayar', n: t.bayar, ket: 'dari yang mendaftar di rentang ini' },
    { label: 'Mengetuk WhatsApp admin', n: t.wa },
  ]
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
