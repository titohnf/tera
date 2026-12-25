import { Check, X } from 'lucide-react'
import type { ReactNode } from 'react'

/** Satu pernyataan: `true` berarti kolom pertama, `false` kolom kedua, null/undefined berarti tidak dijawab. */
export interface BarisPernyataan {
  isi: ReactNode
  jawaban: boolean | null | undefined
  kunci: boolean | null | undefined
}

/** Judul kolom cukup pendek untuk kolom 56px di HP ("Benar", "Tidak Sesuai"). */
const pendek = (l: string) => l.length <= 14 && l.split(/\s+/).every((k) => k.length <= 7)

/**
 * Pembahasan soal pernyataan (Benar/Salah dan sejenisnya) sebagai tabel, juga di HP. Jawaban siswa
 * berupa lingkaran terisi bertanda centang atau silang; jawaban benar yang tidak dipilih berupa
 * lingkaran hijau bergaris. Tanpa kunci (masih diverifikasi) jawaban siswa ditandai titik biru.
 */
export default function TabelPernyataan({
  baris,
  label,
  judul,
  tampilKunci,
  milik,
}: {
  baris: BarisPernyataan[]
  label: readonly string[]
  judul?: string
  tampilKunci: boolean
  /** Sebutan jawaban siswa di keterangan: "Jawabanmu" atau "Jawaban anak". */
  milik: string
}) {
  const kolom = [true, false] as const
  const nama = (v: boolean) => (v ? label[0] : label[1])
  const lebar = pendek(label[0]) && pendek(label[1]) ? 'w-14 sm:w-24' : 'w-[76px] sm:w-36'
  const dijawab = (r: BarisPernyataan) => typeof r.jawaban === 'boolean'
  const adaTepat = tampilKunci && baris.some((r) => dijawab(r) && r.jawaban === r.kunci)
  const adaKeliru = tampilKunci && baris.some((r) => dijawab(r) && r.jawaban !== r.kunci)
  const adaKunciLain = tampilKunci && baris.some((r) => typeof r.kunci === 'boolean' && r.jawaban !== r.kunci)

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full table-fixed border-collapse text-sm text-gray-900">
          <thead>
            <tr>
              <th scope="col" className="border border-gray-300 bg-gray-50 px-2.5 py-2 text-left font-semibold sm:px-3">
                {judul?.trim() || 'Pernyataan'}
              </th>
              {kolom.map((v) => (
                <th key={String(v)} scope="col" className={`${lebar} break-words border border-gray-300 bg-gray-50 px-0.5 py-2 text-center text-xs font-semibold sm:px-2 sm:text-sm`}>
                  {nama(v)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {baris.map((r, i) => {
              const cocok = tampilKunci && dijawab(r) && r.jawaban === r.kunci
              const keliru = tampilKunci && dijawab(r) && r.jawaban !== r.kunci
              return (
                <tr key={i} className={cocok ? 'bg-emerald-50' : keliru ? 'bg-rose-50' : 'bg-white'}>
                  <td className="border border-gray-300 px-2.5 py-2.5 align-middle leading-relaxed sm:px-3">
                    {/* `anywhere`: isinya anak flex, jadi `break-words` tidak memotong kata yang lebih lebar dari kolom. */}
                    <div className="wrap-anywhere">{r.isi}</div>
                    {!dijawab(r) && <p className="mt-1 text-xs font-semibold text-gray-600">Tidak dijawab</p>}
                  </td>
                  {kolom.map((v) => (
                    <td key={String(v)} className="border border-gray-300 p-1 text-center align-middle">
                      <Tanda dipilih={r.jawaban === v} benar={tampilKunci && r.kunci === v} tampilKunci={tampilKunci} milik={milik} />
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {tampilKunci && (
        <p aria-hidden className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-600">
          {adaTepat && <Keterangan tanda={<Tanda dipilih benar tampilKunci milik="" />}>{milik}, tepat</Keterangan>}
          {adaKeliru && <Keterangan tanda={<Tanda dipilih benar={false} tampilKunci milik="" />}>{milik}, belum tepat</Keterangan>}
          {adaKunciLain && <Keterangan tanda={<Tanda dipilih={false} benar tampilKunci milik="" />}>Jawaban yang benar</Keterangan>}
        </p>
      )}
    </div>
  )
}

function Keterangan({ tanda, children }: { tanda: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {tanda}
      <span>{children}</span>
    </span>
  )
}

function Tanda({ dipilih, benar, tampilKunci, milik }: { dipilih: boolean; benar: boolean; tampilKunci: boolean; milik: string }) {
  const dasar = 'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full align-middle'
  if (dipilih && !tampilKunci) {
    return (
      <span className={`${dasar} border-2 border-tera`}>
        <span className="h-3 w-3 rounded-full bg-tera" />
        <span className="sr-only">{milik}</span>
      </span>
    )
  }
  if (dipilih) {
    const Ikon = benar ? Check : X
    return (
      <span className={`${dasar} text-white ${benar ? 'bg-emerald-600' : 'bg-rose-600'}`}>
        <Ikon size={16} strokeWidth={3} aria-hidden />
        <span className="sr-only">{`${milik}, ${benar ? 'tepat' : 'belum tepat'}`}</span>
      </span>
    )
  }
  if (benar) {
    return (
      <span className={`${dasar} border-2 border-emerald-600 bg-white`}>
        <span className="sr-only">Jawaban yang benar</span>
      </span>
    )
  }
  return null
}
