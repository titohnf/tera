import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { anakOrRedirect } from '@/lib/keluarga'
import { kodeAnak } from '@/lib/tryout/kode-anak'
import { COOKIE_KODE, opsiCookieKode } from '@/lib/umum'

/**
 * Pintu SiapTKA dari beranda Sora: satu ketukan, tanpa mengetik kode. Kode anak dipasang di peramban ini (dibuatkan bila
 * belum ada), lalu ia masuk ke SiapTKA yang sama dengan peserta umum. `anakOrRedirect`: hanya anak keluarga yang masuk.
 */
export async function GET(_: Request, { params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params
  await anakOrRedirect(studentId)
  const anak = await kodeAnak(studentId)
  if (anak) (await cookies()).set(COOKIE_KODE, anak.kode, opsiCookieKode)
  return new NextResponse(null, { status: 307, headers: { Location: anak ? '/umum/persiapan' : `/siswa/${studentId}` } })
}
