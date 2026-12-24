import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { ALAMAT_PRODUK } from '@/lib/persiapan-tka/merek'
import { diTka } from '@/lib/tampilan'

/**
 * Perayapan sengaja tidak dilarang di alamat mana pun: larangan muncul di hasil pencarian datang dari header `noindex`
 * (next.config.ts), dan mesin pencari harus bisa membuka halamannya untuk membaca header itu.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers()
  const tka = diTka(h.get('x-forwarded-host') ?? h.get('host'))
  return { rules: { userAgent: '*', allow: '/' }, ...(tka && { sitemap: `${ALAMAT_PRODUK}/sitemap.xml` }) }
}
