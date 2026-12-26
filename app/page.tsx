import type { Metadata } from 'next'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { COOKIE_KODE } from '@/lib/umum'
import { diTka, tampilanDariHost } from '@/lib/tampilan'
import HalamanDepan from '@/components/persiapan/HalamanDepan'
import { createClient } from '@/lib/supabase/server'
import { ALAMAT_PRODUK, NAMA_PRODUK, NAMA_PRODUK_LENGKAP } from '@/lib/persiapan-tka/merek'
import { HARGA_PAKET, LAMA_TRIAL_HARI, rupiah, tawaranPendaftar } from '@/lib/persiapan-tka/trial'
import { createAdminClient } from '@/lib/supabase/server-admin'
import type { UserRole } from '@/lib/types/database'

export async function generateMetadata(): Promise<Metadata> {
  const h = await headers()
  if (!diTka(h.get('x-forwarded-host') ?? h.get('host'))) return {}
  const title = `Latihan Soal TKA Matematika SD Kelas 6 | ${NAMA_PRODUK_LENGKAP}`
  const tawaran = tawaranPendaftar(new Date())
  const description = tawaran === 'gratis'
    ? `Latihan soal TKA Matematika SD 15 menit sehari, dengan 3 try out, pembahasan, dan laporan untuk orang tua. Coba gratis ${LAMA_TRIAL_HARI} hari${HARGA_PAKET === null ? '' : `, lanjut ${rupiah(HARGA_PAKET)}`}.`
    : tawaran === 'bayar'
    ? `Latihan soal TKA Matematika SD dengan 3 try out, pembahasan, dan laporan untuk orang tua. Try Out 1 gratis${HARGA_PAKET === null ? '' : `, lanjut ${rupiah(HARGA_PAKET)}`}.`
    : 'Try out TKA Matematika SD untuk siswa kelas 6, lengkap dengan hasil dan pembahasannya.'
  return {
    metadataBase: new URL(ALAMAT_PRODUK),
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: { type: 'website', locale: 'id_ID', url: '/', siteName: NAMA_PRODUK, title, description, images: [{ url: '/tka/pratinjau.jpg', width: 1200, height: 630, alt: `${NAMA_PRODUK_LENGKAP}, latihan soal TKA Matematika SD` }] },
    twitter: { card: 'summary_large_image' },
  }
}

export default async function RootPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  const diSora = tampilanDariHost(host) === 'sora'
  // Di alamat SiapTKA, pemegang kode selalu ke SiapTKA, juga bila ada sesi akun keluarga di peramban ini.
  if (diTka(host) && (await cookies()).get(COOKIE_KODE)) redirect('/umum')

  if (!user) {
    // Peserta umum hanya membawa cookie kode, tanpa sesi akun.
    if (diSora && (await cookies()).get(COOKIE_KODE)) redirect('/umum')
    // Alamat yang disebar ke orang tua: jelaskan dulu, baru masuk atau daftar.
    if (diTka(host)) return <HalamanDepan />
    redirect('/login')
  }

  // Use admin client to avoid RLS recursion on profiles query
  const admin = createAdminClient()
  const { data: profile } = await admin
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single() as { data: { role: UserRole } | null; error: unknown }

  // Alamat sora: siswa bimbel yang masuk dengan kode memakai sesi akun keluarga, tujuannya
  // tampilan siswa. (Admin dan tutor tetap diantar proxy ke alamat app.)
  if (diSora && profile?.role === 'parent') {
    const { data: anak } = await admin
      .from('family_students')
      .select('student_id')
      .eq('family_id', user.id)
      .order('created_at')
      .limit(1)
    const studentId = (anak as { student_id: string }[] | null)?.[0]?.student_id
    if (studentId) redirect(`/siswa/${studentId}`)
  }

  if (profile?.role === 'admin') redirect('/admin')
  if (profile?.role === 'tutor') redirect('/tutor')
  if (profile?.role === 'parent') redirect('/keluarga')
  if (profile?.role === 'mandiri') redirect('/mandiri')
  redirect('/unauthorized')
}
