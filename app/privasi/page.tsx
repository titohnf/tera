import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { NOMOR_WA_ADMIN, tautanWaAdmin } from '@/lib/kontak'
import { ALAMAT_PRODUK, NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

export const metadata: Metadata = {
  title: `Kebijakan Privasi · ${NAMA_PRODUK} by Bimbel Tera`,
  description: `Data anak dan orang tua yang disimpan ${NAMA_PRODUK} dan try out Bimbel Tera, untuk apa, dan hak orang tua.`,
  alternates: { canonical: `${ALAMAT_PRODUK}/privasi` },
}

const BAGIAN: [string, string[]][] = [
  ['Data yang kami simpan', [
    'Nama anak, jenjang, dan sekolah bila diisi.',
    'Nama dan nomor WhatsApp orang tua atau wali.',
    'Jawaban, nilai, dan waktu pengerjaan try out serta latihan.',
    'Nomor WhatsApp dan jenjang anak, bila Anda minta dikabari saat pelajaran lain siap.',
    'Jumlah kunjungan ke halaman depan dan formulir pendaftaran per hari, beserta asalnya (misalnya WhatsApp atau Instagram), jenis perangkatnya (HP atau laptop), bagian yang dilihat, dan isian formulir yang belum benar, tanpa isinya. Yang disimpan hanya jumlahnya, bukan siapa yang berkunjung.',
    'Untuk halaman contoh soal: jumlah kunjungan per topik, serta jumlah tombol "Cek jawaban" dan "Daftar" yang ditekan. Jawaban yang dipilih tidak disimpan.',
    'Asal Anda datang saat mendaftar, misalnya WhatsApp atau Instagram, dan halaman contoh soal yang dibuka sebelumnya.',
    'Kapan halaman cara bayar pertama kali dibuka.',
    'Catatan pembayaran paket: jumlah, tanggal, dan caranya. Kami tidak menyimpan nomor kartu atau PIN.',
  ]],
  ['Untuk apa', [
    'Menyusun latihan yang sesuai kemampuan anak dan menampilkan hasilnya.',
    'Mengabari orang tua tentang latihan, hasil, dan paket lewat WhatsApp.',
    'Mengetahui dari mana orang tua mengenal kami.',
    'Memperbaiki soal, misalnya soal yang terlalu banyak dijawab salah.',
  ]],
  ['Siapa yang bisa melihat', [
    'Siapa pun yang memegang kode peserta anak. Simpan kodenya seperti kata sandi.',
    'Admin dan tutor Bimbel Tera yang mengurus peserta.',
    'Penyedia layanan tempat aplikasi dan datanya disimpan, hanya untuk menjalankan aplikasi. Servernya bisa berada di luar Indonesia.',
    'Kami tidak menjual data anak dan tidak memakainya untuk iklan pihak lain.',
  ]],
  ['Hak orang tua', [
    'Data anak didaftarkan oleh atau dengan izin orang tua atau walinya.',
    'Orang tua boleh meminta melihat, membetulkan, atau menghapus data anaknya, juga meminta kode baru bila kodenya tersebar.',
    'Data yang dihapus tidak bisa dikembalikan. Catatan pembayaran bisa tetap kami simpan untuk pembukuan.',
  ]],
]

/** Penjelasan privasi untuk orang tua. Publik, tanpa login. Isinya harus sesuai dengan yang benar-benar disimpan. */
export default function Privasi() {
  return (
    <div className="tampilan-siswa min-h-screen bg-white">
      <main className="mx-auto max-w-xl space-y-6 px-4 py-8 text-slate-800 sm:px-6">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2">
          <Image src="/logo-icon.png" alt="" width={28} height={28} />
          <span className="text-lg font-bold text-slate-900">Bimbel Tera</span>
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Kebijakan Privasi</h1>
          <p className="mt-1 text-base leading-relaxed">Berlaku untuk try out dan SiapTKA. Diperbarui 31 Desember 2026.</p>
        </div>
        {BAGIAN.map(([judul, isi]) => (
          <section key={judul}>
            <h2 className="text-lg font-extrabold text-slate-900">{judul}</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed">
              {isi.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="text-base leading-relaxed">
          Pertanyaan atau permintaan: <a className="font-bold text-tera-tua underline underline-offset-4" href={tautanWaAdmin('Halo Bimbel Tera, saya ingin bertanya tentang data anak saya.')} target="_blank" rel="noopener noreferrer">WhatsApp +{NOMOR_WA_ADMIN}</a>
        </p>
      </main>
    </div>
  )
}
