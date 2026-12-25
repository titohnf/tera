import Link from 'next/link'

/**
 * Layar satu langkah: menutupi seluruh layar, satu tombol utama yang selalu di dasar. Latarnya terang supaya hanya tombolnya yang biru. Dipakai kode masuk, giliran anak,
 * dan rencana latihan. Bilah atas dan bawah tidak digambar di alamat-alamat ini (`layarPenuh` di `lib/persiapan-tka/alur.ts`).
 */
export function LayarLangkah({ children, dasar }: { children: React.ReactNode; dasar: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-100 text-slate-900">
      <div className="mx-auto flex min-h-full max-w-xl flex-col">
        <div className="relative flex flex-1 flex-col items-center px-5 pb-6 pt-8 text-center">{children}</div>
        <div className="sticky bottom-0 rounded-t-[28px] border-t-2 border-slate-200 bg-white px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-5 text-center text-slate-900">{dasar}</div>
      </div>
    </div>
  )
}

export const JUDUL_LANGKAH = 'mt-3 text-[2rem] font-black! leading-tight text-slate-900'
export const TOMBOL_BESAR = 'tebing flex min-h-14 w-full items-center justify-center rounded-xl bg-tera px-5 text-lg font-extrabold text-white disabled:opacity-60'
export const TOMBOL_TEKS = 'mt-2.5 flex min-h-11 items-center justify-center text-base font-extrabold text-tera-tua underline underline-offset-4'

/** Pindah ke try out memakai `<a>`: alamatnya diteruskan ke aplikasi try out, bukan halaman Next. */
export function TautanBesar({ href, luar = false, children }: { href: string; luar?: boolean; children: React.ReactNode }) {
  return luar ? <a href={href} className={TOMBOL_BESAR}>{children}</a> : <Link href={href} className={TOMBOL_BESAR}>{children}</Link>
}

/** Kunci emas: kode masuk siap dipakai. */
export function GambarKunci() {
  const badan = 'M34 40a28 28 0 1 0 26.5 37H84v11a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5V77h8v7a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5V67a8 8 0 0 0-8-8H60.5A28 28 0 0 0 34 40ZM32 57a11 11 0 1 1 0 22 11 11 0 0 1 0-22Z'
  return (
    <svg className="tka-muncul" width="128" height="128" viewBox="0 0 136 136" aria-hidden>
      <defs><linearGradient id="tka-emas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe45c" /><stop offset="1" stopColor="#fdb913" /></linearGradient></defs>
      <g transform="rotate(-45 68 68)" fillRule="evenodd">
        <path d={badan} fill="#d98a00" transform="translate(0 6)" />
        <path d={badan} fill="url(#tka-emas)" />
        <path d="M17 56a20 20 0 0 1 14-8" fill="none" stroke="#fff6c2" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** Potongan warna di belakang kartu kode. Hiasan murni. */
export function Konfeti() {
  return (
    <svg className="tka-naik pointer-events-none absolute left-1/2 top-0 -translate-x-1/2" width="390" height="330" viewBox="0 0 390 330" aria-hidden>
      <g fill="#fdb913"><rect x="42" y="58" width="16" height="9" rx="2" transform="rotate(-28 50 62)" /><rect x="318" y="150" width="18" height="9" rx="2" transform="rotate(35 327 154)" /><circle cx="98" cy="28" r="6" /><circle cx="362" cy="84" r="5" /></g>
      <g fill="#ff8fb1"><rect x="292" y="42" width="17" height="9" rx="2" transform="rotate(24 300 46)" /><rect x="22" y="156" width="16" height="9" rx="2" transform="rotate(50 30 160)" /><circle cx="82" cy="118" r="5" /></g>
      <g fill="#20c0b0"><rect x="338" y="30" width="16" height="9" rx="2" transform="rotate(-40 346 34)" /><circle cx="300" cy="108" r="6" /><circle cx="20" cy="100" r="5" /></g>
      <g fill="none" stroke="#0060f0" strokeWidth="4" strokeLinecap="round"><path d="M96 74q8-10 14 0t14 0" /><path d="M250 24q7-9 12 0t12 0" /></g>
    </svg>
  )
}

/** Daftar tugas dan pensil: sebentar lagi mengerjakan. */
export function GambarTugas() {
  return (
    <svg width="128" height="128" viewBox="0 0 136 136" aria-hidden>
      <g transform="rotate(-6 62 68)">
        <rect x="24" y="20" width="76" height="102" rx="12" fill="#a9c8f5" /><rect x="24" y="14" width="76" height="102" rx="12" fill="#fff" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke="#2fd08a" strokeWidth="6"><path d="M36 38l5 5 9-10" /><path d="M36 63l5 5 9-10" /></g>
          <circle cx="43" cy="90" r="6" stroke="#cad5e2" strokeWidth="4" /><path d="M60 39h27M60 64h27M60 90h14" stroke="#cad5e2" strokeWidth="6" />
        </g>
      </g>
      <g transform="translate(78 114) rotate(-48)">
        <path d="M0 0L17-9V9Z" fill="#ffe2b8" /><path d="M0 0L7-3.7V3.7Z" fill="#0f172b" />
        <rect x="17" y="-9" width="42" height="18" fill="#ffd02e" /><rect x="17" y="3" width="42" height="6" fill="#f0a80c" /><rect x="59" y="-9" width="6" height="18" fill="#cad5e2" />
        <path d="M65-9h4a7 7 0 0 1 7 7v4a7 7 0 0 1-7 7h-4Z" fill="#ff8fb1" />
      </g>
    </svg>
  )
}

/** Kalender: rencana latihan. */
export function GambarKalender({ ukuran = 104 }: { ukuran?: number }) {
  return (
    <svg className="tka-muncul" width={ukuran} height={ukuran} viewBox="0 0 136 136" aria-hidden>
      <rect x="20" y="28" width="96" height="92" rx="16" fill="#a9c8f5" /><rect x="20" y="22" width="96" height="92" rx="16" fill="#fff" />
      <path d="M20 46V38a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v8Z" fill="#ffd02e" />
      <g fill="#0f172b"><rect x="42" y="12" width="9" height="22" rx="4.5" /><rect x="85" y="12" width="9" height="22" rx="4.5" /></g>
      <g fill="#dbe5ef">{[[87, 57], [35, 84], [61, 84], [87, 84]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="14" height="14" rx="4" />)}</g>
      <g fill="none" stroke="#2fd08a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path d="M35 64l5 5 9-10" /><path d="M61 64l5 5 9-10" /></g>
    </svg>
  )
}
