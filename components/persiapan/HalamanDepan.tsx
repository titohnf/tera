import Image from 'next/image'
import { KARTU, TombolTebing } from '@/components/ui/desain'
import { tautanWaAdmin } from '@/lib/kontak'
import { TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { HARGA_PAKET, LAMA_TRIAL_HARI, masihBisaTrial, rupiah, tanggalPanjang } from '@/lib/persiapan-tka/trial'

const TAUTAN = 'font-bold text-tera-tua underline underline-offset-4'
const JUDUL = 'text-[22px] font-extrabold leading-7 text-slate-900'
const ISI = 'text-base leading-relaxed text-slate-700'

/** Halaman depan tka.bimbeltera.com untuk orang tua yang belum masuk. Contohnya diambil dari latihan dan halaman orang tua yang sebenarnya. */
export default function HalamanDepan() {
  const trial = masihBisaTrial(new Date())
  const langkah = [
    { judul: 'Daftar, lalu simpan kodenya', isi: 'Anak masuk memakai kode itu, lewat browser di HP atau laptop.' },
    { judul: 'Anak mengerjakan Try Out 1', isi: '30 soal, paling lama 75 menit. Nilai dan pembahasannya langsung keluar.' },
    ...(trial ? [{ judul: 'Latihan sekitar 15 menit sehari', isi: 'Satu sesi pendek dari topik yang perlu dilatih, dengan hari istirahat.' }] : []),
  ]
  const tanya = [
    {
      t: 'Anak pernah ikut Try Out di Tera?',
      j: <>Tidak perlu mendaftar lagi. <a href="/login" className={TAUTAN}>Masuk dengan kode lamanya</a> supaya hasilnya langsung dipakai.</>,
    },
    { t: 'Apakah nilainya pasti naik?', j: 'Kami tidak menjanjikan nilai tertentu. Kemajuannya bisa Anda lihat per topik dan lewat dua Tes Perkembangan.' },
    { t: 'Ada mapel lain?', j: 'Paket ini khusus Matematika SD.' },
  ]
  return (
    <div className="tampilan-siswa min-h-screen bg-slate-100">
      <div className="bg-white">
        <header className="mx-auto flex max-w-xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <Image src="/logo-icon.png" alt="" width={28} height={28} />
            <p className="text-lg font-extrabold text-slate-900">Bimbel Tera</p>
          </div>
          <a href="/login" className={`flex min-h-11 items-center px-1 text-base ${TAUTAN}`}>Masuk</a>
        </header>
        <section className="mx-auto max-w-xl space-y-4 px-4 pb-7 pt-5 sm:px-6">
          <p className="text-base font-extrabold text-tera-tua">Persiapan TKA Matematika SD</p>
          <h1 className="text-balance text-[32px] font-extrabold leading-[1.2] tracking-tight text-slate-900">
            {trial ? 'Latihan 15 menit sehari, dari soal yang masih sulit bagi anak Anda' : 'Coba satu try out TKA, lengkap dengan pembahasannya'}
          </h1>
          <p className="text-[17px] leading-relaxed text-slate-700">
            {trial ? 'Untuk siswa kelas 6. Anak mengerjakan satu try out, lalu latihan hariannya disusun dari hasilnya.' : 'Untuk siswa kelas 6. Yang dibuka sekarang hanya Try Out 1.'}
          </p>
          <TombolTebing href="/coba">Daftar gratis</TombolTebing>
          {trial && <p className={`text-center ${ISI}`}>Gratis {LAMA_TRIAL_HARI} hari. Tidak ada tagihan otomatis.</p>}
        </section>
      </div>
      <main className="mx-auto max-w-xl space-y-9 px-4 pb-4 pt-8 sm:px-6">
        <section className="space-y-3.5">
          <h2 className={JUDUL}>Tiap soal langsung dibahas</h2>
          <div className={`${KARTU} p-5`}>
            <p className="mb-1.5 text-sm text-slate-600">Contoh dari latihan harian</p>
            <p className="text-lg leading-7 text-slate-900">Lingkaran termasuk bangun datar yang tidak memiliki sudut.</p>
            <div className="my-3.5 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border-2 border-green-700 bg-green-50 px-3 py-2.5">
                <p className="text-base font-extrabold text-slate-900">Benar</p>
                <p className="text-sm text-green-800">✓ Jawaban benar</p>
              </div>
              <div className="rounded-xl border-2 border-slate-200 px-3 py-2.5">
                <p className="text-base font-extrabold text-slate-900">Salah</p>
              </div>
            </div>
            <p className="text-base font-extrabold text-slate-900">Pembahasan</p>
            <p className={ISI}>Lingkaran memiliki sisi lengkung tanpa sudut sama sekali.</p>
          </div>
        </section>
        <section className="space-y-4">
          <h2 className={JUDUL}>Cara kerjanya</h2>
          <ol className="space-y-4">
            {langkah.map((l, i) => (
              <li key={l.judul} className="flex gap-3.5">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-extrabold text-tera-tua">{i + 1}</span>
                <div>
                  <p className="text-[17px] font-extrabold leading-relaxed text-slate-900">{l.judul}</p>
                  <p className={ISI}>{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        {trial && (
          <section className="space-y-3.5">
            <h2 className={JUDUL}>Anda bisa melihat kemajuannya</h2>
            <p className={ISI}>Ada halaman khusus orang tua, dibuka dengan kode anak.</p>
            <div className={`${KARTU} px-5 pb-2 pt-4`}>
              <p className="mb-2.5 text-sm text-slate-600">Contoh tampilan</p>
              <dl>
                {[['Hari latihan', '11 hari'], ['Soal dikerjakan', '94 soal'], ['Sedang dilatih', 'Membandingkan dan mengurutkan pecahan']].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-t border-slate-200 py-2.5 text-base">
                    <dt className="text-slate-600">{k}</dt>
                    <dd className="text-right font-extrabold text-slate-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}
        {trial && HARGA_PAKET !== null && (
          <section className="space-y-3.5">
            <h2 className={JUDUL}>Biaya</h2>
            <div className={`${KARTU} p-5`}>
              <p className="text-lg font-extrabold text-slate-900">{LAMA_TRIAL_HARI} hari pertama gratis</p>
              <p className={ISI}>Sesudah itu latihannya berhenti sendiri.</p>
              <p className="mt-4 border-t border-slate-200 pt-4 text-lg font-extrabold text-slate-900">Lanjut sampai TKA: {rupiah(HARGA_PAKET)}</p>
              <p className={ISI}>Sekali bayar, berlaku sampai TKA {tanggalPanjang(TANGGAL_TKA_SD_2027)}.</p>
            </div>
          </section>
        )}
        <section className="space-y-4">
          <h2 className={JUDUL}>Yang sering ditanyakan</h2>
          {tanya.map((x) => (
            <div key={x.t}>
              <p className="text-base font-extrabold text-slate-900">{x.t}</p>
              <p className={ISI}>{x.j}</p>
            </div>
          ))}
        </section>
        <div className="space-y-3">
          <TombolTebing href="/coba">Daftar gratis</TombolTebing>
          <a href="/login" className={`flex min-h-11 items-center justify-center text-base ${TAUTAN}`}>Sudah punya kode? Masuk</a>
        </div>
      </main>
      <footer className="flex justify-center gap-6 px-4 pb-6 text-sm text-slate-600">
        <a href="/privasi" className="inline-flex min-h-11 items-center underline underline-offset-4">Privasi peserta</a>
        <a href={tautanWaAdmin('Halo Bimbel Tera, saya ingin bertanya tentang Persiapan TKA Matematika SD.')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">Tanya admin</a>
      </footer>
    </div>
  )
}
