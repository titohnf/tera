import { headers } from 'next/headers'
import { diTka, hostUntuk, tampilanDariHost } from '@/lib/tampilan'
import { tryOut1Terbuka } from '@/lib/persiapan-tka/data'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import FormLoginHalaman from './form-login'

export async function generateMetadata() {
  const h = await headers()
  return { title: `Masuk · ${diTka(h.get('x-forwarded-host') ?? h.get('host')) ? NAMA_PRODUK : 'Bimbel Tera'}` }
}

/**
 * Satu cara masuk per alamat: `sora.` memakai kode, `app.` memakai email dan password
 * (lihat `lib/tampilan.ts`). Tautan ke alamat pasangannya dihitung di sini karena hostname
 * hanya terbaca di server.
 */
export default async function LoginPage() {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  const tampilan = tampilanDariHost(host)
  const lawan = hostUntuk(host, tampilan === 'sora' ? 'app' : 'sora')
  const protokol = h.get('x-forwarded-proto') ?? (host?.includes('localhost') ? 'http' : 'https')
  // Dari `sora.` (kode) tidak ada tautan ke pintu email: peserta berkode tidak punya akun orang tua, dan tombol
  // "Orang tua atau wali?" di sana membingungkan mereka. Dari `app.` tautan ke pintu kode tetap ada.
  const hrefLawan = lawan && tampilan === 'app' ? `${protokol}://${lawan}/login` : null
  return <FormLoginHalaman tampilan={tampilan} hrefLawan={hrefLawan} daftar={diTka(host) && (await tryOut1Terbuka())} tka={diTka(host)} />
}
