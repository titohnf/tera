import Link from 'next/link'
import { umumContext } from '@/lib/umum'
import { muatKeadaan, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import SesiHarian from '@/components/persiapan/SesiHarian'
import { tautanWaAdmin } from '@/lib/kontak'

export const metadata = { title: 'Persiapan TKA' }
export const dynamic = 'force-dynamic'

function KartuOrangTua({ r }: { r: RingkasanRencana }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Untuk orang tua</p>
      <p className="mt-1 text-base font-semibold text-gray-900">
        Hari ke-{Math.min(r.hariKe, r.totalHari)} dari {r.totalHari}
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
        <div className="h-full rounded-full bg-green-500" style={{ width: `${(Math.min(r.hariKe - 1, r.totalHari) / r.totalHari) * 100}%` }} />
      </div>
      {r.topikLemah.length > 0 && (
        <>
          <p className="mt-4 text-sm font-medium text-gray-700">Yang sedang diperkuat (dari hasil try out):</p>
          <ul className="mt-1 space-y-1 text-sm text-gray-600">
            {r.topikLemah.map((t) => (
              <li key={t.nama}>
                {t.nama} <span className="text-gray-400">· {t.persen}% benar di try out</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-gray-400">Ini gambaran awal dari beberapa soal try out, bukan penilaian akhir. Latihan harian terus menyesuaikan.</p>
        </>
      )}
    </div>
  )
}

export default async function PersiapanTka() {
  const { kode, nama } = await umumContext()
  const k = await muatKeadaan(kode)

  if (k.jenis === 'tanpa_rencana') {
    return (
      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Persiapan TKA belum dibuka</p>
        <p className="mt-1 text-sm text-gray-600">
          Latihan harian yang disesuaikan dengan hasil try out-mu dibuka oleh admin.{' '}
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin tahu rencana belajar menuju TKA di Tera.`)} target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </p>
      </div>
    )
  }
  if (k.jenis === 'belum_ada_hasil') {
    return (
      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Kerjakan try out dulu</p>
        <p className="mt-1 text-sm text-gray-600">Latihan harianmu disusun dari hasil try out Matematika SD. Setelah hasilnya ada, latihan akan muncul di sini.</p>
        <Link href="/umum/tryout" className="mt-3 inline-block text-sm font-medium text-green-700 hover:underline">
          Ke Try Out
        </Link>
      </div>
    )
  }
  if (k.jenis === 'habis') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
          <p className="font-semibold text-gray-900">Belum ada soal baru hari ini</p>
          <p className="mt-1 text-sm text-gray-600">Soal yang cocok untukmu sudah kamu kerjakan semua. Admin akan menambah soal baru.</p>
        </div>
        <KartuOrangTua r={k.ringkasan} />
      </div>
    )
  }
  if (k.jenis === 'selesai_hari_ini') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-6 text-center shadow ring-1 ring-gray-900/5">
          <p className="text-xl font-bold text-gray-900">{k.istirahat ? 'Hari ini istirahat 😴' : 'Latihan hari ini selesai 🎉'}</p>
          <p className="mt-2 text-sm text-gray-600">
            {k.istirahat ? 'Tidak ada soal hari ini. Besok kita lanjut lagi.' : `${k.benar} dari ${k.total} soal kamu jawab dengan benar. Sampai ketemu besok.`}
          </p>
        </div>
        <KartuOrangTua r={k.ringkasan} />
      </div>
    )
  }
  return (
    <div className="space-y-4">
      {k.sudahDijawab === 0 && (
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">{k.jenisHari === 'campuran' ? 'Latihan campuran' : 'Latihan hari ini'}</h1>
          <p className="mt-0.5 text-sm text-gray-500">Sekitar 15 menit. Kerjakan pelan-pelan, tidak ada batas waktu.</p>
        </div>
      )}
      <SesiHarian sesiId={k.sesiId} butir={k.butir} sudahDijawab={k.sudahDijawab} total={k.total} sisaAlasan={k.sisaAlasan} />
      {k.sudahDijawab === 0 && <KartuOrangTua r={k.ringkasan} />}
    </div>
  )
}
