'use client'

import { useRouter } from 'next/navigation'
import { useRef, useState, useTransition } from 'react'
import { tandaiBuktiDikirim } from '@/lib/actions/daftar-tka'
import { TOMBOL_KEDUA, TOMBOL_WA } from './gaya'

/**
 * Tombol bukti bayar. Statusnya baru menjadi "sedang diperiksa" sesudah orang tua menjawab "Sudah": layar ini sering dibuka
 * di HP anak, dan satu ketukan yang tidak sengaja tidak boleh mengubahnya. Bukti dari HP lain juga menandai statusnya.
 */
export default function KirimBukti({ href }: { href: string }) {
  const router = useRouter()
  const lembar = useRef<HTMLDialogElement>(null)
  const [sibuk, mulai] = useTransition()
  const [gagal, setGagal] = useState(false)
  const tutup = () => lembar.current?.close()
  const tandai = () =>
    mulai(async () => {
      setGagal(false)
      try {
        await tandaiBuktiDikirim()
        router.refresh()
      } catch {
        setGagal(true)
      }
    })
  return (
    <>
      <button type="button" onClick={() => lembar.current?.showModal()} className={TOMBOL_WA}>Kirim Bukti Lewat WhatsApp</button>
      <dialog
        ref={lembar}
        aria-labelledby="judul-bukti"
        onClick={(e) => e.target === lembar.current && tutup()}
        className="mx-auto mb-0 mt-auto w-full max-w-xl rounded-t-[28px] bg-white p-0 text-center backdrop:bg-slate-900/55"
      >
        <div className="px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-6">
          <h2 id="judul-bukti" className="text-[1.375rem] leading-7 text-slate-900">Sudah membayar?</h2>
          <p className="mb-4 mt-1.5 text-base text-slate-700">Kami periksa setelah buktinya Anda kirim.</p>
          {gagal && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-left text-base text-red-700">Statusnya belum tersimpan. Periksa internet Anda, lalu tekan lagi.</p>}
          {/* WhatsApp tetap terbuka walau penandaannya gagal. */}
          <a href={href} target="_blank" rel="noopener noreferrer" onClick={tandai} className={TOMBOL_WA}>Sudah, Kirim Bukti Dari HP Ini</a>
          <button type="button" onClick={tandai} disabled={sibuk} className={`mt-3.5 disabled:opacity-60 ${TOMBOL_KEDUA}`}>{sibuk ? 'Menyimpan…' : 'Sudah, Bukti Dikirim Dari HP Lain'}</button>
          <button type="button" onClick={tutup} className="mt-2 min-h-11 w-full text-base font-extrabold text-tera-tua underline underline-offset-4">Belum Membayar</button>
        </div>
      </dialog>
    </>
  )
}
