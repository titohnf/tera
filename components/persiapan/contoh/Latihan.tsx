'use client'

import { useState } from 'react'
import SoalTka from '@/components/persiapan/SoalTka'
import { catatSekali } from '@/components/persiapan/saluran-sesi'
import { KARTU_TKA } from '@/components/persiapan/gaya'
import RumusTeks from '@/components/belajar/RumusTeks'
import type { SoalContoh } from '@/lib/persiapan-tka/contoh-soal'

const sama = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

function benar(x: SoalContoh, jawab: unknown): boolean {
  if (x.tipe === 'statement_grid') return sama(jawab, (x.kunci as { answers: boolean[] }).answers)
  if (x.tipe === 'mcq_multi') return Array.isArray(jawab) && sama([...jawab].sort(), [...(x.kunci as string[])].sort())
  return jawab === x.kunci
}

/** Lima soal dengan satu tombol periksa. Pembahasannya sudah ada di halaman (tersembunyi) supaya terbaca mesin pencari. */
export default function Latihan({ topik, soal }: { topik: string; soal: SoalContoh[] }) {
  const [jawab, setJawab] = useState<Record<string, unknown>>({})
  const [dicek, setDicek] = useState(false)
  return (
    <div className="space-y-4">
      {soal.map((x, i) => (
        <article key={x.id} className={`${KARTU_TKA} p-4`}>
          <h2 className="mb-1 text-sm text-slate-600">Soal {i + 1}</h2>
          <SoalTka butir={x} nilai={jawab[x.id]} onChange={(v) => setJawab((j) => ({ ...j, [x.id]: v }))} kunci={dicek ? x.kunci : undefined} />
          <div hidden={!dicek} className="mt-3 rounded-[10px] bg-slate-100 px-3.5 py-3 leading-[25px] text-slate-800">
            <h3 className="font-bold">Pembahasan</h3>
            {x.bahas.split('\n').map((b) => <p key={b}><RumusTeks text={b} /></p>)}
          </div>
          <p className="mt-3.5 text-xs text-slate-500">Sumber: {x.resmi ? 'simulasi TKA Kemendikdasmen' : 'tim penyusun soal Tera'}</p>
        </article>
      ))}
      {dicek ? (
        <p role="status" className={`${KARTU_TKA} p-4 text-slate-800`}>Kamu benar <b>{soal.filter((x) => benar(x, jawab[x.id])).length} dari {soal.length}</b> soal.</p>
      ) : (
        <button type="button" onClick={() => {
          setDicek(true)
          catatSekali('contoh-cek', topik)
        }} className="flex min-h-12 w-full items-center justify-center rounded-xl bg-tera font-bold text-white shadow-[0_4px_0_#0048b8]">Cek jawaban</button>
      )}
    </div>
  )
}
