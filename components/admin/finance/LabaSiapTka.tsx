import Link from 'next/link'
import MetricCard from '@/components/dashboard/MetricCard'
import MonthSelect from '@/components/admin/attendance/MonthSelect'
import ExpenseManager from '@/components/admin/finance/ExpenseManager'
import { ALL_TIME, currentMonthWib, expenseCategoryLabel, financePeriodLabel, financePeriodValue, formatMonthLabel, recentMonths, type FinancePeriod } from '@/lib/finance/laba-rugi'
import type { LabaSiapTka as Data } from '@/lib/finance/laba-siaptka'
import { tanggalPanjang } from '@/lib/persiapan-tka/trial'

const rp = (n: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)
const KARTU = 'mb-8 overflow-x-auto rounded-xl bg-white shadow ring-1 ring-gray-900/5'
const KEPALA = 'px-5 py-2.5 text-xs font-semibold text-gray-500'

export default function LabaSiapTka({ d, periode, biayaSiap }: { d: Data; periode: FinancePeriod; biayaSiap: boolean }) {
  const semua = periode.kind === 'all'
  const label = financePeriodLabel(periode)
  const pilihan = [{ value: ALL_TIME, label: 'Semua Waktu' }, ...recentMonths(currentMonthWib(), 12).map((m) => ({ value: m, label: formatMonthLabel(m) }))]
  if (!pilihan.some((o) => o.value === financePeriodValue(periode))) pilihan.splice(1, 0, { value: financePeriodValue(periode), label })

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Laba Rugi SiapTKA</h1>
          <p className="mt-1 text-sm text-gray-500">Khusus program SiapTKA. Tidak tercampur dengan laba rugi bimbel.</p>
        </div>
        <MonthSelect options={pilihan} value={financePeriodValue(periode)} />
      </div>

      {!biayaSiap && (
        <p className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm font-medium text-amber-950">
          Pencatatan biaya belum aktif, jadi angka laba di bawah belum dikurangi biaya.
        </p>
      )}

      <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <MetricCard label={d.laba < 0 ? 'Rugi' : 'Laba'} value={rp(d.laba)} valueColor={d.laba < 0 ? 'text-red-600' : 'text-gray-900'} sub={label} />
        <MetricCard label="Pemasukan" value={rp(d.masuk)} valueColor="text-green-600" sub={`${d.bayar.length} pembayaran`} />
        <MetricCard label="Biaya" value={biayaSiap ? rp(d.biaya) : '-'} valueColor={d.biaya > 0 ? 'text-orange-500' : undefined} sub={d.biaya > 0 ? d.perKategori.slice(0, 2).map((k) => expenseCategoryLabel(k.category)).join(', ') : 'Belum ada yang dicatat'} />
      </div>

      {semua && d.perBulan.length > 0 && (
        <>
          <h2 className="mb-3 text-sm font-semibold text-gray-700">Per bulan</h2>
          <div className={KARTU}>
            <table className="w-full min-w-[32rem] text-sm">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  <th className={`${KEPALA} text-left`}>Bulan</th>
                  <th className={`${KEPALA} text-right`}>Pembayaran</th>
                  <th className={`${KEPALA} text-right`}>Pemasukan</th>
                  <th className={`${KEPALA} text-right`}>Biaya</th>
                  <th className={`${KEPALA} text-right`}>Laba</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {d.perBulan.map((b) => (
                  <tr key={b.bulan}>
                    <td className="px-5 py-2.5 font-medium">
                      <Link href={`/admin/laba-siaptka?month=${b.bulan}`} className="text-gray-800 hover:underline">{formatMonthLabel(b.bulan)}</Link>
                    </td>
                    <td className="px-5 py-2.5 text-right text-gray-600">{b.anak}</td>
                    <td className="px-5 py-2.5 text-right text-gray-600">{rp(b.masuk)}</td>
                    <td className="px-5 py-2.5 text-right text-gray-600">{rp(b.biaya)}</td>
                    <td className={`px-5 py-2.5 text-right font-semibold ${b.laba < 0 ? 'text-red-600' : 'text-gray-900'}`}>{rp(b.laba)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <h2 className="mb-3 text-sm font-semibold text-gray-700">Pemasukan {label}</h2>
      {d.bayar.length === 0 ? (
        <p className={`${KARTU} p-8 text-center text-sm text-gray-500`}>Belum ada pembayaran SiapTKA yang dicatat.</p>
      ) : (
        <div className={KARTU}>
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 bg-gray-50">
              <tr>
                <th className={`${KEPALA} text-left`}>Anak</th>
                <th className={`${KEPALA} text-left`}>Tanggal bayar</th>
                <th className={`${KEPALA} text-right`}>Jumlah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {d.bayar.map((b, i) => (
                <tr key={i}>
                  <td className="px-5 py-2.5 text-gray-800">{b.nama}</td>
                  <td className="px-5 py-2.5 text-gray-600">{tanggalPanjang(b.tanggal)}</td>
                  <td className="px-5 py-2.5 text-right font-medium text-gray-800">{rp(b.nominal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {biayaSiap && periode.kind === 'month' && <ExpenseManager key={periode.month} month={periode.month} expenses={d.daftarBiaya} total={d.biaya} program="siaptka" />}
      {biayaSiap && semua && (
        <p className="text-sm text-gray-600">
          Untuk mencatat biaya, buka{' '}
          <Link href={`/admin/laba-siaptka?month=${currentMonthWib()}`} className="font-medium text-blue-600 hover:underline">{formatMonthLabel(currentMonthWib())}</Link>
          {' '}atau pilih bulan lain di atas.
        </p>
      )}

      <p className="mt-6 text-xs leading-relaxed text-gray-500">
        Pemasukan diambil dari pembayaran yang dicatat di halaman Peserta Try Out. Akun penguji tidak dihitung. Biaya yang dicatat di
        sini tidak ikut ke laba rugi bimbel, jadi satu pengeluaran cukup dicatat di salah satu.
      </p>
    </div>
  )
}
