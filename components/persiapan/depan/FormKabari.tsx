'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { catatPeminat } from '@/lib/actions/peminat-tka'
import { bacaPeminat, JENJANG_PEMINAT, type HasilPeminat } from '@/lib/persiapan-tka/peminat'
import { Centang } from './Ikon'

/** Formulir "Kabari saya" untuk pelajaran yang belum tersedia. Isian diperiksa di sini dulu, lalu sekali lagi di server. */
export default function FormKabari() {
  const [jenjang, setJenjang] = useState('')
  const [wa, setWa] = useState('')
  const [hasil, setHasil] = useState<HasilPeminat | null>(null)
  const [sibuk, mulai] = useTransition()
  const form = useRef<HTMLFormElement>(null)
  const beres = useRef<HTMLDivElement>(null)

  // Pembaca layar dan papan ketik mengikuti isian yang perlu dibetulkan, atau ucapan terima kasihnya.
  useEffect(() => {
    if (!hasil) return
    if (hasil.galat === null) beres.current?.focus()
    else if (hasil.isian === 'jenjang') form.current?.querySelector<HTMLInputElement>('input[name="jenjang"]')?.focus()
    else if (hasil.isian === 'wa') form.current?.querySelector<HTMLInputElement>('.k-nomor')?.focus()
  }, [hasil])

  const kirim = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sibuk) return
    const situs = String(new FormData(e.currentTarget).get('situs') ?? '')
    const d = bacaPeminat({ jenjang, wa })
    if ('galat' in d) return setHasil(d)
    mulai(async () => {
      try {
        setHasil(await catatPeminat({ jenjang, wa, situs }))
      } catch {
        setHasil({ galat: 'Belum terkirim. Periksa internet Anda, lalu coba lagi.' })
      }
    })
  }

  const salah = !!hasil?.galat
  return (
    <div className="k-form" data-salah={salah ? '' : undefined} data-nomorsalah={hasil?.isian === 'wa' ? '' : undefined} data-beres={hasil?.galat === null ? '' : undefined}>
      <form className="k-isian" ref={form} onSubmit={kirim} noValidate>
        <h3>Menunggu pelajaran lain?</h3>
        <p>Tinggalkan nomor WhatsApp, kami kabari saat sudah siap.</p>
        <fieldset>
          <legend>Jenjang anak</legend>
          <div className="k-pilih">
            {JENJANG_PEMINAT.map((j) => (
              <label key={j}>
                <input type="radio" name="jenjang" value={j} checked={jenjang === j} onChange={() => setJenjang(j)} />
                <span>{j}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="k-label" htmlFor="k-nomor">Nomor WhatsApp Anda</label>
        <input className="k-nomor" id="k-nomor" name="wa" type="tel" autoComplete="tel" inputMode="tel" placeholder="0812 3456 7890" value={wa} onChange={(e) => setWa(e.target.value)} aria-invalid={hasil?.isian === 'wa'} aria-describedby="k-salah" />
        <div style={{ display: 'none' }} aria-hidden="true">
          <input name="situs" tabIndex={-1} autoComplete="off" />
        </div>
        <p className="k-salah" id="k-salah" role="alert">{hasil?.galat}</p>
        <button className="tebing k-kirim" type="submit" disabled={sibuk}>{sibuk ? 'Mengirim…' : 'Kabari saya'}</button>
        <small>Untuk SD, kami kabari saat Bahasa Indonesia siap.</small>
      </form>
      <div className="k-beres" role="status" tabIndex={-1} ref={beres}>
        <Centang ukuran={48} />
        <h3>Terima kasih, sudah kami catat</h3>
        <p>Kami kirim WhatsApp begitu pelajaran yang Anda tunggu siap.</p>
      </div>
    </div>
  )
}
