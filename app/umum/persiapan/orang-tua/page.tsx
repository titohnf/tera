import Link from 'next/link'
import { KartuPekan, Kartu } from '@/components/persiapan/BerandaPersiapan'
import IsiSoal from '@/components/belajar/IsiSoal'
import { tanpaPenandaPertanyaan } from '@/lib/belajar/teks-soal'
import { tautanWaAdmin } from '@/lib/kontak'
import { muatPosisi, ringkasanDariKode } from '@/lib/persiapan-tka/data'
import { LAMA_TRIAL_HARI, masihPerluTawaran, tanggalPanjang, trialHabis } from '@/lib/persiapan-tka/trial'
import { KARTU_TEKAN } from '@/components/ui/desain'
import { tanggalWib } from '@/lib/tryout/paket'
import { umumContext } from '@/lib/umum'
import { rencanaRingkas } from '@/lib/persiapan-tka/peta'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { namaTes } from '@/lib/persiapan-tka/judul-tes'

export const metadata = { title: `Untuk orang tua · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

/**
 * Kemajuan anak dalam bahasa orang tua, dibuka dari akun anaknya sendiri (tanpa tautan publik, jadi data anak tidak
 * terbuka bagi orang yang tidak memegang kodenya). Hanya membaca: tidak membuat atau menutup sesi.
 */
export default async function UntukOrangTua() {
  const { kode, nama, namaPendek } = await umumContext()
  const [data, posisi] = await Promise.all([ringkasanDariKode(kode), muatPosisi(kode)])
  if (!data) {
    return (
      <Kartu>
        <p className="text-base font-extrabold text-slate-900">Belum ada kemajuan yang bisa ditampilkan</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">Halaman ini terisi setelah paket {NAMA_PRODUK} {namaPendek} aktif.</p>
      </Kartu>
    )
  }
  const r = data.r
  const habis = trialHabis(r.trialSampai, tanggalWib(new Date()))
  const adaTawaran = masihPerluTawaran(r.hariLagi)
  const absen = r.hariTerlewat
  // TKA sudah lewat: catatannya tetap, ajakan berlatih dan daftar topik tidak lagi relevan.
  const lewat = r.hariLagi !== null && r.hariLagi < 0
  const kabar =
    r.hariLatihan === 0
      ? `${namaPendek} belum memulai latihan pertamanya.`
      : !habis && !lewat && absen !== null && absen >= 3
        ? `${namaPendek} belum berlatih ${absen} hari terakhir. Ajakan ringan dari rumah biasanya cukup untuk memulai lagi.`
        : `${namaPendek} sudah berlatih ${r.hariLatihan} hari dan mengerjakan ${r.soalDikerjakan} soal.`
  const awal = posisi?.nilaiAwal ?? null
  const kini = posisi?.nilaiSekarang ?? null
  const topik = lewat ? [] : r.topikLemah.map((t) => t.nama)
  const pesan = [
    `Kemajuan ${NAMA_PRODUK} Matematika ${nama}`,
    kabar,
    ...(awal !== null ? [kini !== null ? `Try Out 1: ${awal}, ${namaTes(posisi?.nomorTes ?? 1)}: ${kini} (dari 100).` : `Try Out 1: ${awal} dari 100.`] : []),
    ...(topik.length > 0 ? [`Sedang dilatih: ${topik.join('; ')}.`] : []),
    'Ini gambaran latihan, bukan perkiraan nilai TKA.',
  ].join('\n')

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl leading-tight text-slate-900">Kemajuan {namaPendek}</h2>
        <p className="mt-1 text-base leading-relaxed text-slate-700">{kabar}</p>
        {r.hariLagi !== null && r.hariLagi > 0 && <p className="mt-1 text-sm font-semibold text-slate-600">{r.hariLagi} hari lagi menuju TKA</p>}
      </div>

      {r.belumMulai && !r.siswaBimbel && !lewat && (
        <Kartu className="space-y-2">
          <p className="text-base font-extrabold text-slate-900">Gratis {LAMA_TRIAL_HARI} hari sejak latihan pertama</p>
          <p className="text-base leading-relaxed text-slate-700">Masa gratisnya belum berjalan. Sesudah itu latihannya berhenti sendiri, tanpa tagihan bila tidak dilanjutkan.</p>
        </Kartu>
      )}

      {r.trialSampai && r.buktiDikirim && adaTawaran && (
        <Kartu className="space-y-2">
          <p className="text-base font-extrabold text-slate-900">Pembayaran sedang kami periksa</p>
          <p className="text-base leading-relaxed text-slate-700">Tidak perlu membayar lagi. Kami kabari lewat WhatsApp begitu paketnya aktif.</p>
          <Link href="/umum/persiapan/bayar" className="flex min-h-11 items-center text-base font-bold text-tera-tua underline underline-offset-4">Buktinya belum terkirim?</Link>
        </Kartu>
      )}

      {r.trialSampai && !r.buktiDikirim && adaTawaran && (
        <Kartu className="space-y-3">
          <p className="text-base font-extrabold text-slate-900">{habis ? 'Masa coba gratis sudah selesai' : `Coba gratis sampai ${tanggalPanjang(r.trialSampai)}`}</p>
          <p className="text-base leading-relaxed text-slate-700">{habis ? 'Latihan baru berhenti, catatannya tetap bisa dibuka.' : 'Sesudah itu latihannya berhenti sendiri.'} Tidak ada tagihan bila tidak dilanjutkan. Paket ini khusus Matematika.</p>
          <Link href="/umum/persiapan/bayar" className={`flex min-h-12 items-center justify-center px-5 py-2.5 text-center text-base font-extrabold text-tera-tua ${KARTU_TEKAN}`}>
            Lanjut Sampai TKA: Biaya Dan Cara Bayar
          </Link>
        </Kartu>
      )}

      <KartuPekan r={r} />

      {awal !== null && (
        <Kartu>
          <p className="text-base font-extrabold text-slate-900">Hasil tes</p>
          <div className="mt-2 divide-y divide-slate-100 text-base text-slate-800">
            <p className="flex justify-between gap-3 py-2"><span>Try Out 1</span><span className="font-extrabold tabular-nums">{awal} dari 100</span></p>
            {kini !== null ? (
              <p className="flex justify-between gap-3 py-2"><span>{namaTes(posisi?.nomorTes ?? 1)}</span><span className="font-extrabold tabular-nums">{kini} dari 100</span></p>
            ) : (
              <p className="py-2 text-sm leading-relaxed text-slate-700">{r.tanggalTka && rencanaRingkas(r.mulai, r.tanggalTka) ? 'Pembandingnya, try out terakhir, terbuka sekitar dua minggu sebelum TKA.' : `Pembandingnya, ${namaTes(1)}, terbuka setelah sekitar empat minggu latihan.`}</p>
            )}
          </div>
        </Kartu>
      )}

      {topik.length > 0 && (
        <Kartu>
          <p className="text-base font-extrabold text-slate-900">Topik yang sedang dilatih</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-relaxed text-slate-800">
            {topik.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Kartu>
      )}

      {(data.contoh.bisa || data.contoh.belum) && (
        <Kartu className="space-y-4">
          <p className="text-base font-extrabold text-slate-900">Contoh soal terakhir</p>
          {([['Dijawab benar', data.contoh.bisa, 'text-green-800'], ['Belum tepat', data.contoh.belum, 'text-red-700']] as const).map(
            ([label, c, warna]) =>
              c && (
                <div key={label} className="border-t border-slate-200 pt-3">
                  <p className="text-sm font-bold text-slate-600"><span className={warna}>{label}</span> · {c.topik}</p>
                  <IsiSoal text={tanpaPenandaPertanyaan(c.prompt)} className="mt-1 text-base leading-relaxed text-slate-800" />
                </div>
              ),
          )}
          <p className="text-sm leading-relaxed text-slate-600">Ini contoh, bukan ukuran kemajuan. Minta {namaPendek} menjelaskan cara mengerjakannya.</p>
        </Kartu>
      )}

      {!lewat && (
        <Kartu>
          <p className="text-base font-extrabold text-slate-900">Yang bisa dibantu dari rumah</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-800">
            <li>Ingatkan latihannya pada jam yang sama setiap hari.</li>
            <li>Minta {namaPendek} menceritakan satu soal yang tadi belum tepat.</li>
            <li>Cukup satu sesi sehari. Hari istirahat memang bagian dari rencananya.</li>
          </ul>
        </Kartu>
      )}

      <a href={`https://wa.me/?text=${encodeURIComponent(pesan)}`} target="_blank" rel="noopener noreferrer" className="tebing flex min-h-12 w-full items-center justify-center rounded-xl bg-green-700 px-5 py-3 text-center text-base font-extrabold text-white" style={{ ['--tebing' as string]: '#14532d' }}>
        Bagikan Ringkasan Lewat WhatsApp
      </a>
      <a href={tautanWaAdmin(`Halo Bimbel Tera, saya orang tua ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang latihan ${NAMA_PRODUK}.`)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center text-base font-bold text-tera-tua underline underline-offset-4">
        Tanya Admin
      </a>
    </div>
  )
}
