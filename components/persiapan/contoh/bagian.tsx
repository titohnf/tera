import Link from 'next/link'
import { KELOMPOK, TOPIK_CONTOH, type Kelompok } from '@/lib/persiapan-tka/contoh-soal'

const GAMBAR: Record<Kelompok, React.ReactNode> = {
  Bilangan: <><rect x="9" y="9" width="12" height="12" rx="3" fill="#0060f0" /><rect x="27" y="9" width="12" height="12" rx="3" fill="#fdb913" /><rect x="9" y="27" width="12" height="12" rx="3" fill="#20c5b5" /><rect x="27" y="27" width="12" height="12" rx="3" fill="#0048b8" /><path d="M15 12v6M12 15h6M30 15h6M12 30l6 6M18 30l-6 6M30 33h6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /><circle cx="33" cy="29.5" r="1.4" fill="#fff" /><circle cx="33" cy="36.5" r="1.4" fill="#fff" /></>,
  'Geometri dan pengukuran': <><path d="M9 39V11l28 28z" fill="#0060f0" /><path d="M15 33v-7.5l7.5 7.5z" fill="#eaf2ff" /><circle cx="32" cy="17" r="9" fill="#fdb913" /></>,
  Data: <><rect x="9" y="25" width="8" height="14" rx="2" fill="#20c5b5" /><rect x="20" y="17" width="8" height="22" rx="2" fill="#0060f0" /><rect x="31" y="9" width="8" height="30" rx="2" fill="#fdb913" /></>,
}

export function IkonKelompok({ kelompok, ukuran = 44 }: { kelompok: Kelompok; ukuran?: number }) {
  return (
    <svg aria-hidden width={ukuran} height={ukuran} viewBox="0 0 48 48" className="shrink-0">
      <rect width="48" height="48" rx="14" fill="#eaf2ff" />
      {GAMBAR[kelompok]}
    </svg>
  )
}

/** Semua topik, dikelompokkan. Dipakai di halaman daftar dan sebagai navigasi di samping soal pada layar lebar. */
export function DaftarTopik({ aktif, kelompok = KELOMPOK }: { aktif?: string; kelompok?: Kelompok[] }) {
  return (
    <div className="space-y-5">
      {kelompok.map((k) => (
        <section key={k}>
          <h2 className="mb-2.5 flex items-center gap-2.5 text-lg font-bold text-slate-900"><IkonKelompok kelompok={k} />{k}</h2>
          <ul className="overflow-hidden rounded-2xl border-2 border-slate-200 bg-white">
            {TOPIK_CONTOH.filter((x) => x.kelompok === k).map((x) => (
              <li key={x.slug} className="border-t border-slate-200 first:border-t-0">
                <Link href={`/contoh-soal/${x.slug}`} aria-current={x.slug === aktif ? 'page' : undefined} className={`flex min-h-[52px] items-center justify-between gap-3 px-4 py-1.5 font-medium leading-[22px] ${x.slug === aktif ? 'bg-[#eaf2ff] text-tera-tua' : 'text-slate-900'}`}>
                  <span>{x.nama}</span>
                  <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0048b8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M9 5l7 7-7 7" /></svg>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** [kiri, atas, ukuran, sudut bulat, warna, pekat, putar] */
const HIASAN: [string, number, number, string, string, number, number][] = [
  ['6%', 22, 14, '4px', '#20c5b5', 0.9, 18], ['84%', 16, 22, '6px', '#0060f0', 0.9, -14], ['90%', 104, 12, '50%', '#fdb913', 0.9, 0],
  ['-8px', 86, 26, '50%', '#0060f0', 0.55, 0], ['72%', 62, 9, '3px', '#ffffff', 0.5, 30], ['22%', 70, 8, '50%', '#fdb913', 0.8, 0],
]

export function KartuDaftar() {
  return (
    <aside className="relative overflow-hidden rounded-[20px] bg-[#0f2344] px-5 py-6 text-center">
      {HIASAN.map(([kiri, atas, u, bulat, warna, pekat, putar]) => (
        <span key={`${kiri}-${atas}`} aria-hidden className="absolute" style={{ left: kiri, top: atas, width: u, height: u, borderRadius: bulat, background: warna, opacity: pekat, transform: `rotate(${putar}deg)` }} />
      ))}
      <div className="relative">
        <svg aria-hidden width="84" height="84" viewBox="0 0 96 96" className="mx-auto">
          <circle cx="48" cy="48" r="44" fill="#fff" opacity=".1" />
          <g transform="rotate(40 48 48)">
            <path d="M48 12c12 9 17 22 15 40H33c-2-18 3-31 15-40z" fill="#fff" /><circle cx="48" cy="34" r="7" fill="#0060f0" />
            <path d="M33 44 22 58v8l12-5zM63 44l11 14v8l-12-5z" fill="#20c5b5" /><path d="M38 54h20l-2 8H40z" fill="#0048b8" />
            <path d="M41 65c1 9 4 14 7 19 3-5 6-10 7-19z" fill="#fdb913" />
          </g>
        </svg>
        <p className="mt-2 text-[22px] font-bold leading-7 text-white">Ingin latihan lebih banyak?</p>
        <p className="mb-4 mt-2 leading-[25px] text-[#cbd9f2]">Daftar SiapTKA: mulai dari try out, lalu latihan sesuai topik yang masih lemah.</p>
        <Link href="/coba" className="flex min-h-[50px] items-center justify-center rounded-xl bg-[#fdb913] font-bold text-[#0f2344] shadow-[0_4px_0_#b77900]">Daftar SiapTKA</Link>
      </div>
    </aside>
  )
}
