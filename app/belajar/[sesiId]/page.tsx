import { redirect } from 'next/navigation'
import { alamatMisi } from '@/lib/belajar/alamat-misi'
import { batasWaktuSesi, keadaanSesi, paketSesi, pemilikSesi } from '@/lib/belajar/sesi'
import { paketTopikSesi } from '@/lib/belajar/topik-peta'
import { probeSesi } from '@/lib/belajar/retest'
import { menitTanpaJeda } from '@/lib/belajar/beban'
import { namaPaketAnak } from '@/lib/belajar/nama-paket'
import PelariSesi from '@/components/belajar/PelariSesi'
import JudulSesi from '@/components/belajar/JudulSesi'
import PulangKe from '@/components/belajar/PulangKe'

/**
 * Satu sesi latihan, dengan alamatnya sendiri.
 *
 * Rute ini TIDAK memanggil `belajarContext()`, dan itu bukan kelalaian: konteks
 * itu menjawab "atas nama siapa" dari `?anak=`, sementara sebuah sesi sudah tahu
 * miliknya siapa. Menanyakannya dua kali berarti membuka kemungkinan dua
 * jawaban yang berbeda — tautan yang disalin-tempel menyandingkan id sesi
 * seorang anak dengan id anak lain, dan halamannya harus mengurus perselisihan
 * yang seharusnya tidak pernah ada.
 *
 * Penjaganya `practice_session_owner()`, yang memakai gerbang yang sama persis
 * dengan seluruh RPC `practice_*`: null berarti sesi itu bukan milik pemanggil
 * ATAU tidak ada, dan keduanya berakhir sama. Membedakannya di layar berarti
 * memberi tahu orang asing bahwa sebuah id sesi itu nyata.
 */
export default async function SesiLatihan({
  params,
}: {
  params: Promise<{ sesiId: string }>
}) {
  const { sesiId } = await params

  const pemilik = await pemilikSesi(sesiId)
  if (!pemilik) redirect('/belajar')

  // `profile_id` seorang pelajar keluarga adalah id profil ANAKNYA — persis
  // yang dibutuhkan `?anak=` untuk kembali ke daftar mapel atas nama yang sama.
  // Untuk pelanggan langganan ia id dirinya sendiri, dan `belajarContext()`
  // memang mengabaikan `?anak=` untuk role `mandiri`, jadi satu bentuk tautan
  // cukup untuk keduanya.
  const kembali = pemilik.profileId ? `/belajar?anak=${pemilik.profileId}` : '/belajar'

  const [soal, paket, petaPaket, batasWaktu, probe, menitCekIn] = await Promise.all([
    keadaanSesi(sesiId),
    paketSesi(sesiId),
    paketTopikSesi(sesiId),
    batasWaktuSesi(sesiId),
    probeSesi(sesiId),
    menitTanpaJeda(),
  ])
  if (soal.length === 0) redirect('/belajar')

  // Semua soal sudah terjawab — yang tersisa memang halaman hasilnya. Ini jalur
  // yang dilewati orang yang menutup tab tepat sesudah soal terakhir.
  if (soal.every(s => s.sudahDijawab)) redirect(`/belajar/${sesiId}/hasil`)

  // KE TEMPAT SESI INI DIBUKA, bukan ke beranda. Aturannya sama persis dengan
  // layar hasil, dan memang harus: dua layar yang berurutan di satu perjalanan
  // tidak boleh punya dua jalan pulang yang berbeda.
  //
  // Tanpa ini panah kembali di header jatuh ke "/" — nilai bawaan `KepalaBelajar`
  // untuk layar yang tidak menyebutkan tujuannya. Beranda portal bukan halaman
  // sebelumnya bagi siapa pun: anak jalur Misi mengetuk barisnya di peta lalu
  // langsung mendarat di soal, jadi yang ia tinggalkan peta itu, bukan beranda.
  const pulangKe =
    paket && pemilik.profileId
      ? `/belajar?anak=${pemilik.profileId}&topik=${paket.groupId}`
      : paket
        ? `/belajar?topik=${paket.groupId}`
        : petaPaket || probe
          ? alamatMisi(pemilik.milikSendiri ? undefined : pemilik.profileId)
          : kembali

  return (
    <div className="space-y-4">
      <PulangKe href={pulangKe} />
      {/* Nama paket jadi judul bilah; panah di bilah itu satu-satunya jalan keluar
          (ke tempat yang sama dengan yang dulu dilayani tautan "Keluar"). */}
      <JudulSesi
        keluarKe={pulangKe}
        judul={
          probe
            ? `Pengecekan Ulang — ${probe.nama}`
            : paket
              ? `Paket ${paket.nomor}`
              : petaPaket
                ? namaPaketAnak(petaPaket)
                : 'Latihan'
        }
      />

      <PelariSesi
        sesiId={sesiId}
        soal={soal}
        batasWaktu={batasWaktu}
        menitTanpaJeda={menitCekIn}
        anak={pemilik.profileId ?? undefined}
      />
    </div>
  )
}
