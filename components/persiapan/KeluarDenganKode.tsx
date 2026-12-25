'use client'

import { useRef } from 'react'
import TombolKeluar from '@/components/siswa/TombolKeluar'
import UnduhKode from './UnduhKode'
import { TOMBOL_BESAR } from './LayarPenuh'

/** Keluar dari akun berkode: kodenya satu-satunya jalan masuk lagi, jadi ditunjukkan dulu. */
export default function KeluarDenganKode({ kode, nama }: { kode: string; nama: string }) {
  const lembar = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" onClick={() => lembar.current?.showModal()} className="min-h-12 w-full rounded-xl bg-white px-4 py-3 text-base font-semibold text-red-700 shadow-kartu transition in-[.siaptka]:border-slate-300! hover:bg-red-50">
        Keluar
      </button>
      <dialog
        ref={lembar}
        aria-labelledby="judul-keluar"
        onClick={(e) => e.target === lembar.current && lembar.current?.close()}
        className="mx-auto mb-0 mt-auto w-full max-w-xl rounded-t-[28px] bg-white p-0 text-center backdrop:bg-slate-900/55"
      >
        <div className="px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-6">
          <h2 id="judul-keluar" className="text-[1.375rem] leading-tight text-slate-900">Sudah simpan kodemu?</h2>
          <p className="mb-4 mt-1.5 text-base text-slate-700">Kamu perlu kode ini untuk masuk lagi.</p>
          <p className="mb-4 rounded-2xl bg-blue-50 p-3.5 text-3xl font-extrabold tracking-[5px] text-tera-tua">{kode}</p>
          <UnduhKode kode={kode} nama={nama} className={TOMBOL_BESAR}>Unduh Kode</UnduhKode>
          <TombolKeluar className="mt-3 min-h-12 w-full text-base font-extrabold text-red-700 disabled:opacity-60">Ya, Keluar</TombolKeluar>
          <button type="button" onClick={() => lembar.current?.close()} className="min-h-11 w-full text-base font-extrabold text-tera-tua underline underline-offset-4">Tidak Jadi</button>
        </div>
      </dialog>
    </>
  )
}
