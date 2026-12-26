import Link from 'next/link'
import BilahAtas from '@/components/ui/BilahAtas'
import BilahBawah from '@/components/ui/BilahBawah'
import Image from 'next/image'
import { umumContext } from '@/lib/umum'
import { pesertaSiapTka } from '@/lib/persiapan-tka/data'
import { NAMA_PRODUK, PEMILIK_PRODUK } from '@/lib/persiapan-tka/merek'

/** Rangka beranda peserta umum (masuk dengan kode). Sejajar dengan `/mandiri`. */
export default async function UmumLayout({ children }: { children: React.ReactNode }) {
  const { kode, studentId } = await umumContext()
  const siapTka = await pesertaSiapTka(kode, studentId)
  const beranda = siapTka ? '/umum/persiapan' : '/umum'
  return (
    <div className={`tampilan-siswa min-h-screen bg-slate-100 ${siapTka ? 'siaptka' : ''}`}>
      <BilahAtas
        dasar={'/umum'}
        akar={{ profil: 'Profil' }}
        beranda={
          <header className="h-14 border-b border-gray-100 bg-white px-4 shadow-sm sm:px-6">
            <div className="mx-auto flex h-full w-full max-w-xl items-center">
            <Link href={beranda} className="flex items-center gap-2" aria-label={`Beranda ${siapTka ? NAMA_PRODUK : 'Bimbel Tera'}`}>
              <Image src="/logo-icon.png" alt="" width={1103} height={1086} priority className="h-7 w-auto" />
              {siapTka ? (
                <>
                  <span className="text-lg font-extrabold text-slate-900">{NAMA_PRODUK}</span>
                  <span className="text-sm font-extrabold text-slate-600">{PEMILIK_PRODUK}</span>
                </>
              ) : (
                <span className="text-base text-gray-900">
                  Bimbel <span className="font-semibold">Tera</span>
                </span>
              )}
            </Link>
            </div>
          </header>
        }
      />
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-5 sm:py-8 pb-24 sm:pb-28">{children}</main>
      <BilahBawah dasar={'/umum'} profil={'/umum/profil'} beranda={beranda} siapTka={siapTka} />
    </div>
  )
}
