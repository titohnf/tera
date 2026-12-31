import type { Corong as DataCorong } from '@/lib/persiapan-tka/corong-server'
import { corongDatang, type Langkah } from '@/lib/persiapan-tka/corong'
import type { RekapKunjungan } from '@/lib/persiapan-tka/kunjungan'

function Blok({ judul, sub, children }: { judul: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <h3 className="font-medium text-gray-900">{judul}</h3>
      <p className="mt-0.5 text-sm text-gray-500">{sub}</p>
      <div className="mt-3">{children}</div>
    </div>
  )
}

/** Batang dibandingkan dengan langkah pertama; di layar sempit nama dan angka di atas batang. */
function Tangga({ langkah }: { langkah: Langkah[] }) {
  const dasar = Math.max(1, ...langkah.map((l) => l.n))
  return (
    <ol className="divide-y divide-slate-100 border-t border-slate-100">
      {langkah.map((l) => (
        <li key={l.nama} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 py-2 text-sm sm:grid-cols-[13rem_1fr_3rem_12rem]">
          <span className="text-gray-900">{l.nama}</span>
          <span aria-hidden="true" className="order-last col-span-2 h-3 overflow-hidden rounded bg-slate-100 sm:order-none sm:col-span-1">
            <span className="block h-full rounded bg-blue-600" style={{ width: `${(l.n / dasar) * 100}%` }} />
          </span>
          <span className="text-right text-lg font-semibold tabular-nums text-gray-900">{l.n}</span>
          <span className={`col-span-2 sm:col-span-1 ${l.utama ? 'text-red-700' : 'text-slate-500'} ${l.ket ? '' : 'hidden sm:block'}`}>{l.ket}</span>
        </li>
      ))}
    </ol>
  )
}

/** Di mana mereka berhenti. Bagian yang datanya belum bisa dibaca tidak digambar sebagai nol. */
export default function Corong({ r, c, hari }: { r: RekapKunjungan | null; c: DataCorong | null; hari: number }) {
  const t = r?.total
  const jumlah = c?.contoh.reduce((j, b) => ({ dibuka: j.dibuka + b.dibuka, cek: j.cek + b.cek, tombol: j.tombol + b.tombol, daftar: j.daftar + b.daftar }), { dibuka: 0, cek: 0, tombol: 0, daftar: 0 })
  const sel = 'py-2 pl-4 text-right tabular-nums'
  return (
    <section aria-labelledby="corong" className="space-y-3">
      <h2 id="corong" className="text-lg font-semibold text-gray-900">Di mana mereka berhenti</h2>
      {t && (
        <Blok judul="Dari datang sampai mendaftar" sub={`${hari} hari terakhir. Dihitung per kunjungan.`}>
          <Tangga langkah={corongDatang(t)} />
          <p className="mt-3 text-sm text-gray-600">
            Bagian yang dilihat: cara kerja {t['lihat-cara']}, biaya {t['lihat-biaya']}, tanya jawab {t['lihat-tanya']}. Mengetuk WhatsApp admin: {t.wa}.
          </p>
        </Blok>
      )}
      {c ? (
        <>
          <Blok judul="Sesudah mendaftar" sub={`Anak yang mendaftar sendiri dalam ${hari} hari terakhir. Dihitung per anak, tanpa akun penguji.`}>
            <Tangga langkah={c.anak} />
          </Blok>
          <Blok judul="Contoh soal" sub={`${hari} hari terakhir. Diurutkan dari yang paling banyak dibuka. Kata yang diketik di Google ada di Search Console.`}>
            {c.contoh.length === 0 || !jumlah ? (
              <p className="text-sm text-gray-600">Belum ada kunjungan yang tercatat.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-gray-900">
                  <thead>
                    <tr className="text-gray-600">
                      <th scope="col" className="py-1.5 text-left font-normal">Halaman</th>
                      {['Dibuka', 'Cek jawaban', 'Tekan Daftar', 'Mendaftar'].map((k) => <th key={k} scope="col" className="py-1.5 pl-4 text-right font-normal">{k}</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {c.contoh.map((b) => (
                      <tr key={b.topik}>
                        <th scope="row" className="py-2 text-left font-normal">{b.nama}</th>
                        <td className={sel}>{b.dibuka}</td>
                        <td className={sel}>{b.cek}</td>
                        <td className={sel}>{b.tombol}</td>
                        <td className={sel}>{b.daftar}</td>
                      </tr>
                    ))}
                    <tr className="font-semibold">
                      <th scope="row" className="py-2 text-left">Jumlah</th>
                      <td className={sel}>{jumlah.dibuka}</td>
                      <td className={sel}>{jumlah.cek}</td>
                      <td className={sel}>{jumlah.tombol}</td>
                      <td className={sel}>{jumlah.daftar}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </Blok>
        </>
      ) : (
        <p className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">Data sesudah mendaftar dan contoh soal belum bisa dibaca. Coba muat ulang halaman ini.</p>
      )}
    </section>
  )
}
