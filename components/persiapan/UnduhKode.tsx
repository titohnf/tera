'use client'

import { useState } from 'react'
import { ALAMAT_PRODUK, NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

/** Gambar kartu kode (1080 × 1080) yang disimpan di galeri: kode, nama anak, dan alamat masuknya. */
async function gambarKode(kode: string, nama: string): Promise<Blob | null> {
  const k = document.createElement('canvas')
  k.width = 1080
  k.height = 1080
  const c = k.getContext('2d')
  if (!c) return null
  const huruf = getComputedStyle(document.querySelector('.tampilan-siswa') ?? document.body).fontFamily
  await document.fonts?.ready
  const tulis = (teks: string, y: number, ukuran: number, tebal: number, warna: string, maks = 860) => {
    c.fillStyle = warna
    let u = ukuran
    do c.font = `${tebal} ${u}px ${huruf}`
    while (c.measureText(teks).width > maks && (u -= 2) > 24)
    c.fillText(teks, 540, y)
  }
  c.fillStyle = '#0060f0'
  c.fillRect(0, 0, 1080, 1080)
  c.fillStyle = '#ffffff'
  c.beginPath()
  c.roundRect(80, 250, 920, 560, 56)
  c.fill()
  c.textAlign = 'center'
  tulis(NAMA_PRODUK, 170, 72, 800, '#ffffff')
  tulis(`Kode masuk ${nama}`, 380, 48, 800, '#45556c')
  c.letterSpacing = '20px'
  tulis(kode, 560, 160, 900, '#0048b8')
  c.letterSpacing = '0px'
  tulis('Rahasia, jangan dibagikan ke grup.', 700, 40, 600, '#45556c')
  tulis(`Masuk di ${ALAMAT_PRODUK.replace(/^https?:\/\//, '')}`, 930, 48, 800, '#ffffff')
  return new Promise((selesai) => k.toBlob(selesai, 'image/png'))
}

export async function unduhKode(kode: string, nama: string): Promise<void> {
  const gambar = await gambarKode(kode, nama)
  if (!gambar) return
  const alamat = URL.createObjectURL(gambar)
  const a = document.createElement('a')
  a.href = alamat
  a.download = `Kode ${NAMA_PRODUK} ${nama.replace(/[^\p{L}\p{N} ]/gu, '')}.png`
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(alamat), 10_000)
}

/** Menyimpan gambar kode, lalu (bila `lanjut` diisi) pindah ke langkah berikutnya. Unduhan yang gagal tidak menahan anak. */
export default function UnduhKode({ kode, nama, lanjut, className, children }: { kode: string; nama: string; lanjut?: string; className: string; children: React.ReactNode }) {
  const [sibuk, setSibuk] = useState(false)
  async function tekan() {
    if (sibuk) return
    setSibuk(true)
    await unduhKode(kode, nama).catch(() => {})
    // Muat penuh: tujuannya aplikasi try out, di luar router ini.
    if (lanjut) window.location.assign(lanjut)
    else setSibuk(false)
  }
  return (
    <button type="button" onClick={tekan} disabled={sibuk} className={className}>
      {sibuk ? 'Menyimpan…' : children}
    </button>
  )
}
