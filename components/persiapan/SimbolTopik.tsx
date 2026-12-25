/** Simbol tiap topik bank soal pada kartu latihan. Topik yang belum dipetakan memakai bintang. */
type Simbol = 'kali' | 'setengah' | 'hitung' | 'persen' | 'segitiga' | 'persegi' | 'sudut' | 'kubus' | 'batang' | 'penggaris' | 'cadangan'

export const SIMBOL_TOPIK: Record<string, Simbol> = {
  'AC-13': 'segitiga',
  'AC-14': 'kubus',
  'AC-15': 'penggaris',
  'AC-16': 'batang',
  'AC-17': 'kali',
  'AC-18': 'setengah',
  'AC-19': 'setengah',
  'AC-20': 'persen',
  'AC-21': 'kali',
  'AC-22': 'hitung',
  'AC-23': 'hitung',
  'AC-24': 'hitung',
  'AC-25': 'hitung',
  'AC-26': 'persegi',
  'AC-27': 'persegi',
  'AC-28': 'kubus',
  'AC-29': 'sudut',
  'AC-30': 'penggaris',
  'AC-31': 'batang',
}

const GARIS: Record<Exclude<Simbol, 'setengah'>, string> = {
  kali: 'M6 6l12 12M18 6L6 18',
  hitung: 'M3 8h8M7 4v8M13 17h8',
  persen: 'M19 5L5 19M7.5 5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M16.5 14a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5',
  segitiga: 'M12 4l9 16H3z',
  persegi: 'M5 5h14v14H5z',
  sudut: 'M19 19H4L15 5M10 19a7 7 0 0 0-2-5',
  kubus: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5l8-4.5M12 12v9',
  batang: 'M5 20v-7M12 20V4M19 20v-10',
  penggaris: 'M3 8h18v8H3zM7 8v3.5M11 8v4.5M15 8v3.5M19 8v2.5',
  cadangan: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
}

export default function SimbolTopik({ topikId }: { topikId: string | null }) {
  const simbol = (topikId && SIMBOL_TOPIK[topikId]) || 'cadangan'
  return (
    <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white text-tera">
      {simbol === 'setengah' ? (
        <span className="text-xl font-extrabold leading-5">½</span>
      ) : (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={GARIS[simbol]} />
        </svg>
      )}
    </span>
  )
}
