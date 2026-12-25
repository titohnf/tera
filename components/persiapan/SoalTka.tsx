'use client'

import IsiSoal from '@/components/belajar/IsiSoal'
import RumusTeks from '@/components/belajar/RumusTeks'
import type { OpsiPernyataan, OpsiPilihan } from '@/lib/belajar/tipe-soal'
import { adalahSoalTka, tanpaPenandaPertanyaan } from '@/lib/belajar/teks-soal'
import type { ButirTampil } from '@/lib/persiapan-tka/data'

const TEKS = 'text-base leading-[26px] text-[#1e2939]'

/** Hasil sebuah pilihan sesudah diperiksa. 'terlewat' = benar tetapi tidak dipilih. */
type Tanda = 'benar' | 'salah' | 'terlewat'

function LabelTka({ sumber }: { sumber: string | null }) {
  if (!sumber || !adalahSoalTka(sumber)) return null
  const buatanTera = sumber.startsWith('Disusun Tim Tera')
  return (
    <div className="mb-2 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-900 ring-1 ring-blue-100">
      <span className="whitespace-nowrap rounded bg-tera px-1.5 py-0.5 text-[11px] font-extrabold tracking-wide text-white">{buatanTera ? 'Level TKA' : 'TKA'}</span>
      <span className="font-semibold">{buatanTera ? 'Disusun Tim Tera' : sumber}</span>
    </div>
  )
}

/**
 * Soal latihan SiapTKA, rupanya sama dengan try out dan simulasi TKA: pilihan tanpa kotak, dan benar/salah selalu tabel.
 * `kunci` hanya diisi sesudah jawaban diperiksa server; sejak itu jawabannya terkunci dan ditandai.
 */
export default function SoalTka({ butir, nilai, onChange, kunci }: { butir: ButirTampil; nilai: unknown; onChange?: (nilai: unknown) => void; kunci?: unknown }) {
  const { tipe, prompt } = butir
  const teks = tanpaPenandaPertanyaan(prompt)
  const ubah = (v: unknown) => onChange?.(v)
  if (tipe === 'true_false') {
    return (
      <fieldset className="min-w-0">
        <LabelTka sumber={butir.sumber} />
        <p className={TEKS}>Tentukan benar atau salah pernyataan berikut.</p>
        <TabelPernyataan
          id={butir.id}
          pernyataan={[teks]}
          label={['Benar', 'Salah']}
          jawaban={[nilai === 'true' ? true : nilai === 'false' ? false : null]}
          onPilih={(_, v) => ubah(String(v))}
          kunci={kunci === undefined ? undefined : [String(kunci).trim().toLowerCase() === 'true']}
        />
      </fieldset>
    )
  }
  const opsiKisi = tipe === 'statement_grid' ? (butir.opsi as OpsiPernyataan | null) : null
  const pernyataan = opsiKisi?.statements ?? []
  const jawabanKisi = Array.isArray(nilai) ? (nilai as (boolean | null)[]) : []
  return (
    <fieldset className="min-w-0">
      <LabelTka sumber={butir.sumber} />
      <IsiSoal text={teks} className={TEKS} />
      {opsiKisi ? (
        <TabelPernyataan
          id={butir.id}
          judul={opsiKisi.statement_label?.trim()}
          pernyataan={pernyataan}
          label={opsiKisi.answer_labels ?? ['Benar', 'Salah']}
          jawaban={jawabanKisi}
          onPilih={(i, v) => ubah(pernyataan.map((_, j) => (j === i ? v : (jawabanKisi[j] ?? null))))}
          kunci={kunci === undefined ? undefined : ((kunci as { answers?: (boolean | null)[] } | null)?.answers ?? [])}
        />
      ) : (
        <DaftarPilihan pilihan={(butir.opsi as OpsiPilihan | null)?.choices ?? []} banyak={tipe === 'mcq_multi'} nilai={nilai} onChange={ubah} kunci={kunci} />
      )}
    </fieldset>
  )
}

const sama = (a: string) => a.trim().toLowerCase()

function DaftarPilihan({ pilihan, banyak, nilai, onChange, kunci }: { pilihan: string[]; banyak: boolean; nilai: unknown; onChange: (v: unknown) => void; kunci: unknown }) {
  const diperiksa = kunci !== undefined
  const daftarKunci = new Set((Array.isArray(kunci) ? kunci : [kunci]).map((k) => sama(String(k ?? ''))))
  const dipilih = Array.isArray(nilai) ? (nilai as string[]) : typeof nilai === 'string' ? [nilai] : []
  return (
    <div className="mt-4 flex flex-col" role={banyak ? 'group' : 'radiogroup'} aria-label="Pilihan jawaban">
      {banyak && <p className="mb-1 text-sm text-[#4a5565]">Jawaban benar bisa lebih dari satu.</p>}
      {pilihan.map((p) => {
        const aktif = dipilih.includes(p)
        const tanda: Tanda | null = !diperiksa ? null : daftarKunci.has(sama(p)) ? (aktif ? 'benar' : 'terlewat') : aktif ? 'salah' : null
        return (
          <button
            key={p}
            type="button"
            role={banyak ? 'checkbox' : 'radio'}
            aria-checked={aktif}
            disabled={diperiksa}
            onClick={() => onChange(banyak ? (aktif ? dipilih.filter((x) => x !== p) : [...dipilih, p]) : p)}
            className={`flex min-h-11 w-full items-start gap-3 py-[9px] text-left ${TEKS}`}
          >
            <span className={`mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center border-2 ${banyak ? 'rounded-[5px]' : 'rounded-full'} ${aktif ? `border-tera ${banyak ? 'bg-tera' : 'bg-white'}` : 'border-slate-500 bg-white'}`}>
              {aktif && !banyak && <span className="h-2.5 w-2.5 rounded-full bg-tera" />}
              {aktif && banyak && (
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12 5 5 9-10" /></svg>
              )}
            </span>
            <span className="min-w-0 flex-1">
              <IsiSoal text={p} />
              {tanda && (
                <span className={`mt-0.5 block text-sm font-extrabold leading-5 ${tanda === 'salah' ? 'text-red-700' : 'text-teal-tka'}`}>
                  {tanda === 'benar' ? '✓ Benar' : tanda === 'salah' ? '✕ Belum tepat' : banyak ? '✓ Benar, belum kamu pilih' : '✓ Jawaban benar'}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function TabelPernyataan({ id, judul, pernyataan, label, jawaban, onPilih, kunci }: { id: string; judul?: string; pernyataan: string[]; label: readonly string[]; jawaban: (boolean | null)[]; onPilih: (i: number, v: boolean) => void; kunci?: (boolean | null)[] }) {
  // Label yang lebih panjang dari "Benar"/"Salah" butuh kolom yang lebih lebar supaya tidak terpotong.
  const lebar = label.some((l) => l.length > 6) ? 'w-[76px]' : 'w-14'
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-[#d1d5dc]">
      <table className="w-full table-fixed border-collapse text-base">
        <thead>
          <tr className="bg-gray-100 text-[#364153]">
            <th scope="col" className="px-3 py-2 text-left font-bold">{judul ? <RumusTeks text={judul} /> : 'Pernyataan'}</th>
            {label.map((l) => <th key={l} scope="col" className={`${lebar} border-l border-[#d1d5dc] px-0.5 py-2 text-center font-bold`}>{l}</th>)}
          </tr>
        </thead>
        <tbody>
          {pernyataan.map((p, i) => {
            const k = kunci?.[i] ?? null
            return (
              <tr key={i} className="border-t border-[#d1d5dc]">
                <th scope="row" className={`break-words p-3 text-left align-middle font-normal ${TEKS}`}>
                  <RumusTeks text={p} />
                  {k !== null && jawaban[i] !== k && <span className="mt-1 block text-sm font-extrabold leading-5 text-red-700">Belum tepat, jawabannya {k ? label[0] : label[1]}</span>}
                </th>
                {([true, false] as const).map((v) => (
                  <td key={String(v)} className="border-l border-[#d1d5dc] p-0 text-center align-middle">
                    {kunci ? (
                      <TandaSel dipilih={jawaban[i] === v} benar={k === v} />
                    ) : (
                      <label className="flex min-h-12 cursor-pointer items-center justify-center">
                        <input type="radio" name={`${id}-${i}`} checked={jawaban[i] === v} onChange={() => onPilih(i, v)} aria-label={`${v ? label[0] : label[1]}: ${p}`} className="h-5 w-5 text-tera accent-tera" />
                      </label>
                    )}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function TandaSel({ dipilih, benar }: { dipilih: boolean; benar: boolean }) {
  if (dipilih) {
    return <span role="img" aria-label={benar ? 'Jawabanmu, benar' : 'Jawabanmu, belum tepat'} className={`inline-flex h-[26px] w-[26px] items-center justify-center rounded-full align-middle text-[15px] font-extrabold text-white ${benar ? 'bg-teal-tka' : 'bg-red-600'}`}>{benar ? '✓' : '✕'}</span>
  }
  if (benar) return <span role="img" aria-label="Jawaban yang benar" className="inline-block h-[26px] w-[26px] rounded-full border-2 border-dashed border-teal-tka align-middle" />
  return <span className="inline-block h-5 w-5 rounded-full border border-slate-300 align-middle" aria-hidden />
}
