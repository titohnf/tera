/**
 * Hiasan halaman depan, gaya Memphis: bentuk datar berwarna penuh, garis zigzag, titik, dan arsir. Warnanya empat saja:
 * kuning, toska, biru, jingga. Tiap segmen punya susunan sendiri, tidak diulang. Letaknya di depan.css.
 */
const KUNING = '#ffc94d'
const TOSKA = '#20c5b5'
const BIRU = '#0060f0'
const JINGGA = '#ff7f5c'

const titik = (x: number, y: number, kolom: number, baris: number, jarak: number, r: number, warna: string) =>
  Array.from({ length: kolom * baris }, (_, i) => <circle key={`${x}-${i}`} cx={x + (i % kolom) * jarak} cy={y + Math.floor(i / kolom) * jarak} r={r} fill={warna} />)

/** Di belakang foto layar pertama. Satuannya sama dengan GambarHero (100 = lebar wadah foto). */
export function BentukHero() {
  return (
    <svg className="d-bentuk" aria-hidden="true" viewBox="0 0 100 113" fill="none">
      <circle cx="86" cy="13" r="21" fill={KUNING} />
      {titik(16, 107.5, 8, 2, 3.8, 0.8, TOSKA)}
    </svg>
  )
}

/** Pesawat kertas (pesan) yang terbang menuju formulir "Kabari saya". Jejaknya datang dari segmen biaya di atasnya. */
export function Pesawat() {
  const badan = (
    <>
      <path d="M-34-26L36 2L-29 25L-18 2z" fill={BIRU} />
      <path d="M-18 2L36 2L-29 25z" fill="#0b4199" />
    </>
  )
  const jejak = { stroke: '#8fb4f3', strokeWidth: 4, strokeLinecap: 'round', strokeDasharray: '1 13' } as const
  return (
    <>
      <svg className="d-hias d-terbang" aria-hidden="true" viewBox="0 0 1440 520" width="1440" fill="none">
        <path d="M-20 60C90 40 150 130 118 210C92 270 30 236 58 180C110 90 330 300 470 236C590 180 640 90 566 72C500 60 500 170 640 212" {...jejak} />
        <g transform="translate(690 226) rotate(14) scale(1.150)">{badan}</g>
      </svg>
      <svg className="d-hias d-terbang2" aria-hidden="true" viewBox="0 0 130 120" fill="none">
        <path d="M130 8C84 0 50 22 62 44C74 64 104 46 88 28C66 10 20 30 30 74" {...jejak} strokeWidth={3} strokeDasharray="1 9" />
        <g transform="translate(34 94) rotate(72) scale(.6)">{badan}</g>
      </svg>
    </>
  )
}

/** Segmen biru tua: arsir di sudut, setengah lingkaran di tepi, zigzag, dan cincin yang menyeberang ke segmen berikutnya. */
export function BentukKenalin() {
  return (
    <>
      <svg className="d-hias d-arsir" aria-hidden="true" viewBox="0 0 160 160" fill="none" stroke={TOSKA} strokeWidth="9">
        {[36, 68, 100, 132].map((r) => <circle key={r} cx="160" cy="0" r={r} />)}
      </svg>
      <svg className="d-hias d-zigzag" aria-hidden="true" viewBox="0 0 132 30" fill="none">
        <path d="M6 24l18-18 18 18 18-18 18 18 18-18 18 18" stroke={JINGGA} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="d-hias d-cincin" aria-hidden="true" />
    </>
  )
}

/** Di kiri dan kanan tanya jawab, hanya di layar lebar. */
export function BentukTanya() {
  return (
    <>
      <svg className="d-hias d-tanya1" aria-hidden="true" viewBox="0 0 130 300" fill="none">
        <path d="M0 0a80 80 0 0 1 0 160z" fill={TOSKA} />
        {titik(12, 192, 5, 4, 24, 5, KUNING)}
      </svg>
      <svg className="d-hias d-tanya2" aria-hidden="true" viewBox="0 0 150 300" fill="none">
        <path d="M150 40V180L20 180z" fill={JINGGA} />
        <path d="M44 214c14-18 28-18 40 0s26 18 40 0 26-18 40 0" stroke={BIRU} strokeWidth="11" strokeLinecap="round" />
      </svg>
    </>
  )
}

/** Petak titik: di perbatasan "Kenapa" dan "Cerita orang tua". */
export function Titik() {
  return (
    <svg className="d-hias d-titik" aria-hidden="true" viewBox="0 0 150 126" fill="#a9c6f8">
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={9 + (i % 6) * 26} cy={9 + Math.floor(i / 6) * 26} r="5" />)}
    </svg>
  )
}

/** Tiga goresan di sudut tiket biaya. */
export function Goresan() {
  return (
    <svg className="d-goresan" aria-hidden="true" viewBox="0 0 70 70" fill="none" stroke="#ffb629" strokeWidth="8" strokeLinecap="round">
      <path d="M10 26L6 8M30 34L46 12M38 54l22-6" />
    </svg>
  )
}

/** Pita melingkar di dalam tiket biaya, beserta gerigi di kedua ujung tiketnya. */
export function Pita() {
  return (
    <div className="h-pita" aria-hidden="true">
      <svg viewBox="0 0 700 560" fill="none">
        <path d="M50 -60C80 170 190 350 370 346C540 342 610 210 580 100C552 0 436 14 444 140C452 290 590 420 780 520" stroke="#d3e2ff" strokeWidth="46" />
      </svg>
    </div>
  )
}
