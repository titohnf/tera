import { anakOrRedirect } from '@/lib/keluarga'
import HasilView from '@/components/tryout/hasil/HasilView'
import { muatHasilKeluarga } from '@/lib/tryout/hasil-keluarga'
import { NOMOR_WA_ADMIN } from '@/lib/kontak'

export const metadata = { title: 'Try Out' }
export const dynamic = 'force-dynamic'

/**
 * Laporan Try Out untuk orang tua bimbel. Tampilannya komponen yang sama dengan halaman hasil peserta
 * (`/tryout/hasil/<kode>`), tanpa ajakan berlangganan. `?mapel=<jenjang>|<mapel>` menaruh mapel itu paling depan.
 * Hasil muncul di sini setelah admin membuka hasilnya.
 */
export default async function TryOutKeluargaPage({
  params,
  searchParams,
}: {
  params: Promise<{ studentId: string }>
  searchParams: Promise<{ mapel?: string }>
}) {
  const { studentId } = await params
  const { mapel: kunci } = await searchParams
  const { anak } = await anakOrRedirect(studentId)
  const paket = await muatHasilKeluarga(studentId, anak.full_name)

  if (paket.length === 0) {
    return (
      <div className="rounded-xl bg-white p-4 shadow-kartu">
        <p className="font-semibold tracking-tight text-gray-900">Belum ada laporan try out</p>
        <p className="mt-1 text-sm text-gray-500">
          Laporan muncul di sini setelah anak mengerjakan try out dan hasilnya dibuka oleh admin Bimbel Tera, biasanya setelah semua sesi try out selesai.
        </p>
      </div>
    )
  }

  const [jenjang, mapel] = kunci?.includes('|') ? kunci.split('|') : [undefined, kunci]
  return <HasilView mode="keluarga" nama={anak.full_name} kode="" paket={paket} waAdmin={NOMOR_WA_ADMIN} awal={{ jenjang, mapel }} hrefPerkembangan={`/keluarga/${studentId}/tryout/perkembangan`} />
}
