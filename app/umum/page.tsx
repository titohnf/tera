import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { alihkanKeTampilanSiswa, umumContext } from '@/lib/umum'
import { tautanWaAdmin } from '@/lib/kontak'
import KartuAplikasi from '@/components/apps/KartuAplikasi'
import { pesertaSiapTka, pulangDariTryOut } from '@/lib/persiapan-tka/data'
import { diTka } from '@/lib/tampilan'

/**
 * Beranda peserta yang masuk dengan kode. Peserta Matematika SD langsung ke SiapTKA (satu aplikasi, satu beranda); yang
 * tersisa di sini hanya peserta try out jenjang lain. Siswa bimbel di alamat sora kembali ke beranda Sora, kecuali ia
 * baru pulang dari try out yang dimulainya di SiapTKA.
 */
export default async function BerandaUmum() {
  const { namaPendek, punyaAkun, studentId, kode, nama } = await umumContext()
  const pulang = await pulangDariTryOut(kode)
  if (pulang) redirect(pulang)
  const h = await headers()
  const siapTka = await pesertaSiapTka(kode, studentId)
  if (!siapTka || !diTka(h.get('x-forwarded-host') ?? h.get('host'))) await alihkanKeTampilanSiswa(studentId, (id) => `/siswa/${id}`)
  if (siapTka) redirect('/umum/persiapan')
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">Halo, {namaPendek}</h1>
        <p className="text-sm text-gray-500 mt-0.5">Kerjakan try out dan lihat perkembanganmu.</p>
      </div>
      <KartuAplikasi nama="Try Out" teks="Uji kemampuanmu lewat try out TKA." href="/umum/tryout" ikon="trophy-bk" />
      {punyaAkun ? (
        <p className="pt-2 text-center text-sm text-gray-500">
          Masuk dengan kode hanya membuka yang ada di sini. Untuk yang lain, masuk dengan email dan passwordmu.
        </p>
      ) : (
        <p className="pt-2 text-center text-sm text-gray-500">
          Ingin persiapan TKA yang lebih terarah?{' '}
          <a
            href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin tahu rencana belajar menuju TKA di Tera.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-green-700 hover:underline"
          >
            Tanya admin lewat WhatsApp
          </a>
        </p>
      )}
    </div>
  )
}
