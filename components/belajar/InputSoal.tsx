'use client'

import { useState } from 'react'
import type {
  JawabanDuaTingkat,
  OpsiDuaTingkat,
  OpsiMenjodohkan,
  OpsiPernyataan,
  OpsiPilihan,
  OpsiUrutan,
} from '@/lib/belajar/tipe-soal'
import type { SoalSesi } from '@/lib/belajar/sesi'
import IsiSoal from './IsiSoal'
import LabelSumber from './LabelSumber'
import { tanpaPenandaPertanyaan } from '@/lib/belajar/teks-soal'
import RumusTeks from './RumusTeks'

/**
 * Widget menjawab untuk tiap tipe soal.
 *
 * Sejajar dengan `src/lib/QuestionInput.tsx` di Sora, dan harus tetap sejajar:
 * satu soal harus berperilaku sama di mana pun murid menemuinya. Yang berbeda
 * hanya rupanya — di sini ia memakai kosakata visual portal keluarga (kartu
 * putih, sudut membulat, ring tipis) alih-alih fieldset bergaris.
 *
 * `essay` dan `upload_file` tidak punya cabang di sini, dan itu disengaja:
 * keduanya tidak pernah diundi ke permukaan ini karena tidak bisa dinilai
 * otomatis. Lihat `TIPE_TANPA_NILAI_OTOMATIS`.
 */
export default function InputSoal({
  soal,
  nilai,
  onChange,
  tampilanTka = false,
  kunci,
}: {
  soal: SoalSesi
  nilai: unknown
  onChange: (nilai: unknown) => void
  /** Kisi pernyataan ditampilkan sebagai tabel seperti soal TKA asli (kolom pernyataan, kolom Benar, kolom Salah). */
  tampilanTka?: boolean
  /**
   * Kunci mentah, HANYA diisi sesudah jawaban diperiksa: pilihan ditandai benar/salah dan tidak bisa diubah lagi.
   * `undefined` = soal masih dikerjakan. Berlaku untuk pilihan ganda, pilih banyak, benar-salah, dan kisi pernyataan.
   */
  kunci?: unknown
}) {
  const diperiksa = kunci !== undefined
  const daftarKunci = new Set((Array.isArray(kunci) ? kunci : [kunci]).map(k => String(k ?? '').trim().toLowerCase()))
  const tandai = (pilihan: string, terpilih: boolean): Tanda | undefined => {
    if (!diperiksa) return undefined
    if (daftarKunci.has(pilihan.trim().toLowerCase())) return terpilih ? 'benar' : 'terlewat'
    return terpilih ? 'salah' : undefined
  }
  const opsiPilihan = (soal.opsi as OpsiPilihan | null)?.choices ?? []

  // `fieldset` tanpa `disabled`: dulu ia mengunci jawaban sesudah diperiksa,
  // dan sejak umpan balik per soal dihapus tidak ada lagi keadaan "sudah
  // diperiksa tapi masih di layar". Yang tersisa dari fieldset cuma
  // pengelompokannya, dan itu memang yang dibutuhkan pembaca layar.
  return (
    <fieldset className="min-w-0">
      <LabelSumber sumber={soal.sumber} />
      {soal.tipe !== 'fill_blank' && (
        // Gambar dan tabel ikut di dalam `prompt`, di posisi yang dipilih
        // penyusun soalnya — lihat `IsiSoal`.
        <IsiSoal text={tanpaPenandaPertanyaan(soal.prompt)} className="text-base leading-[1.7] text-gray-800" />
      )}

      {soal.tipe === 'mcq_single' && (
        <div className="mt-4 flex flex-col gap-2">
          {opsiPilihan.map((pilihan, i) => (
            <PilihanKartu
              key={pilihan}
              huruf={tampilanTka ? undefined : String.fromCharCode(65 + i)}
              terpilih={nilai === pilihan}
              tanda={tandai(pilihan, nilai === pilihan)}
              terkunci={diperiksa}
              onClick={() => onChange(pilihan)}
            >
              <IsiSoal text={pilihan} />
            </PilihanKartu>
          ))}
        </div>
      )}

      {soal.tipe === 'mcq_multi' && (
        <div className="mt-4 flex flex-col gap-2">
          <p className="text-sm text-gray-600">Jawaban benar bisa lebih dari satu.</p>
          {opsiPilihan.map(pilihan => {
            const dipilih = Array.isArray(nilai) ? (nilai as string[]) : []
            const aktif = dipilih.includes(pilihan)
            return (
              <PilihanKartu
                key={pilihan}
                terpilih={aktif}
                tanda={tandai(pilihan, aktif)}
                terkunci={diperiksa}
                kotak
                onClick={() =>
                  onChange(aktif ? dipilih.filter(p => p !== pilihan) : [...dipilih, pilihan])
                }
              >
                <IsiSoal text={pilihan} />
              </PilihanKartu>
            )
          })}
        </div>
      )}

      {soal.tipe === 'true_false' && (
        <div className="mt-4 flex flex-col gap-2">
          {(['true', 'false'] as const).map(v => (
            <PilihanKartu key={v} terpilih={nilai === v} tanda={tandai(v, nilai === v)} terkunci={diperiksa} onClick={() => onChange(v)}>
              {v === 'true' ? 'Benar' : 'Salah'}
            </PilihanKartu>
          ))}
        </div>
      )}

      {soal.tipe === 'short_answer' && (
        // TERKENDALI, bukan `defaultValue`. Kotaknya menempati posisi yang sama
        // di pohon React untuk setiap soal, jadi React memakai ulang simpul DOM
        // yang sama — dan `defaultValue` cuma dipasang sekali saat lahir.
        // Akibatnya jawaban soal sebelumnya tertinggal terbaca di kotak soal
        // berikutnya, sementara `jawaban` di `PelariSesi` sudah kosong: anak
        // melihat jawaban di layar dan tombol "Lanjut" yang mati, tanpa satu pun
        // petunjuk kenapa. Yang lebih buruk, mengetik di atasnya menyambung ke
        // sisa jawaban lama. Nilai yang tampil sekarang selalu nilai yang akan
        // dikirim.
        <input
          value={typeof nilai === 'string' ? nilai : ''}
          onChange={e => onChange(e.target.value)}
          placeholder="Jawaban singkat"
          className="mt-4 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-50"
        />
      )}

      {soal.tipe === 'true_false_two_tier' && (
        <DuaTingkat soal={soal} nilai={nilai} onChange={onChange} />
      )}

      {soal.tipe === 'statement_grid' && (
        <KisiPernyataan soal={soal} nilai={nilai} onChange={onChange} tabel={tampilanTka} kunci={(kunci as { answers?: (boolean | null)[] } | undefined)?.answers} />
      )}

      {soal.tipe === 'matching' && (
        <Menjodohkan soal={soal} nilai={nilai} onChange={onChange} />
      )}

      {soal.tipe === 'ordering' && <Mengurutkan soal={soal} nilai={nilai} onChange={onChange} />}

      {soal.tipe === 'fill_blank' && (
        <IsiRumpang soal={soal} nilai={nilai} onChange={onChange} />
      )}
    </fieldset>
  )
}

/**
 * Benar-Salah dua tingkat (FR5): pernyataannya dulu, lalu alasannya.
 *
 * TINGKAT 2 BARU MUNCUL SESUDAH TINGKAT 1 DIPILIH, dan itu bukan sekadar
 * kerapian layar. Bentuk soal ini mengukur apakah jawaban yang benar datang
 * dari alasan yang benar; menyodorkan empat alasan bersamaan dengan
 * pertanyaannya mengubahnya jadi soal pilihan ganda biasa yang jawabannya bisa
 * dibaca mundur dari daftar alasan. Anak menyatakan pendiriannya dulu, baru
 * mempertanggungjawabkannya.
 *
 * Mengubah tingkat 1 TIDAK menghapus alasan yang sudah dipilih: anak yang
 * berpikir ulang tentang pernyataannya belum tentu berpikir ulang tentang
 * alasannya, dan menghapus diam-diam adalah pekerjaan yang hilang tanpa
 * diminta. Yang tidak cocok akan dinilai apa adanya — itu memang yang diukur.
 */
function DuaTingkat({
  soal,
  nilai,
  onChange,
}: {
  soal: SoalSesi
  nilai: unknown
  onChange: (nilai: unknown) => void
}) {
  const opsi = soal.opsi as OpsiDuaTingkat | null
  const alasan = opsi?.tier2_choices ?? []
  const jawab = (nilai ?? {}) as JawabanDuaTingkat

  return (
    <div className="mt-4 flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        {(['true', 'false'] as const).map(v => (
          <PilihanKartu
            key={v}
            terpilih={jawab.tier1 === v}
            onClick={() => onChange({ ...jawab, tier1: v })}
          >
            {v === 'true' ? 'Benar' : 'Salah'}
          </PilihanKartu>
        ))}
      </div>

      {jawab.tier1 !== undefined && alasan.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-xs text-gray-400">{opsi?.tier2_prompt || 'Alasannya:'}</p>
          {alasan.map(pilihan => (
            <PilihanKartu
              key={pilihan}
              terpilih={jawab.tier2 === pilihan}
              onClick={() => onChange({ ...jawab, tier2: pilihan })}
            >
              <IsiSoal text={pilihan} />
            </PilihanKartu>
          ))}
        </div>
      )}
    </div>
  )
}

/** Hasil sebuah pilihan sesudah diperiksa. 'terlewat' = benar tetapi tidak dipilih. */
type Tanda = 'benar' | 'salah' | 'terlewat'
// `!`: aturan `button { border-color }` di globals.css tidak berlapis, jadi mengalahkan utility biasa.
const GAYA_TANDA: Record<Tanda, { kartu: string; label: string; teks: string }> = {
  benar: { kartu: 'border-green-600! bg-green-50 text-gray-900', label: 'text-green-800', teks: '✓ Benar' },
  salah: { kartu: 'border-red-500! bg-red-50 text-gray-900', label: 'text-red-700', teks: '✕ Belum tepat' },
  terlewat: { kartu: 'border-dashed border-green-600! bg-white text-gray-900', label: 'text-green-800', teks: '✓ Jawaban benar' },
}

/**
 * Satu pilihan sebagai kartu yang bisa diketuk seluruh badannya, bukan sebagai
 * radio kecil di samping teks. Permukaan ini dipakai di ponsel oleh anak SD;
 * sasaran ketuk sebesar 16 piksel adalah jawaban salah yang tidak disengaja.
 */
function PilihanKartu({
  terpilih,
  kotak,
  huruf,
  tanda,
  terkunci = false,
  onClick,
  children,
}: {
  terpilih: boolean
  kotak?: boolean
  huruf?: string
  tanda?: Tanda
  terkunci?: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  // Gaya sama dengan "Coba jawab" di materi: bingkai 2px ungu muda, lencana
  // huruf bulat, terpilih = ungu.
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={terkunci}
      aria-pressed={terpilih}
      className={`flex w-full items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left text-base leading-snug transition ${
        tanda
          ? GAYA_TANDA[tanda].kartu
          : terpilih
            ? 'border-[#3b6fd8] bg-[#eef3ff] text-gray-900'
            : 'border-gray-200 bg-white text-gray-800 enabled:active:bg-gray-50'
      }`}
    >
      {huruf ? (
        <span
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${
            terpilih ? 'bg-[#3b6fd8] text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          {huruf}
        </span>
      ) : (
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center border-2 ${
            kotak ? 'rounded-md' : 'rounded-full'
          } ${terpilih ? 'border-[#3b6fd8] bg-[#3b6fd8]' : 'border-gray-300'}`}
        >
          {terpilih && (
            <svg className="h-3.5 w-3.5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </span>
      )}
      <span className="min-w-0 flex-1">
        {children}
        {tanda && <span className={`mt-1 block text-sm font-bold ${GAYA_TANDA[tanda].label}`}>{kotak && tanda === 'terlewat' ? '✓ Benar, belum kamu pilih' : GAYA_TANDA[tanda].teks}</span>}
      </span>
    </button>
  )
}

function KisiPernyataan({
  soal,
  nilai,
  onChange,
  tabel = false,
  kunci,
}: {
  soal: SoalSesi
  nilai: unknown
  onChange: (nilai: unknown) => void
  tabel?: boolean
  /** Jawaban per baris, hanya sesudah diperiksa. */
  kunci?: (boolean | null)[]
}) {
  const opsi = soal.opsi as OpsiPernyataan | null
  const pernyataan = opsi?.statements ?? []
  const [labelBenar, labelSalah] = opsi?.answer_labels ?? ['Benar', 'Salah']
  const judulBaris = opsi?.statement_label?.trim()
  const jawaban = Array.isArray(nilai) ? (nilai as (boolean | null)[]) : []

  // Bentuk jawabannya sama dengan bentuk kuncinya — array sejajar indeks, null
  // untuk baris yang belum dijawab — supaya penilaiannya perbandingan posisi.
  function set(i: number, v: boolean) {
    const berikut = pernyataan.map((_, j) => jawaban[j] ?? null)
    berikut[i] = v
    onChange(berikut)
  }

  if (tabel) {
    return (
      <div className="mt-4 overflow-hidden rounded-xl border border-gray-300">
        <table className="w-full border-collapse text-base">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th scope="col" className="px-3 py-2 text-left font-semibold">
                {judulBaris ? <RumusTeks text={judulBaris} /> : 'Pernyataan'}
              </th>
              <th scope="col" className="w-[4.5rem] border-l border-gray-300 px-1 py-2 text-center font-semibold">{labelBenar}</th>
              <th scope="col" className="w-[4.5rem] border-l border-gray-300 px-1 py-2 text-center font-semibold">{labelSalah}</th>
            </tr>
          </thead>
          <tbody>
            {pernyataan.map((p, i) => (
              <tr key={i} className="border-t border-gray-300">
                <th scope="row" className="px-3 py-3 text-left align-middle font-normal text-gray-800">
                  <RumusTeks text={p} />
                  {kunci && kunci[i] != null && (
                    <span className={`mt-1 block text-sm font-bold ${jawaban[i] === kunci[i] ? 'text-green-800' : 'text-red-700'}`}>
                      {jawaban[i] === kunci[i] ? '✓ Tepat' : `✕ Belum tepat, jawabannya ${kunci[i] ? labelBenar : labelSalah}`}
                    </span>
                  )}
                </th>
                {([true, false] as const).map(v => (
                  <td key={String(v)} className={`border-l border-gray-300 text-center align-middle ${!kunci || kunci[i] == null ? '' : kunci[i] === v ? 'bg-green-100' : jawaban[i] === v ? 'bg-red-50' : ''}`}>
                    <label className="flex h-full min-h-12 cursor-pointer items-center justify-center">
                      <input
                        type="radio"
                        name={`${soal.id}-pernyataan-${i}`}
                        checked={jawaban[i] === v}
                        onChange={() => set(i, v)}
                        disabled={!!kunci}
                        aria-label={`${v ? labelBenar : labelSalah}: ${p}`}
                        className="h-5 w-5 accent-blue-600"
                      />
                    </label>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className="mt-4 flex flex-col divide-y divide-gray-100 rounded-xl border border-gray-200">
      {/* Di sini grid-nya berupa kartu bertumpuk, bukan tabel — jadi judul
          kolom pernyataan tampil sebagai judul daftarnya. */}
      {judulBaris && (
        <p className="px-3 pt-3 pb-1 text-xs font-medium text-gray-500">
          <RumusTeks text={judulBaris} />
        </p>
      )}
      {pernyataan.map((p, i) => (
        <div key={i} className="flex flex-col gap-2 p-3">
          <span className="text-sm text-gray-800">
            <RumusTeks text={p} />
          </span>
          <div className="flex gap-2">
            {([true, false] as const).map(v => (
              <button
                key={String(v)}
                type="button"
                onClick={() => set(i, v)}
                aria-pressed={jawaban[i] === v}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  jawaban[i] === v
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                {v ? labelBenar : labelSalah}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Menjodohkan({
  soal,
  nilai,
  onChange,
}: {
  soal: SoalSesi
  nilai: unknown
  onChange: (nilai: unknown) => void
}) {
  const pasangan = (soal.opsi as OpsiMenjodohkan | null)?.pairs ?? []
  // Diacak sekali saat komponennya lahir: mengacak tiap render berarti daftar
  // pilihan berubah urutan di bawah jari yang sedang memilihnya.
  const [pilihanKanan] = useState(() =>
    [...pasangan].map(p => p.right).sort(() => Math.random() - 0.5)
  )
  const peta = (nilai as Record<string, string>) ?? {}

  return (
    <div className="mt-4 flex flex-col gap-2">
      {pasangan.map(p => (
        <div key={p.left} className="flex items-center gap-2 text-sm">
          <span className="min-w-0 flex-1 text-gray-800">
            <RumusTeks text={p.left} />
          </span>
          <select
            value={peta[p.left] ?? ''}
            onChange={e => onChange({ ...peta, [p.left]: e.target.value })}
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-2 py-1.5 disabled:bg-gray-50"
          >
            <option value="">— pilih —</option>
            {pilihanKanan.map(k => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  )
}

function Mengurutkan({
  soal,
  nilai,
  onChange,
}: {
  soal: SoalSesi
  nilai: unknown
  onChange: (nilai: unknown) => void
}) {
  const item = (soal.opsi as OpsiUrutan | null)?.items ?? []
  const [urutan, setUrutan] = useState<string[]>(() =>
    Array.isArray(nilai) ? (nilai as string[]) : [...item].sort(() => Math.random() - 0.5)
  )

  function geser(i: number, arah: -1 | 1) {
    const berikut = [...urutan]
    const tukar = i + arah
    if (tukar < 0 || tukar >= berikut.length) return
    ;[berikut[i], berikut[tukar]] = [berikut[tukar], berikut[i]]
    setUrutan(berikut)
    onChange(berikut)
  }

  return (
    <div className="mt-4 flex flex-col gap-1.5">
      {urutan.map((item, i) => (
        <div
          key={item}
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm"
        >
          <span className="min-w-0 flex-1 text-gray-800">
            <span className="text-gray-400">{i + 1}.</span> <RumusTeks text={item} />
          </span>
          <button
            type="button"
            onClick={() => geser(i, -1)}
            disabled={i === 0}
            aria-label="Naikkan"
            className="rounded p-1 text-gray-400 hover:bg-gray-100 disabled:opacity-30"
          >
            ▲
          </button>
          <button
            type="button"
            onClick={() => geser(i, 1)}
            disabled={i === urutan.length - 1}
            aria-label="Turunkan"
            className="rounded p-1 text-gray-400 hover:bg-gray-100 disabled:opacity-30"
          >
            ▼
          </button>
        </div>
      ))}
    </div>
  )
}

function IsiRumpang({
  soal,
  nilai,
  onChange,
}: {
  soal: SoalSesi
  nilai: unknown
  onChange: (nilai: unknown) => void
}) {
  const bagian = soal.prompt.split('___')
  const isian = Array.isArray(nilai)
    ? (nilai as string[])
    : Array(Math.max(bagian.length - 1, 0)).fill('')

  function set(i: number, teks: string) {
    const berikut = [...isian]
    berikut[i] = teks
    onChange(berikut)
  }

  return (
    <div className="mt-1 flex flex-wrap items-center gap-2 text-[15px] leading-relaxed text-gray-900">
      {bagian.map((b, i) => (
        <span key={i} className="flex items-center gap-2">
          <RumusTeks text={b} />
          {i < bagian.length - 1 && (
            // Terkendali, dengan alasan yang sama dengan `short_answer` di
            // atas: dua soal rumpang berturut-turut yang jumlah kotaknya sama
            // memakai ulang simpul DOM yang sama persis.
            <input
              value={isian[i] ?? ''}
              onChange={e => set(i, e.target.value)}
              className="w-28 rounded-lg border border-gray-300 px-2 py-1 text-sm disabled:bg-gray-50"
            />
          )}
        </span>
      ))}
    </div>
  )
}
