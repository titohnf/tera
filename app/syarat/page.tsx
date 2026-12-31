import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ALAMAT_PRODUK, NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { HARGA_PAKET, HARI_MINIMAL_TRIAL, LAMA_TRIAL_HARI, rupiah } from '@/lib/persiapan-tka/trial'
import { NOMOR_WA_ADMIN, tautanWaAdmin } from '@/lib/kontak'

export const metadata: Metadata = {
  title: `Syarat dan Ketentuan · ${NAMA_PRODUK}`,
  description: `Ketentuan pendaftaran, masa coba gratis, dan pembayaran ${NAMA_PRODUK} untuk latihan TKA Matematika SD.`,
  alternates: { canonical: `${ALAMAT_PRODUK}/syarat` },
}

const BAGIAN: [string, string[]][] = [
  ['Tentang layanan', [
    `${NAMA_PRODUK} adalah latihan soal mandiri dari Bimbel Tera untuk persiapan TKA Matematika SD. Tidak ada kelas langsung dengan guru.`,
    `${NAMA_PRODUK} bukan layanan resmi pemerintah dan bukan penyelenggara TKA.`,
    'Hasil try out dan latihan adalah gambaran belajar, bukan perkiraan atau jaminan nilai TKA.',
  ]],
  ['Pendaftaran dan kode peserta', [
    'Anak didaftarkan oleh atau dengan izin orang tua atau walinya, dengan data yang benar.',
    'Satu kode peserta dipakai untuk satu anak. Simpan kodenya dan jangan dibagikan ke orang lain.',
  ]],
  ['Masa coba gratis', [
    `Latihan bisa dicoba gratis selama ${LAMA_TRIAL_HARI} hari, dihitung sejak anak mengerjakan latihan harian pertamanya.`,
    `Bila rencana latihannya dibuat kurang dari ${HARI_MINIMAL_TRIAL} hari sebelum TKA, masa gratis itu tidak tersedia. Try Out 1 tetap gratis, dan sisanya terbuka setelah pembayaran.`,
    'Setelah masa coba selesai, latihan berhenti sendiri. Tidak ada tagihan otomatis.',
  ]],
  ['Pembayaran', [
    ...(HARGA_PAKET === null ? [] : [`Harga paket Matematika SD ${rupiah(HARGA_PAKET)}, dibayar sekali dan berlaku sampai TKA.`]),
    `${NAMA_PRODUK} gratis selama anak masih menjadi siswa Bimbel Tera.`,
    'Pembayaran lewat QRIS atau transfer bank. Paket dilanjutkan setelah admin memeriksa pembayarannya.',
    'Pembayaran tidak dapat dikembalikan. Pastikan anak cocok dengan latihannya selama masa coba gratis.',
  ]],
  ['Penggunaan soal dan pembahasan', [
    'Soal, pembahasan, dan ringkasan materi hanya untuk belajar anak yang terdaftar.',
    'Isinya tidak boleh diperjualbelikan atau disebarkan tanpa izin Bimbel Tera.',
  ]],
  ['Perubahan', [
    'Jadwal TKA mengikuti ketetapan pemerintah. Bila berubah, jadwal latihan kami sesuaikan.',
    'Bila ketentuan ini berubah, versi terbarunya kami tampilkan di halaman ini.',
  ]],
]

/** Syarat dan ketentuan SiapTKA. Publik, tanpa login. Isinya harus sesuai dengan aturan yang berlaku di aplikasi. */
export default function Syarat() {
  return (
    <div className="tampilan-siswa min-h-screen bg-white">
      <main className="mx-auto max-w-xl space-y-6 px-4 py-8 text-slate-800 sm:px-6">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2">
          <Image src="/logo-icon.png" alt="" width={28} height={28} />
          <span className="text-lg font-bold text-slate-900">{NAMA_PRODUK}</span>
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Syarat dan Ketentuan</h1>
          <p className="mt-1 text-base leading-relaxed">Berlaku untuk {NAMA_PRODUK}. Diperbarui 25 Desember 2026.</p>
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
          Data anak dijelaskan di <a className="font-bold text-tera-tua underline underline-offset-4" href="/privasi">Kebijakan Privasi</a>. Pertanyaan: <a className="font-bold text-tera-tua underline underline-offset-4" href={tautanWaAdmin('Halo Bimbel Tera, saya ingin bertanya tentang syarat dan ketentuan SiapTKA.')} target="_blank" rel="noopener noreferrer">WhatsApp +{NOMOR_WA_ADMIN}</a>
        </p>
      </main>
    </div>
  )
}
