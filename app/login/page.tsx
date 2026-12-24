import { headers } from 'next/headers'
import { hostUntuk, tampilanDariHost } from '@/lib/tampilan'
import { tryOut1Terbuka } from '@/lib/persiapan-tka/data'
import FormLoginHalaman from './form-login'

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
  return <FormLoginHalaman tampilan={tampilan} hrefLawan={hrefLawan} daftar={/^tka[.-]/i.test(host ?? '') && (await tryOut1Terbuka())} />
}
