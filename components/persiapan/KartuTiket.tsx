import Link from 'next/link'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { HARGA_PAKET, rupiah } from '@/lib/persiapan-tka/trial'
import { Kartu } from './BerandaPersiapan'
import { TOMBOL_KEDUA, TOMBOL_UTAMA } from './gaya'

const TAKIK = 'absolute -bottom-[9px] h-4 w-4 rounded-full bg-white'

/**
 * Ajakan melanjutkan atau membuka paket: judul, kalimat, tiket berisi harga dan yang didapat, lalu tombol ke halaman bayar.
 * Dipakai banner masa gratis (tombol kedua, karena "Mulai Latihan" harus paling menonjol) dan layar terkunci (tombol utama).
 * Jumlah soalnya sama dengan kalimat di `HalamanDepan.tsx`: ubah di kedua tempat.
 */
export default function KartuTiket({ judul, isi, tryOut, utama = false }: { judul: string; isi: string[]; /** "Try Out 2 dan Try Out 3"; null bila semuanya sudah dikerjakan. */ tryOut: string | null; utama?: boolean }) {
  if (HARGA_PAKET === null) return null
  return (
    <section aria-label={`Lanjutkan ${NAMA_PRODUK}`}>
      <Kartu>
        <h2 className="text-lg font-extrabold leading-[26px] text-slate-900">{judul}</h2>
        <div className="mt-1 text-base leading-6 text-slate-700">{isi.map((x) => <p key={x}>{x}</p>)}</div>
        <div className="mt-3.5 overflow-hidden rounded-xl bg-[#e6f0ff]">
          <div className="relative border-b-2 border-dashed border-[#9dbdf5] px-4 py-3">
            <p className="text-sm font-semibold text-slate-700">Sekali bayar sampai TKA</p>
            <p className="text-[28px] font-extrabold leading-9 tracking-[-0.5px] text-tera">{rupiah(HARGA_PAKET)}</p>
            <span aria-hidden className={`${TAKIK} -left-2`} />
            <span aria-hidden className={`${TAKIK} -right-2`} />
          </div>
          <ul className="space-y-1.5 px-4 py-3.5">
            {['Latihan 15 menit sehari', '900+ soal dengan pembahasan', ...(tryOut ? [tryOut] : [])].map((x) => (
              <li key={x} className="flex items-center gap-2 text-sm font-semibold leading-[22px] text-slate-900">
                <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0060f0" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/umum/persiapan/bayar" className={`${utama ? TOMBOL_UTAMA : TOMBOL_KEDUA} mt-3.5`}>Lihat Cara Bayar</Link>
      </Kartu>
    </section>
  )
}
