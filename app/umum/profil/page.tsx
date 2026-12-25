import { headers } from 'next/headers'
import Link from 'next/link'
import KeluarDenganKode from '@/components/persiapan/KeluarDenganKode'
import PanahKartu from '@/components/persiapan/PanahKartu'
import { statusRencana } from '@/lib/persiapan-tka/data'
import { diTka } from '@/lib/tampilan'
import { umumContext } from '@/lib/umum'

export const metadata = { title: 'Profil' }

const BARIS = 'flex items-center gap-3 rounded-xl bg-white p-4 shadow-kartu transition hover:bg-slate-50'

/** Tab Profil pemegang kode: nama, kode, pintu orang tua, dan Keluar. Siswa bimbel yang datang dari Sora punya jalan pulang. */
export default async function ProfilUmumPage() {
  const { nama, namaPendek, kode, studentId } = await umumContext()
  const punyaRencana = (await statusRencana(kode)) !== null
  const h = await headers()
  const dariSora = studentId !== null && !diTka(h.get('x-forwarded-host') ?? h.get('host'))
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-kartu">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-tera text-xl font-extrabold text-white">
          {namaPendek.charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-lg font-extrabold text-slate-900">{nama}</span>
          <span className="block text-sm font-medium text-slate-600">Kode peserta {kode}</span>
        </span>
      </div>
      {punyaRencana && (
        <Link href="/umum/persiapan/orang-tua" className={BARIS}>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold text-gray-900">Kemajuan untuk orang tua</span>
            <span className="block text-sm font-medium text-slate-600">{studentId ? 'Catatan latihan dan hasil tes.' : 'Catatan latihan, hasil tes, dan cara bayar.'}</span>
          </span>
          <PanahKartu className="hidden in-[.siaptka]:block" />
        </Link>
      )}
      {dariSora && (
        <Link href={`/siswa/${studentId}`} className={BARIS}>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold text-gray-900">Kembali Ke Sora</span>
            <span className="block text-sm font-medium text-slate-600">Latihan soal, misi, dan materi bimbelmu.</span>
          </span>
          <PanahKartu className="hidden in-[.siaptka]:block" />
        </Link>
      )}
      <KeluarDenganKode kode={kode} nama={namaPendek} />
    </div>
  )
}
