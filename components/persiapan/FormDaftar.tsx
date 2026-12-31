'use client'

import { useActionState, useEffect } from 'react'
import { daftarMandiri, type KeadaanDaftar } from '@/lib/actions/daftar-tka'
import { tautanWaAdmin } from '@/lib/kontak'
import { kejadianSalah } from '@/lib/persiapan-tka/kunjungan'
import { catatSekali, contohTerakhir, saluranSesi } from './saluran-sesi'

const KOTAK = 'mt-1 block min-h-12 w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-tera focus:outline-none'

/** Formulir pendaftaran mandiri. Isian dipertahankan bila ada yang perlu dibetulkan. */
export default function FormDaftar() {
  const [k, kirim, sibuk] = useActionState<KeadaanDaftar, FormData>(daftarMandiri, { galat: null })
  const isi = k.isi
  useEffect(() => {
    if (k.sudahAda) catatSekali('sudah-ada')
    else if (k.galat) catatSekali(kejadianSalah(k.isian ?? 'lain'))
  }, [k])
  return (
    <form
      action={kirim}
      onSubmit={(e) => {
        // Diisi saat dikirim, bukan saat digambar: salurannya hanya diketahui peramban.
        const asal = e.currentTarget.elements.namedItem('asal')
        if (asal instanceof HTMLInputElement) asal.value = saluranSesi()
        const contoh = e.currentTarget.elements.namedItem('contoh')
        if (contoh instanceof HTMLInputElement) contoh.value = contohTerakhir()
      }}
      onInput={() => catatSekali('isi')}
      onInvalidCapture={(e) => {
        // Ditahan peramban sebelum terkirim (isian wajib kosong, izin belum dicentang).
        catatSekali(kejadianSalah((e.target as HTMLInputElement).name))
      }}
      className="space-y-4"
    >
      <input type="hidden" name="asal" />
      <input type="hidden" name="contoh" />
      <label className="block text-base font-bold text-slate-900">
        Nama lengkap anak
        <input name="nama" required maxLength={80} autoComplete="off" defaultValue={isi?.nama} className={KOTAK} />
      </label>
      <label className="block text-base font-bold text-slate-900">
        Sekolah <span className="font-normal text-slate-600">(boleh dikosongkan)</span>
        <input name="sekolah" maxLength={120} autoComplete="off" defaultValue={isi?.sekolah} className={KOTAK} />
      </label>
      <label className="block text-base font-bold text-slate-900">
        Nama orang tua atau wali
        <input name="wali" required maxLength={80} autoComplete="name" defaultValue={isi?.wali} className={KOTAK} />
      </label>
      <label className="block text-base font-bold text-slate-900">
        Nomor WhatsApp orang tua
        <input name="wa" required type="tel" inputMode="tel" autoComplete="tel" placeholder="0812 3456 7890" defaultValue={isi?.wa} className={KOTAK} />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          Situs
          <input name="situs" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-3 text-base leading-relaxed text-slate-800">
        <input name="setuju" type="checkbox" required defaultChecked={isi?.setuju} className="mt-1 h-5 w-5 shrink-0 accent-tera" />
        <span>
          Saya orang tua atau wali anak ini, dan mengizinkan Bimbel Tera menyimpan datanya sesuai{' '}
          <a href="/privasi" target="_blank" className="font-bold text-tera-tua underline underline-offset-4">Kebijakan Privasi</a>. Saya juga menyetujui{' '}
          <a href="/syarat" target="_blank" className="font-bold text-tera-tua underline underline-offset-4">Syarat dan Ketentuan</a>.
        </span>
      </label>
      <div aria-live="polite">
        {k.galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-base font-semibold text-red-800">{k.galat}</p>}
        {k.sudahAda && (
          <div className="space-y-2 rounded-xl bg-blue-50 px-4 py-3 text-base text-slate-900">
            <p className="font-bold">Anak ini sudah terdaftar dengan nomor itu.</p>
            <p>
              <a href="/login" className="font-bold text-tera-tua underline underline-offset-4">Masuk dengan kodenya</a>, atau{' '}
              <a href={tautanWaAdmin(`Halo Bimbel Tera, saya lupa kode peserta anak saya, ${isi?.nama ?? ''}.`)} target="_blank" rel="noopener noreferrer" className="font-bold text-tera-tua underline underline-offset-4">minta kodenya ke admin</a>.
            </p>
          </div>
        )}
      </div>
      <button type="submit" disabled={sibuk} className="tebing flex min-h-12 w-full items-center justify-center rounded-xl bg-tera px-5 py-3 text-base font-extrabold text-white disabled:opacity-80">
        {sibuk && <span className="mr-2.5 h-5 w-5 animate-spin rounded-full border-[3px] border-white/40 border-t-white" aria-hidden />}
        {sibuk ? 'Mendaftarkan…' : 'Daftar Gratis'}
      </button>
    </form>
  )
}
