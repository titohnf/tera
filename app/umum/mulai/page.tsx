import { Kartu, TombolUtama } from '@/components/persiapan/BerandaPersiapan'
import TombolSalin from '@/components/persiapan/TombolSalin'
import { tautanTryOut1 } from '@/lib/persiapan-tka/data'
import { umumContext } from '@/lib/umum'

export const metadata = { title: 'Kode peserta' }
export const dynamic = 'force-dynamic'

/** Layar pertama sesudah mendaftar sendiri: kodenya harus tersimpan dulu, karena itu satu-satunya jalan masuk lagi. */
export default async function MulaiPeserta() {
  const { kode, nama, namaPendek } = await umumContext()
  const tautan = await tautanTryOut1(kode)
  const pesan = `Kode peserta Bimbel Tera untuk ${nama}: ${kode}\nMasuk di https://tka.bimbeltera.com`
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl leading-tight text-slate-900">Pendaftaran {namaPendek} berhasil</h1>
        <p className="mt-1 text-base leading-relaxed text-slate-700">Simpan kode ini. Kodenya dipakai setiap kali masuk, juga di HP lain.</p>
      </div>
      <Kartu className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-3xl font-extrabold tracking-widest text-slate-900">{kode}</p>
          <TombolSalin nilai={kode} label="Salin kode peserta" />
        </div>
        <a href={`https://wa.me/?text=${encodeURIComponent(pesan)}`} target="_blank" rel="noopener noreferrer" className="tebing flex min-h-12 items-center justify-center rounded-xl bg-green-700 px-5 py-3 text-center text-base font-extrabold text-white" style={{ ['--tebing' as string]: '#14532d' }}>
          Simpan kode ke WhatsApp
        </a>
        <p className="text-sm leading-relaxed text-slate-600">Siapa pun yang memegang kode ini bisa membuka latihan {namaPendek}, jadi jangan dibagikan ke grup.</p>
      </Kartu>
      <Kartu className="space-y-3">
        <p className="text-xl font-extrabold leading-tight text-slate-900">Langkah pertama: Try Out 1</p>
        <p className="text-base leading-relaxed text-slate-700">30 soal Matematika, paling lama 75 menit. Siapkan kertas coret-coret dan tempat yang tenang. Kalau waktunya belum pas, kerjakan nanti: cukup masuk lagi dengan kode tadi.</p>
        <TombolUtama href={tautan}>Kerjakan sekarang</TombolUtama>
      </Kartu>
      <a href="/umum" className="flex min-h-11 items-center justify-center text-base font-bold text-tera-tua underline underline-offset-4">Nanti saja, ke beranda</a>
    </div>
  )
}
