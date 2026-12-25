import Link from 'next/link'
import { redirect } from 'next/navigation'
import { umumContext } from '@/lib/umum'
import { muatKeadaan, muatPosisi, pernahTryOutLain, tryOut1Berjalan, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import { bisaRacik, LAMA_TRIAL_HARI, tanggalPanjang } from '@/lib/persiapan-tka/trial'
import { pilihFakta } from '@/lib/persiapan-tka/fakta'
import { selisihHari, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { tanggalWibIso } from '@/lib/persiapan-tka/dasar'
import { HARI_MULAI_PENDEK } from '@/lib/persiapan-tka/keadaan'
import { ringkasHasilAwal } from '@/lib/persiapan-tka/hasil-awal'
import { BarisGratisMenunggu, BarisTautan, KartuBesok, KartuPekanPertama, KartuSetelahItu, KartuTryOut1, KepalaAwal } from '@/components/persiapan/BerandaAwal'
import { ajakanRacik, KartuHasilAwal } from '@/components/persiapan/HasilAwal'
import RacikLatihan from '@/components/persiapan/RacikLatihan'
import SesiHarian from '@/components/persiapan/SesiHarian'
import { tautanWaAdmin } from '@/lib/kontak'
import {
  Kartu,
  KartuFakta,
  KartuPekan,
  KartuTugas,
  KepalaPersiapan,
  TombolUtama,
} from '@/components/persiapan/BerandaPersiapan'
import { KartuKabar, KartuKemajuan, TautanPerjalanan } from '@/components/persiapan/Kemajuan'
import type { NamaIkon3D } from '@/components/ui/Ikon3D'
import { KARTU, KARTU_TEKAN } from '@/components/ui/desain'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { namaTes } from '@/lib/persiapan-tka/judul-tes'

export const metadata = { title: NAMA_PRODUK }
export const dynamic = 'force-dynamic'

type KeadaanSapa = 'latihan' | 'lanjut' | 'selesai' | 'istirahat' | 'tenang' | 'tes' | 'habis' | 'tamat' | 'pendek' | 'ulang' | 'ujian' | 'mepet' | 'dekat' | 'tes1' | 'tes2' | 'hasil' | 'habisBaru' | 'ujianLanjut' | 'menunggu' | 'menungguLama'
interface Sapa {
  judul: string
  sub: string
  ikon: NamaIkon3D
}

/**
 * Sapaan menurut keadaan hari ini. Nada tenang dan tidak menyalahkan, tetapi TIDAK memuji atau menjanjikan sesuatu yang
 * tidak ditunjukkan data: tanpa "kamu di jalur yang tepat" atau "ini cukup untuk siap TKA".
 */
function sapaan(r: RingkasanRencana, keadaan: KeadaanSapa): Sapa {
  switch (keadaan) {
    case 'ujianLanjut':
      return { ikon: 'rocket-biru', judul: `Hari ke-${1 - (r.hariLagi ?? 0)} TKA`, sub: 'Tidak ada latihan. Kalau bagianmu sudah selesai, saatnya istirahat.' }
    case 'menunggu':
      return { ikon: 'memo-bk', judul: 'Rencanamu sudah menunggu', sub: 'Belum sempat mulai? Tidak apa-apa. Cukup 15 menit hari ini.' }
    case 'menungguLama':
      return { ikon: 'seedling', judul: 'Mulai dari yang pendek, yuk', sub: 'Rencanamu masih tersimpan. Sesi pertamanya kami buat lebih singkat.' }
    case 'tamat':
      return { ikon: 'graduation-cap', judul: 'Selamat, kamu sudah melewati TKA!', sub: 'Apa pun hasilnya nanti, kebiasaan belajar yang kamu bangun akan terus berguna.' }
    case 'ujian':
      return { ikon: 'rocket-biru', judul: 'Hari ini TKA', sub: 'Tidak ada latihan. Tarik napas, lalu kerjakan yang kamu bisa dulu.' }
    case 'ulang':
      return { ikon: 'seedling', judul: 'Yuk, mulai lagi pelan-pelan', sub: 'Kita awali dengan mengulang soal yang pernah kamu kerjakan, tanpa soal baru.' }
    case 'pendek':
      return { ikon: 'seedling', judul: 'Senang kamu kembali!', sub: 'Jeda beberapa hari itu wajar. Hari ini sesinya pendek saja.' }
    case 'mepet':
      return { ikon: 'rocket-biru', judul: 'Kita fokus ke yang penting', sub: 'Waktunya tinggal sedikit, jadi latihannya dipilih yang paling kamu perlukan.' }
    case 'tenang':
      return { ikon: 'seedling', judul: 'Waktunya tenang', sub: 'Tidak ada soal baru hari ini. Tidur cukup dan simpan tenagamu.' }
    case 'istirahat':
      return { ikon: 'seedling', judul: 'Hari ini istirahat', sub: 'Tidak ada soal. Istirahat juga bagian dari belajar. Sampai ketemu besok!' }
    case 'selesai':
      return { ikon: 'star', judul: 'Latihan hari ini selesai!', sub: 'Tidak perlu ditambah. Sampai ketemu besok.' }
    case 'habisBaru':
      return { ikon: 'star', judul: 'Soal barumu sudah habis', sub: 'Hari ini kita ulang soal lama, mulai dari yang dulu belum tepat.' }
    case 'habis':
      return { ikon: 'star', judul: 'Semua soal sudah kamu kerjakan', sub: 'Hebat! Admin sedang menyiapkan soal baru.' }
    case 'dekat':
      return { ikon: 'rocket-biru', judul: 'TKA sudah dekat', sub: 'Latihan tetap seperti biasa: satu sesi sehari, tanpa perlu begadang.' }
    case 'tes1':
      return { ikon: 'trophy-bk', judul: 'Saatnya melihat kemajuanmu', sub: `Hari ini cukup ${namaTes(1)}, tanpa latihan lain.` }
    case 'tes2':
      return { ikon: 'trophy-bk', judul: 'Tes terakhir sebelum TKA', sub: 'Supaya kita tahu bagian mana yang masih perlu dirapikan.' }
    case 'hasil':
      return { ikon: 'trophy-bk', judul: 'Tes selesai, terima kasih sudah berusaha', sub: 'Hasilnya dipakai untuk menyusun latihanmu berikutnya.' }
    case 'tes':
      return { ikon: 'trophy-bk', judul: 'Try out berikutnya menunggumu', sub: 'Kerjakan saat kamu siap. Setelah itu latihan harian terbuka lagi.' }
    case 'lanjut':
      return { ikon: 'memo-bk', judul: 'Lanjutkan yang tadi', sub: 'Jawabanmu sebelumnya sudah tersimpan.' }
  }
  if (r.hariKe <= 1) return { ikon: 'seedling', judul: 'Ini hari pertamamu', sub: 'Tidak perlu buru-buru. Kita mulai dari soal yang ringan.' }
  if ((r.hariTerlewat ?? 0) >= 2) return { ikon: 'seedling', judul: 'Selamat datang kembali!', sub: 'Kita lanjut dari tempat terakhirmu.' }
  if (r.salahBeruntun >= 3) return { ikon: 'seedling', judul: 'Pelan-pelan saja hari ini', sub: 'Salah pada soal baru itu wajar. Baca ringkasannya dulu sebelum menjawab.' }
  return { ikon: 'memo-bk', judul: 'Siap latihan hari ini?', sub: 'Soalnya dipilih dari topik yang paling perlu kamu kuatkan.' }
}

/** Hasil dan ajakan Try Out 2 dan 3 (bergaya desain: naik / stabil / turun). Persen per topik tidak dibandingkan: soalnya terlalu sedikit. */
async function KartuTes({ r, kode, ringkas = false }: { r: RingkasanRencana; kode: string; /** Hari-hari sesudah tes: cukup satu baris, supaya latihan hari itu tetap yang utama. */ ringkas?: boolean }) {
  const adaHasil = r.cekAkhir.some((c) => c.selesai)
  const posisi = adaHasil ? await muatPosisi(kode) : null
  return (
    <>
      {r.cekAkhir.map((c) => {
        if (!c.selesai) {
          // Latihan sudah terbuka lagi: tesnya ditawarkan, tidak menahan, dan bisa dimulai dari sini.
          if (ringkas) {
            return (
              <Kartu key={c.nomor} className="space-y-3">
                <p className="text-base font-extrabold leading-snug">{namaTes(c.nomor)} belum kamu kerjakan</p>
                <p className="text-sm leading-relaxed text-slate-700">30 soal, paling lama 75 menit. Pilih hari yang lowong. Latihan harianmu tetap terbuka.</p>
                <a href={`/umum/persiapan/mulai-tryout?n=${c.nomor + 1}`} className={`flex min-h-12 items-center justify-center px-5 text-base font-extrabold text-tera-tua ${KARTU_TEKAN}`}>
                  Kerjakan Sekarang
                </a>
              </Kartu>
            )
          }
          const tunda = (r.hariTerlewat ?? 0) >= 2
          return (
            <Kartu key={c.nomor} className="space-y-2">
              <p className="text-sm font-bold text-slate-600">{namaTes(c.nomor)}</p>
              {tunda ? (
                <>
                  <p className="text-base font-extrabold leading-snug">Satu langkah lagi sebelum latihan berikutnya</p>
                  <p className="text-sm leading-relaxed text-slate-700">Latihan harianmu terbuka lagi setelah soal ini selesai. Kerjakan kapan kamu siap, boleh sebagian dulu dan dilanjutkan nanti. Tidak ada lulus atau gagal, hanya untuk melihat posisimu.</p>
                </>
              ) : c.nomor === 1 ? (
                <>
                  <p className="text-base font-extrabold leading-snug">Yuk, kerjakan soal baru untuk melihat kemajuanmu</p>
                  <p className="text-sm leading-relaxed text-slate-700">Kamu akan mengerjakan 30 soal yang belum pernah kamu lihat. Tidak ada lulus atau gagal: kerjakan santai, hasilnya hanya untuk melihat posisimu dibanding Try Out 1 dan menyusun latihanmu berikutnya.</p>
                </>
              ) : (
                <>
                  <p className="text-base font-extrabold leading-snug">Cek terakhir sebelum TKA</p>
                  <p className="text-sm leading-relaxed text-slate-700">Soal-soal baru lagi. Hasilnya dibandingkan dengan Try Out 1 dan {namaTes(1)}. Hari ini tidak ada latihan lain.</p>
                </>
              )}
              <p className="text-xs font-semibold text-slate-500">{tunda ? 'Batas waktu 75 menit' : 'Batas waktu 75 menit, tanpa latihan lain hari ini'}</p>
            </Kartu>
          )
        }
        const awal = posisi?.nilaiAwal ?? c.persenTryout
        const kini = posisi?.nilaiTes.get(c.nomor) ?? c.persenCek
        // Rincian hanya untuk tes terakhir; hasil tes yang lebih lama, atau saat tes berikutnya sudah menunggu, cukup satu baris.
        if (ringkas || r.cekAkhir.some((x) => x.nomor > c.nomor)) {
          return (
            <Link key={c.nomor} href="/umum/persiapan/perjalanan" className={`flex min-h-12 items-center justify-between gap-3 px-5 py-3 text-base text-slate-900 ${KARTU_TEKAN}`}>
              <span className="font-semibold">{namaTes(c.nomor)}</span>
              <span className="shrink-0 font-extrabold tabular-nums">{kini}</span>
            </Link>
          )
        }
        const d = awal !== null && kini !== null ? kini - awal : null
        const arah = d === null ? 'stabil' : d >= 3 ? 'naik' : d <= -3 ? 'turun' : 'stabil'
        const topik = (posisi?.bidang ?? []).flatMap((x) => x.topik).filter((t) => t.awal !== null && t.sekarang !== null)
        const perlu = topik.filter((t) => (t.sekarang ?? 100) < 70).sort((p, q) => (p.sekarang ?? 0) - (q.sekarang ?? 0)).slice(0, 3)
        const judul = arah === 'naik' ? `Naik ${d} poin dari Try Out 1` : arah === 'stabil' ? `Kamu stabil di ${kini}` : `Kali ini ${kini} dari 100`
        const isi =
          arah === 'naik'
            ? 'Kamu mengerjakan soal-soal baru dan hasil kali ini lebih tinggi. Satu tes bisa naik turun beberapa poin, jadi teruskan latihannya.'
            : arah === 'stabil'
              ? 'Hasilnya hampir sama dengan Try Out 1. Itu wajar, karena semua soalnya baru.'
              : 'Kali ini lebih rendah dari Try Out 1. Semua soalnya baru, jadi angkanya bisa naik turun. Sekarang kita tahu bagian mana yang perlu dilatih lagi.'
        return (
          <Kartu key={c.nomor} className="space-y-3">
            <p className="text-sm font-bold text-slate-600">Hasil {namaTes(c.nomor)}</p>
            <p className="text-lg font-extrabold leading-snug">{judul}</p>
            <p className="text-sm leading-relaxed text-slate-700">{isi}</p>
            {awal !== null && kini !== null && (
              <div className="flex gap-2.5">
                <div className="flex-1 rounded-xl bg-slate-100 px-3 py-2.5">
                  <p className="text-xs font-semibold text-slate-600">Try Out 1</p>
                  <p className="text-xl font-extrabold tabular-nums">{awal}</p>
                </div>
                <div className="flex-1 rounded-xl bg-blue-50 px-3 py-2.5">
                  <p className="text-xs font-semibold text-tera-tua">{namaTes(c.nomor)}</p>
                  <p className="text-xl font-extrabold tabular-nums text-tera-tua">{kini}</p>
                </div>
              </div>
            )}
            {perlu.length > 0 && (
              <div className="border-t border-slate-200 pt-2.5">
                <p className="mb-1 text-sm font-bold text-slate-600">Yang kita kuatkan berikutnya</p>
                <ul className="list-disc space-y-1 pl-5 text-base leading-snug text-slate-800">
                  {perlu.map((t) => (
                    <li key={t.nama}>{t.nama}</li>
                  ))}
                </ul>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">Latihanmu berikutnya kita arahkan ke sini{c.nomor === 1 ? `, dan kita lihat lagi di ${namaTes(2)}` : ''}.</p>
              </div>
            )}
            <p className="text-sm leading-relaxed text-slate-600">Tiap topik hanya diuji beberapa soal, jadi ini gambaran kasar.</p>
            <Link href={`/umum/tryout/${c.quizId}?dari=siaptka`} className={`flex min-h-12 items-center justify-center px-5 text-base font-extrabold text-tera-tua ${KARTU_TEKAN}`}>
              Lihat Pembahasan Tesnya
            </Link>
          </Kartu>
        )
      })}
    </>
  )
}

function tautanTes(r: RingkasanRencana): { href: string; nomor: number } | null {
  const c = r.cekAkhir.find((x) => !x.selesai)
  return c ? { href: `/umum/persiapan/mulai-tryout?n=${c.nomor + 1}`, nomor: c.nomor } : null
}

const LEMBAR_SAKTI: { judul: string; isi: string[] }[] = [
  { judul: 'Bangun datar', isi: ['Keliling persegi = 4 × sisi', 'Keliling persegi panjang = 2 × (panjang + lebar)', 'Luas persegi panjang = panjang × lebar', 'Luas segitiga = ½ × alas × tinggi', 'Jumlah sudut segitiga = 180°'] },
  { judul: 'Bangun ruang', isi: ['Volume kubus = sisi × sisi × sisi', 'Volume balok = panjang × lebar × tinggi', 'Luas permukaan kubus = 6 × sisi × sisi'] },
  { judul: 'Pecahan dan persen', isi: ['Pecahan senilai: kali atau bagi pembilang dan penyebut dengan bilangan yang sama', 'Membandingkan pecahan: samakan penyebutnya dulu', '½ = 50%, ¼ = 25%, ¾ = 75%, ⅕ = 20%'] },
  { judul: 'Bilangan', isi: ['KPK = kelipatan persekutuan terkecil, FPB = faktor persekutuan terbesar', 'Bilangan prima punya tepat dua faktor: 2, 3, 5, 7, 11, ...', 'Urutan hitung: kurung, lalu kali atau bagi, lalu tambah atau kurang'] },
  { judul: 'Satuan dan data', isi: ['1 km = 1.000 m, 1 m = 100 cm, 1 kg = 1.000 g, 1 jam = 60 menit', 'Sudut siku-siku 90°, lancip kurang dari 90°, tumpul lebih dari 90°', 'Rata-rata = jumlah semua data ÷ banyak data'] },
]

function LembarSakti() {
  return (
    <details className={`group ${KARTU} px-5 py-4`}>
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

function BarisTrial({ r }: { r: RingkasanRencana }) {
  if (r.belumMulai && !r.siswaBimbel) return <BarisGratisMenunggu />
  if (!r.trialSampai) return null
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
  const bisa = bisaRacik(sisa, siswaBimbel)
  const posisi = await muatPosisi(kode)
  if (!posisi || posisi.nilaiAwal === null) {
    const [lama, berjalan] = await Promise.all([pernahTryOutLain(kode), tryOut1Berjalan(kode)])
    return (
      <div className="space-y-4">
        <KepalaAwal hariLagi={sisa} judul={berjalan ? 'Try out-mu belum selesai' : lama ? `Halo lagi, ${namaPendek}` : `Halo, ${namaPendek}`} sub={berjalan ? 'Jawabanmu yang tadi sudah tersimpan.' : lama ? 'Try out-mu yang dulu belum Matematika, jadi kita mulai dari sini.' : bisa ? 'Latihan harianmu dimulai dari Try Out 1.' : 'Kerjakan Try Out 1, lalu lihat hasil dan pembahasannya.'} />
        <KartuTryOut1 berjalan={berjalan} />
        <KartuSetelahItu latihan={!bisa ? null : siswaBimbel ? 'Sekitar 15 menit sehari' : `Sekitar 15 menit sehari, gratis ${LAMA_TRIAL_HARI} hari`} />
      </div>
    )
  }
  if (bisa && posisi.tryOut1Pada === hariIni) redirect('/umum/persiapan/hasil')
  const h = ringkasHasilAwal(posisi.bidang.flatMap((b) => b.topik))
  return (
    <div className={`space-y-4 ${bisa ? 'pb-36' : ''}`}>
      <KepalaAwal hariLagi={sisa} judul={`Halo lagi, ${namaPendek}`} sub={bisa ? 'Hasil Try Out 1-mu masih tersimpan, jadi tidak perlu mengulang.' : 'Ini hasil Try Out 1-mu. Pembahasannya bisa kamu baca kapan saja.'} />
      <KartuHasilAwal nilai={posisi.nilaiAwal} h={h} />
      {bisa ? (
        <div className="fixed inset-x-0 bottom-[calc(4rem+2px+env(safe-area-inset-bottom))] z-30 border-t-2 border-slate-200 bg-white">
          <div className="mx-auto max-w-xl px-4 pb-4 pt-3.5 text-center">
            <p className="mb-3 text-lg font-extrabold leading-snug text-slate-900">{ajakanRacik(h)}</p>
            <RacikLatihan topik={h.latih.length > 0 ? h.latih : h.kuat} />
          </div>
        </div>
      ) : (
        <Kartu className="space-y-1">
          <p className="text-base font-extrabold text-slate-900">{sisa > 0 ? `TKA tinggal ${sisa} hari, jadi ${siswaBimbel ? 'latihan harian' : 'masa coba gratis'} sudah ditutup` : 'TKA tahun ini sudah berlangsung'}</p>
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
      </div>
    )
  }
  if (k.jenis === 'menunggu_besok') {
    const r = k.ringkasan
    const nilai = (await muatPosisi(kode))?.nilaiAwal ?? null
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={r} ikon="seedling" judul={`Istirahat dulu, ${namaPendek}`} sub="Hebat, 30 soal Try Out 1 sudah kamu selesaikan hari ini." />
        <KartuBesok butir={k.butir} />
        <div className="space-y-3">
          <BarisTautan href="/umum/tryout/laporan?dari=siaptka" judul="Hasil Try Out 1" isi={nilai === null ? 'Lihat nilai dan pembahasannya' : `Nilaimu ${nilai} dari 100`} />
          <BarisTautan href="/umum/persiapan/perjalanan" judul="Perjalananmu" isi="Langkah latihanmu sampai TKA" />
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
        <div className="space-y-4">
          <KepalaPersiapan r={r} ikon="memo-bk" judul={`Sebentar lagi lanjut, ${namaPendek}`} sub="Admin sedang memeriksa pembayaran dari orang tuamu." />
          <Kartu className="space-y-1.5">
            <p className="text-base font-extrabold text-slate-900">Latihanmu segera terbuka lagi</p>
            <p className="text-base leading-relaxed text-slate-700">Catatanmu tersimpan. Nanti kamu lanjut dari tempat terakhir.</p>
          </Kartu>
          <KartuKemajuan r={r} />
          <KartuPekan r={r} />
        </div>
      )
    }
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={r} ikon="seedling" judul="Masa coba gratismu sudah selesai" sub={r.hariLatihan > 0 ? `Kamu sudah berlatih ${r.hariLatihan} hari dan mengerjakan ${r.soalDikerjakan} soal.` : 'Kamu belum sempat berlatih. Tidak apa-apa.'} />
        <Kartu className="space-y-2">
          <p className="text-base font-extrabold text-slate-900">Mau lanjut sampai TKA?</p>
          <p className="text-base leading-relaxed text-slate-700">Ajak orang tuamu melihat catatan latihanmu dulu. Catatannya tetap tersimpan, dan latihannya bisa dilanjutkan dari tempat terakhir.</p>
        </Kartu>
        <TombolUtama href="/umum/persiapan/orang-tua">Tunjukkan Ke Orang Tua</TombolUtama>
        <KartuKemajuan r={r} />
        <KartuPekan r={r} />
      </div>
    )
  }
  if (k.jenis === 'jeda') {
    return (
      <div className="space-y-4">
        <Kartu className="space-y-2">
          <p className="text-sm font-bold text-slate-600">Paketmu sedang dijeda</p>
          <p className="text-xl font-extrabold leading-tight">Latihan harian berhenti sementara</p>
          <p className="text-sm leading-relaxed text-slate-700">Kemajuanmu tetap tersimpan. Kalau sudah siap lanjut, kabari admin supaya dibukakan lagi.</p>
          <TautanAdmin pesan={`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Paket ${NAMA_PRODUK} saya sedang dijeda, saya ingin melanjutkan.`}>Kabari Admin Lewat WhatsApp</TautanAdmin>
        </Kartu>
        <TautanPerjalanan />
      </div>
    )
  }
  if (k.jenis === 'tes_menunggu') {
    const t = tautanTes(k.ringkasan)
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={k.ringkasan} {...sapaan(k.ringkasan, (k.ringkasan.hariTerlewat ?? 0) >= 2 ? 'tes' : (tautanTes(k.ringkasan)?.nomor ?? 1) === 2 ? 'tes2' : 'tes1')} />
        <KartuTes r={k.ringkasan} kode={kode} />
        {t && <TombolUtama href={t.href}>Mulai {namaTes(t.nomor)}</TombolUtama>}
        <KartuKemajuan r={k.ringkasan} />
        <KartuPekan r={k.ringkasan} />
      </div>
    )
  }
  if (k.jenis === 'habis') {
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={k.ringkasan} {...sapaan(k.ringkasan, 'habis')} />
        <Kartu className="space-y-1.5">
          <p className="text-base font-extrabold text-slate-900">Hari ini tidak ada latihan</p>
          <p className="text-base leading-relaxed text-slate-700">Begitu soal barunya siap, latihanmu muncul lagi di sini.</p>
        </Kartu>
        <KartuTes r={k.ringkasan} kode={kode} />
        <KartuKemajuan r={k.ringkasan} />
        <KartuPekan r={k.ringkasan} />
      </div>
    )
  }
  if (k.jenis === 'tamat') {
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={k.ringkasan} tamat {...sapaan(k.ringkasan, 'tamat')} />
        <KartuTes r={k.ringkasan} kode={kode} />
        <Kartu className="space-y-2">
          <p className="text-sm font-bold text-slate-600">Ringkasan perjalananmu</p>
          <div className="flex justify-between text-sm"><span>Hari latihan</span><span className="font-extrabold">{k.ringkasan.hariLatihan} hari</span></div>
          <div className="flex justify-between text-sm"><span>Soal dikerjakan</span><span className="font-extrabold">{k.ringkasan.soalDikerjakan} soal</span></div>
        </Kartu>
        <LembarSakti />
        <TautanPerjalanan />
      </div>
    )
  }
  if (k.jenis === 'selesai_hari_ini') {
    const hariLagi = k.ringkasan.hariLagi
    const ujian = !!k.tenang && hariLagi !== null && hariLagi <= 0
    const keadaan = ujian ? (hariLagi === 0 ? 'ujian' : 'ujianLanjut') : k.tenang ? 'tenang' : k.hasilTes ? 'hasil' : k.istirahat ? 'istirahat' : 'selesai'
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={k.ringkasan} {...sapaan(k.ringkasan, keadaan)} {...(keadaan === 'selesai' && k.benar < k.total * 0.75 ? { ikon: 'memo-bk' as const } : {})} />
        {!k.istirahat && (
          <Kartu className="space-y-1.5">
            <p className="text-sm font-bold text-slate-600">Hasil latihan hari ini</p>
            <p className="text-lg font-extrabold">{k.benar} dari {k.total} soal benar</p>
            <p className="text-sm leading-relaxed text-slate-700">Besok kita lanjut dengan soal berikutnya.</p>
          </Kartu>
        )}
        {!k.istirahat && <KartuKabar kabar={k.ringkasan.kabar} />}
        <KartuTes r={k.ringkasan} kode={kode} ringkas={!k.hasilTes} />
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
        <KartuFakta fakta={pilihFakta({ hariKe: k.ringkasan.hariKe, hariLagi: k.ringkasan.hariLagi, tenang: !!k.tenang, ujian, istirahat: k.istirahat, sesiPendek: false, salahBeruntun: k.ringkasan.salahBeruntun, intiTopik: null })} />
        {k.tenang ? <TautanPerjalanan /> : <KartuKemajuan r={k.ringkasan} />}
        <KartuPekan r={k.ringkasan} />
        {!k.tenang && <BarisTrial r={k.ringkasan} />}
      </div>
    )
  }
  // Sesi berjalan. Layar soal hanya muncul setelah anak menekan "Mulai latihan" (?mulai=1).
  if (mulai === '1') {
    return (
      <div className="space-y-4">
        <SesiHarian sesiId={k.sesiId} butir={k.butir} sudahDijawab={k.sudahDijawab} total={k.total} sisaAlasan={k.sisaAlasan} ingat={k.ingat} />
      </div>
    )
  }
  const lanjut = k.sudahDijawab > 0
  const hl = k.ringkasan.hariLagi
  const mepet = hl !== null && hl <= 14 && (k.mode === 'pendek' || k.mode === 'ulang')
  const dekat = hl !== null && hl <= 21 && hl > 0
  const telat = k.ringkasan.belumMulai ? selisihHari(k.ringkasan.mulai, tanggalWibIso(new Date().getTime())) : 0
  const keadaanSapa = lanjut ? 'lanjut' : telat >= HARI_MULAI_PENDEK ? 'menungguLama' : telat > 0 ? 'menunggu' : k.mode === 'habis' ? 'habisBaru' : mepet ? 'mepet' : k.mode === 'ulang' ? 'ulang' : k.mode === 'pendek' ? 'pendek' : dekat && (k.ringkasan.hariTerlewat ?? 0) < 2 ? 'dekat' : 'latihan'
  const judulKartu = telat > 0 && !lanjut ? 'Latihan pertamamu' : k.mode === 'habis' ? 'Mengulang soal lama' : k.mode === 'ulang' ? 'Mengulang dasar' : k.mode === 'pendek' ? 'Sesi pendek' : k.jenisHari === 'campuran' ? 'Latihan campuran' : 'Latihan hari ini'
  return (
    <div className="space-y-4">
      <KepalaPersiapan r={k.ringkasan} {...sapaan(k.ringkasan, keadaanSapa)} />
      <KartuTugas judul={judulKartu} butir={k.butir} sudah={k.sudahDijawab} tombol={lanjut ? 'Lanjutkan Latihan' : k.ringkasan.hariKe <= 1 ? 'Mulai Latihan Pertamaku' : 'Mulai Latihan'} href="/umum/persiapan?mulai=1" />
      <KartuTes r={k.ringkasan} kode={kode} ringkas />
      {(k.mode === 'ulang' || keadaanSapa === 'menungguLama') && (
        <Kartu className="space-y-1">
          <p className="text-base font-extrabold text-slate-900">Ada kendala?</p>
          <p className="text-base leading-relaxed text-slate-700">Kalau kode masuk atau soalnya terasa sulit, tanya admin lewat WhatsApp. Kami siap membantu.</p>
          <TautanAdmin pesan={`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang latihan ${NAMA_PRODUK}.`}>Tanya Admin Lewat WhatsApp</TautanAdmin>
        </Kartu>
      )}
      <KartuKemajuan r={k.ringkasan} />
      <KartuPekan r={k.ringkasan} />
      <BarisTrial r={k.ringkasan} />
    </div>
  )
}
