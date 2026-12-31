import Kepala from '@/components/persiapan/depan/Kepala'
import Pencatat from '@/components/persiapan/Pencatat'
import { ALAMAT_PRODUK, NAMA_PRODUK, NAMA_PRODUK_LENGKAP } from '@/lib/persiapan-tka/merek'
import { HARGA_PAKET } from '@/lib/persiapan-tka/trial'
import '@/components/persiapan/depan/depan.css'
import 'katex/dist/katex.min.css'

/** Judul, deskripsi, alamat resmi, dan pratinjau tautan untuk satu halaman contoh soal. */
export function metadataContoh(jalur: string, judul: string, deskripsi: string) {
  const title = `${judul} | ${NAMA_PRODUK}`
  return {
    metadataBase: new URL(ALAMAT_PRODUK),
    title,
    description: deskripsi,
    alternates: { canonical: jalur },
    openGraph: { type: 'website' as const, locale: 'id_ID', url: jalur, siteName: NAMA_PRODUK, title, description: deskripsi, images: [{ url: '/tka/pratinjau.jpg', width: 1200, height: 630, alt: `${NAMA_PRODUK_LENGKAP}, latihan soal TKA Matematika SD` }] },
    twitter: { card: 'summary_large_image' as const },
  }
}

/** Kepala halaman, data terstruktur, dan pencatatan untuk semua halaman contoh soal. */
export default function Kerangka({ jejak, topik, children }: { jejak: [nama: string, jalur: string][]; topik: string; children: React.ReactNode }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [[NAMA_PRODUK, '/'], ...jejak].map(([name, jalur], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${ALAMAT_PRODUK}${jalur}` })),
  }
  return (
    <div className="tampilan-siswa min-h-screen bg-slate-100 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      {/* Gaya kepala halaman depan berlingkup di .ld-akar, yang juga membatalkan gaya dasar: bungkus kepalanya saja. */}
      <div className="ld-akar sticky top-0 z-50" style={{ fontFamily: 'var(--font-nunito), system-ui, sans-serif', fontSize: 18, fontWeight: 500, lineHeight: '28px' }}>
        <Kepala biaya={HARGA_PAKET !== null} luar />
      </div>
      {children}
      <Pencatat halaman="contoh" topik={topik} />
    </div>
  )
}
