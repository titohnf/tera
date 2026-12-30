import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FormDaftar from '@/components/persiapan/FormDaftar'
import Pencatat from '@/components/persiapan/Pencatat'
import { KARTU_TKA } from '@/components/persiapan/gaya'
import { tautanWaAdmin } from '@/lib/kontak'
import { tryOut1Terbuka } from '@/lib/persiapan-tka/data'
import { ALAMAT_PRODUK, NAMA_PRODUK, NAMA_PRODUK_LENGKAP, PEMILIK_PRODUK } from '@/lib/persiapan-tka/merek'
import { HARGA_PAKET, LAMA_TRIAL_HARI, rupiah, tawaranPendaftar } from '@/lib/persiapan-tka/trial'

export const metadata: Metadata = {
  title: `Coba Gratis Latihan TKA Matematika SD | ${NAMA_PRODUK_LENGKAP}`,
  metadataBase: new URL(ALAMAT_PRODUK),
  alternates: { canonical: '/coba' },
  description: `Try out dan latihan harian Matematika kelas 6, dengan hasil dan pembahasannya.`,
}
export const dynamic = 'force-dynamic'

/** Pendaftaran mandiri untuk orang tua. Publik. Hanya formulir; cara kerja dan biayanya ada di halaman depan (`HalamanDepan`). */
export default async function Coba() {
  const terbuka = await tryOut1Terbuka()
  const tawaran = tawaranPendaftar(new Date())
  return (
    <div className="tampilan-siswa min-h-screen bg-slate-100">
      <Pencatat halaman="formulir" />
      <main className="mx-auto max-w-xl space-y-4 px-4 py-6 sm:px-6 sm:py-10">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2">
          <Image src="/logo-icon.png" alt="" width={28} height={28} />
          <span className="text-lg font-bold text-slate-900">{NAMA_PRODUK}</span>
          <span className="text-sm font-bold text-slate-600">{PEMILIK_PRODUK}</span>
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold leading-tight text-slate-900">Daftar {NAMA_PRODUK}</h1>
          <p className="mt-1 text-base leading-relaxed text-slate-700">Matematika SD kelas 6. Diisi oleh orang tua atau wali.</p>
        </div>
        <div className={`${KARTU_TKA} p-5`}>
          {terbuka ? (
            <>
              <FormDaftar />
              <p className="mt-3 text-center text-sm text-slate-600">
                {tawaran === 'gratis' ? `Gratis ${LAMA_TRIAL_HARI} hari, tanpa tagihan otomatis.` : tawaran === 'bayar' ? `Try Out 1 gratis. Lanjut ${rupiah(HARGA_PAKET ?? 0)} untuk Try Out 2, Try Out 3, dan latihannya.` : 'Yang dibuka sekarang hanya Try Out 1 beserta hasil dan pembahasannya.'}
              </p>
            </>
          ) : (
            <div className="space-y-3">
              <p className="text-base font-extrabold text-slate-900">Pendaftaran sedang ditutup</p>
              <a href={tautanWaAdmin(`Halo Bimbel Tera, kapan pendaftaran ${NAMA_PRODUK} Matematika SD dibuka lagi?`)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-base font-bold text-tera-tua underline underline-offset-4">Tanya admin lewat WhatsApp</a>
            </div>
          )}
        </div>
        <a href="/login" className="flex min-h-11 items-center justify-center text-center text-base font-bold text-tera-tua underline underline-offset-4">Sudah punya kode atau pernah try out? Masuk</a>
      </main>
    </div>
  )
}
