import Link from 'next/link'
import Ikon3D, { type NamaIkon3D } from '@/components/ui/Ikon3D'
import { KARTU, KARTU_TEKAN } from '@/components/ui/desain'
import type { KabarTampil, RingkasanRencana, TopikDilatih } from '@/lib/persiapan-tka/data'

/**
 * Kemajuan yang bergerak setiap hari (bukan nilai tes, yang baru berubah sesudah empat minggu): lima jawaban terakhir
 * per topik sebagai lingkaran. Empat dari lima benar = kuat, sama dengan aturan yang dipakai memilih soal.
 * Tanpa state dan tanpa 'use client' supaya bisa dipakai di server maupun di layar sesi.
 */
const JUMLAH = 5

function keterangan(t: boolean[]): string {
  if (t.length === 0) return 'Belum ada soal yang dikerjakan'
  const benar = t.filter(Boolean).length
  return t.length < JUMLAH ? `${benar} dari ${t.length} soal pertama benar` : `${benar} dari 5 soal terakhir benar`
}

export function LimaTerakhir({ terakhir }: { terakhir: boolean[] }) {
  return (
    <span className="flex gap-1.5" role="img" aria-label={keterangan(terakhir)}>
      {Array.from({ length: JUMLAH }, (_, i) => {
        const x = terakhir[i]
        return (
          <span key={i} className={`flex h-6 w-6 items-center justify-center rounded-full ${x === undefined ? 'border-2 border-slate-300 bg-white' : x ? 'bg-teal-700' : 'bg-slate-300'}`}>
            {x && (
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 10.5l4 4 8-9" />
              </svg>
            )}
          </span>
        )
      })}
    </span>
  )
}

export function DaftarDilatih({ topik }: { topik: TopikDilatih[] }) {
  return (
    <ul className="divide-y divide-slate-100">
      {topik.map((t) => (
        <li key={t.nama} className="space-y-2 py-3 first:pt-0 last:pb-0">
          <p className="text-base font-bold leading-snug text-slate-900">{t.nama}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <LimaTerakhir terakhir={t.terakhir} />
            <span className="text-sm text-slate-700">{keterangan(t.terakhir)}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

export const ATURAN_KUAT = 'Topik menjadi kuat saat 4 dari 5 soal terakhirnya benar.'

/** Kartu kemajuan di beranda Persiapan: satu-satunya pintu ke Perjalananmu. */
export function KartuKemajuan({ r }: { r: RingkasanRencana }) {
  // Hari pertama: deretan lingkaran kosong belum menceritakan apa-apa.
  if (r.soalDikerjakan === 0) return <TautanPerjalanan />
  return (
    <div className={`${KARTU} p-5`}>
      <p className="text-base font-extrabold text-slate-900">Kemajuanmu</p>
      <div className="mt-3 flex gap-2.5">
        {([[r.soalBenar, 'soal dijawab benar'], [r.jumlahKuat, `dari ${r.jumlahTopik} topik sudah kuat`]] as const).map(([n, teks]) => (
          <div key={teks} className="flex-1 rounded-xl bg-slate-100 px-3 py-2.5">
            <p className="text-2xl font-extrabold leading-tight tabular-nums text-slate-900">{n}</p>
            <p className="text-sm leading-snug text-slate-700">{teks}</p>
          </div>
        ))}
      </div>
      {r.dilatih.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-sm font-bold text-slate-600">Sedang dilatih</p>
          <DaftarDilatih topik={r.dilatih} />
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{ATURAN_KUAT}</p>
        </div>
      )}
      <Link href="/umum/persiapan/perjalanan" className={`mt-4 flex min-h-12 items-center justify-center px-5 text-base font-extrabold text-tera-tua ${KARTU_TEKAN}`}>
        Lihat Perjalananmu
      </Link>
    </div>
  )
}

export function TautanPerjalanan() {
  return (
    <Link href="/umum/persiapan/perjalanan" className={`flex min-h-14 items-center justify-center px-5 text-base font-extrabold text-tera-tua ${KARTU_TEKAN}`}>
      Lihat Perjalananmu
    </Link>
  )
}

const ISI_KABAR: Record<KabarTampil['jenis'], { ikon: NamaIkon3D; teks: string }> = {
  kuat: { ikon: 'trophy-bk', teks: 'Sekarang kuat!' },
  terbuka: { ikon: 'rocket-biru', teks: 'Topik baru yang terbuka untukmu' },
  bangkit: { ikon: 'star', teks: 'Terakhir kali belum tepat, hari ini benar' },
  pertama: { ikon: 'seedling', teks: 'Baru pertama dilatih, sudah ada yang benar' },
}

export function KartuKabar({ kabar }: { kabar: KabarTampil[] }) {
  if (kabar.length === 0) return null
  // Keterangan yang sama tidak diulang: topik dengan kabar sejenis berkumpul di satu baris.
  const kelompok = [...new Set(kabar.map((k) => k.jenis))].map((jenis) => ({ jenis, nama: kabar.filter((k) => k.jenis === jenis).map((k) => k.nama) }))
  return (
    <div className={`${KARTU} p-5`}>
      <p className="text-base font-extrabold text-slate-900">Yang bertambah hari ini</p>
      <ul className="mt-3 space-y-3">
        {kelompok.map((k, i) => (
          <li key={k.jenis} className="tka-naik flex items-start gap-3" style={{ animationDelay: `${300 + i * 150}ms` }}>
            <Ikon3D nama={ISI_KABAR[k.jenis].ikon} ukuran={36} />
            <span className="min-w-0">
              <span className="block text-sm leading-snug text-slate-700">{ISI_KABAR[k.jenis].teks}</span>
              {k.nama.map((n) => (
                <span key={n} className="mt-0.5 block text-base font-bold leading-snug text-slate-900">{n}</span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
