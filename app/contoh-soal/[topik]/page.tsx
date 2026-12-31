import Link from 'next/link'
import { notFound } from 'next/navigation'
import Kerangka, { metadataContoh } from '@/components/persiapan/contoh/Kerangka'
import Latihan from '@/components/persiapan/contoh/Latihan'
import { DaftarTopik, IkonKelompok, KartuDaftar } from '@/components/persiapan/contoh/bagian'
import { TOPIK_CONTOH, judulTopik, soalTopik } from '@/lib/persiapan-tka/contoh-soal'

export const dynamicParams = false
export const generateStaticParams = () => TOPIK_CONTOH.map((x) => ({ topik: x.slug }))

const cariTopik = (slug: string) => TOPIK_CONTOH.find((x) => x.slug === slug)

export async function generateMetadata({ params }: { params: Promise<{ topik: string }> }) {
  const x = cariTopik((await params).topik)
  if (!x) return {}
  return metadataContoh(`/contoh-soal/${x.slug}`, `Contoh Soal ${x.cari} Kelas 6 SD dan Pembahasan`, `${soalTopik(x.id).length} contoh soal ${x.cari} untuk TKA Matematika SD kelas 6. Kerjakan langsung di HP, cek jawabannya, lalu baca pembahasannya.`)
}

export default async function TopikContohSoal({ params }: { params: Promise<{ topik: string }> }) {
  const x = cariTopik((await params).topik)
  if (!x) notFound()
  return (
    <Kerangka topik={x.slug} jejak={[['Contoh Soal', '/contoh-soal'], [x.nama, `/contoh-soal/${x.slug}`]]}>
      <div className="mx-auto max-w-xl px-4 pb-8 pt-3 lg:grid lg:max-w-[1100px] lg:grid-cols-[320px_1fr] lg:gap-10 lg:pt-8">
        <nav aria-label="Topik lain" className="hidden lg:block"><DaftarTopik aktif={x.slug} /></nav>
        <main className="min-w-0 max-w-[680px] space-y-4">
          <Link href="/contoh-soal" className="flex min-h-11 items-center font-bold text-tera-tua lg:hidden">‹ Semua topik</Link>
          <p className="flex items-center gap-2.5 text-sm text-slate-600"><IkonKelompok kelompok={x.kelompok} ukuran={36} />{x.kelompok}</p>
          <h1 className="text-2xl font-bold leading-8 text-slate-900 lg:text-[34px] lg:leading-[42px]">{judulTopik(x)}</h1>
          <Latihan key={x.slug} topik={x.slug} soal={soalTopik(x.id)} />
          <KartuDaftar />
          {/* Di HP daftar samping tidak ada; topik sekelompok ditaruh di bawah supaya pengunjung dan mesin pencari bisa lanjut. */}
          <nav aria-label="Topik lain" className="pt-3 lg:hidden"><DaftarTopik aktif={x.slug} kelompok={[x.kelompok]} /></nav>
        </main>
      </div>
    </Kerangka>
  )
}
