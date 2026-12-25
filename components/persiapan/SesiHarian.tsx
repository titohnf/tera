'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import RumusTeks from '@/components/belajar/RumusTeks'
import IsiSoal from '@/components/belajar/IsiSoal'
import { adalahSoalTka } from '@/lib/belajar/teks-soal'
import type { ButirTampil } from '@/lib/persiapan-tka/data'
import type { PintuContoh } from '@/lib/persiapan-tka/layar-hasil'
import { alasanSalahPersiapan, jawabPersiapan, kemajuanSesudahSesi, mintaTantangan, selesaiPersiapan, type KemajuanSesi } from '@/lib/actions/persiapan-tka'
import AkhirSesi, { type HasilSoal } from './AkhirSesi'
import LayarContoh, { adaContoh } from './ContohCara'
import { KARTU_TKA, TOMBOL_UTAMA } from './gaya'
import KartuIngat from './KartuIngat'
import PanelBawah from './PanelBawah'
import { KotakSoal } from './Putaran'
import SoalTka from './SoalTka'

const ALASAN = [
  { kode: 'ceroboh', teks: 'Kurang teliti' },
  { kode: 'lupa_cara', teks: 'Lupa caranya' },
  { kode: 'tidak_paham_soal', teks: 'Tidak paham soalnya' },
  { kode: 'menebak', teks: 'Menebak' },
]

/** Soal berjawaban lebih dari satu: apa yang sudah tepat, tanpa menyebutnya salah semua. */
function kalimatSebagian(tipe: string, s: { tepat: number; dari: number }): string {
  if (tipe === 'statement_grid') return `${s.tepat} dari ${s.dari} pernyataan sudah tepat.`
  return s.tepat === s.dari ? 'Semua jawaban benar sudah kamu pilih, tetapi ada pilihan yang keliru.' : `Baru ${s.tepat} dari ${s.dari} jawaban benar.`
}

const WARNA_PANEL = { benar: 'border-tosca bg-[#d2f3ef]', hampir: 'border-[#fdb913] bg-amber-100', salah: 'border-[#ef6b6b] bg-red-100' }

/**
 * Satu sesi latihan harian: satu soal per layar, jawaban langsung diperiksa server, lalu pembahasan.
 * Kunci tidak ada di browser sebelum anak menjawab. Anak mencoba dulu; ringkasan baru ditawarkan sesudah belum tepat.
 */
export default function SesiHarian({
  sesiId,
  butir: butirAwal,
  sudahDijawab,
  total: totalAwal,
  sisaAlasan,
  contoh = [],
  tanda: tandaAwal = [],
}: {
  sesiId: string
  butir: ButirTampil[]
  sudahDijawab: number
  total: number
  sisaAlasan: number
  /** Topik yang contoh caranya ditampilkan tepat sebelum soal pertamanya. */
  contoh?: PintuContoh[]
  /** Hasil soal yang sudah dijawab sebelum layar ini dibuka lagi. */
  tanda?: boolean[]
}) {
  const [butir, setButir] = useState(butirAwal)
  const [total, setTotal] = useState(totalAwal)
  const [pemanasanBenar, setPemanasanBenar] = useState(true)
  const [i, setI] = useState(0)
  const [nilai, setNilai] = useState<unknown>(null)
  const [umpan, setUmpan] = useState<HasilSoal['umpan'] | null>(null)
  const [alasanSisa, setAlasanSisa] = useState(sisaAlasan)
  const [alasanDipilih, setAlasanDipilih] = useState<string | null>(null)
  const [selesai, setSelesai] = useState(false)
  const [hasil, setHasil] = useState<HasilSoal[]>([])
  const [kemajuan, setKemajuan] = useState<KemajuanSesi | null>(null)
  const [sudahContoh, setSudahContoh] = useState<string[]>([])
  const [galat, setGalat] = useState<string | null>(null)
  /** Kiriman yang gagal berturut-turut: sesudah dua kali, tawarkan muat ulang (jaringan pulih atau aplikasi baru diperbarui). */
  const [gagal, setGagal] = useState(0)
  const [sibuk, mulai] = useTransition()
  const pembahasan = useRef<HTMLDivElement>(null)

  // Soal berikutnya selalu dimulai dari atas; tanpa ini layar tertinggal di posisi pembahasan soal sebelumnya.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [i, selesai, sudahContoh])

  const tanda = [...tandaAwal, ...hasil.map((h) => h.umpan.benar)]
  if (selesai) return <AkhirSesi hasil={hasil} tanda={tanda} kemajuan={kemajuan} />

  const b: ButirTampil | undefined = butir[i]
  if (!b) {
    return (
      <div className={`${KARTU_TKA} space-y-3 p-5`}>
        <p className="text-xl font-extrabold text-slate-900">Semua soal hari ini sudah kamu jawab</p>
        <a href="/umum/persiapan" className={TOMBOL_UTAMA}>Lihat Hasilnya</a>
      </div>
    )
  }

  const nomor = sudahDijawab + i + 1
  // Benar berturut-turut di sesi ini; hanya disebut mulai tiga, dan hilang tanpa komentar saat terputus.
  const beruntun = hasil.length - 1 - hasil.findLastIndex((h) => !h.umpan.benar)
  const pujian = beruntun >= 3 ? `${beruntun} benar berturut-turut!` : ['Benar!', 'Tepat!', 'Betul!'][i % 3]
  const pintu = contoh.find((c) => c.topikId === b.topikId && !sudahContoh.includes(c.topikId) && adaContoh(c.topikId, c.ke))
  const jumlahPernyataan = (b.opsi as { statements?: string[] } | null)?.statements?.length ?? 0
  const bisaPeriksa =
    nilai !== null &&
    nilai !== undefined &&
    (Array.isArray(nilai)
      ? nilai.length > 0 && (b.tipe !== 'statement_grid' || (nilai.length >= jumlahPernyataan && Array.from(nilai).every((x) => x === true || x === false)))
      : String(nilai).trim() !== '')
  // "Kenapa ini penting" cukup sekali per topik dalam satu sesi (hasil soal ini sudah masuk daftar saat umpan tampil).
  const salahPertama = hasil.filter((h) => !h.umpan.benar && h.butir.topikId === b.topikId).length <= 1

  function periksa() {
    if (!b) return
    setGalat(null)
    mulai(async () => {
      // Koneksi putus melempar galat; tanpa penangkap ini seluruh layar soal diganti layar galat.
      const r = await jawabPersiapan(sesiId, b.id, nilai).catch(() => null)
      if (!r) {
        setGagal((n) => n + 1)
        return setGalat('Jawabanmu belum terkirim. Periksa internetmu, lalu tekan Periksa lagi.')
      }
      setGagal(0)
      setUmpan(r)
      setHasil((h) => [...h, { butir: b, nilai, umpan: r }])
      if (!r.benar && b.bagian === 'pemanasan') setPemanasanBenar(false)
    })
  }

  function lanjut() {
    if (!b) return
    setGalat(null)
    // Ujung pemanasan dan semuanya benar: tawarkan satu tantangan (server memeriksa syaratnya lagi).
    if (b.bagian === 'pemanasan' && butir[i + 1]?.bagian !== 'pemanasan' && pemanasanBenar && !butir.some((x) => x.bagian === 'tantangan')) {
      mulai(async () => {
        const t = await mintaTantangan(sesiId).catch(() => null)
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
      try {
        await selesaiPersiapan(sesiId)
      } catch {
        setGagal((n) => n + 1)
        return setGalat('Semua jawabanmu sudah tersimpan, tetapi sesinya belum tertutup. Periksa internetmu, lalu tekan Selesai lagi.')
      }
      setKemajuan(await kemajuanSesudahSesi(sesiId).catch(() => null))
      setSelesai(true)
    })
  }

  function pilihAlasan(kode: string) {
    if (!b) return
    setAlasanDipilih(kode)
    setAlasanSisa((n) => Math.max(0, n - 1))
    mulai(async () => {
      await alasanSalahPersiapan(sesiId, b.id, kode).catch(() => {})
    })
  }

  const kotak = <KotakSoal awalan={`Soal ${nomor} dari ${total}.`} isi={Array.from({ length: total }, (_, k) => tanda[k] ?? (k === nomor - 1 ? 'sedang' : null))} />

  if (pintu && !umpan) {
    return (
      <div className="space-y-4 pb-24">
        {kotak}
        <LayarContoh {...pintu} />
        <PanelBawah>
          <button type="button" onClick={() => setSudahContoh((x) => [...x, pintu.topikId])} className={TOMBOL_UTAMA}>
            Siap, Lanjut Ke Soal
          </button>
        </PanelBawah>
      </div>
    )
  }

  const label = b.bagian === 'tantangan' ? 'Tantangan' : b.cek ? 'Cek ingatan' : null
  return (
    <div className={`space-y-4 ${umpan ? 'pb-44' : 'pb-24'}`}>
      <div>
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 flex-1 truncate text-base font-bold! leading-6 text-slate-600">
            <span className="font-extrabold text-slate-900">No. {nomor}</span> {b.topik}
          </h2>
          {label && <span className="shrink-0 rounded-full bg-blue-100 px-3 py-0.5 text-sm font-extrabold leading-5 text-tera-tua">{label}</span>}
        </div>
        <div className="mt-2.5">{kotak}</div>
      </div>

      <div className={`${KARTU_TKA} p-5`}>
        <SoalTka key={b.id} butir={b} nilai={nilai} onChange={umpan ? undefined : setNilai} kunci={umpan ? umpan.kunciAsli : undefined} />
      </div>

      {umpan && (
        <div ref={pembahasan} className={`${KARTU_TKA} scroll-mt-20 p-5`}>
          <p className="text-base font-extrabold text-slate-900">Pembahasan</p>
          {umpan.pembahasan ? (
            <IsiSoal text={umpan.pembahasan} className="mt-2 text-base leading-[26px] text-slate-800" />
          ) : (
            <p className="mt-2 text-base text-slate-700">Pembahasan soal ini belum tersedia.</p>
          )}
          {!umpan.benar && (b.tipe === 'mcq_multi' || b.tipe === 'statement_grid') && <p className="mt-3 text-sm text-slate-600">Soal seperti ini dihitung benar kalau semua jawabannya tepat.</p>}
          {b.sumber && !adalahSoalTka(b.sumber) && <p className="mt-2 text-xs text-slate-500">Sumber soal: {b.sumber}</p>}
        </div>
      )}

      {umpan && !umpan.benar && b.topik && salahPertama && b.lanjutan.length > 0 && (
        <p className={`${KARTU_TKA} px-5 py-4 text-sm leading-relaxed text-slate-700`}>
          <span className="font-extrabold">Kenapa ini penting?</span> Topik ini jadi dasar untuk {b.lanjutan.join(' dan ')}.
        </p>
      )}

      {umpan && !umpan.benar && (alasanSisa > 0 || alasanDipilih) && (
        <div className={`${KARTU_TKA} px-5 py-4`}>
          <p className="text-sm font-extrabold text-slate-700">{alasanDipilih ? 'Terima kasih, sudah dicatat.' : 'Menurutmu kenapa belum tepat? (boleh dilewati)'}</p>
          {!alasanDipilih && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              {ALASAN.map((a) => (
                <button key={a.kode} type="button" onClick={() => pilihAlasan(a.kode)} className="min-h-11 rounded-xl border-2 border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-800 active:bg-slate-100">
                  {a.teks}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {umpan && !umpan.benar && <KartuIngat topikId={b.topikId} nama={b.topik} />}

      <PanelBawah warna={!umpan ? undefined : umpan.benar ? WARNA_PANEL.benar : umpan.sebagian ? WARNA_PANEL.hampir : WARNA_PANEL.salah}>
        <div aria-live="polite">
          {umpan && (
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                {umpan.benar ? (
                  <p className="flex items-center gap-2 text-lg font-extrabold leading-tight text-teal-tka">
                    <span className="tka-muncul flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-tka text-base text-white" aria-hidden>✓</span>
                    {pujian}
                  </p>
                ) : (
                  <p className={`text-lg font-extrabold ${umpan.sebagian ? 'text-amber-900' : 'text-[#9f0712]'}`}>{umpan.sebagian ? 'Hampir tepat' : 'Belum tepat, tidak apa-apa'}</p>
                )}
                {!umpan.benar && (
                  <div className="text-base leading-snug text-slate-900">
                    {umpan.sebagian ? (
                      kalimatSebagian(b.tipe, umpan.sebagian)
                    ) : (b.tipe === 'mcq_single' || b.tipe === 'true_false') && umpan.kunci.length <= 60 ? (
                      <>
                        Jawabannya: <span className="font-bold"><RumusTeks text={umpan.kunci} /></span>
                      </>
                    ) : (
                      'Jawaban yang benar sudah ditandai ✓ di soal.'
                    )}
                  </div>
                )}
              </div>
              <button type="button" onClick={() => pembahasan.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="min-h-11 shrink-0 px-1 text-sm font-bold text-tera-tua underline underline-offset-4">
                Pembahasan
              </button>
            </div>
          )}
          {galat && <p className="text-sm font-semibold text-red-700">{galat}</p>}
          {galat && gagal >= 2 && (
            <button type="button" onClick={() => window.location.reload()} className="min-h-11 text-sm font-bold text-tera-tua underline underline-offset-4">
              Masih gagal? Muat ulang halaman. Jawaban sebelumnya aman.
            </button>
          )}
        </div>
        {!umpan ? (
          <button type="button" disabled={!bisaPeriksa || sibuk} onClick={periksa} className={TOMBOL_UTAMA}>
            {sibuk ? 'Memeriksa…' : 'Periksa'}
          </button>
        ) : (
          <button type="button" disabled={sibuk} onClick={lanjut} className={TOMBOL_UTAMA}>
            {i + 1 < butir.length ? 'Lanjut' : 'Selesai'}
          </button>
        )}
      </PanelBawah>
    </div>
  )
}
