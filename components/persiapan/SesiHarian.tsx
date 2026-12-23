'use client'

import { useState, useTransition } from 'react'
import InputSoal from '@/components/belajar/InputSoal'
import KartuIngat from '@/components/persiapan/KartuIngat'
import IsiSoal from '@/components/belajar/IsiSoal'
import type { SoalSesi } from '@/lib/belajar/sesi'
import type { TipeSoal, OpsiSoal } from '@/lib/belajar/tipe-soal'
import type { ButirTampil } from '@/lib/persiapan-tka/data'
import { alasanSalahPersiapan, jawabPersiapan, kemajuanSesudahSesi, mintaTantangan, selesaiPersiapan } from '@/lib/actions/persiapan-tka'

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
  const [hasil, setHasil] = useState<{ topik: string; benar: boolean; lanjutan: string[] }[]>([])
  const [kemajuan, setKemajuan] = useState<{ nama: string; persenTryout: number | null; persenLatihan: number | null }[]>([])
  const [galat, setGalat] = useState(false)
  const [sibuk, mulai] = useTransition()

  if (selesai) {
    const perTopik = new Map<string, { benar: number; total: number }>()
    for (const h of hasil) {
      const x = perTopik.get(h.topik) ?? { benar: 0, total: 0 }
      perTopik.set(h.topik, { benar: x.benar + (h.benar ? 1 : 0), total: x.total + 1 })
    }
    const banyakTopik = [...perTopik.entries()].sort((p, q) => q[1].total - p[1].total)
    const utama = banyakTopik[0]?.[0]
    const km = kemajuan.find((x) => x.nama === utama)
    const adaTurunTopik = utama ? perTopik.get(utama)! : null
    const salah = hasil.length - benarBaru
    return (
      <div className="space-y-3.5">
        <div className="rounded-[18px] border border-[#e6edf5] bg-white p-5">
          <p className="text-[22px] font-extrabold leading-tight text-slate-900">Selesai untuk hari ini 🎉</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-slate-700">
            {hasil.length > 0 ? `Kamu menjawab benar ${benarBaru} dari ${hasil.length} soal hari ini.` : `Kamu sudah mengerjakan ${total} soal hari ini.`}
            {sudahDijawab > 0 && hasil.length > 0 ? ' Jawabanmu sebelumnya sudah tersimpan juga.' : ''}
          </p>
        </div>
        {utama && km && km.persenLatihan !== null && (
          <div className="space-y-2 rounded-[18px] border border-[#e6edf5] bg-white p-5">
            <p className="text-xs font-bold tracking-[.04em] text-slate-600">ARTINYA BUATMU</p>
            <p className="text-base font-extrabold leading-snug">{utama}</p>
            <p className="text-[13px] leading-relaxed text-slate-700">
              {km.persenTryout !== null ? `Ketepatanmu di topik ini ${km.persenTryout}% di try out, dan ${km.persenLatihan}% di latihan sekarang. ` : `Ketepatanmu di topik ini ${km.persenLatihan}% di latihan sekarang. `}
              Ketika sudah 70%, topik ini kita anggap kuat dan kamu lanjut ke topik berikutnya.
            </p>
            <div className="flex items-center gap-2.5">
              <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-blue-600" style={{ width: `${Math.min(100, km.persenLatihan)}%` }} />
              </div>
              <span className="text-xs font-bold text-slate-700">Sekarang {km.persenLatihan}%</span>
            </div>
            <p className="text-[11px] text-slate-500">Siap di 70%</p>
            {salah > 0 && adaTurunTopik && <p className="text-[13px] leading-relaxed text-slate-700">Soal yang salah tadi akan muncul lagi dalam beberapa hari, supaya kamu makin hafal.</p>}
          </div>
        )}
        {banyakTopik.length > 0 && (
          <div className="space-y-2 rounded-[18px] border border-[#e6edf5] bg-white p-5">
            <p className="text-xs font-bold tracking-[.04em] text-slate-600">YANG KAMU LATIH HARI INI</p>
            <ul className="space-y-1.5 text-sm text-slate-800">
              {banyakTopik.map(([nama, v]) => (
                <li key={nama} className="flex items-start justify-between gap-3">
                  <span className="min-w-0 break-words">{nama}</span>
                  <span className="shrink-0 font-bold">
                    {v.benar} dari {v.total} benar
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {utama && (hasil.find((h) => h.topik === utama)?.lanjutan.length ?? 0) > 0 && (
          <div className="space-y-1.5 rounded-[18px] border border-[#e6edf5] bg-white p-5">
            <p className="text-xs font-bold tracking-[.04em] text-slate-600">BERIKUTNYA</p>
            <p className="text-base font-extrabold leading-snug">Setelah {utama} kuat, kita lanjut ke {hasil.find((h) => h.topik === utama)!.lanjutan.join(' dan ')}</p>
            <p className="text-[13px] leading-relaxed text-slate-700">Topik ini jadi dasar untuk itu, jadi tidak perlu buru-buru. Kita pindah setelah kamu siap, bukan menurut tanggal.</p>
          </div>
        )}
        <a href="/umum/persiapan" className="block w-full rounded-2xl bg-blue-600 px-5 py-3.5 text-center text-[15px] font-extrabold text-white">
          Kembali ke Beranda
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
      setHasil((h) => [...h, { topik: b.topik ?? 'Latihan', benar: r.benar, lanjutan: b.lanjutan }])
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
      setKemajuan(await kemajuanSesudahSesi().catch(() => []))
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
            Soal {nomor} dari {total}
          </span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${((nomor - (umpan ? 0 : 1)) / total) * 100}%` }} />
        </div>
      </div>

      <div className="rounded-[18px] border border-[#e6edf5] bg-white p-5">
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

          {b.topik && b.lanjutan.length > 0 && (
            <div className="mt-3 border-t border-black/10 pt-3">
              <p className="text-xs font-bold text-slate-700">Kenapa soal ini penting?</p>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-700">
                {b.topik} jadi dasar untuk {b.lanjutan.join(' dan ')}. Kalau ini sudah mantap, kamu siap melangkah ke sana.
              </p>
            </div>
          )}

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

      {umpan && !umpan.benar && <KartuIngat topikId={b.topikId} nama={b.topik} label="INGAT LAGI" />}

      {galat && <p className="text-sm text-red-600">Jawabanmu belum terkirim. Coba lagi sebentar.</p>}

      <div className="flex justify-end">
        {!umpan ? (
          <button type="button" disabled={!bisaPeriksa || sibuk} onClick={periksa} className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white disabled:opacity-40">
            Periksa
          </button>
        ) : (
          <button type="button" disabled={sibuk} onClick={lanjut} className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white disabled:opacity-40">
            {i + 1 < butir.length ? 'Lanjut' : 'Selesai'}
          </button>
        )}
      </div>
    </div>
  )
}
