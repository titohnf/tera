import { NOMOR_WA_ADMIN } from '@/lib/kontak'
import TombolSalin from './TombolSalin'

const NOMOR = `0${NOMOR_WA_ADMIN.slice(2)}`

/** Nomor admin yang bisa disalin: bukti bayar sering ada di HP lain, bukan di HP yang menampilkan layar ini. */
export default function KotakWaAdmin() {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-100 px-3.5 py-3">
      <div>
        <p className="text-sm font-bold text-slate-600">WhatsApp admin</p>
        <p className="whitespace-nowrap text-xl font-extrabold tabular-nums text-slate-900">{NOMOR.replace(/(\d{4})(?=\d)/g, '$1-')}</p>
      </div>
      <TombolSalin nilai={NOMOR} label="Salin nomor WhatsApp admin" />
    </div>
  )
}
