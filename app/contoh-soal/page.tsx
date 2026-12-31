import Link from 'next/link'
import Kerangka, { metadataContoh } from '@/components/persiapan/contoh/Kerangka'
import { DaftarTopik, KartuDaftar } from '@/components/persiapan/contoh/bagian'
import { TOPIK_CONTOH, soalTopik } from '@/lib/persiapan-tka/contoh-soal'
import { DAFTAR_TOPIK } from '@/lib/persiapan-tka/kunjungan'

const JUDUL = 'Contoh Soal TKA Matematika SD Kelas 6'
const jumlah = TOPIK_CONTOH.reduce((n, x) => n + soalTopik(x.id).length, 0)

export const metadata = metadataContoh('/contoh-soal', `${JUDUL} dan Pembahasan`, `${jumlah} contoh soal TKA Matematika SD kelas 6 dengan kunci jawaban dan pembahasan, dibagi ${TOPIK_CONTOH.length} topik: KPK dan FPB, pecahan, keliling dan luas, volume, diagram, dan lainnya.`)

/** Daftar topik. Halaman statis; hanya di alamat SiapTKA (alamat lain dialihkan di next.config.ts). */
export default function ContohSoal() {
  return (
    <Kerangka topik={DAFTAR_TOPIK} jejak={[['Contoh Soal', '/contoh-soal']]}>
      <main className="mx-auto max-w-xl space-y-5 px-4 py-5 sm:py-8">
        <h1 className="text-[26px] font-bold leading-8 text-slate-900">{JUDUL}</h1>
        <DaftarTopik />
        <KartuDaftar />
        <p className="text-center text-sm text-slate-600"><Link href="/" className="underline">Tentang SiapTKA</Link></p>
      </main>
    </Kerangka>
  )
}
