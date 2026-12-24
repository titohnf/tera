import { KartuPekan, Kartu } from '@/components/persiapan/BerandaPersiapan'
import { tautanWaAdmin } from '@/lib/kontak'
import { learnerIdDariKode, muatPosisi, ringkasanUntukAdmin } from '@/lib/persiapan-tka/data'
import { LABEL_TAHAP } from '@/lib/persiapan-tka/kemajuan'
import { umumContext } from '@/lib/umum'

export const metadata = { title: 'Untuk orang tua · Persiapan TKA' }
export const dynamic = 'force-dynamic'

/**
 * Kemajuan anak dalam bahasa orang tua, dibuka dari akun anaknya sendiri (tanpa tautan publik, jadi data anak tidak
 * terbuka bagi orang yang tidak memegang kodenya). Hanya membaca: tidak membuat atau menutup sesi.
 */
export default async function UntukOrangTua() {
  const { kode, nama, namaPendek } = await umumContext()
  const learnerId = await learnerIdDariKode(kode)
  const [data, posisi] = await Promise.all([learnerId ? ringkasanUntukAdmin(learnerId) : null, muatPosisi(kode)])
  if (!data) {
    return (
      <Kartu>
        <p className="text-base font-extrabold text-slate-900">Belum ada kemajuan yang bisa ditampilkan</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">Halaman ini terisi setelah paket Persiapan TKA {namaPendek} aktif.</p>
      </Kartu>
    )
  }
  const r = data.r
  const absen = r.hariTerlewat
  const kabar =
    r.hariLatihan === 0
      ? `${namaPendek} belum memulai latihan pertamanya.`
      : absen !== null && absen >= 3
        ? `${namaPendek} belum berlatih ${absen} hari terakhir. Ajakan ringan dari rumah biasanya cukup untuk memulai lagi.`
        : `${namaPendek} sudah berlatih ${r.hariLatihan} hari dan mengerjakan ${r.soalDikerjakan} soal.`
  const awal = posisi?.nilaiAwal ?? null
  const kini = posisi?.nilaiSekarang ?? null
  const topik = r.kemajuan.filter((k) => k.terlatih > 0 || k.persenTryout !== null)
  const pesan = [
    `Kemajuan Persiapan TKA Matematika ${nama}`,
    kabar,
    ...(awal !== null ? [kini !== null ? `Try Out 1: ${awal}, Tes Perkembangan ${posisi?.nomorTes}: ${kini} (dari 100).` : `Try Out 1: ${awal} dari 100.`] : []),
    ...(topik.length > 0 ? [`Sedang dilatih: ${topik.slice(0, 3).map((k) => k.nama).join('; ')}.`] : []),
    'Ini gambaran kemajuan latihan, bukan perkiraan nilai TKA.',
  ].join('\n')

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl leading-tight text-slate-900">Kemajuan {namaPendek}</h2>
        <p className="mt-1 text-base leading-relaxed text-slate-700">{kabar}</p>
        {r.hariLagi !== null && r.hariLagi > 0 && <p className="mt-1 text-sm font-semibold text-slate-600">{r.hariLagi} hari lagi menuju TKA</p>}
      </div>

      <KartuPekan r={r} />

      {awal !== null && (
        <Kartu>
          <p className="text-base font-extrabold text-slate-900">Hasil tes</p>
          <div className="mt-2 divide-y divide-slate-100 text-base text-slate-800">
            <p className="flex justify-between gap-3 py-2"><span>Try Out 1</span><span className="font-extrabold tabular-nums">{awal} dari 100</span></p>
            {kini !== null ? (
              <p className="flex justify-between gap-3 py-2"><span>Tes Perkembangan {posisi?.nomorTes}</span><span className="font-extrabold tabular-nums">{kini} dari 100</span></p>
            ) : (
              <p className="py-2 text-sm leading-relaxed text-slate-700">Pembandingnya, Tes Perkembangan 1, terbuka setelah sekitar empat minggu latihan.</p>
            )}
          </div>
        </Kartu>
      )}

      {topik.length > 0 && (
        <Kartu>
          <p className="text-base font-extrabold text-slate-900">Topik yang sedang dilatih</p>
          <ul className="mt-2 divide-y divide-slate-100">
            {topik.map((k) => (
              <li key={k.nama} className="py-2.5">
                <p className="text-base font-semibold leading-snug text-slate-900">{k.nama}</p>
                <p className="mt-0.5 text-sm text-slate-700">
                  {k.persenTryout !== null && `Try Out 1: ${k.persenTryout}%`}
                  {k.persenTryout !== null && k.persenLatihan !== null && ', '}
                  {k.persenLatihan !== null ? `latihan ${k.persenLatihan}%` : k.persenTryout !== null ? ', latihannya belum cukup untuk dinilai' : 'Latihannya belum cukup untuk dinilai'}
                  {k.tahap && ` (${LABEL_TAHAP[k.tahap].toLowerCase()})`}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Persen dihitung dari beberapa soal terakhir, jadi wajar bila naik turun. Ini gambaran kemajuan latihan, bukan perkiraan nilai TKA.</p>
        </Kartu>
      )}

      <Kartu>
        <p className="text-base font-extrabold text-slate-900">Yang bisa dibantu dari rumah</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-800">
          <li>Ingatkan latihannya pada jam yang sama setiap hari.</li>
          <li>Minta {namaPendek} menceritakan satu soal yang tadi belum tepat.</li>
          <li>Cukup satu sesi sehari. Hari istirahat memang bagian dari rencananya.</li>
        </ul>
      </Kartu>

      <a href={`https://wa.me/?text=${encodeURIComponent(pesan)}`} target="_blank" rel="noopener noreferrer" className="tebing flex min-h-12 w-full items-center justify-center rounded-xl bg-green-700 px-5 py-3 text-center text-base font-extrabold text-white" style={{ ['--tebing' as string]: '#14532d' }}>
        Bagikan ringkasan lewat WhatsApp
      </a>
      <a href={tautanWaAdmin(`Halo Bimbel Tera, saya orang tua ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang latihan Persiapan TKA.`)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center text-base font-bold text-tera-tua underline underline-offset-4">
        Tanya admin
      </a>
    </div>
  )
}
