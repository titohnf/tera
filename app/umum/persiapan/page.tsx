import Link from 'next/link'
import { umumContext } from '@/lib/umum'
import { muatKeadaan, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import SesiHarian from '@/components/persiapan/SesiHarian'
import { tautanWaAdmin } from '@/lib/kontak'

export const metadata = { title: 'Persiapan TKA' }
export const dynamic = 'force-dynamic'

function teksMenujuTka(hariLagi: number | null): string | null {
  if (hariLagi === null) return null
  if (hariLagi > 0) return `${hariLagi} hari lagi menuju TKA`
  if (hariLagi === 0) return 'Hari ini TKA dimulai. Semangat!'
  return 'TKA sedang berlangsung. Semangat!'
}

function KartuPerjalanan({ r, tamat = false }: { r: RingkasanRencana; tamat?: boolean }) {
  const menuju = teksMenujuTka(r.hariLagi)
  const lalui = Math.max(0, r.hariKe - 1)
  return (
    <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
      <p className="text-base font-semibold text-gray-900">Perjalananmu</p>
      <p className="mt-1 text-sm text-gray-600">
        {lalui} hari latihan sudah kamu lalui{menuju && !tamat ? ` · ${menuju}` : ''}
      </p>
      {r.bagianLewat !== null && (
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-green-500" style={{ width: `${Math.round((tamat ? 1 : r.bagianLewat) * 100)}%` }} />
        </div>
      )}
      {r.topikLemah.length > 0 && (
        <>
          <p className="mt-4 text-sm font-medium text-gray-700">{tamat ? 'Yang paling banyak kamu latih:' : 'Yang sedang kita perkuat:'}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-gray-600">
            {r.topikLemah.map((t) => (
              <li key={t.nama}>{t.nama}</li>
            ))}
          </ul>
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
        <KartuPerjalanan r={k.ringkasan} />
      </div>
    )
  }
  if (k.jenis === 'tamat') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-6 text-center shadow ring-1 ring-gray-900/5">
          <p className="text-xl font-bold text-gray-900">Latihanmu sudah selesai 🎉</p>
          <p className="mt-2 text-sm text-gray-600">Kamu sudah menjalani {Math.max(0, k.ringkasan.hariKe - 1)} hari latihan menuju TKA. Hebat! Terima kasih sudah berjuang.</p>
        </div>
        <KartuPerjalanan r={k.ringkasan} tamat />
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
        <KartuPerjalanan r={k.ringkasan} />
      </div>
    )
  }
  return (
    <div className="space-y-4">
      {k.sudahDijawab === 0 && (
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">{k.jenisHari === 'campuran' ? 'Latihan campuran' : 'Latihan hari ini'}</h1>
          <p className="mt-0.5 text-sm text-gray-500">Hari ke-{k.ringkasan.hariKe}{k.ringkasan.hariLagi !== null && k.ringkasan.hariLagi > 0 ? ` · ${k.ringkasan.hariLagi} hari lagi menuju TKA` : ''} · sekitar 15 menit, pelan-pelan saja.</p>
        </div>
      )}
      <SesiHarian sesiId={k.sesiId} butir={k.butir} sudahDijawab={k.sudahDijawab} total={k.total} sisaAlasan={k.sisaAlasan} />
    </div>
  )
}
