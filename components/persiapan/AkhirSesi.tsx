'use client'

import { useEffect, useState } from 'react'
import IsiSoal from '@/components/belajar/IsiSoal'
import type { ButirTampil, HasilJawaban, TopikTampil } from '@/lib/persiapan-tka/data'
import { sesiBerat, type LayarHasil } from '@/lib/persiapan-tka/layar-hasil'
import type { KemajuanSesi } from '@/lib/actions/persiapan-tka'
import { IsiBantuan } from './ContohCara'
import { JUDUL_KARTU, KARTU_TKA, TOMBOL_KEDUA, TOMBOL_UTAMA } from './gaya'
import IkonTka from './IkonTka'
import type { NamaIkonTka } from './ikon-tka'
import PanelBawah from './PanelBawah'
import { ATURAN_PUTARAN, BarPutaran, GarisHariIni, KotakSoal, LabelStatus } from './Putaran'
import SoalTka from './SoalTka'

export interface HasilSoal {
  butir: ButirTampil
  nilai: unknown
  umpan: Pick<HasilJawaban, 'benar' | 'sebagian' | 'kunci' | 'kunciAsli' | 'pembahasan'>
}

/** Potongan warna yang jatuh sekali. Hiasan murni: disembunyikan dari pembaca layar dan saat gerak dikurangi. */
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

function KartuJudul({ ikon, judul, isi, taburan = false, children }: { ikon: NamaIkonTka; judul: string; isi: string; taburan?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`${KARTU_TKA} relative p-6 text-center`}>
      {taburan && <Taburan />}
      <IkonTka nama={ikon} />
      <h2 className="mt-3 text-2xl leading-[30px] text-slate-900">{judul}</h2>
      <p className="mt-2 text-base leading-[26px] text-slate-700">{isi}</p>
      {children}
    </div>
  )
}

const NamaBesar = ({ children }: { children: React.ReactNode }) => <p className="text-base font-extrabold leading-6 text-slate-900">{children}</p>

/** Satu layar hasil sesudah soal terakhir: apa yang berakhir hari ini. */
function IsiLayarHasil({ layar, lihatContoh }: { layar: LayarHasil; lihatContoh: boolean }) {
  if (layar.jenis === 'contoh' || (layar.jenis === 'naik' && lihatContoh)) {
    return (
      <div className={`${KARTU_TKA} p-5`}>
        <h2 className="text-xl leading-7 text-slate-900">{layar.jenis === 'contoh' ? 'Sudah 10 soal. Kita lihat caranya lagi' : 'Lihat contohnya dulu'}</h2>
        <p className="mt-2 text-base font-extrabold leading-6 text-slate-900">{layar.nama}</p>
        <p className="mt-1 text-base leading-6 text-slate-700">Sesudah ini, coba 10 soal lagi.</p>
        <IsiBantuan topikId={layar.topikId} ke={layar.ke} />
      </div>
    )
  }
  if (layar.jenis === 'naik') {
    return (
      <>
        <KartuJudul ikon="naik" judul="Jawaban benarmu bertambah!" isi={`Putaran sebelumnya benar ${layar.sebelumnya}, sekarang benar ${layar.benar}.`} />
        <div className={`${KARTU_TKA} p-5`}>
          <NamaBesar>{layar.nama}</NamaBesar>
          <BarPutaran benar={layar.benar} soal={10} />
          <p className="mt-3 text-base leading-6 text-slate-700">Lihat contohnya, lalu coba 10 soal lagi.</p>
        </div>
      </>
    )
  }
  if (layar.jenis === 'ganti') {
    const banyak = layar.istirahat.length > 1
    return (
      <>
        <KartuJudul ikon="kertas" judul={banyak ? 'Dua putaran selesai!' : '10 soal selesai!'} isi={`${banyak ? 'Dua topik' : 'Topik'} ini kita istirahatkan dulu. Nanti kita latih lagi.`} />
        <div className={`${KARTU_TKA} p-5`}>
          <DaftarKecil judul="Istirahat dulu" isi={layar.istirahat} />
          {layar.berikut.length > 0 && <div className="mt-3.5 border-t border-slate-200 pt-3.5"><DaftarKecil judul="Berikutnya kita latih" isi={layar.berikut} /></div>}
        </div>
      </>
    )
  }
  const banyak = layar.topik.length > 1
  if (layar.jenis === 'lulus') {
    return (
      <>
        <KartuJudul ikon="medali" judul="Lulus latihan!" isi="Minggu depan kita cek ingatanmu." taburan />
        {layar.topik.map((t) => (
          <div key={t.nama} className={`${KARTU_TKA} p-5`}>
            <NamaBesar>{t.nama}</NamaBesar>
            <div className="mt-1.5"><LabelStatus status="lulus" /></div>
            <BarPutaran benar={t.benar} soal={10} kelas="mt-3.5" />
            <p className="mt-2 text-sm leading-5 text-slate-700"><strong className="font-extrabold">{t.benar} benar</strong> dari 10 soal</p>
          </div>
        ))}
      </>
    )
  }
  const kuat = layar.jenis === 'kuat'
  return (
    <>
      <KartuJudul
        ikon={kuat ? 'bohlam' : 'lengan'}
        judul={kuat ? 'Masih ingat!' : 'Agak lupa, itu biasa'}
        isi={kuat ? (banyak ? 'Topik-topik ini sudah kuat.' : 'Topik ini sudah kuat.') : layar.ke > 1 ? 'Di latihan berikutnya, kita mulai 10 soal lagi.' : 'Di latihan berikutnya, kita coba soal topik ini lagi.'}
        taburan={kuat}
      />
      {layar.topik.map((t) => (
        <div key={t.nama} className={`${KARTU_TKA} p-5`}>
          <NamaBesar>{t.nama}</NamaBesar>
          <div className="mb-3.5 mt-1.5 flex items-center justify-between gap-3">
            <LabelStatus status={kuat ? 'kuat' : 'lulus'} />
            <span className="text-sm text-slate-700">Cek ingatan</span>
          </div>
          <KotakSoal isi={t.tanda} awalan={`${t.tanda.length} soal cek ingatan.`} />
        </div>
      ))}
    </>
  )
}

function DaftarKecil({ judul, isi }: { judul: string; isi: string[] }) {
  return (
    <>
      <p className="text-sm font-bold leading-5 text-slate-600">{judul}</p>
      {isi.map((n) => <NamaBesar key={n}>{n}</NamaBesar>)}
    </>
  )
}

/** Hasil tiap topik di sesi yang baru selesai. */
function LatihanTadi({ topik, ulangan }: { topik: TopikTampil[]; ulangan: number }) {
  if (topik.length === 0 && ulangan === 0) return null
  return (
    <div className={`${KARTU_TKA} p-5`}>
      <p className={JUDUL_KARTU}>Latihanmu tadi</p>
      <ul className="divide-y divide-slate-200">
        {topik.map((t) => (
          <li key={t.topikId} className="py-4.5 last:pb-0">
            <p className="text-base font-extrabold leading-[22px] text-slate-900">{t.nama}</p>
            <GarisHariIni t={t} />
          </li>
        ))}
        {ulangan > 0 && (
          <li className="py-4.5 last:pb-0">
            <p className="flex justify-between gap-3 text-base font-extrabold leading-[22px] text-slate-900"><span>Soal ulangan</span><span className="shrink-0 text-sm font-normal text-slate-700">{ulangan} soal</span></p>
            <p className="mt-1 text-sm leading-5 text-slate-700">Untuk mengingat lagi, tidak masuk putaran.</p>
          </li>
        )}
      </ul>
      {topik.length > 0 && <p className="mt-3 text-sm leading-[22px] text-slate-600">{ATURAN_PUTARAN}</p>}
    </div>
  )
}

/** Soal yang sudah dijawab beserta pembahasannya, hanya untuk dibaca. */
export function SoalDibaca({ h, denganTopik = true }: { h: HasilSoal; denganTopik?: boolean }) {
  return (
    <>
      {denganTopik && h.butir.topik && <p className="mb-2 text-sm font-bold text-slate-600">{h.butir.topik}</p>}
      <SoalTka butir={h.butir} nilai={h.nilai} kunci={h.umpan.kunciAsli} />
      {h.umpan.pembahasan && (
        <div className="mt-2 rounded-xl bg-slate-100 px-4 py-3.5">
          <p className="text-base font-extrabold text-slate-900">Pembahasan</p>
          <IsiSoal text={h.umpan.pembahasan} className="mt-1 text-base leading-[26px] text-slate-800" />
        </div>
      )}
    </>
  )
}

/** Nada mengikuti hasil: pujian hanya bila sebagian besar benar, dan sesi yang berat diakui berat. */
function nadaAkhir(benar: number, total: number): { ikon: NamaIkonTka; judul: string; isi: string; besok: string | null } {
  const bagian = total > 0 ? benar / total : 1
  if (bagian >= 0.75) return { ikon: 'bendera', judul: 'Hebat, latihanmu selesai!', isi: benar === total ? 'Semua jawabanmu tepat.' : 'Sebagian besar jawabanmu tepat.', besok: null }
  if (bagian >= 0.4) return { ikon: 'kertas', judul: 'Latihan hari ini selesai', isi: 'Sebagian sudah kamu bisa, sebagian lagi sedang kamu pelajari.', besok: null }
  if (benar === 0) return { ikon: 'lengan', judul: 'Latihan hari ini selesai', isi: 'Belum ada yang tepat, tidak apa-apa. Kamu sudah mencoba semuanya sampai akhir.', besok: 'Besok kita ulang dari sini, dengan contoh' }
  if (sesiBerat(benar, total)) return { ikon: 'lengan', judul: 'Latihan hari ini selesai', isi: 'Sudah ada yang tepat. Sisanya kita lihat caranya bersama.', besok: 'Besok kita ulang dari sini, dengan contoh' }
  return { ikon: 'lengan', judul: 'Selesai. Soalnya memang tidak mudah', isi: 'Kamu tetap menyelesaikannya. Sekarang kita tahu apa yang perlu dilatih.', besok: 'Besok kita ulang dari sini' }
}

/** Sesudah soal terakhir: satu layar hasil bila ada, lalu ringkasan sesi, lalu (bila anak mau) soal yang belum tepat. */
export default function AkhirSesi({ hasil, tanda, kemajuan }: { hasil: HasilSoal[]; /** Hasil semua soal sesi ini, juga yang dijawab sebelum layarnya dibuka lagi. */ tanda: boolean[]; kemajuan: KemajuanSesi | null }) {
  const layar = kemajuan?.layarHasil ?? null
  const [tahap, setTahap] = useState<'hasil' | 'contoh' | 'akhir' | 'tinjau'>(layar ? 'hasil' : 'akhir')
  // Pakai kurung kurawal: di Chrome baru scrollTo mengembalikan Promise, dan React mengira itu fungsi pembersih.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tahap])
  const salah = kemajuan?.salah ?? hasil.filter((h) => !h.umpan.benar)

  if (layar && (tahap === 'hasil' || tahap === 'contoh')) {
    const keContoh = layar.jenis === 'naik' && tahap === 'hasil'
    return (
      <div className="space-y-4 pb-24">
        <IsiLayarHasil layar={layar} lihatContoh={tahap === 'contoh'} />
        <PanelBawah>
          <button type="button" onClick={() => setTahap(keContoh ? 'contoh' : 'akhir')} className={TOMBOL_UTAMA}>{keContoh ? 'Lihat Contoh' : 'Lanjut'}</button>
        </PanelBawah>
      </div>
    )
  }
  if (tahap === 'tinjau') {
    return (
      <div className="space-y-4 pb-24">
        <h2 className="text-xl leading-7 text-slate-900">{salah.length} soal yang belum tepat</h2>
        <p className="text-base leading-6 text-slate-700">Baca pembahasannya pelan-pelan. Topiknya akan muncul lagi dengan soal baru.</p>
        {salah.map((h) => <div key={h.butir.id} className={`${KARTU_TKA} p-5`}><SoalDibaca h={h} /></div>)}
        <PanelBawah><a href="/umum/persiapan" className={TOMBOL_UTAMA}>Selesai Membaca</a></PanelBawah>
      </div>
    )
  }
  const benar = tanda.filter(Boolean).length
  const total = tanda.length
  const nada = nadaAkhir(benar, total)
  const topikSalah = [...new Set(salah.map((h) => h.butir.topik))].filter((x): x is string => !!x).slice(0, 3)
  return (
    <div className={salah.length > 0 ? 'space-y-4 pb-36' : 'space-y-4 pb-24'}>
      <KartuJudul ikon={nada.ikon} judul={nada.judul} isi={nada.isi} taburan={nada.ikon === 'bendera'}>
        <p className="mt-3 text-xl font-extrabold leading-7 tabular-nums text-slate-900">{benar === 0 ? `${total} soal sudah kamu kerjakan` : `${benar} dari ${total} soal benar`}</p>
      </KartuJudul>
      {nada.besok && topikSalah.length > 0 ? (
        <div className={`${KARTU_TKA} p-5`}>
          <p className="text-base font-extrabold text-slate-900">{nada.besok}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-snug text-slate-800">{topikSalah.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      ) : (
        kemajuan && <LatihanTadi topik={kemajuan.topik} ulangan={kemajuan.ulangan} />
      )}
      <PanelBawah>
        {salah.length > 0 && <button type="button" onClick={() => setTahap('tinjau')} className={TOMBOL_UTAMA}>Lihat Lagi {salah.length} Soal Yang Belum Tepat</button>}
        <a href="/umum/persiapan" className={salah.length > 0 ? TOMBOL_KEDUA : TOMBOL_UTAMA}>Ke Beranda</a>
      </PanelBawah>
    </div>
  )
}
