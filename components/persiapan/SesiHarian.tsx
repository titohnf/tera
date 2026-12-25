'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import InputSoal from '@/components/belajar/InputSoal'
import KartuIngat, { LayarIngat } from '@/components/persiapan/KartuIngat'
import { ATURAN_KUAT, DaftarDilatih, KartuKabar } from '@/components/persiapan/Kemajuan'
import Ikon3D from '@/components/ui/Ikon3D'
import { KARTU, KARTU_TEKAN } from '@/components/ui/desain'
import RumusTeks from '@/components/belajar/RumusTeks'
import IsiSoal from '@/components/belajar/IsiSoal'
import type { SoalSesi } from '@/lib/belajar/sesi'
import { adalahSoalTka } from '@/lib/belajar/teks-soal'
import type { TipeSoal, OpsiSoal } from '@/lib/belajar/tipe-soal'
import type { ButirTampil } from '@/lib/persiapan-tka/data'
import { alasanSalahPersiapan, jawabPersiapan, kemajuanSesudahSesi, mintaTantangan, selesaiPersiapan, type KemajuanSesi } from '@/lib/actions/persiapan-tka'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

interface Umpan {
  benar: boolean
  sebagian: { tepat: number; dari: number } | null
  kunci: string
  kunciAsli: unknown
  pembahasan: string | null
}

interface Hasil {
  topik: string
  benar: boolean
  lanjutan: string[]
  butir: ButirTampil
  nilai: unknown
  umpan: Umpan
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
    // Sebelum menjawab hanya tanda TKA yang berarti bagi anak; sumber lain ditulis di akhir pembahasan.
    sumber: adalahSoalTka(b.sumber) ? b.sumber : null,
    sudahDijawab: false,
    benar: null,
    skor: null,
    skorMaks: null,
  }
}

const TOMBOL = 'tebing flex min-h-12 w-full items-center justify-center rounded-xl bg-tera px-5 py-3 text-base font-extrabold text-white disabled:opacity-40'

/** Soal berjawaban lebih dari satu: apa yang sudah tepat, tanpa menyebutnya salah semua. */
function kalimatSebagian(tipe: string, s: { tepat: number; dari: number }): string {
  if (tipe === 'statement_grid') return `${s.tepat} dari ${s.dari} pernyataan sudah tepat.`
  return s.tepat === s.dari ? 'Semua jawaban benar sudah kamu pilih, tetapi ada pilihan yang keliru.' : `Baru ${s.tepat} dari ${s.dari} jawaban benar.`
}

/** Bilah di dasar layar: tombol selalu di tempat yang sama, dan hasil jawaban langsung terlihat tanpa menggulir. */
function BilahJawaban({ warna = 'border-slate-200 bg-white', children }: { warna?: string; children: React.ReactNode }) {
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t-2 pb-[env(safe-area-inset-bottom)] ${warna}`}>
      <div className="mx-auto max-w-xl space-y-3 px-4 pb-4 pt-3 sm:px-6">{children}</div>
    </div>
  )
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
  ingat = [],
}: {
  sesiId: string
  butir: ButirTampil[]
  sudahDijawab: number
  total: number
  sisaAlasan: number
  /** Topik yang ringkasannya ditampilkan tepat sebelum soal pertamanya. */
  ingat?: string[]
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
  const [hasil, setHasil] = useState<Hasil[]>([])
  const [kemajuan, setKemajuan] = useState<KemajuanSesi | null>(null)
  const [sudahIngat, setSudahIngat] = useState<string[]>([])
  const [galat, setGalat] = useState<string | null>(null)
  /** Kiriman yang gagal berturut-turut: sesudah dua kali, tawarkan muat ulang (jaringan pulih atau aplikasi baru diperbarui). */
  const [gagal, setGagal] = useState(0)
  const [sibuk, mulai] = useTransition()
  const pembahasan = useRef<HTMLDivElement>(null)

  // Soal berikutnya selalu dimulai dari atas; tanpa ini layar tertinggal di posisi pembahasan soal sebelumnya.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [i, selesai, sudahIngat])

  if (selesai) return <LayarSelesai hasil={hasil} benar={benarBaru} total={total} kemajuan={kemajuan} adaSebelumnya={sudahDijawab > 0} />

  const b: ButirTampil | undefined = butir[i]
  if (!b) {
    return (
      <div className={`${KARTU} space-y-3 p-5`}>
        <p className="text-xl font-extrabold text-slate-900">Semua soal hari ini sudah kamu jawab</p>
        <a href="/umum/persiapan" className={TOMBOL}>Lihat Hasilnya</a>
      </div>
    )
  }

  const nomor = sudahDijawab + i + 1
  // Benar berturut-turut di sesi ini; hanya disebut mulai tiga, dan hilang tanpa komentar saat terputus.
  const beruntun = hasil.length - 1 - hasil.findLastIndex((h) => !h.benar)
  const pujian = beruntun >= 3 ? `${beruntun} benar berturut-turut!` : ['Benar!', 'Tepat!', 'Betul!'][i % 3]
  const perluIngat = b.bagian !== 'pemanasan' && !!b.topikId && ingat.includes(b.topikId) && !sudahIngat.includes(b.topikId)
  const jumlahPernyataan = (b.opsi as { statements?: string[] } | null)?.statements?.length ?? 0
  const bisaPeriksa =
    nilai !== null &&
    nilai !== undefined &&
    (Array.isArray(nilai)
      ? nilai.length > 0 && (b.tipe !== 'statement_grid' || (nilai.length >= jumlahPernyataan && Array.from(nilai).every((x) => x === true || x === false)))
      : String(nilai).trim() !== '')
  // "Kenapa ini penting" cukup sekali per topik dalam satu sesi (hasil soal ini sudah masuk daftar saat umpan tampil).
  const pertamaDiTopik = hasil.filter((h) => h.topik === b.topik).length <= 1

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
      setHasil((h) => [...h, { topik: b.topik ?? 'Latihan', benar: r.benar, lanjutan: b.lanjutan, butir: b, nilai, umpan: r }])
      if (r.benar) setBenarBaru((n) => n + 1)
      else if (b.bagian === 'pemanasan') setPemanasanBenar(false)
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
      setKemajuan(await kemajuanSesudahSesi().catch(() => null))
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

  const kemajuanSesi = (
    <div>
      <div className="flex items-center justify-between text-sm font-bold text-slate-600">
        <span>{JUDUL_BAGIAN[b.bagian] ?? 'Latihan'}</span>
        <span className="tabular-nums">
          Soal {nomor} dari {total}
        </span>
      </div>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-tosca transition-all" style={{ width: `${((nomor - (umpan ? 0 : 1)) / total) * 100}%` }} />
      </div>
    </div>
  )

  if (perluIngat && !umpan) {
    return (
      <div className="space-y-4 pb-8">
        {kemajuanSesi}
        <LayarIngat topikId={b.topikId!} nama={b.topik} />
        <BilahJawaban>
          <button type="button" onClick={() => setSudahIngat((x) => [...x, b.topikId!])} className={TOMBOL}>
            Siap, Lanjut Ke Soal
          </button>
        </BilahJawaban>
      </div>
    )
  }

  return (
    <div className={`space-y-4 ${umpan ? 'pb-44' : 'pb-8'}`}>
      {kemajuanSesi}

      <div className={`${KARTU} p-5`}>
        {b.topik && <p className="mb-2 text-sm font-semibold text-slate-600">{b.topik}</p>}
        <InputSoal key={b.id} soal={keSoal(b)} nilai={nilai} onChange={umpan ? () => {} : setNilai} tampilanTka kunci={umpan ? umpan.kunciAsli : undefined} />
      </div>

      {umpan && (
        <div ref={pembahasan} className={`${KARTU} scroll-mt-20 space-y-4 p-5`}>
          <div>
            <p className="text-base font-extrabold text-slate-900">Pembahasan</p>
            {umpan.pembahasan ? (
              <IsiSoal text={umpan.pembahasan} className="mt-2 text-base leading-relaxed text-slate-800" />
            ) : (
              <p className="mt-2 text-base text-slate-700">Pembahasan soal ini belum tersedia.</p>
            )}
            {!umpan.benar && (b.tipe === 'mcq_multi' || b.tipe === 'statement_grid') && <p className="mt-3 text-sm text-slate-600">Soal seperti ini dihitung benar kalau semua jawabannya tepat.</p>}
            {b.sumber && !adalahSoalTka(b.sumber) && <p className="mt-2 text-xs text-slate-500">Sumber soal: {b.sumber}</p>}
          </div>

          {b.topik && pertamaDiTopik && b.lanjutan.length > 0 && (
            <p className="border-t border-slate-200 pt-3 text-sm leading-relaxed text-slate-700">
              <span className="font-bold">Kenapa ini penting?</span> Topik ini jadi dasar untuk {b.lanjutan.join(' dan ')}.
            </p>
          )}

          {!umpan.benar && (alasanSisa > 0 || alasanDipilih) && (
            <div className="border-t border-slate-200 pt-3">
              <p className="text-sm font-bold text-slate-700">{alasanDipilih ? 'Terima kasih, sudah dicatat.' : 'Menurutmu kenapa belum tepat? (boleh dilewati)'}</p>
              {!alasanDipilih && (
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {ALASAN.map((a) => (
                    <button key={a.kode} type="button" onClick={() => pilihAlasan(a.kode)} className="min-h-11 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 active:bg-slate-100">
                      {a.teks}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {umpan && !umpan.benar && <KartuIngat topikId={b.topikId} nama={b.topik} />}

      <BilahJawaban warna={!umpan ? undefined : umpan.benar ? 'border-green-300 bg-green-50' : umpan.sebagian ? 'border-amber-300 bg-amber-50' : 'border-red-200 bg-red-50'}>
        <div aria-live="polite">
          {umpan && (
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                {umpan.benar ? (
                  <p className="flex items-center gap-2 text-lg font-extrabold leading-tight text-green-800">
                    <span className="tka-muncul flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-700 text-base text-white" aria-hidden>✓</span>
                    {pujian}
                  </p>
                ) : (
                  <p className={`text-lg font-extrabold ${umpan.sebagian ? 'text-amber-900' : 'text-red-800'}`}>{umpan.sebagian ? 'Hampir tepat' : 'Belum tepat, tidak apa-apa'}</p>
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
          <button type="button" disabled={!bisaPeriksa || sibuk} onClick={periksa} className={TOMBOL}>
            {sibuk ? 'Memeriksa…' : 'Periksa'}
          </button>
        ) : (
          <button type="button" disabled={sibuk} onClick={lanjut} className={TOMBOL}>
            {i + 1 < butir.length ? 'Lanjut' : 'Selesai'}
          </button>
        )}
      </BilahJawaban>
    </div>
  )
}

/** Potongan warna yang jatuh sekali saat sesi selesai dengan baik. Hiasan murni: disembunyikan dari pembaca layar dan saat gerak dikurangi. */
function Taburan() {
  const warna = ['#0060f0', '#20c0b0', '#fbbf24']
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden" aria-hidden>
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} className="tka-tabur" style={{ left: `${4 + ((i * 37) % 92)}%`, background: warna[i % 3], animationDelay: `${(i * 53) % 400}ms`, borderRadius: i % 2 ? 9999 : 2 }} />
      ))}
    </div>
  )
}

/** Penutup sesi: hasil, apa yang bertambah hari ini, kemajuan topik, lalu langkah berikutnya. */
function LayarSelesai({ hasil, benar, total, kemajuan, adaSebelumnya }: { hasil: Hasil[]; benar: number; total: number; kemajuan: KemajuanSesi | null; adaSebelumnya: boolean }) {
  const salah = hasil.filter((h) => !h.benar)
  const [tinjau, setTinjau] = useState(false)
  // Nada mengikuti hasil: bintang hanya bila sebagian besar benar, dan sesi yang berat diakui berat, bukan dipuji.
  const bagian = hasil.length > 0 ? benar / hasil.length : 1
  const nada =
    bagian >= 0.75
      ? { ikon: 'star' as const, judul: 'Hebat, latihanmu selesai!', isi: salah.length === 0 ? 'Semua soalnya kamu jawab benar.' : 'Sebagian besar soalnya sudah kamu kuasai.' }
      : bagian >= 0.4
        ? { ikon: 'memo-bk' as const, judul: 'Latihan hari ini selesai', isi: 'Sebagian sudah kamu bisa, sebagian lagi sedang kamu pelajari.' }
        : { ikon: 'seedling' as const, judul: 'Selesai. Soalnya memang tidak mudah', isi: 'Kamu tetap menyelesaikannya. Sekarang kita tahu apa yang perlu dilatih.' }
  const berat = hasil.length > 0 && bagian < 0.4
  const topikSalah = [...new Set(salah.map((h) => h.topik))].slice(0, 3)
  const dilatihHariIni = (kemajuan?.dilatih ?? []).filter((t) => hasil.some((h) => h.topik === t.nama))
  return (
    <div className="space-y-4">
      <div className={`${KARTU} relative p-6 text-center`}>
        {bagian >= 0.75 && hasil.length > 0 && <Taburan />}
        <Ikon3D nama={nada.ikon} ukuran={80} kelas="tka-muncul mx-auto" />
        <h2 className="mt-3 text-2xl leading-tight text-slate-900">{nada.judul}</h2>
        <p className="mt-2 text-base leading-relaxed text-slate-700">{hasil.length > 0 ? nada.isi : `Kamu sudah mengerjakan ${total} soal.`}</p>
        {hasil.length > 0 && (
          <p className="mt-3 text-xl font-extrabold tabular-nums text-slate-900">
            {benar} dari {hasil.length} soal benar{adaSebelumnya ? ' di bagian ini' : ''}
          </p>
        )}
        {kemajuan && kemajuan.soalBenar > benar && (
          <p className="mt-1 text-base text-slate-700">Sejak hari pertama: {kemajuan.soalBenar} soal benar</p>
        )}
      </div>

      {kemajuan && <KartuKabar kabar={kemajuan.kabar} />}

      {salah.length > 0 && !tinjau && (
        <button type="button" onClick={() => setTinjau(true)} className={TOMBOL}>
          Lihat Lagi {salah.length} Soal Yang Belum Tepat
        </button>
      )}
      {tinjau &&
        salah.map((h) => (
          <div key={h.butir.id} className={`${KARTU} space-y-4 p-5`}>
            <p className="text-sm font-semibold text-slate-600">{h.topik}</p>
            <InputSoal soal={keSoal(h.butir)} nilai={h.nilai} onChange={() => {}} tampilanTka kunci={h.umpan.kunciAsli} />
            {h.umpan.pembahasan && (
              <div className="border-t border-slate-200 pt-3">
                <p className="text-base font-extrabold text-slate-900">Pembahasan</p>
                <IsiSoal text={h.umpan.pembahasan} className="mt-2 text-base leading-relaxed text-slate-800" />
              </div>
            )}
          </div>
        ))}

      {berat && topikSalah.length > 0 && (
        <div className={`${KARTU} p-5`}>
          <p className="text-base font-extrabold text-slate-900">Besok kita ulang dari sini</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-snug text-slate-800">{topikSalah.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}
      {!berat && dilatihHariIni.length > 0 && (
        <div className={`${KARTU} p-5`}>
          <p className="mb-3 text-base font-extrabold text-slate-900">Topik yang sedang kamu latih</p>
          <DaftarDilatih topik={dilatihHariIni} />
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{ATURAN_KUAT}{salah.length > 0 && ' Topik yang belum tepat akan muncul lagi dengan soal baru.'}</p>
        </div>
      )}
      <a href="/umum/persiapan" className={salah.length > 0 && !tinjau ? `flex min-h-12 w-full items-center justify-center px-5 text-base font-extrabold text-tera-tua ${KARTU_TEKAN}` : TOMBOL}>
        Kembali Ke {NAMA_PRODUK}
      </a>
    </div>
  )
}
