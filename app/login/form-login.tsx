'use client'

import Image from 'next/image'
import { Suspense, useEffect, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { tautanWaAdmin } from '@/lib/kontak'
import { masukDenganKode } from '@/lib/actions/umum'
import { KARTU, KARTU_TEKAN } from '@/components/ui/desain'
import { TOMBOL_KEDUA } from '@/components/persiapan/gaya'
import type { Tampilan } from '@/lib/tampilan'
import { kodeDariHash, NAMA_PRODUK, PEMILIK_PRODUK } from '@/lib/persiapan-tka/merek'

/**
 * Tujuan yang aman untuk dituju setelah masuk.
 *
 * Hanya jalur relatif di dalam Tera yang diterima. Tanpa penyaringan ini,
 * `?next=https://situs-lain/...` membuat halaman login kita jadi batu loncatan
 * yang meyakinkan untuk memancing orang — mereka melihat domain Tera, masuk,
 * lalu dilempar ke tempat lain. `//` ikut ditolak karena browser membacanya
 * sebagai alamat berdomain lain.
 */
function tujuanAman(next: string | null): string {
  if (!next) return '/'
  if (!next.startsWith('/') || next.startsWith('//')) return '/'
  return next
}

/** Tombol kirim form-aksi: menyala dengan putaran dan tulisan "Memproses..." selama aksi server berjalan. */
function TombolMasukKode() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="tebing flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-tera px-5 py-3 text-base font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />}
      {pending ? 'Memproses...' : 'Masuk'}
    </button>
  )
}

function FormLogin({ tampilan, hrefLawan, daftar, tka }: { tampilan: Tampilan; hrefLawan: string | null; daftar: boolean; tka: boolean }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  // Dua cara masuk, untuk siapa pun (siswa bimbel, pelanggan, peserta umum): email dan password,
  // atau kode peserta. Tab awal dan pesan galat kode datang dari alamat (?tab=kode&galat=1), jadi
  // redirect dari tindakan masuk dengan kode kembali ke tab yang benar. `?tab=umum` (tautan lama)
  // tetap dibaca sebagai tab kode.
  const params = useSearchParams()
  // Satu cara masuk per alamat: sora = kode, app = email (lihat lib/tampilan.ts).
  const tab: 'email' | 'kode' = tampilan === 'sora' ? 'kode' : 'email'
  const galatKode = params.get('galat') === '1'
  const terlaluSering = params.get('galat') === '2'
  const gangguan = params.get('galat') === '3'
  const akunBaru = params.get('info') === 'akun'
  const supabase = createClient()

  // Tautan di pesan WhatsApp membawa kodenya sesudah `#` (`tautanMasuk`). Didengarkan juga saat berubah: tautan yang
  // ditekan ketika layar ini sudah terbuka tidak memuat ulang halaman.
  const kotakKode = useRef<HTMLInputElement>(null)
  const [terisi, setTerisi] = useState(false)
  const [orangTua, setOrangTua] = useState(false)
  useEffect(() => {
    const isi = () => {
      const h = kodeDariHash(window.location.hash)
      if (!h || !kotakKode.current) return
      kotakKode.current.value = h.kode
      setTerisi(true)
      setOrangTua(h.orangTua)
    }
    isi()
    window.addEventListener('hashchange', isi)
    return () => window.removeEventListener('hashchange', isi)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
    } else {
      // `/` menyortir tujuan menurut peran; `next` dipakai kalau pengguna
      // datang dari tautan berkas atau halaman tertentu dan harus kembali ke
      // sana, bukan ke berandanya.
      const next = new URLSearchParams(window.location.search).get('next')
      window.location.href = tujuanAman(next)
      return // tombol tetap "Memproses..." sampai halaman berpindah
    }
    setLoading(false)
  }

  return (
    <div className={tab === 'kode' ? `tampilan-siswa flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 py-8 ${tka ? 'siaptka' : ''}` : 'min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50/30'}>
      <div className={tab === 'kode' ? `${KARTU} w-full max-w-md p-6` : 'w-full max-w-md bg-white rounded-2xl shadow-xl shadow-gray-200/80 p-8'}>
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <Image src="/logo-icon.png" alt="Bimbel Tera" width={32} height={32} />
            <h1 className="text-2xl font-bold text-gray-900">{tka ? NAMA_PRODUK : 'Bimbel Tera'}{tka && <span className="ml-1.5 text-sm font-semibold text-slate-600">{PEMILIK_PRODUK}</span>}</h1>
          </div>
        </div>

        {tab === 'kode' ? (
          <form action={masukDenganKode} className="space-y-4">
            {orangTua && <input type="hidden" name="ke" value="orang-tua" />}
            <div>
              <label htmlFor="kode" className="mb-1.5 block text-base font-bold text-slate-900">Kode siswa</label>
              <input
                ref={kotakKode}
                id="kode"
                name="kode"
                required
                autoComplete="off"
                autoCapitalize="characters"
                placeholder="6 huruf dan angka"
                className="min-h-12 w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-lg font-bold uppercase tracking-widest text-slate-900 placeholder:text-base placeholder:font-semibold placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-500 focus:border-tera focus:outline-none"
              />
            </div>
            <div aria-live="polite">
              {terisi && !terlaluSering && !gangguan && !galatKode && <p className="text-base font-semibold text-slate-700">{orangTua ? 'Kodenya' : 'Kodemu'} sudah terisi. Tekan Masuk.</p>}
            </div>
            {terlaluSering && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-base font-semibold text-red-700">Terlalu banyak percobaan. Tunggu beberapa menit, lalu coba lagi.</p>
            )}
            {gangguan && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-base font-semibold text-red-700">Sambungan sedang terganggu. Kodemu belum diperiksa, coba masuk lagi.</p>
            )}
            {galatKode && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-base font-semibold text-red-700">Kode tidak dikenal. Periksa lagi kodenya, atau hubungi admin.</p>
            )}
            <TombolMasukKode />
            {daftar && (
              <a href="/coba" className={tka ? TOMBOL_KEDUA : `flex min-h-12 w-full items-center justify-center px-3 text-center text-base font-extrabold text-tera-tua ${KARTU_TEKAN}`}>
                Daftar Gratis
              </a>
            )}
            <p className="text-center text-base text-slate-700">
              Lupa kode?{' '}
              <a
                href={tautanWaAdmin('Halo admin Bimbel Tera, saya lupa kode siswa saya.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-bold text-tera-tua underline underline-offset-4"
              >
                Hubungi admin
              </a>
            </p>
          </form>
        ) : (
        <>
        {akunBaru && (
          <p className="mb-4 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg">
            Akun dibuat. Masuk dengan email dan password barumu.
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="email@kamu.com"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            aria-busy={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:cursor-not-allowed transition-colors disabled:bg-blue-400"
          >
            {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />}
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        {/* Tidak ada reset password mandiri: siapa pun yang tahu sebuah email bisa
            mengembalikan password pemiliknya. Yang lupa menghubungi admin, yang
            mereset dari panel admin. Emailnya ikut terisi di pesan bila sudah diketik. */}
        <p className="mt-5 text-center text-sm text-gray-500">
          Lupa password?{' '}
          <a
            href={tautanWaAdmin(
              email.trim()
                ? `Halo admin Bimbel Tera, saya lupa password akun saya. Email saya: ${email.trim()}`
                : 'Halo admin Bimbel Tera, saya lupa password akun saya.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Hubungi admin
          </a>
        </p>
        </>
        )}
        {hrefLawan && (
          <div className="mt-6 border-t border-gray-100 pt-4">
            <p className="mb-2 text-center text-sm text-gray-500">
              {tampilan === 'sora' ? 'Orang tua atau wali?' : 'Siswa?'}
            </p>
            <a
              href={hrefLawan}
              className="block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
            >
              {tampilan === 'sora' ? 'Masuk dengan email' : 'Masuk dengan kode'}
            </a>
          </div>
        )}
      </div>
      {tab === 'kode' && (
        <p className="mt-2 flex flex-wrap justify-center gap-x-5 text-sm text-slate-600">
          <a href="/privasi" className="inline-flex min-h-11 items-center underline underline-offset-4">Kebijakan Privasi</a>
          {tka && <a href="/syarat" className="inline-flex min-h-11 items-center underline underline-offset-4">Syarat dan Ketentuan</a>}
        </p>
      )}
    </div>
  )
}

export default function FormLoginHalaman({ tampilan, hrefLawan, daftar, tka }: { tampilan: Tampilan; hrefLawan: string | null; /** Tampilkan pintu daftar mandiri (hanya di alamat tka.). */ daftar: boolean; /** Halaman dibuka dari alamat tka. */ tka: boolean }) {
  return (
    <Suspense fallback={null}>
      <FormLogin tampilan={tampilan} hrefLawan={hrefLawan} daftar={daftar} tka={tka} />
    </Suspense>
  )
}
