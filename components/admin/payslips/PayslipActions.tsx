'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { sendPayslip, markPayslipPaid, deletePayslip, type HasilAksiSlip } from '@/lib/actions/admin/payslips'
import { sudahDibayar } from '@/lib/payslip-bayar'
import type { PayslipRow } from '@/lib/types/database'

export default function PayslipActions({ payslip }: { payslip: PayslipRow }) {
  const [ref, setRef] = useState(payslip.payment_reference ?? '')
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  // Pertanyaan konfirmasi dari server (slip berisi sesi yang belum disetujui),
  // beserta cara mengulang aksinya dengan konfirmasi.
  const [tanya, setTanya] = useState<{ pesan: string; ulang: () => void } | null>(null)
  const router = useRouter()

  /**
   * `action` menerima `konfirmasi`: aksi slip draf bisa menjawab "perlu
   * konfirmasi" atau menolak dengan alasan (lihat lib/slip-kelayakan.ts).
   * Aksi lain mengabaikan argumennya.
   */
  function run(action: (konfirmasi: boolean) => Promise<HasilAksiSlip | void>, konfirmasi = false) {
    setError(null)
    setTanya(null)
    startTransition(async () => {
      try {
        const hasil = await action(konfirmasi)
        if (hasil?.error) setError(hasil.error)
        else if (hasil?.perluKonfirmasi) {
          setTanya({ pesan: hasil.perluKonfirmasi, ulang: () => run(action, true) })
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
      }
    })
  }

  const kotakTanya = tanya && (
    <div className="text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-3 space-y-2">
      <p>{tanya.pesan}</p>
      <div className="flex items-center gap-3">
        <button
          onClick={tanya.ulang}
          disabled={isPending}
          className="px-3 py-1.5 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 disabled:opacity-50"
        >
          Ya, lanjutkan
        </button>
        <button onClick={() => setTanya(null)} className="text-sm text-gray-600 hover:underline">
          Batal
        </button>
      </div>
    </div>
  )

  const dibayar = sudahDibayar(payslip)

  // Slip yang sudah dikirim tapi belum ditandai dibayar tetap butuh tombolnya —
  // urutan draft → dibayar → kirim tidak selalu diikuti, dan tanpa tombol ini
  // pembayarannya tidak pernah bisa dicatat sama sekali.
  if (payslip.status === 'sent') {
    return (
      <div className="space-y-3">
        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        {kotakTanya}
        <div className="text-sm text-green-700 flex items-center gap-2">
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Slip sudah dikirim ke tutor
          {payslip.payment_reference && (
            <span className="text-gray-500 text-xs ml-1">· Ref: {payslip.payment_reference}</span>
          )}
        </div>
        {!dibayar && (
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={ref}
              onChange={e => setRef(e.target.value)}
              placeholder="No. referensi transfer (opsional)"
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={() => run(konfirmasi => markPayslipPaid(payslip.id, ref || undefined, { konfirmasi }))}
              disabled={isPending}
              className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Tandai Dibayar
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Aksi</p>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </div>
      )}
      {kotakTanya}

      {payslip.status === 'draft' && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={ref}
              onChange={e => setRef(e.target.value)}
              placeholder="No. referensi transfer (opsional)"
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={() => run(konfirmasi => markPayslipPaid(payslip.id, ref || undefined, { konfirmasi }))}
              disabled={isPending}
              className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Tandai Dibayar
            </button>
          </div>
          <button
            onClick={() => {
              if (!confirm('Hapus slip gaji draft ini?')) return
              run(async () => {
                await deletePayslip(payslip.id)
                router.push('/admin/payslips')
              })
            }}
            disabled={isPending}
            className="text-sm text-red-600 hover:underline"
          >
            Hapus draft
          </button>
        </div>
      )}

      {payslip.status === 'paid' && (
        <div className="space-y-2">
          <button
            onClick={() => run(konfirmasi => sendPayslip(payslip.id, { konfirmasi }))}
            disabled={isPending}
            className="inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:text-gray-500 disabled:hover:bg-gray-300"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Kirim Slip ke Tutor
          </button>
          <p className="text-xs text-gray-400">Gaji sudah dibayarkan. Kirim slip sebagai bukti ke tutor.</p>
        </div>
      )}
    </div>
  )
}
