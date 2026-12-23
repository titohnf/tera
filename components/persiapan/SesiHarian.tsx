'use client'

import { useState, useTransition } from 'react'
import InputSoal from '@/components/belajar/InputSoal'
import IsiSoal from '@/components/belajar/IsiSoal'
import type { SoalSesi } from '@/lib/belajar/sesi'
import type { TipeSoal, OpsiSoal } from '@/lib/belajar/tipe-soal'
import type { ButirTampil } from '@/lib/persiapan-tka/data'
import { alasanSalahPersiapan, jawabPersiapan, mintaTantangan, selesaiPersiapan } from '@/lib/actions/persiapan-tka'

interface Umpan {
  benar: boolean
  kunci: string
  pembahasan: string | null
}

const ALASAN = [
  { kode: 'ceroboh', teks: 'Kurang teliti' },
  { kode: 'lupa_cara', teks: 'Lupa caranya' },
  { kode: 'tidak_paham_soal', teks: 'Tidak paham soalnya' },
  { kode: 'menebak', teks: 'Menebak' },
]

const JUDUL_BAGIAN: Record<string, string> = {
  pemanasan: 'Pemanasan',
  inti: 'Latihan hari ini',
  ulang: 'Ingat lagi',
  tantangan: 'Tantangan',
}

function keSoal(b: ButirTampil): SoalSesi {
  return {
    id: b.id,
    tipe: b.tipe as TipeSoal,
    prompt: b.prompt,
    opsi: b.opsi as OpsiSoal,
    bobot: 1,
    sumber: b.sumber,
    sudahDijawab: false,
    benar: null,
    skor: null,
    skorMaks: null,
  }
}

/**
 * Satu sesi latihan harian: satu soal per layar, jawaban langsung diperiksa server, lalu pembahasan.
 * Kunci tidak ada di browser sebelum anak menjawab. Bahasa layar sengaja polos (tanpa istilah penilaian).
 */
export default function SesiHarian({
  sesiId,
  butir: butirAwal,
  sudahDijawab,
  total: totalAwal,
  sisaAlasan,
  cek = false,
}: {
  sesiId: string
  butir: ButirTampil[]
  sudahDijawab: number
  total: number
  sisaAlasan: number
  cek?: boolean
}) {
  const [butir, setButir] = useState(butirAwal)
  const [total, setTotal] = useState(totalAwal)
  const [pemanasanBenar, setPemanasanBenar] = useState(true)
  const [i, setI] = useState(0)
  const [nilai, setNilai] = useState<unknown>(null)
  const [umpan, setUmpan] = useState<Umpan | null>(null)
  const [benarBaru, setBenarBaru] = useState(0)
  const [alasanSisa, setAlasanSisa] = useState(sisaAlasan)
  const [alasanDipilih, setAlasanDipilih] = useState<string | null>(null)
  const [selesai, setSelesai] = useState(false)
  const [galat, setGalat] = useState(false)
  const [sibuk, mulai] = useTransition()

  if (selesai) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow ring-1 ring-gray-900/5">
        <p className="text-xl font-bold text-gray-900">Selesai untuk hari ini 🎉</p>
        <p className="mt-2 text-sm text-gray-600">
          {sudahDijawab > 0
            ? `Kamu sudah mengerjakan ${total} soal hari ini. Hasil lengkapnya ada di ringkasan. Besok kita lanjut lagi, ya.`
            : `${benarBaru} dari ${butir.length} soal terakhir kamu jawab dengan benar. Besok kita lanjut lagi, ya.`}
        </p>
        <a href="/umum/persiapan" className="mt-5 inline-block rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white">
          Lihat ringkasan
        </a>
      </div>
    )
  }

  const b = butir[i]
  const nomor = sudahDijawab + i + 1
  const bisaPeriksa =
    nilai !== null &&
    nilai !== undefined &&
    (Array.isArray(nilai)
      ? nilai.length > 0 && (butir[i]?.tipe !== 'statement_grid' || (nilai.length >= ((butir[i]?.opsi as { statements?: string[] } | null)?.statements?.length ?? 0) && Array.from(nilai).every((x) => x === true || x === false)))
      : String(nilai).trim() !== '')

  function periksa() {
    setGalat(false)
    mulai(async () => {
      const r = await jawabPersiapan(sesiId, b.id, nilai)
      if (!r) return setGalat(true)
      setUmpan(r)
      if (r.benar) setBenarBaru((n) => n + 1)
      else if (b.bagian === 'pemanasan') setPemanasanBenar(false)
    })
  }

  function lanjut() {
    // Ujung pemanasan dan semuanya benar: tawarkan satu tantangan (server memeriksa syaratnya lagi).
    if (b.bagian === 'pemanasan' && butir[i + 1]?.bagian !== 'pemanasan' && pemanasanBenar && !butir.some((x) => x.bagian === 'tantangan')) {
      mulai(async () => {
        const t = await mintaTantangan(sesiId)
        if (t) {
          setButir((daftar) => [...daftar, t])
          setTotal((n) => n + 1)
        }
        pindah(butir.length + (t ? 1 : 0))
      })
      return
    }
    pindah(butir.length)
  }

  function pindah(panjang: number) {
    if (i + 1 < panjang) {
      setI(i + 1)
      setNilai(null)
      setUmpan(null)
      setAlasanDipilih(null)
      return
    }
    mulai(async () => {
      await selesaiPersiapan(sesiId)
      setSelesai(true)
    })
  }

  function pilihAlasan(kode: string) {
    setAlasanDipilih(kode)
    setAlasanSisa((n) => Math.max(0, n - 1))
    mulai(async () => {
      await alasanSalahPersiapan(sesiId, b.id, kode)
    })
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between text-xs font-medium text-gray-500">
          <span>{cek ? 'Cek kemajuan' : (JUDUL_BAGIAN[b.bagian] ?? 'Latihan')}</span>
          <span>
            {nomor} dari {total}
          </span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-green-500 transition-all" style={{ width: `${((nomor - (umpan ? 0 : 1)) / total) * 100}%` }} />
        </div>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        {b.topik && <p className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">Topik: {b.topik}</p>}
        <InputSoal key={b.id} soal={keSoal(b)} nilai={nilai} onChange={umpan ? () => {} : setNilai} tampilanTka />
      </div>

      {umpan && (
        <div className={`rounded-2xl p-5 ring-1 ${umpan.benar ? 'bg-green-50 ring-green-200' : 'bg-amber-50 ring-amber-200'}`}>
          <p className={`font-semibold ${umpan.benar ? 'text-green-800' : 'text-amber-900'}`}>{umpan.benar ? 'Benar! 👏' : 'Belum tepat, tidak apa-apa.'}</p>
          {!umpan.benar && (
            <p className="mt-1 text-sm text-gray-800">
              Jawaban yang benar: <span className="font-semibold">{umpan.kunci}</span>
            </p>
          )}
          {umpan.pembahasan && <IsiSoal text={umpan.pembahasan} className="mt-2 text-sm leading-relaxed text-gray-700" />}

          {!umpan.benar && alasanSisa > 0 && !alasanDipilih && (
            <div className="mt-4">
              <p className="text-xs font-medium text-gray-600">Menurutmu kenapa salah? (boleh dilewati)</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {ALASAN.map((a) => (
                  <button key={a.kode} type="button" onClick={() => pilihAlasan(a.kode)} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-700 ring-1 ring-gray-300">
                    {a.teks}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {galat && <p className="text-sm text-red-600">Jawabanmu belum terkirim. Coba lagi sebentar.</p>}

      <div className="flex justify-end">
        {!umpan ? (
          <button type="button" disabled={!bisaPeriksa || sibuk} onClick={periksa} className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white disabled:opacity-40">
            Periksa
          </button>
        ) : (
          <button type="button" disabled={sibuk} onClick={lanjut} className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white disabled:opacity-40">
            {i + 1 < butir.length ? 'Lanjut' : 'Selesai'}
          </button>
        )}
      </div>
    </div>
  )
}
