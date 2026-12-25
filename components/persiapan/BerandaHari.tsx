'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { HariPekan, RingkasanRencana } from '@/lib/persiapan-tka/tipe'
import { hariTanggal } from '@/lib/persiapan-tka/tanggal'
import { Kartu, KartuPekan, Sapaan } from './BerandaPersiapan'
import { TOMBOL_KEDUA, TOMBOL_UTAMA } from './gaya'
import { KotakSoal } from './Putaran'

/** Kartu minggu yang tanggalnya bisa ditekan. Tanggal selain hari ini mengganti isi Beranda di bawahnya. */
export default function BerandaHari({ r, children }: { r: RingkasanRencana; children: React.ReactNode }) {
  const [pilih, setPilih] = useState<string | null>(null)
  const h = r.pekan.find((x) => x.tanggal === pilih && !x.ini)
  return (
    <div className="space-y-4">
      <KartuPekan r={r} hitung dipilih={h?.tanggal ?? null} onPilih={(t) => setPilih(t)} />
      <div aria-live="polite" className={h ? 'space-y-4' : 'hidden'}>{h && <IsiHari h={h} kembali={() => setPilih(null)} />}</div>
      <div className={h ? 'hidden' : 'space-y-4'}>{children}</div>
    </div>
  )
}

function IsiHari({ h, kembali }: { h: HariPekan; kembali: () => void }) {
  const salah = h.hasil?.tanda.filter((x) => !x).length ?? 0
  const sub = h.hasil
    ? h.status === 'selesai' ? 'Latihanmu hari itu selesai.' : 'Ini latihanmu hari itu.'
    : h.status === 'depan' ? 'Belum waktunya.' : h.tryOut || h.status === 'selesai' ? 'Hari itu kamu mengerjakan try out.' : h.status === 'istirahat' ? 'Hari istirahat.' : 'Tidak ada latihan di hari ini.'
  return (
    <>
      <Sapaan judul={hariTanggal(h.tanggal)} sub={sub} />
      {h.hasil ? (
        <Kartu>
          <p className="text-sm font-extrabold text-slate-600">Hasil latihan</p>
          <p className="mt-1.5 text-lg font-extrabold leading-7 text-slate-900">{salah === h.hasil.tanda.length ? `${salah} soal sudah kamu kerjakan` : `${h.hasil.tanda.length - salah} dari ${h.hasil.tanda.length} soal benar`}</p>
          <div className="mb-2.5 mt-2"><KotakSoal isi={h.hasil.tanda} awalan={`${h.hasil.tanda.length} soal.`} /></div>
          <p className="text-sm leading-[22px] text-slate-700">{salah > 0 ? `${salah} soal belum tepat. Baca lagi pembahasannya.` : 'Semua jawabanmu tepat.'}</p>
          <ul className="mt-3.5 space-y-2.5 border-t border-slate-200 pt-3.5">
            {h.hasil.topik.map((t) => (
              <li key={t.nama} className="flex justify-between gap-3 text-sm leading-5 text-slate-700">
                <span className="min-w-0">{t.nama}</span>
                <span className="shrink-0"><strong className="font-extrabold">{t.benar} benar</strong> dari {t.soal} soal</span>
              </li>
            ))}
          </ul>
        </Kartu>
      ) : h.status === 'depan' ? (
        <Kosong judul="Soalnya belum disiapkan" isi="Dipilih di hari itu, sesuai jawabanmu sebelumnya." />
      ) : h.tryOut || h.status === 'selesai' ? (
        <Kosong judul="Tanpa latihan lain" isi="Nilai dan pembahasannya ada di Detail Progres." />
      ) : h.status === 'istirahat' ? (
        <Kosong judul="Tidak ada soal" isi="Istirahat juga bagian dari belajar." />
      ) : (
        <Kosong judul="Belum ada riwayat" isi="Tidak apa-apa. Latihanmu tetap bisa dilanjutkan hari ini." />
      )}
      <div className="space-y-3">
        {salah > 0 && <Link href={`/umum/persiapan/hari/${h.tanggal}?dari=siaptka`} className={TOMBOL_UTAMA}>Lihat Lagi {salah} Soal Yang Belum Tepat</Link>}
        <button type="button" onClick={kembali} className={TOMBOL_KEDUA}>Kembali Ke Hari Ini</button>
      </div>
    </>
  )
}

function Kosong({ judul, isi }: { judul: string; isi: string }) {
  return (
    <Kartu className="py-8! text-center">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#90a1b9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mx-auto"><path d="M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M8 3v4M16 3v4" /></svg>
      <p className="mb-1 mt-3 text-lg font-extrabold leading-7 text-slate-900">{judul}</p>
      <p className="text-sm leading-[22px] text-slate-600">{isi}</p>
    </Kartu>
  )
}
