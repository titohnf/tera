import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { DIPERBARUI, TOPIK_CONTOH } from '@/lib/persiapan-tka/contoh-soal'
import { ALAMAT_PRODUK } from '@/lib/persiapan-tka/merek'
import { diTka } from '@/lib/tampilan'

/** Hanya halaman publik SiapTKA. Alamat lain (admin, tutor, siswa) tidak punya halaman untuk mesin pencari. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers()
  if (!diTka(h.get('x-forwarded-host') ?? h.get('host'))) return []
  const contoh = ['/contoh-soal', ...TOPIK_CONTOH.map((x) => `/contoh-soal/${x.slug}`)]
  return [
    ...['/', '/coba', '/privasi', '/syarat'].map((x) => ({ url: `${ALAMAT_PRODUK}${x}` })),
    ...contoh.map((x) => ({ url: `${ALAMAT_PRODUK}${x}`, lastModified: DIPERBARUI })),
  ]
}
