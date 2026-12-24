'use client'

import { useFormStatus } from 'react-dom'

/** Tombol kirim untuk formulir satu tombol: mati selama diproses, jadi tidak terkirim dua kali. */
export default function TombolAksi({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className="tebing flex min-h-12 w-full items-center justify-center rounded-xl bg-tera px-5 py-3 text-base font-extrabold text-white disabled:opacity-50">
      {pending ? 'Menyiapkan…' : children}
    </button>
  )
}
