import Link from 'next/link'
import { redirect } from 'next/navigation'
import { umumContext } from '@/lib/umum'
import { muatKeadaan, muatPosisi, tryOut1Berjalan, tryOutLain, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import { bisaRacik, CATATAN_BAYAR_DULU, gratisMuat, HARGA_PAKET, LAMA_TRIAL_HARI, tambahHari, tanggalPanjang, tanpaMasaGratis } from '@/lib/persiapan-tka/trial'
import { bannerTampil } from '@/lib/persiapan-tka/banner'
import { pilihFakta } from '@/lib/persiapan-tka/fakta'
import { selisihHari, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { tanggalWibIso } from '@/lib/persiapan-tka/dasar'
import { HARI_MULAI_PENDEK } from '@/lib/persiapan-tka/keadaan'
import { daftarHasil, namaDiKalimat } from '@/lib/persiapan-tka/hasil-tryout'
import { BarisGratisMenunggu, BarisTautan, KartuBesok, KartuPekanPertama, KartuSetelahItu, KartuTryOut, KepalaAwal } from '@/components/persiapan/BerandaAwal'
import { ajakanRacik, KartuHasil, topikRacik } from '@/components/persiapan/HasilTryOut'
import RacikLatihan from '@/components/persiapan/RacikLatihan'
import SesiHarian from '@/components/persiapan/SesiHarian'
import { tautanWaAdmin } from '@/lib/kontak'
import {
  Kartu,
  KartuFakta,
  KartuTugas,
  KepalaPersiapan,
  Sapaan,
} from '@/components/persiapan/BerandaPersiapan'
import BerandaHari from '@/components/persiapan/BerandaHari'
import KartuTiket from '@/components/persiapan/KartuTiket'
import KartuBersama from '@/components/persiapan/KartuBersama'
import KartuProgres from '@/components/persiapan/KartuProgres'
import { KARTU_TKA, KARTU_TKA_TEKAN, TOMBOL_KEDUA } from '@/components/persiapan/gaya'
import PanahKartu from '@/components/persiapan/PanahKartu'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { namaTes } from '@/lib/persiapan-tka/judul-tes'
import { H_TES_TERAKHIR, hariSaran } from '@/lib/persiapan-tka/tes'

export const metadata = { title: NAMA_PRODUK }
export const dynamic = 'force-dynamic'

type KeadaanSapa = 'latihan' | 'lanjut' | 'selesai' | 'istirahat' | 'tenang' | 'tes' | 'habis' | 'tamat' | 'pendek' | 'ulang' | 'ujian' | 'mepet' | 'dekat' | 'tes1' | 'tes2' | 'hasil' | 'habisBaru' | 'ujianLanjut' | 'menunggu' | 'menungguLama'
interface Sapa {
  judul: string
  sub: string
}

/** Nama try out terakhir yang sudah dikerjakan: 1 sebelum Try Out 2 dibuka. */
const tryOutDikerjakan = (r: RingkasanRencana) => namaTes(Math.max(0, ...r.cekAkhir.filter((c) => c.selesai).map((c) => c.nomor)))

/**
 * Sapaan menurut keadaan hari ini. Nada tenang dan tidak menyalahkan, tetapi TIDAK memuji atau menjanjikan sesuatu yang
 * tidak ditunjukkan data: tanpa "kamu di jalur yang tepat" atau "ini cukup untuk siap TKA".
 */
function sapaan(r: RingkasanRencana, keadaan: KeadaanSapa): Sapa {
  switch (keadaan) {
    case 'ujianLanjut':
      return { judul: `Hari ke-${1 - (r.hariLagi ?? 0)} TKA`, sub: 'Tidak ada latihan. Kalau bagianmu sudah selesai, saatnya istirahat.' }
    case 'menunggu':
      return { judul: 'Rencanamu sudah menunggu', sub: 'Belum sempat mulai? Tidak apa-apa. Cukup 15 menit hari ini.' }
    case 'menungguLama':
      return { judul: 'Mulai dari yang pendek, yuk', sub: 'Rencanamu masih tersimpan. Sesi pertamanya kami buat lebih singkat.' }
    case 'tamat':
      return { judul: 'Selamat, kamu sudah melewati TKA!', sub: 'Apa pun hasilnya nanti, kebiasaan belajar yang kamu bangun akan terus berguna.' }
    case 'ujian':
      return { judul: 'Hari ini TKA', sub: 'Tidak ada latihan. Tarik napas, lalu kerjakan yang kamu bisa dulu.' }
    case 'ulang':
      return { judul: 'Yuk, mulai lagi pelan-pelan', sub: 'Kita awali dengan mengulang soal yang pernah kamu kerjakan, tanpa soal baru.' }
    case 'pendek':
      return { judul: 'Senang kamu kembali!', sub: 'Jeda beberapa hari itu wajar. Hari ini sesinya pendek saja.' }
    case 'mepet':
      return { judul: 'Kita fokus ke yang penting', sub: 'Waktunya tinggal sedikit, jadi latihannya dipilih yang paling kamu perlukan.' }
    case 'tenang':
      return { judul: 'Waktunya tenang', sub: 'Tidak ada soal baru hari ini. Tidur cukup dan simpan tenagamu.' }
    case 'istirahat':
      return { judul: 'Hari ini istirahat', sub: 'Tidak ada soal. Istirahat juga bagian dari belajar. Sampai ketemu besok!' }
    case 'selesai':
      return { judul: 'Latihan hari ini selesai!', sub: 'Tidak perlu ditambah. Sampai ketemu besok.' }
    case 'habisBaru':
      return { judul: 'Soal barumu sudah habis', sub: 'Hari ini kita ulang soal lama, mulai dari yang dulu belum tepat.' }
    case 'habis':
      return { judul: 'Semua soal sudah kamu kerjakan', sub: 'Hebat! Admin sedang menyiapkan soal baru.' }
    case 'dekat':
      return { judul: 'TKA sudah dekat', sub: 'Latihan tetap seperti biasa: satu sesi sehari, tanpa perlu begadang.' }
    case 'tes1':
      return { judul: 'Saatnya melihat kemajuanmu', sub: `Hari ini cukup ${namaTes(1)}, tanpa latihan lain.` }
    case 'tes2':
      return { judul: 'Try out terakhir sebelum TKA', sub: `Hari ini cukup ${namaTes(2)}, tanpa latihan lain.` }
    case 'hasil':
      return { judul: `${tryOutDikerjakan(r)} selesai!`, sub: 'Hari ini cukup sampai di sini. Sampai ketemu besok.' }
    case 'tes':
      return { judul: 'Try out berikutnya menunggumu', sub: 'Kerjakan saat kamu siap. Setelah itu latihan harian terbuka lagi.' }
    case 'lanjut':
      return { judul: 'Lanjutkan yang tadi', sub: 'Jawabanmu sebelumnya sudah tersimpan.' }
  }
  if (r.hariKe <= 1) return { judul: 'Ini hari pertamamu', sub: 'Tidak perlu buru-buru. Kita mulai dari soal yang ringan.' }
  if ((r.hariTerlewat ?? 0) >= 2) return { judul: 'Selamat datang kembali!', sub: 'Kita lanjut dari tempat terakhirmu.' }
  if (r.salahBeruntun >= 3) return { judul: 'Pelan-pelan saja hari ini', sub: 'Salah pada soal baru itu wajar. Kalau belum tepat, baca pembahasan dan ringkasannya.' }
  return { judul: 'Siap latihan hari ini?', sub: 'Soalnya dipilih dari topik yang perlu kamu latih.' }
}

/** Nilai try out yang dikerjakan HARI INI. Besoknya nilainya hanya ada di Detail Progres. */
async function NilaiHariIni({ r, kode }: { r: RingkasanRencana; kode: string }) {
  const hari = r.pekan.find((h) => h.ini)
  if (!hari?.tryOut) return null
  const t = (await muatPosisi(kode))?.tryOut.findLast((x) => x.tanggal === hari.tanggal)
  if (!t) return null
  return (
    <Link href={`/umum/persiapan/hasil?n=${t.n}&lihat=1`} className={`flex min-h-12 items-center justify-between gap-3 px-5 py-3 text-base text-slate-900 ${KARTU_TKA_TEKAN}`}>
      <span className="font-bold">Nilai {namaDiKalimat(t.nama)}</span>
      <span className="flex shrink-0 items-center gap-2.5 font-extrabold tabular-nums">{t.nilai}<PanahKartu /></span>
    </Link>
  )
}

/** Try Out 2 atau 3 yang sudah dibuka dan belum dikerjakan. */
const tryOutTerbuka = (r: RingkasanRencana) => r.cekAkhir.find((x) => !x.selesai)?.nomor ?? null

/** Latihan sudah terbuka lagi: try out-nya ditawarkan, tidak menahan. Bukan di hari yang sama dengan try out lain, kecuali tinggal hari itu. */
function TryOutTertunda({ r }: { r: RingkasanRencana }) {
  const nomor = tryOutTerbuka(r)
  const terakhir = r.hariLagi === H_TES_TERAKHIR
  if (!nomor || (!terakhir && r.pekan.some((h) => h.ini && h.tryOut))) return null
  // Mulai dekat TKA: try out-nya terbuka lebih dulu daripada hari yang disarankan.
  const saran = r.tanggalTka ? hariSaran(nomor, selisihHari(r.mulai, r.tanggalTka)) : null
  const nanti = saran !== null && r.hariLagi !== null && r.hariLagi > saran ? tambahHari(r.tanggalTka as string, -saran) : null
  return (
    <Kartu className="space-y-3">
      <p className="text-base font-extrabold leading-snug text-slate-900">{namaTes(nomor)} {nanti ? 'sudah terbuka' : 'belum kamu kerjakan'}</p>
      <p className="text-sm leading-[22px] text-slate-700">30 soal, paling lama 75 menit. {terakhir ? 'Hari ini kesempatan terakhir. Kalau lelah, tidak apa-apa dilewati.' : nanti ? `Paling pas dikerjakan ${tanggalPanjang(nanti)}. Sampai hari itu, kerjakan latihan harianmu dulu.` : 'Pilih hari yang lowong. Latihan harianmu tetap terbuka.'}</p>
      <a href={`/umum/persiapan/mulai-tryout?n=${nomor + 1}`} className={TOMBOL_KEDUA}>Kerjakan {namaTes(nomor)}</a>
    </Kartu>
  )
}

const TautanProgres = () => <Link href="/umum/persiapan/perjalanan" className={TOMBOL_KEDUA}>Lihat Detail Progres</Link>

/** Aturannya di `banner.ts`. `selesai`: latihan hari ini baru diselesaikan. */
const ditawari = (r: RingkasanRencana, selesai: boolean) => HARGA_PAKET !== null && bannerTampil(r, tanggalWibIso(new Date().getTime()), selesai)

/** Try Out 2 dan 3 yang belum dikerjakan, untuk tiket. */
const tryOutSisa = (r: RingkasanRencana) => [1, 2].filter((n) => !r.cekAkhir.some((c) => c.nomor === n && c.selesai)).map(namaTes).join(' dan ') || null

const Banner = ({ r, selesai = false }: { r: RingkasanRencana; selesai?: boolean }) => ditawari(r, selesai) && <KartuTiket judul={`Suka latihan di ${NAMA_PRODUK}?`} isi={[`Masa gratismu sampai ${tanggalPanjang(r.trialSampai as string)}.`, 'Yuk, lanjut belajar tanpa hambatan!']} tryOut={tryOutSisa(r)} />

const UntukOrangTua = ({ isi = 'Lihat kemajuan latihanmu' }: { isi?: string }) => <BarisTautan href="/umum/persiapan/orang-tua" judul="Untuk orang tua" isi={isi} />

/** Sebelum latihan pertama belum ada yang bisa ditunjukkan: tombolnya saja. `orangTua` false: barisnya sudah ada di bawah tiket, di layar terkunci yang sering ditunjukkan anak ke orang tuanya. */
const Progres = ({ r, orangTua = true }: { r: RingkasanRencana; orangTua?: boolean }) =>
  r.soalDikerjakan === 0 ? <TautanProgres /> : (
    <>
      <KartuProgres topik={r.topik} urutan={r.urutanTopik} />
      {orangTua && <UntukOrangTua />}
    </>
  )

const LEMBAR_SAKTI: { judul: string; isi: string[] }[] = [
  { judul: 'Bangun datar', isi: ['Keliling persegi = 4 × sisi', 'Keliling persegi panjang = 2 × (panjang + lebar)', 'Luas persegi panjang = panjang × lebar', 'Luas segitiga = ½ × alas × tinggi', 'Jumlah sudut segitiga = 180°'] },
  { judul: 'Bangun ruang', isi: ['Volume kubus = sisi × sisi × sisi', 'Volume balok = panjang × lebar × tinggi', 'Luas permukaan kubus = 6 × sisi × sisi'] },
  { judul: 'Pecahan dan persen', isi: ['Pecahan senilai: kali atau bagi pembilang dan penyebut dengan bilangan yang sama', 'Membandingkan pecahan: samakan penyebutnya dulu', '½ = 50%, ¼ = 25%, ¾ = 75%, ⅕ = 20%'] },
  { judul: 'Bilangan', isi: ['KPK = kelipatan persekutuan terkecil, FPB = faktor persekutuan terbesar', 'Bilangan prima punya tepat dua faktor: 2, 3, 5, 7, 11, ...', 'Urutan hitung: kurung, lalu kali atau bagi, lalu tambah atau kurang'] },
  { judul: 'Satuan dan data', isi: ['1 km = 1.000 m, 1 m = 100 cm, 1 kg = 1.000 g, 1 jam = 60 menit', 'Sudut siku-siku 90°, lancip kurang dari 90°, tumpul lebih dari 90°', 'Rata-rata = jumlah semua data ÷ banyak data'] },
]

function LembarSakti() {
  return (
    <details className={`group ${KARTU_TKA} px-5 py-4`}>
      <summary className="cursor-pointer list-none space-y-1">
        <p className="text-sm font-bold text-slate-600">Lembar sakti</p>
        <p className="text-base font-extrabold leading-snug text-slate-900">Rumus ringkas untuk dibaca pelan-pelan</p>
        <p className="text-sm leading-relaxed text-slate-700">Bangun datar, bangun ruang, pecahan dan persen, bilangan, satuan, dan data. Tanpa soal dan tanpa nilai.</p>
        <span className="inline-block text-sm font-bold text-tera-tua group-open:hidden">Buka Lembar sakti</span>
      </summary>
      <div className="mt-3 space-y-3 border-t border-slate-200 pt-3">
        {LEMBAR_SAKTI.map((b) => (
          <div key={b.judul}>
            <p className="text-sm font-bold text-slate-800">{b.judul}</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-700">
              {b.isi.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  )
}

function BarisTrial({ r, selesai = false }: { r: RingkasanRencana; selesai?: boolean }) {
  if (r.belumMulai && !r.siswaBimbel) return <BarisGratisMenunggu />
  // Tanggalnya sudah ada di banner.
  if (!r.trialSampai || ditawari(r, selesai)) return null
  return <p className="text-center text-sm font-semibold text-slate-600">Coba gratis sampai {tanggalPanjang(r.trialSampai)}</p>
}

function TautanAdmin({ pesan, children }: { pesan: string; children: React.ReactNode }) {
  return (
    <a href={tautanWaAdmin(pesan)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base font-extrabold text-green-700 underline underline-offset-4">
      {children}
    </a>
  )
}

/**
 * Beranda anak yang belum punya rencana latihan. Belum Try Out 1: kerjakan itu dulu. Sudah punya hasilnya: racik
 * latihannya (yang baru selesai hari ini mendapat layar penuh di `/hasil`). TKA terlalu dekat: hasilnya saja.
 */
async function BerandaTanpaRencana({ kode, nama, namaPendek, siswaBimbel }: { kode: string; nama: string; namaPendek: string; siswaBimbel: boolean }) {
  const hariIni = tanggalWibIso(new Date().getTime())
  const sisa = selisihHari(hariIni, TANGGAL_TKA_SD_2027)
  const bisa = bisaRacik(sisa)
  const gratis = siswaBimbel || gratisMuat(sisa)
  const posisi = await muatPosisi(kode)
  const t = posisi?.tryOut.find((x) => x.n === 1)
  if (!posisi || !t) {
    const [lama, berjalan] = await Promise.all([tryOutLain(kode), tryOut1Berjalan(kode)])
    return (
      <div className="space-y-4">
        <KepalaAwal hariLagi={sisa} judul={berjalan ? 'Try out-mu belum selesai' : lama ? `Halo lagi, ${namaPendek}` : `Halo, ${namaPendek}`} sub={berjalan ? 'Jawabanmu yang tadi sudah tersimpan.' : lama?.simulasi ? `Kamu sudah ikut ${lama.simulasi.label}. Sekarang kerjakan Try Out 1 untuk nilai awalmu.` : lama ? 'Try out-mu yang dulu belum Matematika, jadi kita mulai dari sini.' : bisa ? 'Latihan harianmu dimulai dari Try Out 1.' : 'Kerjakan Try Out 1, lalu lihat hasil dan pembahasannya.'} />
        <KartuTryOut berjalan={berjalan} />
        <KartuBersama kode={kode} hanyaTerbuka />
        {lama?.simulasi && <BarisTautan href="/umum/persiapan/laporan?n=simulasi&lihat=1" judul={`Hasil ${lama.simulasi.label}`} isi={lama.simulasi.nilai === null ? 'Lihat nilai dan pembahasannya' : `Nilaimu ${lama.simulasi.nilai} dari 100`} />}
        <KartuSetelahItu latihan={!bisa ? null : siswaBimbel ? 'Sekitar 15 menit sehari' : gratis ? `Sekitar 15 menit sehari, gratis ${LAMA_TRIAL_HARI} hari` : 'Dibuka oleh orang tuamu'} />
      </div>
    )
  }
  if (bisa && t.tanggal === hariIni) redirect('/umum/persiapan/hasil?n=1')
  const h = daftarHasil(t.soal, posisi.aktif)
  const daftarNama = new Map(posisi.topik.map((x) => [x.topikId, x.nama]))
  const namaTopik = (id: string) => daftarNama.get(id) ?? id
  return (
    <div className={`space-y-4 ${bisa ? 'pb-36' : ''}`}>
      <KepalaAwal hariLagi={sisa} judul={`Halo lagi, ${namaPendek}`} sub={bisa ? 'Hasil Try Out 1-mu masih tersimpan, jadi tidak perlu mengulang.' : 'Ini hasil Try Out 1-mu. Pembahasannya bisa kamu baca kapan saja.'} />
      <KartuHasil t={t} semua={[t]} h={h} nama={namaTopik} href="/umum/persiapan/laporan?n=1&lihat=1" />
      <KartuBersama kode={kode} />
      {bisa ? (
        <div className="fixed inset-x-0 bottom-[calc(4rem+2px+env(safe-area-inset-bottom))] z-30 border-t-2 border-slate-200 bg-white has-[[role=status]]:z-50">
          <div className="mx-auto max-w-xl px-4 pb-4 pt-3.5 text-center">
            <p className="mb-3 text-lg font-extrabold leading-snug text-slate-900">{ajakanRacik(h)}</p>
            <RacikLatihan topik={topikRacik(h, namaTopik)} catatan={gratis ? null : CATATAN_BAYAR_DULU} />
          </div>
        </div>
      ) : (
        <Kartu className="space-y-1">
          <p className="text-base font-extrabold text-slate-900">{sisa > 0 ? `TKA tinggal ${sisa} hari, jadi latihan harian sudah ditutup` : 'TKA tahun ini sudah berlangsung'}</p>
          <TautanAdmin pesan={`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang ${NAMA_PRODUK} Matematika SD.`}>Tanya Admin Lewat WhatsApp</TautanAdmin>
        </Kartu>
      )}
    </div>
  )
}

export default async function PersiapanTka({ searchParams }: { searchParams: Promise<{ mulai?: string }> }) {
  const { kode, nama, namaPendek, studentId } = await umumContext()
  const { mulai } = await searchParams
  const k = await muatKeadaan(kode)
  // Alamat soal yang dibuka lagi sesudah sesinya selesai: kembali ke halaman biasa (bilah bawah disembunyikan di alamat soal).
  if (mulai === '1' && k.jenis !== 'sesi') redirect('/umum/persiapan')

  if (k.jenis === 'tanpa_rencana' || k.jenis === 'belum_ada_hasil') return <BerandaTanpaRencana kode={kode} nama={nama} namaPendek={namaPendek} siswaBimbel={!!studentId} />
  if (k.jenis === 'hasil_ditahan') {
    return (
      <div className="space-y-4">
        <KepalaAwal hariLagi={selisihHari(tanggalWibIso(new Date().getTime()), TANGGAL_TKA_SD_2027)} judul={`Terima kasih, ${namaPendek}`} sub="Jawaban Try Out 1-mu sudah kami terima." />
        <Kartu className="space-y-1">
          <p className="text-base font-extrabold text-slate-900">Hasilnya sedang disiapkan</p>
          <p className="text-base leading-relaxed text-slate-700">Begitu hasilnya dibuka, latihanmu bisa diracik dari halaman ini.</p>
        </Kartu>
        <KartuBersama kode={kode} />
      </div>
    )
  }
  if (k.jenis === 'menunggu_besok') {
    const r = k.ringkasan
    const nilai = (await muatPosisi(kode))?.nilaiAwal ?? null
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={r} judul={`Istirahat dulu, ${namaPendek}`} sub="Hebat, 30 soal Try Out 1 sudah kamu selesaikan hari ini." />
        <KartuBesok butir={k.butir} />
        <KartuBersama kode={kode} />
        <div className="space-y-3">
          <BarisTautan href="/umum/persiapan/hasil?n=1&lihat=1" judul="Nilai Try Out 1" isi={nilai === null ? 'Lihat nilai dan pembahasannya' : `Nilaimu ${nilai} dari 100`} />
          <BarisTautan href="/umum/persiapan/perjalanan" judul="Detail Progres" isi="Langkah latihanmu sampai TKA" />
        </div>
        <KartuPekanPertama mulai={r.mulai} />
        <BarisTrial r={r} />
      </div>
    )
  }
  if (k.jenis === 'trial_habis') {
    const r = k.ringkasan
    if (r.buktiDikirim) {
      return (
        <BerandaHari r={r}>
          <Sapaan judul={`Sebentar lagi lanjut, ${namaPendek}`} sub="Admin sedang memeriksa pembayaran dari orang tuamu." />
          <Kartu className="space-y-1.5">
            <p className="text-base font-extrabold text-slate-900">Latihanmu segera terbuka lagi</p>
            <p className="text-base leading-relaxed text-slate-700">Catatanmu tersimpan. Nanti kamu lanjut dari tempat terakhir.</p>
          </Kartu>
          <KartuBersama kode={kode} />
          <Progres r={r} />
        </BerandaHari>
      )
    }
    if (tanpaMasaGratis(r.mulai, r.trialSampai)) {
      const nilai = (await muatPosisi(kode))?.nilaiAwal ?? null
      return (
        <BerandaHari r={r}>
          <Sapaan judul="Rencanamu sudah siap" sub="Disusun dari hasil Try Out 1-mu." />
          <KartuTiket judul="Buka latihanmu" isi={['TKA sudah dekat, yuk mulai latihan Matematika!']} tryOut={tryOutSisa(r)} utama />
          <UntukOrangTua isi="Lihat rencana latihanmu" />
          <KartuBersama kode={kode} />
          <BarisTautan href="/umum/persiapan/hasil?n=1&lihat=1" judul="Hasil Try Out 1" isi={nilai === null ? 'Lihat nilai dan pembahasannya' : `Nilaimu ${nilai} dari 100`} />
        </BerandaHari>
      )
    }
    return (
      <BerandaHari r={r}>
        <Sapaan judul="Masa coba gratismu sudah selesai" sub={r.hariLatihan > 0 ? `Kamu sudah berlatih ${r.hariLatihan} hari dan mengerjakan ${r.soalDikerjakan} soal.` : 'Kamu belum sempat berlatih. Tidak apa-apa.'} />
        <KartuTiket judul="Mau lanjut sampai TKA?" isi={['Catatan latihan Matematikamu tersimpan, jadi kamu lanjut dari tempat terakhir.']} tryOut={tryOutSisa(r)} utama />
        {r.soalDikerjakan > 0 && <UntukOrangTua />}
        <KartuBersama kode={kode} />
        <Progres r={r} orangTua={false} />
      </BerandaHari>
    )
  }
  if (k.jenis === 'jeda') {
    return (
      <div className="space-y-4">
        <Kartu className="space-y-2">
          <p className="text-sm font-bold text-slate-600">Latihanmu sedang dijeda</p>
          <p className="text-xl font-extrabold leading-tight">Latihan harian berhenti sementara</p>
          <p className="text-sm leading-relaxed text-slate-700">Kemajuanmu tetap tersimpan. Kalau sudah siap lanjut, kabari admin supaya dibukakan lagi.</p>
          <TautanAdmin pesan={`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Paket ${NAMA_PRODUK} saya sedang dijeda, saya ingin melanjutkan.`}>Kabari Admin Lewat WhatsApp</TautanAdmin>
        </Kartu>
        <KartuBersama kode={kode} />
        <TautanProgres />
      </div>
    )
  }
  if (k.jenis === 'tes_menunggu') {
    const r = k.ringkasan
    const nomor = tryOutTerbuka(r) ?? 1
    const tunda = (r.hariTerlewat ?? 0) >= 2
    const isi = r.hariLagi === H_TES_TERAKHIR
      ? 'Hari ini kesempatan terakhir. Kalau lelah, tidak apa-apa dilewati.'
      : tunda
      ? 'Pilih hari yang lowong. Waktunya tetap berjalan walaupun halamannya ditutup.'
      : nomor === 1
        ? 'Kerjakan dengan santai. Hasilnya dipakai untuk menyusun latihanmu berikutnya.'
        : `Hasilnya dibandingkan dengan Try Out 1${r.cekAkhir.some((c) => c.nomor === 1 && c.selesai) ? ' dan Try Out 2' : ''}.`
    return (
      <BerandaHari r={r}>
        <Sapaan {...sapaan(r, tunda ? 'tes' : nomor === 2 ? 'tes2' : 'tes1')} />
        <KartuTryOut n={nomor + 1} nama={namaTes(nomor)} isi={isi} />
        <KartuBersama kode={kode} hanyaTerbuka />
        <Progres r={r} />
      </BerandaHari>
    )
  }
  if (k.jenis === 'habis') {
    return (
      <BerandaHari r={k.ringkasan}>
        <Sapaan {...sapaan(k.ringkasan, 'habis')} />
        <Kartu className="space-y-1.5">
          <p className="text-base font-extrabold text-slate-900">Hari ini tidak ada latihan</p>
          <p className="text-base leading-relaxed text-slate-700">Begitu soal barunya siap, latihanmu muncul lagi di sini.</p>
        </Kartu>
        <NilaiHariIni r={k.ringkasan} kode={kode} />
        <TryOutTertunda r={k.ringkasan} />
        <KartuBersama kode={kode} />
        <Banner r={k.ringkasan} />
        <Progres r={k.ringkasan} />
      </BerandaHari>
    )
  }
  if (k.jenis === 'tamat') {
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={k.ringkasan} tamat {...sapaan(k.ringkasan, 'tamat')} />
        <Kartu className="space-y-2">
          <p className="text-sm font-bold text-slate-600">Ringkasan perjalananmu</p>
          <div className="flex justify-between text-sm"><span>Hari latihan</span><span className="font-extrabold">{k.ringkasan.hariLatihan} hari</span></div>
          <div className="flex justify-between text-sm"><span>Soal dikerjakan</span><span className="font-extrabold">{k.ringkasan.soalDikerjakan} soal</span></div>
        </Kartu>
        <KartuBersama kode={kode} />
        <LembarSakti />
        <TautanProgres />
      </div>
    )
  }
  if (k.jenis === 'selesai_hari_ini') {
    const hariLagi = k.ringkasan.hariLagi
    const ujian = !!k.tenang && hariLagi !== null && hariLagi <= 0
    const keadaan = ujian ? (hariLagi === 0 ? 'ujian' : 'ujianLanjut') : k.tenang ? 'tenang' : k.hasilTes ? 'hasil' : k.istirahat ? 'istirahat' : 'selesai'
    return (
      <BerandaHari r={k.ringkasan}>
        <Sapaan {...sapaan(k.ringkasan, keadaan)} />
        <NilaiHariIni r={k.ringkasan} kode={kode} />
        {!k.istirahat && (
          <Kartu className="space-y-1.5">
            <p className="text-sm font-bold text-slate-600">Hasil latihan hari ini</p>
            <p className="text-lg font-extrabold">{k.benar === 0 ? `${k.total} soal sudah kamu kerjakan` : `${k.benar} dari ${k.total} soal benar`}</p>
            <p className="text-sm leading-relaxed text-slate-700">Besok kita lanjut dengan soal berikutnya.</p>
          </Kartu>
        )}
        {(!k.tenang || hariLagi === H_TES_TERAKHIR) && <TryOutTertunda r={k.ringkasan} />}
        {!k.tenang && <KartuBersama kode={kode} />}
        {k.tenang && k.ringkasan.hariLagi !== null && k.ringkasan.hariLagi >= 1 && <LembarSakti />}
        {ujian && (
          <Kartu className="space-y-2">
            <p className="text-sm font-bold text-slate-600">{hariLagi === 0 ? 'Sebelum berangkat' : 'Kalau hari ini giliranmu'}</p>
            <ul className="space-y-1 text-sm text-slate-800">
              <li>✓ Alat tulis dan kartu peserta</li>
              <li>✓ Sarapan dan air minum</li>
              <li>✓ Datang lebih awal</li>
            </ul>
          </Kartu>
        )}
        {!k.tenang && <Banner r={k.ringkasan} selesai={!k.istirahat} />}
        <KartuFakta fakta={pilihFakta({ hariKe: k.ringkasan.hariKe, hariLagi: k.ringkasan.hariLagi, tenang: !!k.tenang, ujian, istirahat: k.istirahat, sesiPendek: false, salahBeruntun: k.ringkasan.salahBeruntun, intiTopik: null })} />
        {k.tenang ? <TautanProgres /> : <Progres r={k.ringkasan} />}
        {!k.tenang && <BarisTrial r={k.ringkasan} selesai={!k.istirahat} />}
      </BerandaHari>
    )
  }
  // Sesi berjalan. Layar soal hanya muncul setelah anak menekan "Mulai latihan" (?mulai=1).
  if (mulai === '1') {
    return (
      <div className="space-y-4">
        <SesiHarian sesiId={k.sesiId} butir={k.butir} sudahDijawab={k.sudahDijawab} total={k.total} sisaAlasan={k.sisaAlasan} contoh={k.contoh} tanda={k.tanda} />
      </div>
    )
  }
  const lanjut = k.sudahDijawab > 0
  const hl = k.ringkasan.hariLagi
  const mepet = hl !== null && hl <= 14 && (k.mode === 'pendek' || k.mode === 'ulang')
  const dekat = hl !== null && hl <= 21 && hl > 0
  const telat = k.ringkasan.belumMulai ? selisihHari(k.ringkasan.mulai, tanggalWibIso(new Date().getTime())) : 0
  const keadaanSapa = lanjut ? 'lanjut' : telat >= HARI_MULAI_PENDEK ? 'menungguLama' : telat > 0 ? 'menunggu' : k.mode === 'habis' ? 'habisBaru' : mepet ? 'mepet' : k.mode === 'ulang' ? 'ulang' : k.mode === 'pendek' ? 'pendek' : dekat && (k.ringkasan.hariTerlewat ?? 0) < 2 ? 'dekat' : 'latihan'
  return (
    <BerandaHari r={k.ringkasan}>
      <KartuTugas {...sapaan(k.ringkasan, keadaanSapa)} butir={k.butir} sudah={k.sudahDijawab} pertama={k.ringkasan.hariKe <= 1} tombol={lanjut ? 'Lanjutkan Latihan' : k.ringkasan.hariKe <= 1 ? 'Mulai Latihan Pertama' : 'Mulai Latihan'} href="/umum/persiapan?mulai=1" />
      <NilaiHariIni r={k.ringkasan} kode={kode} />
      <TryOutTertunda r={k.ringkasan} />
      <KartuBersama kode={kode} />
      <Banner r={k.ringkasan} />
      {(k.mode === 'ulang' || keadaanSapa === 'menungguLama') && (
        <Kartu className="space-y-1">
          <p className="text-base font-extrabold text-slate-900">Ada kendala?</p>
          <p className="text-base leading-relaxed text-slate-700">Kalau kode masuk atau soalnya terasa sulit, tanya admin lewat WhatsApp. Kami siap membantu.</p>
          <TautanAdmin pesan={`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang latihan ${NAMA_PRODUK}.`}>Tanya Admin Lewat WhatsApp</TautanAdmin>
        </Kartu>
      )}
      <Progres r={k.ringkasan} />
      <BarisTrial r={k.ringkasan} />
    </BerandaHari>
  )
}
