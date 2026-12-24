import { wajibAdmin } from '@/lib/wajib-admin'
import Link from 'next/link'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { semuaHalaman } from '@/lib/curriculum-topics-semua'
import { labelBulan } from '@/lib/waktu'
import MetricCard from '@/components/dashboard/MetricCard'
import {
  hitungSinkron,
  type InvoiceSinkron,
  type KelasSinkron,
  type KeanggotaanSinkron,
  type SesiSinkron,
  type SlipSinkron,
} from '@/lib/sinkron-sesi'

/**
 * Sinkron Sesi — satu halaman yang menyandingkan tiga hal per kelas:
 * pertemuan di kalender (sistem), yang sudah disetujui untuk gaji tutor (Review Gaji),
 * dan yang sudah ditagih ke orang tua (invoice).
 *
 * Halaman Invoice tetap menjadi tempat orang tua dan sistem bertemu, dan Review
 * Gaji tempat tutor dan sistem bertemu. Halaman ini hanya merangkum
 * keterkaitannya, jadi dua halaman itu tidak perlu menanggung semuanya.
 */
export default async function SinkronSesiPage({
  searchParams,
}: {
  searchParams: Promise<{ bulan?: string; hanya?: string }>
}) {
  await wajibAdmin()
  const { bulan: bulanParam, hanya } = await searchParams

  // Bulan berjalan menurut WIB, bukan jam server (UTC): admin yang membuka
  // halaman ini pada 1 Desember pagi WIB tetap melihat Desember.
  const sekarang = new Date()
  const bulanIni = sekarang.toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }).slice(0, 7)
  const bulan = bulanParam && /^\d{4}-\d{2}$/.test(bulanParam) ? bulanParam : bulanIni
  const hanyaBerbeda = hanya === '1'

  const opsiBulan = Array.from({ length: 12 }, (_, i) => {
    const [t, n] = bulanIni.split('-').map(Number)
    const d = new Date(t, n - 1 - i, 1)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
  })
  if (!opsiBulan.includes(bulan)) opsiBulan.push(bulan)

  const admin = createAdminClient()
  const [kelas, sesi, keanggotaan, invoice, slip] = await Promise.all([
    semuaHalaman((dari, sampai) =>
      admin.from('classes').select('id, name, class_type').order('id').range(dari, sampai)),
    semuaHalaman((dari, sampai) =>
      admin
        .from('sessions')
        .select('id, class_id, tutor_id, scheduled_at, status, payroll_status')
        .neq('status', 'cancelled')
        .order('id')
        .range(dari, sampai)),
    semuaHalaman((dari, sampai) =>
      admin
        .from('class_students')
        .select('class_id, enrolled_at, unenrolled_at, is_active')
        .order('id')
        .range(dari, sampai)),
    semuaHalaman((dari, sampai) =>
      admin
        .from('invoices')
        .select('class_id, status, issued_at, line_items')
        .not('student_id', 'is', null)
        .order('id')
        .range(dari, sampai)),
    semuaHalaman((dari, sampai) =>
      admin
        .from('payslips')
        .select('tutor_id, month, status, line_items')
        .order('id')
        .range(dari, sampai)),
  ])

  const semuaBaris = hitungSinkron({
    kelas: kelas.data as KelasSinkron[],
    sesi: sesi.data as SesiSinkron[],
    keanggotaan: keanggotaan.data as KeanggotaanSinkron[],
    invoice: invoice.data as InvoiceSinkron[],
    slip: slip.data as SlipSinkron[],
    bulan,
    sekarang,
  })

  const berbeda = semuaBaris.filter(b => b.berbeda)
  const baris = hanyaBerbeda ? berbeda : semuaBaris
  const sesiTertahan = semuaBaris.reduce(
    (n, b) => n + b.tertahan.jurnalBelumLengkap + b.tertahan.menungguReview + b.tertahan.ditolak,
    0,
  )
  const labelBulanIni = labelBulan(bulan)
  const bulanBerjalan = bulan === bulanIni

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Sinkron Sesi</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Pertemuan di kalender, yang sudah disetujui untuk gaji tutor, dan yang sudah ditagih ke
            orang tua, per kelas, sampai {labelBulanIni}.
          </p>
        </div>
        <form method="get" className="flex items-center gap-2">
          <select
            name="bulan"
            defaultValue={bulan}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-gray-700"
          >
            {opsiBulan.map(b => (
              <option key={b} value={b}>{labelBulan(b)}</option>
            ))}
          </select>
          <label className="flex items-center gap-1.5 text-sm text-gray-600">
            <input type="checkbox" name="hanya" value="1" defaultChecked={hanyaBerbeda} />
            Hanya yang perlu dilihat
          </label>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Terapkan
          </button>
        </form>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard label="Kelas Dicek" value={semuaBaris.length} sub="di luar kelas yayasan" />
        <MetricCard label="Sinkron" value={semuaBaris.length - berbeda.length} valueColor="text-green-600" />
        <MetricCard
          label="Perlu Dilihat"
          value={berbeda.length}
          valueColor={berbeda.length > 0 ? 'text-amber-600' : undefined}
          tooltip="Kelas yang angkanya berbeda atau gajinya masih tertahan. Bahan tinjauan akhir bulan, bukan kesalahan otomatis."
        />
        <MetricCard
          label="Sesi Belum Disetujui"
          value={sesiTertahan}
          sub="waktunya sudah lewat"
          tooltip="Sesi yang waktunya sudah lewat tetapi belum disetujui: jurnal belum lengkap, menunggu review, atau ditolak."
        />
      </div>

      {bulanBerjalan && (
        <p className="text-xs text-gray-500 mb-4">
          Ini bulan berjalan, jadi angkanya masih bergerak: sesi tambahan, pembatalan, dan jurnal yang
          belum diisi tutor akan mengubahnya. Paling berguna dibaca di akhir bulan.
        </p>
      )}

      <div className="bg-white rounded-xl shadow ring-1 ring-gray-900/5 overflow-hidden">
        {baris.length === 0 ? (
          <p className="text-sm text-gray-500 px-5 py-8 text-center">
            {hanyaBerbeda ? 'Semua kelas sinkron sampai bulan ini.' : 'Belum ada kelas dengan sesi.'}
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide border-b border-slate-100">
                <th className="px-5 py-3">Kelas</th>
                <th className="px-3 py-3 text-right">Kalender</th>
                <th className="px-3 py-3 text-right">Disetujui</th>
                <th className="px-3 py-3 text-right">Ditagih</th>
                <th className="px-5 py-3">Catatan</th>
              </tr>
            </thead>
            <tbody>
              {baris.map(b => (
                <tr key={b.classId} className="border-b border-slate-50 last:border-0 align-top">
                  <td className="px-5 py-3">
                    <Link href={`/admin/classes/${b.classId}`} className="font-medium text-gray-900 hover:text-blue-600">
                      {b.className}
                    </Link>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {b.privat ? `Privat, dihitung sampai ${labelBulan(b.sampaiBulan)}` : 'Grup, ditagih per paket'}
                    </p>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">{b.kalender}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{b.dibayar}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-gray-700">
                    {b.ditagih === null ? <span className="text-gray-300">—</span> : b.ditagih}
                  </td>
                  <td className="px-5 py-3">
                    {b.catatan.length === 0 ? (
                      <span className="text-xs text-green-600">Sinkron</span>
                    ) : (
                      <ul className="space-y-1">
                        {b.catatan.map(c => (
                          <li key={c} className="text-xs text-amber-800 leading-relaxed">{c}</li>
                        ))}
                      </ul>
                    )}
                    {b.catatan.length > 0 && (
                      <p className="text-xs mt-1.5 space-x-3">
                        <Link href={`/admin/payroll-review?month=${bulan}`} className="text-blue-600 hover:underline">
                          Review Gaji
                        </Link>
                        {b.privat && (
                          <Link href={`/admin/invoices?bulan=${bulan}`} className="text-blue-600 hover:underline">
                            Invoice
                          </Link>
                        )}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <p className="text-xs text-gray-500 mt-4 leading-relaxed">
        <strong>Kalender</strong>: sesi tidak dibatalkan. <strong>Disetujui</strong>: sesi selesai yang sudah
        disetujui di Review Gaji. Slip gaji sendiri menghitung semua sesi yang sudah lewat, disetujui atau tidak,
        jadi angka ini menunjukkan seberapa layak slipnya dibayar, bukan isi slipnya. <strong>Ditagih</strong>: pertemuan di invoice yang sudah terbit
        (kelas privat; invoice draft tidak dihitung karena otomatis mengikuti jadwal). Selisih di sini adalah
        bahan tinjauan akhir bulan: tidak ada yang dikoreksi atau diblokir otomatis.
      </p>
    </div>
  )
}
