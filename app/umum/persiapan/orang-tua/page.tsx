import Link from 'next/link'
import { KartuPekan, Kartu } from '@/components/persiapan/BerandaPersiapan'
import GrafikNilai from '@/components/persiapan/GrafikNilai'
import { KartuLulusDiTryOut } from '@/components/persiapan/HasilTryOut'
import { TOMBOL_KEDUA } from '@/components/persiapan/gaya'
import IsiSoal from '@/components/belajar/IsiSoal'
import { tanpaPenandaPertanyaan } from '@/lib/belajar/teks-soal'
import { tautanWaAdmin } from '@/lib/kontak'
import { muatPosisi, ringkasanDariKode, type PosisiAnak, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import { masihBerlaku, menujuKategori, titikTryOut } from '@/lib/persiapan-tka/hasil-tryout'
import { kalimatPutaran, palingPerluDitemani, perluDidampingi, topikDilatih, topikLulus, topikTerakhir } from '@/lib/persiapan-tka/orang-tua'
import { selisihHari } from '@/lib/persiapan-tka/jadwal'
import { tambahHari, tanggalTryOut3 } from '@/lib/persiapan-tka/peta'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { tanggalLengkap } from '@/lib/persiapan-tka/tanggal'
import { H_TES_TERAKHIR, hariSaran } from '@/lib/persiapan-tka/tes'
import { HARI_MINIMAL_TRIAL, LAMA_TRIAL_HARI, masihPerluTawaran, tanpaMasaGratis, trialHabis } from '@/lib/persiapan-tka/trial'
import { tanggalWib } from '@/lib/tryout/paket'
import { umumContext } from '@/lib/umum'

export const metadata = { title: `Untuk orang tua · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

const JUDUL = 'text-base font-extrabold text-slate-900'

/** Kapan try out berikutnya, supaya orang tua tahu kapan ada pembandingnya; null bila tidak ada lagi. */
function kalimatBerikut(p: PosisiAnak, m: { hariIni: string; habis: boolean }): string | null {
  const sudah = (n: number) => p.tryOut.some((t) => t.n === n)
  if (!p.tanggalTka || !p.mulai || m.hariIni > tambahHari(p.tanggalTka, -H_TES_TERAKHIR)) return null
  if (sudah(3) && sudah(2)) return null
  const [nama, tanggal] = !sudah(2) && p.tryOut2Pada !== null ? ['Try Out 2', p.tryOut2Pada] : ['Try Out 3', tanggalTryOut3(p.mulai, p.tanggalTka)]
  if (tanggal > m.hariIni && !m.habis && hariSaran(1, selisihHari(p.mulai, p.tanggalTka)) !== null) return `${nama} sudah terbuka, paling pas dikerjakan ${tanggalLengkap(tanggal)}.`
  if (tanggal <= m.hariIni) return m.habis ? null : `${nama} sudah bisa dikerjakan.`
  return p.tryOut.length > 1 ? `${nama} sekitar ${tanggalLengkap(tanggal)}.` : `${nama} terbuka sekitar ${tanggalLengkap(tanggal)}, sebagai pembanding.`
}

function Angka({ isi, ket }: { isi: string; ket: string }) {
  return (
    <div className="min-w-0 flex-1 rounded-xl bg-slate-100 p-2.5">
      <p className="text-2xl font-extrabold leading-[30px] tabular-nums text-slate-900">{isi}</p>
      <p className="text-sm leading-[18px] text-slate-700">{ket}</p>
    </div>
  )
}

function SejauhIni({ r, nilaiAwal, berikut, dampingi }: { r: RingkasanRencana; nilaiAwal: number | null; berikut: string | null; dampingi: boolean }) {
  const lulus = topikLulus(r.topik)
  return (
    <Kartu>
      <h2 className={JUDUL}>Sejauh ini</h2>
      <div className="mt-3 flex gap-2">
        {dampingi ? (
          nilaiAwal !== null && <Angka isi={`${nilaiAwal} dari 100`} ket="nilai Try Out 1" />
        ) : (
          <Angka isi={String(topikDilatih(r.topik))} ket="topik dilatih" />
        )}
        <Angka isi={String(r.soalDikerjakan)} ket="soal dikerjakan" />
        {!dampingi && <Angka isi={String(lulus)} ket="topik lulus latihan" />}
      </div>
      <p className="mt-3 text-sm leading-[22px] text-slate-700">
        {dampingi
          ? `${berikut ? `${berikut} ` : ''}Nilai TKA belum bisa diperkirakan dari hasil ini.`
          : `${lulus === 0 ? 'Di minggu-minggu awal, wajar kalau belum ada topik yang lulus. ' : ''}Lulus latihan: 80% benar dalam satu putaran. Topik disebut kuat sesudah dicek lagi, paling cepat seminggu kemudian.`}
      </p>
    </Kartu>
  )
}

function PerluDidampingi({ anak }: { anak: string }) {
  return (
    <Kartu>
      <h2 className={JUDUL}>{anak} perlu didampingi</h2>
      <p className="mt-2 text-base leading-[26px] text-slate-700">{anak} rajin berlatih, tetapi belum ada topik yang lulus latihan. Hitungan dasarnya masih perlu dilatih, dan berlatih sendiri mungkin belum cukup.</p>
      <h3 className={`${JUDUL} mt-3.5`}>Yang bisa dilakukan</h3>
      <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-base leading-[26px] text-slate-700">
        <li>Temani {anak} saat latihan, sekitar 15 menit.</li>
        <li>Baca contoh caranya bersama sebelum mulai.</li>
        <li>Minta {anak} menjelaskan caranya, bukan hanya jawabannya.</li>
        <li>Kalau masih bingung, minta bantuan guru di sekolah atau guru les.</li>
      </ul>
    </Kartu>
  )
}

function HasilPutaran({ r, dampingi }: { r: RingkasanRencana; dampingi: boolean }) {
  const topik = topikTerakhir(r.topik)
  if (topik.length === 0) return null
  const perlu = dampingi ? palingPerluDitemani(topik) : null
  return (
    <Kartu className="pb-2!">
      <h2 className={JUDUL}>Hasil tiap putaran</h2>
      <p className="mt-1 text-sm leading-[22px] text-slate-600">1 putaran = 10 soal. {dampingi && 'Lulus latihan kalau 80% benar. '}{topik.length > 1 ? `Ini ${topik.length} topik yang terakhir dilatih.` : 'Ini topik yang terakhir dilatih.'}</p>
      <ul className="divide-y divide-slate-200">
        {topik.map((t) => (
          <li key={t.topikId} className="py-3">
            <p className="text-base font-bold leading-[22px] text-slate-900">{t.nama}</p>
            <p className="mt-0.5 text-sm leading-[22px] text-slate-700">{kalimatPutaran(t)}{t.topikId === perlu && ' Topik ini paling perlu ditemani.'}</p>
          </li>
        ))}
      </ul>
    </Kartu>
  )
}

function Tawaran({ r, habis }: { r: RingkasanRencana; habis: boolean }) {
  if (!r.trialSampai || !masihPerluTawaran(r.hariLagi)) return null
  if (r.buktiDikirim) {
    return (
      <Kartu className="space-y-2">
        <h2 className={JUDUL}>Pembayaran sedang kami periksa</h2>
        <p className="text-base leading-[26px] text-slate-700">Tidak perlu membayar lagi. Kami kabari lewat WhatsApp begitu paketnya aktif.</p>
        <Link href="/umum/persiapan/bayar?dari=orang-tua" className="flex min-h-11 items-center text-base font-bold text-tera-tua underline underline-offset-4">Buktinya belum terkirim?</Link>
      </Kartu>
    )
  }
  if (tanpaMasaGratis(r.mulai, r.trialSampai)) {
    return (
      <Kartu className="space-y-3">
        <h2 className={JUDUL}>Buka Try Out 2, Try Out 3, dan latihannya</h2>
        <p className="text-base leading-[26px] text-slate-700">Masa gratis {LAMA_TRIAL_HARI} hari hanya untuk yang mulai paling lambat {HARI_MINIMAL_TRIAL} hari sebelum TKA. Jadwal try out-nya kami rapatkan supaya semuanya sempat dikerjakan. Tidak ada tagihan kalau tidak dilanjutkan.</p>
        <Link href="/umum/persiapan/bayar?dari=orang-tua" className={TOMBOL_KEDUA}>Lihat Biaya Dan Cara Bayar</Link>
      </Kartu>
    )
  }
  return (
    <Kartu className="space-y-3">
      <h2 className={JUDUL}>{habis ? 'Masa coba gratis sudah selesai' : `Coba gratis sampai ${tanggalLengkap(r.trialSampai)}`}</h2>
      <p className="text-base leading-[26px] text-slate-700">{habis ? 'Latihan baru berhenti, catatannya tetap bisa dibuka.' : 'Sesudah itu latihannya berhenti sendiri.'} Tidak ada tagihan bila tidak dilanjutkan. Paket ini khusus Matematika.</p>
      <Link href="/umum/persiapan/bayar?dari=orang-tua" className={TOMBOL_KEDUA}>Lihat Biaya Dan Cara Bayar</Link>
    </Kartu>
  )
}

/** Satu nilai: baris biasa. Dua atau lebih: grafik, dan hasilnya di topik yang sudah lulus latihan. */
function HasilTryOut({ p, berikut, lewat, diulang, anak }: { p: PosisiAnak; berikut: string | null; lewat: boolean; diulang: boolean; anak: string }) {
  const akhir = p.tryOut.at(-1)
  if (!akhir) return null
  if (p.tryOut.length === 1) {
    return (
      <Kartu className="pb-3!">
        <h2 className={JUDUL}>Hasil try out</h2>
        <p className="mt-2 flex justify-between gap-3 py-2 text-base text-slate-800"><span>{akhir.nama}</span><span className="font-extrabold tabular-nums">{akhir.nilai} dari 100</span></p>
        {!lewat && berikut && <p className="border-t border-slate-100 py-2 text-sm leading-[22px] text-slate-700">{berikut}</p>}
      </Kartu>
    )
  }
  const nama = new Map(p.topik.map((t) => [t.topikId, t.nama]))
  return (
    <>
      <GrafikNilai judul="Hasil try out" titik={titikTryOut(p.tryOut, { lewat })} catatan={lewat ? [] : [menujuKategori(akhir.nilai), ...(berikut ? [berikut] : [])]} />
      <KartuLulusDiTryOut t={akhir} nama={(id) => nama.get(id) ?? id} masihDiulang={diulang} anak={anak} />
    </>
  )
}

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
  const belumDibuka = habis && tanpaMasaGratis(r.mulai, r.trialSampai)
  const absen = r.hariTerlewat
  // TKA sudah lewat: catatannya tetap, ajakan berlatih dan daftar topik tidak lagi relevan.
  const lewat = r.hariLagi !== null && r.hariLagi < 0
  const kabar =
    r.hariLatihan === 0
      ? belumDibuka ? `Rencana latihan ${namaPendek} sudah siap, tinggal dibuka.` : `${namaPendek} belum memulai latihan pertamanya.`
      : !habis && !lewat && absen !== null && absen >= 3
        ? `${namaPendek} belum berlatih ${absen} hari terakhir. Ajakan ringan dari rumah biasanya cukup untuk memulai lagi.`
        : `${namaPendek} sudah berlatih ${r.hariLatihan} hari dan mengerjakan ${r.soalDikerjakan} soal.`
  const hariIni = tanggalWib(new Date())
  const tryOut = posisi?.tryOut ?? []
  const berikut = posisi && !lewat && !belumDibuka ? kalimatBerikut(posisi, { hariIni, habis }) : null
  const dampingi = !lewat && perluDidampingi({ jalurDasar: r.jalurDasar, topik: r.topik, hariLatihan: r.hariLatihan, trialHabis: habis })
  const lulus = topikLulus(r.topik)
  const dilatih = lewat ? [] : topikTerakhir(r.topik.filter((t) => t.status === 'sedang')).map((t) => t.nama)
  const pesan = [
    `Kemajuan ${NAMA_PRODUK} Matematika ${nama}`,
    kabar,
    ...(tryOut.length > 0 ? [`${tryOut.map((t) => `${t.nama}: ${t.nilai}`).join(', ')} (dari 100).`] : []),
    ...(lulus > 0 ? [`Topik lulus latihan: ${lulus}.`] : []),
    ...(dilatih.length > 0 ? [`Sedang dilatih: ${dilatih.join('; ')}.`] : []),
    'Ini gambaran latihan, bukan perkiraan nilai TKA.',
  ].join('\n')
  const akhir = tryOut.at(-1)
  const tawaran = <Tawaran r={r} habis={habis} />

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl leading-[25px] text-slate-900">Kemajuan {namaPendek}</h2>
        <p className="mt-1 text-base leading-[26px] text-slate-700">{kabar}</p>
        {r.hariLagi !== null && r.hariLagi > 0 && <p className="mt-1 text-sm font-bold text-slate-600">{r.hariLagi} hari lagi menuju TKA</p>}
      </div>

      {r.belumMulai && !r.siswaBimbel && !lewat && (
        <Kartu className="space-y-2">
          <h2 className={JUDUL}>Gratis {LAMA_TRIAL_HARI} hari sejak latihan pertama</h2>
          <p className="text-base leading-[26px] text-slate-700">Masa gratisnya belum berjalan. Sesudah itu latihannya berhenti sendiri, tanpa tagihan bila tidak dilanjutkan.</p>
        </Kartu>
      )}

      {!dampingi && habis && tawaran}
      {!lewat && r.hariLatihan > 0 && <SejauhIni r={r} nilaiAwal={tryOut.find((t) => t.n === 1)?.nilai ?? null} berikut={berikut} dampingi={dampingi} />}
      {dampingi && <PerluDidampingi anak={namaPendek} />}
      {!dampingi && !habis && tawaran}
      {!lewat && <HasilPutaran r={r} dampingi={dampingi} />}

      {/* Belum dibuka dan belum pernah latihan: isinya hanya nol. */}
      {!(belumDibuka && r.hariLatihan === 0) && <KartuPekan r={r} />}

      {/* Yang perlu didampingi: nilai Try Out 1 sudah disebut di atas. */}
      {posisi && !(dampingi && tryOut.length === 1) && (
        <HasilTryOut p={posisi} berikut={berikut} lewat={lewat} diulang={!lewat && !habis && !!akhir && masihBerlaku(akhir.tanggal, hariIni)} anak={namaPendek} />
      )}

      {(data.contoh.bisa || data.contoh.belum) && (
        <Kartu className="py-3!">
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-base font-extrabold text-slate-900 [&::-webkit-details-marker]:hidden">
              Contoh soal terakhir
              <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#62748e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 group-open:rotate-90"><path d="M7.5 5l5 5-5 5" /></svg>
            </summary>
            <div className="space-y-4 py-2">
              {([['Dijawab benar', data.contoh.bisa, 'text-teal-tka'], ['Belum tepat', data.contoh.belum, 'text-red-700']] as const).map(
                ([label, c, warna]) =>
                  c && (
                    <div key={label} className="border-t border-slate-200 pt-3">
                      <p className="text-sm font-extrabold text-slate-600"><span className={warna}>{label}</span> · {c.topik}</p>
                      <IsiSoal text={tanpaPenandaPertanyaan(c.prompt)} className="mt-1 text-base leading-[26px] text-slate-800" />
                    </div>
                  ),
              )}
              <p className="text-sm leading-[22px] text-slate-600">Ini contoh, bukan ukuran kemajuan. Minta {namaPendek} menjelaskan cara mengerjakannya.</p>
            </div>
          </details>
        </Kartu>
      )}

      {!lewat && !dampingi && (
        <Kartu>
          <h2 className={JUDUL}>Yang bisa dibantu dari rumah</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-[26px] text-slate-800">
            <li>Ingatkan latihannya pada jam yang sama setiap hari.</li>
            <li>Minta {namaPendek} menceritakan satu soal yang tadi belum tepat.</li>
            <li>Cukup satu sesi sehari. Hari istirahat memang bagian dari rencananya.</li>
          </ul>
        </Kartu>
      )}

      {dampingi && tawaran}

      <a href={`https://wa.me/?text=${encodeURIComponent(pesan)}`} target="_blank" rel="noopener noreferrer" className="tebing flex min-h-12 w-full items-center justify-center rounded-xl bg-[#008236] px-5 py-3 text-center text-base font-extrabold text-white" style={{ ['--tebing' as string]: '#14532d' }}>
        Bagikan Ringkasan Lewat WhatsApp
      </a>
      <a href={tautanWaAdmin(`Halo Bimbel Tera, saya orang tua ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang latihan ${NAMA_PRODUK}.`)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center text-base font-bold text-tera-tua underline underline-offset-4">
        Tanya Admin
      </a>
    </div>
  )
}
