import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Pencatat from '@/components/persiapan/Pencatat'
import { KARTU_TKA } from '@/components/persiapan/gaya'
import { contohTanpaGambar } from '@/lib/persiapan-tka/contoh-cara'
import { ALAMAT_PRODUK, NAMA_PRODUK, PEMILIK_PRODUK } from '@/lib/persiapan-tka/merek'
import { namaUntukAnak } from '@/lib/persiapan-tka/nama-topik'
import { diTka } from '@/lib/tampilan'

const JUDUL = 'Contoh Soal TKA Matematika SD Kelas 6 dan Pembahasan'
const contoh = contohTanpaGambar()
const jumlah = contoh.reduce((n, [, isi]) => n + isi.length, 0)

export const metadata: Metadata = {
  title: `${JUDUL} | ${NAMA_PRODUK}`,
  description: `${jumlah} contoh soal latihan TKA Matematika SD kelas 6 dengan pembahasan langkah demi langkah: pecahan, KPK dan FPB, satuan ukuran, bangun datar, dan lainnya.`,
  alternates: { canonical: `${ALAMAT_PRODUK}/contoh-soal` },
}

/** Halaman publik untuk orang tua yang mencari contoh soal. Hanya ada di alamat SiapTKA. */
export default async function ContohSoal() {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  // Di komputer pengembang tetap bisa dibuka untuk diperiksa.
  if (!diTka(host) && process.env.NODE_ENV === 'production') notFound()
  return (
    <div className="tampilan-siswa min-h-screen bg-slate-100">
      <Pencatat halaman="contoh" />
      <main className="mx-auto max-w-xl space-y-6 px-4 py-6 text-slate-800 sm:px-6 sm:py-10">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2">
          <Image src="/logo-icon.png" alt="" width={28} height={28} />
          <span className="text-lg font-bold text-slate-900">{NAMA_PRODUK}</span>
          <span className="text-sm font-bold text-slate-600">{PEMILIK_PRODUK}</span>
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold leading-tight text-slate-900">{JUDUL}</h1>
          <p className="mt-2 text-base leading-relaxed">
            Kerjakan dulu bersama anak, lalu buka pembahasannya. Soal-soal ini latihan buatan tim {NAMA_PRODUK}, bukan soal resmi TKA.
          </p>
        </div>
        {contoh.map(([topik, isi]) => (
          <section key={topik} className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900">{namaUntukAnak(topik, topik)}</h2>
            {isi.map((x, i) => (
              <article key={x.soal} className={`${KARTU_TKA} p-5`}>
                <h3 className="text-sm font-extrabold text-slate-600">Contoh {i + 1}</h3>
                <p className="mt-1 text-base font-bold leading-relaxed text-slate-900">{x.soal}</p>
                <details className="mt-2">
                  <summary className="flex min-h-11 cursor-pointer items-center text-base font-bold text-tera-tua">Lihat pembahasan</summary>
                  <ol className="list-decimal space-y-2 pl-5 text-base leading-relaxed">
                    {x.langkah.map((l) => (
                      <li key={l.judul}><b>{l.judul}.</b> {l.isi}</li>
                    ))}
                  </ol>
                  <p className="mt-3 text-base font-bold text-slate-900">{x.simpulan}</p>
                </details>
              </article>
            ))}
          </section>
        ))}
        <div className={`${KARTU_TKA} space-y-3 p-5`}>
          <p className="text-base font-extrabold text-slate-900">Ingin tahu topik mana yang perlu dilatih anak?</p>
          <p className="text-base leading-relaxed">Mulai dari satu try out TKA Matematika SD, lengkap dengan hasil dan pembahasannya.</p>
          <Link href="/coba" className="flex min-h-12 items-center justify-center rounded-xl bg-tera-tua px-4 text-base font-extrabold text-white">Coba Try Out Gratis</Link>
        </div>
      </main>
    </div>
  )
}
