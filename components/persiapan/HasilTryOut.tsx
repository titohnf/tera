import Link from 'next/link'
import { arahNilai, namaDiKalimat, type DaftarHasil, type RagamHasil } from '@/lib/persiapan-tka/hasil-tryout'
import type { TryOutSelesai } from '@/lib/persiapan-tka/data'
import { JUDUL_KARTU, KARTU_TKA } from './gaya'
import IkonTka from './IkonTka'

const TAMPIL = 3
type Nama = (topikId: string) => string

function Bagian({ judul, topik, nama, naik = false, catatan }: { judul: string; topik: string[]; nama: Nama; naik?: boolean; catatan?: string }) {
  if (topik.length === 0) return null
  return (
    <div className="flex gap-3">
      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${naik ? 'bg-amber-700' : 'bg-teal-tka'}`} aria-hidden>
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d={naik ? 'M10 16V4M5 9l5-5 5 5' : 'M4 10.5l4 4 8-9'} /></svg>
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="mb-1 text-base leading-6 text-slate-900">{judul}</h2>
        <ul className="list-disc space-y-1 pl-[18px] text-base leading-6 text-slate-700">{topik.slice(0, TAMPIL).map((t) => <li key={t}>{nama(t)}</li>)}</ul>
        {(catatan || topik.length > TAMPIL) && <p className="mt-1 text-sm leading-5 text-slate-600">{catatan ?? `dan ${topik.length - TAMPIL} topik lain`}</p>}
      </div>
    </div>
  )
}

const Kaki = ({ href }: { href: string }) => (
  <Link href={href} className="-mx-5 -mb-5 mt-5 flex min-h-[52px] items-center justify-center rounded-b-2xl border-t-2 border-slate-200 text-base font-extrabold text-tera-tua transition active:bg-slate-100">Lihat Hasil Per Topik ›</Link>
)

/** Dibanding Try Out 1. Turun dan tetap dijelaskan, tidak disembunyikan. */
function Banding({ awal, kini }: { awal: number; kini: number }) {
  const arah = arahNilai(awal, kini)
  const [teks, isi] =
    arah === 'naik'
      ? [`Naik ${kini - awal} poin dari Try Out 1`, null]
      : arah === 'tetap'
        ? ['Hampir sama dengan Try Out 1', 'Itu wajar, karena semua soalnya baru.']
        : ['Kali ini lebih rendah dari Try Out 1', 'Semua soalnya baru, jadi nilai bisa naik turun. Sekarang kita tahu apa yang perlu dilatih lagi.']
  return (
    <>
      <p className={`mt-3 text-balance text-lg font-extrabold leading-[26px] ${arah === 'naik' ? 'text-teal-tka' : 'text-slate-900'}`}>{teks}</p>
      {isi && <p className="mt-1 text-base leading-6 text-slate-700">{isi}</p>}
    </>
  )
}

/** Hasil satu try out: nilainya, dibanding Try Out 1, lalu topik yang sudah benar dan yang perlu dilatih. */
export function KartuHasil({ t, semua, h, nama, href }: { t: TryOutSelesai; semua: TryOutSelesai[]; h: DaftarHasil; nama: Nama; href: string }) {
  const judul = t.n === 1 ? 'Titik awalmu' : `Nilai ${namaDiKalimat(t.nama)}`
  const sampaiIni = semua.filter((x) => x.n <= t.n)
  if (h.ragam === 'nol') {
    return (
      <div className="space-y-4">
        <section className={`${KARTU_TKA} p-5`}>
          <p className="-mx-5 flex items-baseline justify-between gap-3 border-b-2 border-slate-200 px-5 pb-3.5 text-base text-slate-900"><span className="font-extrabold">Nilai {namaDiKalimat(t.nama)}</span><span className="shrink-0"><strong className="font-extrabold">0</strong> dari 100</span></p>
          <h2 className="mt-3.5 text-base leading-6 text-slate-900">{t.n === 1 ? 'Ini baru titik awal' : 'Soalnya memang tidak mudah'}</h2>
          <p className="mt-1 text-base leading-6 text-slate-700">Soal try out memang campuran dari banyak topik. Kita belajar satu per satu.</p>
        </section>
        <section className={`${KARTU_TKA} p-5`}>
          <Bagian judul="Kita mulai dari sini" topik={h.latih} nama={nama} naik catatan="Topik lain menyusul." />
          <Kaki href={href} />
        </section>
      </div>
    )
  }
  const rendah = h.ragam === 'rendah'
  return (
    <section className={`${KARTU_TKA} p-5 text-center`}>
      <p className="text-base font-bold leading-6 text-slate-600">{judul}</p>
      <p className="text-6xl font-extrabold tabular-nums text-tera-tua">{t.nilai}</p>
      <p className="mt-1 text-sm leading-5 text-slate-600">dari 100</p>
      {t.n > 1 && semua[0].n === 1 && <Banding awal={semua[0].nilai} kini={t.nilai} />}
      {t.n === 3 && sampaiIni.length > 1 && (
        <div className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${sampaiIni.length}, minmax(0, 1fr))` }}>
          {sampaiIni.map((x) => (
            <div key={x.n} className={`rounded-xl px-1 py-2 ${x.n === t.n ? 'bg-blue-50 text-tera-tua' : 'bg-slate-100 text-slate-700'}`}>
              <p className="text-xs leading-4">{x.nama}</p>
              <p className="text-xl font-extrabold leading-7 tabular-nums">{x.nilai}</p>
            </div>
          ))}
        </div>
      )}
      <div className="-mx-5 mt-5 space-y-4 border-t-2 border-slate-200 px-5 pt-5 text-left">
        <Bagian judul={h.ragam === 'sempurna' ? 'Semua sudah benar di try out' : 'Sudah benar di try out'} topik={h.benar} nama={nama} />
        <Bagian judul={rendah ? 'Kita mulai dari sini' : 'Perlu dilatih'} topik={h.latih} nama={nama} naik catatan={rendah && h.latih.length > TAMPIL ? 'Topik lain menyusul.' : undefined} />
      </div>
      <Kaki href={href} />
    </section>
  )
}

/** Try out sebagai pemeriksa: apakah topik yang lulus di latihan juga benar di sini. `masihDiulang`: soalnya memang akan muncul lagi. */
export function KartuLulusDiTryOut({ t, nama, masihDiulang, anak }: { t: TryOutSelesai; nama: Nama; masihDiulang: boolean; /** Nama anak, bila yang membaca orang tuanya. */ anak?: string }) {
  if (!t.lulus) return null
  return (
    <section className={`${KARTU_TKA} p-5`}>
      <h2 className={JUDUL_KARTU}>Topik yang sudah lulus, di {namaDiKalimat(t.nama)}</h2>
      <p className="mt-3.5 text-base leading-6 text-slate-800">{anak ?? 'Kamu'} <strong className="font-extrabold">benar {t.lulus.benar}</strong> dari {t.lulus.soal} soal.</p>
      {t.lulus.cekLagi.length > 0 && (
        <>
          <h3 className="mt-3 text-base leading-6 text-slate-900">Perlu dicek lagi</h3>
          <ul className="mt-1 list-disc space-y-1 pl-[18px] text-base leading-6 text-slate-700">{t.lulus.cekLagi.map((x) => <li key={x.topikId}>{nama(x.topikId)}: benar {x.benar} dari {x.soal} soal</li>)}</ul>
          {masihDiulang && <p className="mt-2 text-sm leading-[22px] text-slate-600">Soal topik ini akan muncul lagi di {anak ? 'latihannya' : 'latihanmu'}.</p>}
        </>
      )}
    </section>
  )
}

export function KepalaHasil({ judul, sub, tenang }: { judul: string; sub: string; /** Tanpa piala: nilainya rendah atau turun. */ tenang: boolean }) {
  return (
    <div className="text-center">
      <IkonTka nama={tenang ? 'kertas' : 'piala'} />
      <h1 className="mt-3 text-2xl leading-8 text-slate-900">{judul}</h1>
      <p className="mb-5 mt-1 text-base leading-6 text-slate-700">{sub}</p>
    </div>
  )
}

const AJAKAN: Record<RagamHasil, string> = {
  biasa: 'Yuk, ubah topik yang perlu dilatih jadi latihan harianmu!',
  sempurna: 'Yuk, jaga terus dengan latihan soal bentuk TKA!',
  rendah: 'Kita mulai pelan-pelan dari soal yang ringan, ya!',
  nol: 'Kita mulai pelan-pelan, ya. Selalu ada contohnya dulu.',
}
/** Di atas "Ke Beranda" selama latihannya masih berjalan. */
export const KALIMAT_BERIKUTNYA = 'Latihanmu berikutnya kita arahkan ke topik yang perlu dilatih.'
export const ajakanRacik = (h: DaftarHasil) => AJAKAN[h.ragam]
/** Topik yang disebut saat meracik: yang dilatih lebih dulu, atau yang sudah benar bila tidak ada lagi. */
export const topikRacik = (h: DaftarHasil, nama: Nama) => (h.latih.length > 0 ? h.latih : h.benar).slice(0, TAMPIL).map(nama)
