'use client'

import { useOptimistic, useTransition } from 'react'
import { batalkanTandaPesan, tandaiPesanDibuka } from '@/lib/actions/admin/pesan-wa'

const waktu = (iso: string) => {
  const f = (o: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', ...o })
  return `${f({ day: 'numeric', month: 'short' })}, ${f({ hour: '2-digit', minute: '2-digit' })}`
}

/**
 * Tautan WhatsApp yang mencatat kapan terakhir dibuka. Yang dicatat hanya kliknya: WhatsApp tidak memberi tahu apakah
 * pesannya benar-benar terkirim, jadi tulisannya "dibuka" dan tandanya bisa dibatalkan.
 */
export default function TombolPesanWa({ href, learnerId, kunci, nama, dibuka, children }: { href: string; learnerId: string; kunci: string; nama: string; dibuka: string | null; children: React.ReactNode }) {
  const [sibuk, mulai] = useTransition()
  const [tanda, ubah] = useOptimistic(dibuka)
  return (
    <span className="mt-1 block text-sm">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => mulai(async () => {
          ubah(new Date().toISOString())
          await tandaiPesanDibuka(learnerId, kunci)
        })}
        className="font-medium text-green-700 hover:underline"
      >
        {children}{tanda ? ' lagi' : ''}
      </a>
      {tanda && (
        <span className="mt-0.5 block text-gray-600">
          ✓ {nama} dibuka {waktu(tanda)}
          <button
            type="button"
            disabled={sibuk}
            onClick={() => mulai(async () => {
              ubah(null)
              await batalkanTandaPesan(learnerId, kunci)
            })}
            className="ml-2 text-gray-500 underline underline-offset-2 hover:text-gray-900 disabled:opacity-50"
          >
            Batalkan tanda
          </button>
        </span>
      )}
    </span>
  )
}
