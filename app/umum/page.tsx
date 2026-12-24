import { alihkanKeTampilanSiswa, umumContext } from '@/lib/umum'
import { tautanWaAdmin } from '@/lib/kontak'
import KartuAplikasi from '@/components/apps/KartuAplikasi'
import { adaRencana, muatPosisi } from '@/lib/persiapan-tka/data'

/**
 * Beranda peserta umum (masuk dengan kode): khusus persiapan TKA: latihan harian (atau tawarannya) dan Try Out
 * (laporannya ada di dalamnya). Misi dan Materi sengaja tidak ditampilkan di sini sampai isinya lengkap.
 */
export default async function BerandaUmum() {
  const { namaPendek, punyaAkun, studentId, kode, nama } = await umumContext()
  await alihkanKeTampilanSiswa(studentId, (id) => `/siswa/${id}`)
  const punyaRencana = await adaRencana(kode)
  // Paketnya baru untuk Matematika SD, jadi hanya ditawarkan kepada peserta yang punya hasil Try Out itu.
  const bisaDitawari = !punyaRencana && (await muatPosisi(kode)) !== null
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">Halo, {namaPendek}</h1>
        <p className="text-sm text-gray-500 mt-0.5">{punyaRencana ? 'Mulai dari latihan harianmu, ya.' : 'Kerjakan try out dan lihat perkembanganmu.'}</p>
      </div>

      {punyaRencana && (
        <KartuAplikasi nama="Persiapan TKA" teks="Latihan harian 15 menit yang disesuaikan dengan hasil try out-mu." href="/umum/persiapan" ikon="memo-bk" />
      )}
      {bisaDitawari && (
        <KartuAplikasi nama="Persiapan TKA" keterangan="Belum aktif" teks="Latihan harian yang disusun dari hasil try out-mu. Lihat isinya." href="/umum/persiapan" ikon="memo-bk" />
      )}
      <KartuAplikasi nama="Try Out" teks="Uji kemampuanmu lewat try out TKA." href="/umum/tryout" ikon="trophy-bk" />

      {punyaAkun ? (
        <p className="pt-2 text-center text-sm text-gray-500">
          Masuk dengan kode hanya membuka yang ada di sini. Untuk yang lain, masuk dengan email dan passwordmu.
        </p>
      ) : punyaRencana || bisaDitawari ? null : (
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
