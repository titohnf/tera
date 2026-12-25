import Link from 'next/link'
import { Kartu } from '@/components/persiapan/BerandaPersiapan'
import { ATURAN_KUAT, DaftarDilatih } from '@/components/persiapan/Kemajuan'
import LangkahTka from '@/components/persiapan/LangkahTka'
import { TombolTebing } from '@/components/ui/desain'
import { umumContext } from '@/lib/umum'
import { muatPosisi } from '@/lib/persiapan-tka/data'
import { faseSekarang, kelompokkanTopik, susunFase, tambahHari } from '@/lib/persiapan-tka/peta'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { namaTes } from '@/lib/persiapan-tka/judul-tes'

export const metadata = { title: `Perjalananmu · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
const tgl = (t: string) => `${Number(t.slice(8))} ${BULAN[Number(t.slice(5, 7)) - 1]}`
const hariIniWib = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10)

/** Batang persen dengan garis penanda patokan awal. */
function Batang({ persen, awal }: { persen: number; awal?: number | null }) {
  return (
    <div className="relative h-2.5 rounded-full bg-slate-200">
      <div className="h-full rounded-full bg-tera" style={{ width: `${persen}%` }} />
      {awal != null && <span className="absolute -top-1 h-[18px] w-0.5 bg-slate-900" style={{ left: `${awal}%` }} />}
    </div>
  )
}

/** Kategori berikutnya disebut sebagai jarak yang tersisa, bukan cap pada anaknya. */
function menuju(nilai: number): string {
  const b = ([[55, 'Memadai'], [70, 'Baik'], [85, 'Istimewa']] as const).find(([n]) => nilai < n)
  return b ? `${b[0] - nilai} poin lagi menuju ${b[1]}` : 'Kategori Istimewa'
}

const RINGKASAN = 'flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-base font-extrabold text-slate-900 [&::-webkit-details-marker]:hidden'
const Panah = () => <span className="text-xl text-slate-500 transition group-open:rotate-90" aria-hidden>›</span>

/** Satu halaman pengganti "Posisimu" dan "Peta jalanmu": nilai tes, topik (kuat, dilatih, berikutnya), lalu langkah sampai TKA. */
export default async function PerjalananPage() {
  const { kode } = await umumContext()
  const p = await muatPosisi(kode)

  if (!p || p.nilaiAwal === null) {
    return (
      <Kartu className="space-y-2">
        <p className="text-base font-extrabold text-slate-900">Perjalananmu dimulai dari Try Out 1</p>
        <p className="text-base leading-relaxed text-slate-700">Selesaikan Try Out 1 dulu, lalu kembali ke sini.</p>
        <Link href="/umum/persiapan" className="flex min-h-11 items-center text-base font-bold text-tera-tua underline underline-offset-4">Kembali Ke {NAMA_PRODUK}</Link>
      </Kartu>
    )
  }

  const nilai = p.nilaiSekarang ?? p.nilaiAwal
  const topik = p.bidang.flatMap((b) => b.topik)
  const k = kelompokkanTopik(topik, p.prasyarat)
  const berikut = [...k.fase2, ...k.fase3]
  const hariIni = hariIniWib()
  const lewat = p.tanggalTka !== null && hariIni >= p.tanggalTka
  const fase = p.mulai && p.tanggalTka ? susunFase(p.mulai, p.tanggalTka) : null
  const kini = fase ? faseSekarang(fase, hariIni) : 0
  const tes2 = p.tanggalTka ? tambahHari(p.tanggalTka, -16) : ''

  return (
    <div className="space-y-4">
      <Kartu>
        <p className="text-sm font-bold text-slate-600">Nilai {p.nomorTes ? namaTes(p.nomorTes) : 'Try Out 1'}</p>
        <div className="mt-1 flex items-baseline justify-between gap-3">
          <p className="shrink-0 whitespace-nowrap text-4xl font-extrabold tabular-nums text-slate-900">{nilai}<span className="text-base font-semibold text-slate-600"> dari 100</span></p>
          <p className="text-right text-sm font-bold text-slate-700">{menuju(nilai)}</p>
        </div>
        <div className="mt-3"><Batang persen={nilai} awal={p.nilaiSekarang !== null ? p.nilaiAwal : null} /></div>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {p.nilaiSekarang !== null && `Garis hitam: nilai Try Out 1, ${p.nilaiAwal}. `}
          {p.turun && 'Kali ini lebih rendah, dan itu bisa terjadi karena semua soalnya baru. '}
          {!lewat && (p.belumMulai ? 'Kemajuan harianmu mulai terlihat di sini setelah latihan pertama.' : p.nomorTes === null ? fase && !fase.some((f) => f.tes === 1) ? 'Angka ini berubah sesudah try out terakhir. Kemajuan harianmu ada di bawah.' : `Angka ini berubah sesudah ${namaTes(1)}. Kemajuan harianmu ada di bawah.` : p.nomorTes === 1 ? `Angka ini berubah lagi sesudah ${namaTes(2)}.` : '')}
        </p>
      </Kartu>

      {k.dilatih.length > 0 && !lewat && (
        <Kartu>
          <p className="mb-3 text-base font-extrabold text-slate-900">{p.belumMulai ? 'Yang dilatih lebih dulu' : 'Sedang kamu latih'}</p>
          {p.belumMulai ? (
            <ul className="list-disc space-y-1.5 pl-5 text-base leading-snug text-slate-800">{k.dilatih.map((t) => <li key={t.topikId}>{t.nama}</li>)}</ul>
          ) : (
            <>
              <DaftarDilatih topik={k.dilatih.map((t) => ({ nama: t.nama, terakhir: p.terakhir.get(t.topikId) ?? [] }))} />
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{ATURAN_KUAT}</p>
            </>
          )}
        </Kartu>
      )}

      {k.kuat.length > 0 && (
        <Kartu>
          <p className="text-base font-extrabold text-slate-900">{k.kuat.length} topik sudah kuat</p>
          <ul className="mt-2 space-y-2">
            {k.kuat.map((t) => (
              <li key={t.topikId} className="flex gap-2.5 text-base leading-snug text-slate-800">
                <span className="font-extrabold text-teal-700" aria-hidden>✓</span>
                <span className="min-w-0">{t.nama}</span>
              </li>
            ))}
          </ul>
        </Kartu>
      )}

      {berikut.length > 0 && !lewat && (
        <Kartu className="py-3!">
          <details className="group">
            <summary className={RINGKASAN}>{berikut.length} topik berikutnya<Panah /></summary>
            <ul className="divide-y divide-slate-100 border-t border-slate-200">
              {berikut.map((m) => (
                <li key={m.topik.topikId} className="py-2.5">
                  <p className="text-base font-semibold leading-snug text-slate-900">{m.topik.nama}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{m.menunggu.length > 0 ? `Dibuka setelah ${m.menunggu.join(' dan ')}` : 'Menunggu giliran'}</p>
                </li>
              ))}
            </ul>
          </details>
        </Kartu>
      )}

      {fase && p.tanggalTka && (
        <Kartu>
          <p className="text-base font-extrabold text-slate-900">Langkah menuju TKA, {tgl(p.tanggalTka)}</p>
          {p.belumMulai ? <div className="mt-3"><LangkahTka fase={fase} awalan="mulai dari sini" isi={<p className="mt-1 text-sm leading-relaxed text-slate-700">{fase[0].isi}</p>} /></div> : <ol className="mt-3">
            {fase.map((f) => {
              const sekarang = !lewat && f.no === kini
              const sudah = lewat || f.no < kini
              const tes = f.tes === 1 ? `${namaTes(1)}, ${tgl(f.sampai)}` : f.tes === 2 ? `${fase.some((x) => x.tes === 1) ? namaTes(2) : 'Try out terakhir'}, sekitar ${tgl(tes2)}` : null
              return (
                <li key={f.no} className="flex gap-3">
                  <div className="flex w-6 shrink-0 flex-col items-center">
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full text-sm font-extrabold ${sekarang ? 'bg-tera text-white' : sudah ? 'bg-teal-700 text-white' : 'border-2 border-slate-300 text-slate-600'}`}>{sudah ? '✓' : f.no}</span>
                    {f.no < fase.length && <span className={`w-0.5 flex-1 ${sudah ? 'bg-teal-700' : 'bg-slate-300'}`} />}
                  </div>
                  <div className={`min-w-0 flex-1 ${f.no < fase.length ? 'pb-5' : ''}`}>
                    <p className="text-base font-bold leading-6 text-slate-900">{f.judul}{sekarang && <span className="text-tera-tua"> · kamu di sini</span>}</p>
                    <p className="text-sm text-slate-600">{tgl(f.dari)} – {tgl(f.sampai)}</p>
                    {sekarang && <p className="mt-1 text-sm leading-relaxed text-slate-700">{f.isi}</p>}
                    {tes && <p className="mt-2 inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-semibold text-slate-700">{tes}</p>}
                  </div>
                </li>
              )
            })}
          </ol>}
        </Kartu>
      )}

      <Kartu className="py-3!">
        <details className="group">
          <summary className={RINGKASAN}>Rincian nilai tes per bagian<Panah /></summary>
          <div className="space-y-4 border-t border-slate-200 pb-2 pt-3">
            {p.bidang.map((b) => {
              const n = b.sekarang ?? b.awal
              return n === null ? null : (
                <div key={b.nama}>
                  <div className="mb-1.5 flex justify-between gap-3 text-base text-slate-900"><span className="font-semibold">{b.nama}</span><span className="font-extrabold tabular-nums">{n}%</span></div>
                  <Batang persen={n} awal={b.sekarang !== null ? b.awal : null} />
                </div>
              )
            })}
            <p className="text-sm leading-relaxed text-slate-600">Persen soal yang benar di tes terakhirmu. Tiap bagian hanya beberapa soal, jadi ini gambaran kasar.</p>
          </div>
        </details>
      </Kartu>

      <TombolTebing href="/umum/persiapan">{lewat || p.belumMulai ? 'Kembali Ke Beranda' : 'Ke Latihan Hari Ini'}</TombolTebing>
    </div>
  )
}
