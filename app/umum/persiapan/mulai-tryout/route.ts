import { cookies } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'
import { COOKIE_BERANGKAT, muatPosisi, tautanTryOut1 } from '@/lib/persiapan-tka/data'
import { kuisTes } from '@/lib/persiapan-tka/sumber'
import { rencanaRingkas } from '@/lib/persiapan-tka/peta'
import { umumContext } from '@/lib/umum'

/**
 * Berangkat ke try out dari SiapTKA. `?n=` 1 (bawaan), 2, atau 3. Waktu berangkatnya dicatat supaya, sesudah mengirim
 * jawaban, anak diantar ke layar SiapTKA berikutnya dan bukan ke daftar try out umum (`pulangDariTryOut`).
 */
export async function GET(request: NextRequest) {
  const { kode } = await umumContext()
  const n = Number(request.nextUrl.searchParams.get('n') ?? 1)
  const tes = n > 1 ? (await kuisTes()).tes.get(n - 1) : undefined
  // Layar "Siap?" menyebut try out pembandingnya: rencana yang pendek tidak punya Try Out 2, dan ada anak yang melewatkannya.
  const posisi = n === 3 && tes ? await muatPosisi(kode) : null
  const ringkas = !!posisi?.mulai && !!posisi.tanggalTka && rencanaRingkas(posisi.mulai, posisi.tanggalTka)
  const tanda = posisi ? `${posisi.tryOut.some((t) => t.n === 2) ? '' : '&banding=1'}${ringkas ? '&akhir=1' : ''}` : ''
  const tujuan = tes ? `/tryout/q/${tes.kode}?kode=${encodeURIComponent(kode)}${tanda}` : await tautanTryOut1(kode)
  ;(await cookies()).set(COOKIE_BERANGKAT, String(Date.now()), { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 6 })
  // Alamat relatif: di belakang proxy, `request.url` bisa berisi host internal.
  return new NextResponse(null, { status: 307, headers: { Location: tujuan } })
}
