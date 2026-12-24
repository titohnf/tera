/**
 * Gambar kecil untuk kartu "Ingat dulu": satu per topik, menggambarkan CONTOH pertama kartunya supaya anak melihat maksudnya
 * sebelum membaca. SVG biasa (server-aman). Angkanya mengikuti contoh di `lib/persiapan-tka/ingat-dulu.ts` (AC-25 memakai contoh yang lebih kecil).
 */
const BIRU = '#0060f0'
const TOSCA = '#20c0b0'
const MUDA = '#dbeafe'
const GARIS = '#334155'
const ABU = '#e2e8f0'

const T = ({ x, y, children, tebal = false, warna = '#0f172a', rata = 'middle', besar = 14 }: { x: number; y: number; children: React.ReactNode; tebal?: boolean; warna?: string; rata?: 'start' | 'middle' | 'end'; besar?: number }) => (
  <text x={x} y={y} textAnchor={rata} fontSize={besar} fontWeight={tebal ? 800 : 600} fill={warna}>
    {children}
  </text>
)

/** Batang yang dibagi `n` bagian sama besar, `isi` di antaranya berwarna. */
const Bagian = ({ x, y, l, t = 30, n, isi, warna = BIRU }: { x: number; y: number; l: number; t?: number; n: number; isi: number; warna?: string }) => (
  <g stroke={GARIS} strokeWidth={1.5}>
    {Array.from({ length: n }, (_, i) => (
      <rect key={i} x={x + (l / n) * i} y={y} width={l / n} height={t} fill={i < isi ? warna : '#fff'} />
    ))}
  </g>
)

/** Kelipatan dua bilangan pada satu garis waktu; pertemuan pertama diberi lingkaran. */
const Kelipatan = ({ a, b, temu }: { a: number; b: number; temu: number }) => {
  const x = (v: number) => 40 + (v / temu) * 220
  return (
    <>
      {[{ v: a, y: 40, w: BIRU }, { v: b, y: 82, w: TOSCA }].map(({ v, y, w }) => (
        <g key={v}>
          <line x1={x(0)} x2={x(temu)} y1={y} y2={y} stroke={ABU} strokeWidth={4} />
          {Array.from({ length: temu / v + 1 }, (_, i) => (
            <g key={i}>
              <circle cx={x(i * v)} cy={y} r={6} fill={w} />
              <T x={x(i * v)} y={y - 12} besar={12}>{i * v}</T>
            </g>
          ))}
        </g>
      ))}
      <rect x={x(temu) - 18} y={14} width={36} height={84} rx={12} fill="none" stroke="#dc2626" strokeWidth={2.5} />
      <T x={x(temu) - 6} y={116} tebal>bertemu</T>
    </>
  )
}

const Batang = ({ data, skala }: { data: number[]; skala: number }) => (
  <>
    <line x1={34} x2={280} y1={104} y2={104} stroke={GARIS} strokeWidth={2} />
    {data.map((v, i) => (
      <g key={i}>
        <rect x={48 + i * 46} y={104 - v * skala} width={30} height={v * skala} fill={v === Math.max(...data) ? BIRU : v === Math.min(...data) ? TOSCA : '#94a3b8'} />
        <T x={63 + i * 46} y={98 - v * skala} tebal>{v}</T>
      </g>
    ))}
  </>
)

/** Balok p × l × t dari kubus satuan, tampak miring. */
const Kubus = ({ p, l, t, s, x, y }: { p: number; l: number; t: number; s: number; x: number; y: number }) => {
  const d = s * 0.5
  const kotak = []
  for (let i = 0; i < p; i++) for (let k = 0; k < t; k++) kotak.push(<rect key={`d${i}${k}`} x={x + i * s} y={y - (k + 1) * s} width={s} height={s} fill={k % 2 ? MUDA : '#93c5fd'} />)
  for (let i = 0; i < p; i++) for (let j = 0; j < l; j++) kotak.push(<path key={`a${i}${j}`} d={`M${x + i * s + j * d} ${y - t * s - j * d}h${s}l${d} ${-d}h${-s}z`} fill="#eff6ff" />)
  for (let j = 0; j < l; j++) for (let k = 0; k < t; k++) kotak.push(<path key={`s${j}${k}`} d={`M${x + p * s + j * d} ${y - k * s - j * d}v${-s}l${d} ${-d}v${s}z`} fill={k % 2 ? '#bfdbfe' : '#60a5fa'} />)
  return <g stroke={GARIS} strokeWidth={1.2} strokeLinejoin="round">{kotak}</g>
}

const GAMBAR: Record<string, { alt: string; isi: React.ReactNode }> = {
  'AC-13': {
    alt: 'Persegi dan belah ketupat, keempat sisinya sama panjang; hanya persegi yang sudutnya siku-siku',
    isi: (
      <>
        <rect x={48} y={18} width={72} height={72} fill={MUDA} stroke={GARIS} strokeWidth={2} />
        <path d="M48 30h12v-12" fill="none" stroke={GARIS} strokeWidth={1.5} />
        <path d="M216 8l34 46-34 46-34-46z" fill="#ccfbf1" stroke={GARIS} strokeWidth={2} />
        <T x={84} y={114} tebal>Persegi</T>
        <T x={216} y={118} tebal>Belah ketupat</T>
      </>
    ),
  },
  'AC-14': { alt: 'Balok dari 4 × 3 × 2 kubus', isi: <><Kubus p={4} l={3} t={2} s={28} x={66} y={98} /><T x={122} y={116} tebal>4</T><T x={206} y={92} tebal>3</T><T x={54} y={76} tebal>2</T></> },
  'AC-15': {
    alt: '2,5 km sama dengan 2.500 m, ditambah 750 m',
    isi: (
      <>
        <rect x={20} y={46} width={196} height={32} fill={BIRU} />
        <rect x={216} y={46} width={62} height={32} fill={TOSCA} />
        <T x={118} y={67} tebal warna="#fff">2,5 km = 2.500 m</T>
        <T x={247} y={67} tebal besar={13}>750 m</T>
        <path d="M20 88v8h258v-8" fill="none" stroke={GARIS} strokeWidth={1.5} />
        <T x={149} y={114} tebal>3.250 m</T>
      </>
    ),
  },
  'AC-16': { alt: 'Diagram batang 24, 18, 30, 36, 12; tertinggi 36 dan terendah 12', isi: <Batang data={[24, 18, 30, 36, 12]} skala={2.2} /> },
  'AC-17': { alt: 'Kelipatan 4 dan 6 bertemu di 12', isi: <Kelipatan a={4} b={6} temu={12} /> },
  'AC-18': {
    alt: '3/4 lebih panjang daripada 5/8',
    isi: (
      <>
        <T x={34} y={42} tebal>3/4</T>
        <Bagian x={62} y={20} l={216} n={4} isi={3} />
        <T x={34} y={92} tebal>5/8</T>
        <Bagian x={62} y={70} l={216} n={8} isi={5} warna={TOSCA} />
      </>
    ),
  },
  'AC-19': { alt: '9 dari 12 bagian berwarna, sama dengan 3/4', isi: <><Bagian x={30} y={16} l={240} n={12} isi={9} /><Bagian x={30} y={66} l={240} n={4} isi={3} /><T x={150} y={62} besar={13}>9/12</T><T x={150} y={114} tebal>3/4</T></> },
  'AC-20': {
    alt: 'Garis bilangan: 70%, 3/4, 0,8, 7/8 dari kiri ke kanan',
    isi: (
      <>
        <line x1={20} x2={280} y1={62} y2={62} stroke={GARIS} strokeWidth={2} />
        {([[0.7, '70%'], [0.75, '3/4'], [0.8, '0,8'], [0.875, '7/8']] as const).map(([v, t]) => (
          <g key={t}>
            <circle cx={40 + (v - 0.7) * 1257} cy={62} r={6} fill={BIRU} />
            <T x={40 + (v - 0.7) * 1257} y={44} tebal>{t}</T>
            <T x={40 + (v - 0.7) * 1257} y={86} besar={13}>{v.toLocaleString('id-ID', { minimumFractionDigits: 2 })}</T>
          </g>
        ))}
        <T x={150} y={112} besar={13}>makin ke kanan makin besar</T>
      </>
    ),
  },
  'AC-21': { alt: 'Kelipatan 6 dan 8 bertemu di 24', isi: <Kelipatan a={6} b={8} temu={24} /> },
  'AC-22': {
    alt: 'Uang 1.000.000 dikurangi tiga kali 300.000, sisa 100.000',
    isi: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={18 + i * 79} y={42} width={79} height={34} fill={BIRU} stroke="#fff" strokeWidth={2} />
            <T x={57 + i * 79} y={64} tebal warna="#fff" besar={13}>300.000</T>
          </g>
        ))}
        <rect x={255} y={42} width={27} height={34} fill={TOSCA} />
        <T x={150} y={30} tebal>Uang Rp1.000.000</T>
        <T x={282} y={98} tebal rata="end">kembali ± 100.000</T>
      </>
    ),
  },
  'AC-23': {
    alt: '12 telur, 8 dipakai, 4 tersisa',
    isi: (
      <>
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse key={i} cx={42 + (i % 6) * 43} cy={28 + Math.floor(i / 6) * 42} rx={12} ry={16} fill={i % 6 < 4 ? '#cbd5e1' : '#fde68a'} stroke={GARIS} strokeWidth={1.5} />
        ))}
        <T x={106} y={112} tebal>dipakai 2/3 = 8</T>
        <T x={236} y={112} tebal>sisa 4</T>
      </>
    ),
  },
  'AC-24': {
    alt: 'Batang n ditambah 275 sama panjang dengan 1.040',
    isi: (
      <>
        <rect x={20} y={22} width={190} height={32} fill={MUDA} stroke={GARIS} strokeWidth={1.5} />
        <rect x={210} y={22} width={70} height={32} fill={TOSCA} stroke={GARIS} strokeWidth={1.5} />
        <rect x={20} y={62} width={260} height={32} fill={BIRU} stroke={GARIS} strokeWidth={1.5} />
        <T x={115} y={43} tebal>n = ?</T>
        <T x={245} y={43} tebal>275</T>
        <T x={150} y={83} tebal warna="#fff">1.040</T>
      </>
    ),
  },
  'AC-25': {
    alt: '3 pangkat 2 adalah persegi 3 kali 3, yaitu 9 kotak',
    isi: (
      <>
        <g stroke={GARIS} strokeWidth={1.5}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={48 + (i % 3) * 32} y={12 + Math.floor(i / 3) * 32} width={32} height={32} fill={MUDA} />)}</g>
        <T x={212} y={52} tebal besar={18}>3² = 3 × 3 = 9</T>
        <T x={212} y={78} besar={13}>bukan 3 × 2</T>
      </>
    ),
  },
  'AC-26': {
    alt: 'Persegi panjang 10 × 8 meter dengan pojok 4 × 3 meter diambil',
    isi: (
      <>
        <path d="M90 14h72v36h48v60H90z" fill={MUDA} stroke={GARIS} strokeWidth={2} />
        <path d="M162 14h48v36" fill="none" stroke={GARIS} strokeWidth={1.5} strokeDasharray="5 4" />
        <T x={186} y={36} besar={12}>diambil</T>
        <T x={150} y={104} tebal>10 m</T>
        <T x={68} y={66} tebal>8 m</T>
        <T x={186} y={10} besar={12}>4 m</T>
        <T x={228} y={36} besar={12}>3 m</T>
      </>
    ),
  },
  'AC-27': { alt: 'Persegi panjang luas 144 meter persegi, lebar 8 meter, panjang dicari', isi: <><rect x={70} y={16} width={180} height={80} fill={MUDA} stroke={GARIS} strokeWidth={2} /><T x={160} y={62} tebal>Luas 144 m²</T><T x={46} y={62} tebal>8 m</T><T x={160} y={116} tebal warna={BIRU}>panjang = ?</T></> },
  'AC-28': { alt: 'Kubus rusuk 5 cm mempunyai 6 sisi persegi', isi: <><Kubus p={1} l={1} t={1} s={66} x={44} y={104} /><T x={77} y={76} tebal>5 cm</T><T x={214} y={50} tebal>6 sisi sama</T><T x={214} y={76} tebal>6 × 5 × 5</T></> },
  'AC-29': {
    alt: 'Jam pukul 04.00, sudut antara jarum 4 kali 30 derajat',
    isi: (
      <>
        <circle cx={90} cy={60} r={52} fill="#fff" stroke={GARIS} strokeWidth={2} />
        <path d="M90 60V30A30 30 0 0 1 116 75z" fill={MUDA} />
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={90 + 45 * Math.sin((i * Math.PI) / 6)} cy={60 - 45 * Math.cos((i * Math.PI) / 6)} r={2.5} fill={GARIS} />)}
        <path d="M90 60V20M90 60l26 15" stroke={BIRU} strokeWidth={4} strokeLinecap="round" />
        <T x={216} y={54} tebal>4 × 30° = 120°</T>
        <T x={216} y={78} besar={13}>tiap angka 30°</T>
      </>
    ),
  },
  'AC-30': {
    alt: 'Dari 13.20 ke 15.20 dua jam, lalu 35 menit ke 15.55',
    isi: (
      <>
        <line x1={34} x2={266} y1={72} y2={72} stroke={GARIS} strokeWidth={2} />
        <path d="M34 66Q117 14 200 66M200 66q33 -28 66 0" fill="none" stroke={BIRU} strokeWidth={2.5} />
        <T x={117} y={30} tebal>2 jam</T>
        <T x={236} y={42} tebal>35 menit</T>
        {([[34, '13.20'], [200, '15.20'], [266, '15.55']] as const).map(([x, t]) => (
          <g key={t}><circle cx={x} cy={72} r={5} fill={GARIS} /><T x={x} y={94}>{t}</T></g>
        ))}
      </>
    ),
  },
  'AC-31': { alt: 'Data urut 9, 12, 15, 18, 21 dengan nilai tengah 15', isi: <>{[9, 12, 15, 18, 21].map((v, i) => <g key={v}><rect x={28 + i * 50} y={34} width={42} height={42} rx={8} fill={i === 2 ? BIRU : MUDA} /><T x={49 + i * 50} y={60} tebal warna={i === 2 ? '#fff' : '#0f172a'}>{v}</T></g>)}<T x={149} y={100} tebal>median = nilai tengah</T></> },
}

export const TOPIK_BERGAMBAR = Object.keys(GAMBAR)

export default function GambarIngat({ topikId }: { topikId: string | null }) {
  const g = topikId ? GAMBAR[topikId] : undefined
  if (!g) return null
  return (
    <svg viewBox="0 0 300 122" role="img" aria-label={g.alt} className="mx-auto block w-full max-w-sm">
      {g.isi}
    </svg>
  )
}
