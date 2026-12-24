import type { Metadata } from 'next'
import Image from 'next/image'
import FormDaftar from '@/components/persiapan/FormDaftar'
import { KARTU } from '@/components/ui/desain'
import { tautanWaAdmin } from '@/lib/kontak'
import { tryOut1Terbuka } from '@/lib/persiapan-tka/data'
import { hitungWaktu, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { HARGA_PAKET, HARI_MINIMAL_TRIAL, LAMA_TRIAL_HARI, rupiah, tanggalPanjang } from '@/lib/persiapan-tka/trial'

export const metadata: Metadata = {
  title: 'Coba gratis Persiapan TKA Matematika SD · Bimbel Tera',
  description: `Try out dan latihan harian Matematika kelas 6, gratis ${LAMA_TRIAL_HARI} hari.`,
}
export const dynamic = 'force-dynamic'

/** Pendaftaran mandiri untuk orang tua. Publik. Harga disebut di sini, bukan baru sesudah anaknya terbiasa. */
export default async function Coba() {
  const terbuka = await tryOut1Terbuka()
  const hariIni = new Date(new Date().getTime() + 7 * 3600e3).toISOString().slice(0, 10)
  const masihBisa = (hitungWaktu(hariIni, TANGGAL_TKA_SD_2027, hariIni).hariLagi ?? 0) >= HARI_MINIMAL_TRIAL
  const langkah = [
    'Daftar dan simpan kode masuk anak.',
    'Anak mengerjakan Try Out 1: 30 soal, paling lama 75 menit.',
    ...(masihBisa ? [`Latihan harian sekitar 15 menit, disusun dari hasilnya. Gratis ${LAMA_TRIAL_HARI} hari.`] : ['Hasil dan pembahasannya langsung bisa dibaca.']),
  ]
  return (
    <div className="tampilan-siswa min-h-screen bg-slate-100">
      <main className="mx-auto max-w-xl space-y-4 px-4 py-6 sm:px-6 sm:py-10">
        <div className="flex items-center gap-2">
          <Image src="/logo-icon.png" alt="" width={28} height={28} />
          <p className="text-lg font-bold text-slate-900">Bimbel Tera</p>
        </div>
        <div>
          <h1 className="text-2xl font-extrabold leading-tight text-slate-900">Persiapan TKA Matematika SD</h1>
          <p className="mt-1 text-base leading-relaxed text-slate-700">Untuk siswa kelas 6. Diisi oleh orang tua atau wali.</p>
        </div>
        <ol className={`${KARTU} list-decimal space-y-1.5 p-5 pl-9 text-base leading-relaxed text-slate-800`}>
          {langkah.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
        <div className="space-y-1 rounded-xl bg-blue-50 px-5 py-4 text-base leading-relaxed text-slate-900">
          <p className="font-extrabold">Anak pernah ikut Try Out di Tera?</p>
          <p>Tidak perlu mendaftar lagi. <a href="/login" className="font-bold text-tera-tua underline underline-offset-4">Masuk dengan kode lamanya</a> supaya hasil try out-nya langsung dipakai.</p>
        </div>
        <div className={`${KARTU} p-5`}>
          {terbuka ? (
            <FormDaftar />
          ) : (
            <div className="space-y-3">
              <p className="text-base font-extrabold text-slate-900">Pendaftaran sedang ditutup</p>
              <a href={tautanWaAdmin('Halo Bimbel Tera, kapan pendaftaran Persiapan TKA Matematika SD dibuka lagi?')} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-base font-bold text-tera-tua underline underline-offset-4">Tanya admin lewat WhatsApp</a>
            </div>
          )}
        </div>
        {masihBisa && HARGA_PAKET !== null && (
          <p className="text-base leading-relaxed text-slate-700">
            Sesudah masa gratis, latihannya berhenti sendiri. Bila ingin lanjut, biayanya {rupiah(HARGA_PAKET)} sekali bayar sampai TKA {tanggalPanjang(TANGGAL_TKA_SD_2027)}. Tidak ada tagihan otomatis.
          </p>
        )}
        <a href="/login" className="flex min-h-11 items-center justify-center text-base font-bold text-tera-tua underline underline-offset-4">Sudah punya kode? Masuk</a>
      </main>
    </div>
  )
}
