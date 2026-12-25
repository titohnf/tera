import { alihkanKeTampilanSiswa, umumContext } from '@/lib/umum'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { NOMOR_WA_ADMIN } from '@/lib/kontak'
import { muatPosisi, statusRencana } from '@/lib/persiapan-tka/data'
import HasilView from '@/components/tryout/hasil/HasilView'
import { ringkas, type HasilPesertaRpc } from '@/lib/tryout/ringkas-hasil'

export const metadata = { title: 'Laporan' }
export const dynamic = 'force-dynamic'

/**
 * Laporan hasil try out untuk peserta luar yang masuk dengan kode. Komponen dan datanya sama dengan halaman hasil
 * berkode (`/tryout/hasil/<kode>`), akun keluarga, dan akun langganan; bedanya hanya ajakan berlangganan yang tetap ada.
 */
export default async function LaporanUmum({ searchParams }: { searchParams: Promise<{ dari?: string }> }) {
  const { kode, nama, studentId } = await umumContext()
  // Dibuka dari SiapTKA: siswa bimbel pun tetap di SiapTKA, tidak dilempar ke daftar try out Sora.
  const dariSiapTka = (await searchParams).dari === 'siaptka'
  if (!dariSiapTka) await alihkanKeTampilanSiswa(studentId, (id) => `/siswa/${id}/tryout`)
  const { data } = await createAdminClient().rpc('hasil_peserta_tryout', { p_kode: kode })
  const hasil = (data as HasilPesertaRpc | null) ?? null
  const paket = (hasil?.paket ?? []).map((p) => ringkas(p, nama, kode))
  if (paket.length === 0) {
    return (
      <div className="rounded-xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Belum ada laporan try out</p>
        <p className="mt-1 text-sm text-gray-600">
          {hasil && hasil.menunggu.length > 0
            ? 'Jawabanmu sudah kami terima. Laporan dibuka setelah seluruh sesi try out selesai dan hasilnya diumumkan.'
            : 'Laporan muncul di sini setelah kamu mengerjakan try out dan hasilnya dibuka.'}
        </p>
      </div>
    )
  }
  const status = await statusRencana(kode)
  // Punya hasil Try Out 1 Matematika SD: tawarannya latihan harian yang bisa dimulai sendiri, bukan bertanya ke admin.
  const adaPintu = status !== 'aktif' && (await muatPosisi(kode)) !== null
  if (dariSiapTka) return <HasilView langsung mode="langganan" sapaan="kamu" nama={nama} kode={kode} paket={paket} waAdmin={NOMOR_WA_ADMIN} hrefPerkembangan="/umum/tryout/laporan/perkembangan?dari=siaptka" />
  return <HasilView mode="umum" sudahLangganan={status === 'aktif'} hrefPersiapan={adaPintu ? '/umum/persiapan' : undefined} sapaan="kamu" nama={nama} kode={kode} paket={paket} waAdmin={NOMOR_WA_ADMIN} hrefPerkembangan="/umum/tryout/laporan/perkembangan" />
}
