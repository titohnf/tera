import { jenjangPeserta } from '@/lib/tryout/jenjang-anak'
import { alihkanKeTampilanSiswa, umumContext } from '@/lib/umum'
import { tautanWaAdmin } from '@/lib/kontak'
import KartuAplikasi from '@/components/apps/KartuAplikasi'
import { muatPosisi, statusRencana } from '@/lib/persiapan-tka/data'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

/**
 * Beranda peserta umum (masuk dengan kode): khusus persiapan TKA: latihan harian (atau tawarannya) dan Try Out
 * (laporannya ada di dalamnya). Misi dan Materi sengaja tidak ditampilkan di sini sampai isinya lengkap.
 */
export default async function BerandaUmum() {
  const { namaPendek, punyaAkun, studentId, kode, nama } = await umumContext()
  await alihkanKeTampilanSiswa(studentId, (id) => `/siswa/${id}`)
  const [status, jenjang] = await Promise.all([statusRencana(kode), jenjangPeserta(kode)])
  const punyaRencana = status === 'aktif'
  // Paketnya baru untuk Matematika SD: ditawarkan kepada peserta SD, atau siapa pun yang punya hasil Try Out itu.
  const bisaDitawari = !punyaRencana && (status === 'jeda' || jenjang === 'SD' || (await muatPosisi(kode)) !== null)
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">Halo, {namaPendek}</h1>
        <p className="text-sm text-gray-500 mt-0.5">{punyaRencana ? 'Mulai dari latihan harianmu, ya.' : 'Kerjakan try out dan lihat perkembanganmu.'}</p>
      </div>

      {punyaRencana && (
        <KartuAplikasi nama={NAMA_PRODUK} teks="Latihan harian 15 menit yang disesuaikan dengan hasil try out-mu." href="/umum/persiapan" ikon="memo-bk" />
      )}
      {bisaDitawari && (
        <KartuAplikasi nama={NAMA_PRODUK} keterangan={status === 'jeda' ? 'Dijeda' : 'Coba gratis'} teks="Latihan harian Matematika yang disusun dari hasil try out-mu." href="/umum/persiapan" ikon="memo-bk" />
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
