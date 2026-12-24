import Link from 'next/link'
import { redirect } from 'next/navigation'
import { umumContext } from '@/lib/umum'
import { muatKeadaan, muatPosisi, tautanTryOut1, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import { HARGA_PAKET, HARI_MINIMAL_TRIAL, LAMA_TRIAL_HARI, rupiah, tanggalPanjang } from '@/lib/persiapan-tka/trial'
import { pilihFakta } from '@/lib/persiapan-tka/fakta'
import { hitungWaktu, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { mulaiTrialSendiri } from '@/lib/actions/daftar-tka'
import TombolAksi from '@/components/persiapan/TombolAksi'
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
import Ikon3D, { type NamaIkon3D } from '@/components/ui/Ikon3D'
import { KARTU, KARTU_TEKAN } from '@/components/ui/desain'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import { namaTes } from '@/lib/persiapan-tka/judul-tes'

export const metadata = { title: NAMA_PRODUK }
export const dynamic = 'force-dynamic'

type KeadaanSapa = 'latihan' | 'lanjut' | 'selesai' | 'istirahat' | 'tenang' | 'tes' | 'habis' | 'tamat' | 'pendek' | 'ulang' | 'ujian' | 'mepet' | 'dekat' | 'tes1' | 'tes2' | 'hasil' | 'habisBaru'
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
      return { ikon: 'star', judul: 'Semua soal sudah kamu kerjakan', sub: 'Admin akan menambah soal baru.' }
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
                <a href={`/tryout/q/${c.kode}?kode=${encodeURIComponent(kode)}`} className={`flex min-h-12 items-center justify-center px-5 text-base font-extrabold text-tera-tua ${KARTU_TEKAN}`}>
                  Kerjakan sekarang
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
            <Link href={`/umum/tryout/${c.quizId}`} className={`flex min-h-12 items-center justify-center px-5 text-base font-extrabold text-tera-tua ${KARTU_TEKAN}`}>
              Lihat pembahasan tesnya
            </Link>
          </Kartu>
        )
      })}
    </>
  )
}

function tautanTes(r: RingkasanRencana, kode: string): { href: string; nomor: number } | null {
  const c = r.cekAkhir.find((x) => !x.selesai)
  return c ? { href: `/tryout/q/${c.kode}?kode=${encodeURIComponent(kode)}`, nomor: c.nomor } : null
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

function BarisTrial({ sampai }: { sampai: string | null }) {
  if (!sampai) return null
  return <p className="text-center text-sm font-semibold text-slate-600">Coba gratis sampai {tanggalPanjang(sampai)}</p>
}

/** Halaman paket untuk peserta yang belum berlangganan: dimulai dari hasil anaknya sendiri, lalu isi paket. Tanpa hasil Try Out 1, langkahnya adalah try out itu. */
async function TawaranPersiapan({ kode, nama, siswaBimbel }: { kode: string; nama: string; siswaBimbel: boolean }) {
  const hariIni = new Date(new Date().getTime() + 7 * 3600e3).toISOString().slice(0, 10)
  const sisa = hitungWaktu(hariIni, TANGGAL_TKA_SD_2027, hariIni).hariLagi ?? 0
  const bisaTrial = sisa >= HARI_MINIMAL_TRIAL
  const posisi = await muatPosisi(kode)
  const teruji = (posisi?.bidang ?? []).flatMap((b) => b.topik).flatMap((t) => (t.awal === null ? [] : [{ ...t, persen: t.sekarang ?? t.awal }]))
  // Yang sudah bisa disebut lebih dulu. Belum ada yang kuat: topik terbaiknya, asal memang ada yang benar.
  const urutBaik = [...teruji].sort((p, q) => q.persen - p.persen)
  const kuat = urutBaik.filter((t) => t.status === 'tercapai')
  const bisa = (kuat.length > 0 ? kuat : urutBaik.filter((t) => t.persen >= 40).slice(0, 2)).slice(0, 3)
  const lemah = teruji
    .filter((t) => t.status !== 'tercapai' && !bisa.includes(t))
    .sort((p, q) => p.persen - q.persen)
    .slice(0, 3)
  const pesan = `Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang paket ${NAMA_PRODUK} Matematika SD.${lemah.length > 0 ? ` Topik yang masih lemah: ${lemah.map((t) => t.nama).join('; ')}.` : ''}`
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Ikon3D nama="memo-bk" ukuran={56} />
        <div className="min-w-0">
          <h2 className="text-xl leading-tight text-slate-900">Latihan harian menuju TKA</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">Khusus Matematika SD, sekitar 15 menit sehari, disusun dari hasil try out-mu.</p>
        </div>
      </div>
      {bisa.length > 0 && (
        <Kartu>
          <div className="flex items-center gap-3">
            <Ikon3D nama="star" ukuran={36} />
            <p className="text-base font-extrabold leading-snug text-slate-900">{kuat.length > 0 ? `${kuat.length} topik sudah kamu kuasai` : 'Yang paling kamu kuasai sejauh ini'}</p>
          </div>
          <ul className="mt-3 space-y-2">
            {bisa.map((t) => (
              <li key={t.topikId} className="flex gap-2.5 text-base leading-snug text-slate-800">
                <span className="font-extrabold text-teal-700" aria-hidden>✓</span>
                <span className="min-w-0 break-words">{t.nama}</span>
              </li>
            ))}
          </ul>
          {kuat.length > bisa.length && <p className="mt-2 pl-6 text-sm font-semibold text-slate-600">dan {kuat.length - bisa.length} topik lain</p>}
        </Kartu>
      )}
      {lemah.length > 0 && (
        <Kartu>
          <p className="text-base font-extrabold text-slate-900">Yang akan kita kuatkan bersama</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-snug text-slate-800">
            {lemah.map((t) => (
              <li key={t.topikId}>{t.nama}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">Tiap topik hanya diuji beberapa soal, jadi ini gambaran awal.</p>
        </Kartu>
      )}
      <Kartu>
        <p className="text-base font-extrabold text-slate-900">Yang kamu dapat</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-800">
          <li>Satu sesi pendek setiap hari, dengan hari istirahat</li>
          <li>Ringkasan materi dan pembahasan soal</li>
          <li>Bentuk soal seperti TKA</li>
          <li>Dua try out lagi untuk melihat kemajuan</li>
        </ul>
      </Kartu>
      {!posisi ? (
        <>
          <TombolUtama href={await tautanTryOut1(kode)}>Kerjakan Try Out 1 dulu</TombolUtama>
          <p className="text-center text-sm leading-relaxed text-slate-600">30 soal, paling lama 75 menit. Hasilnya dipakai untuk menyusun latihanmu{bisaTrial ? `, lalu kamu bisa mencobanya gratis ${LAMA_TRIAL_HARI} hari` : ''}.</p>
        </>
      ) : bisaTrial && !siswaBimbel ? (
        <form action={mulaiTrialSendiri} className="space-y-3">
          <TombolAksi>Mulai coba gratis {LAMA_TRIAL_HARI} hari</TombolAksi>
          <p className="text-center text-sm leading-relaxed text-slate-600">
            Tunjukkan halaman ini ke orang tuamu dulu, ya. Masa gratisnya dihitung mulai hari ini dan berhenti sendiri.
            {HARGA_PAKET !== null ? ` Bila ingin lanjut, biayanya ${rupiah(HARGA_PAKET)} sekali bayar sampai TKA.` : ''}
          </p>
        </form>
      ) : (
        <>
          <a href={tautanWaAdmin(pesan)} target="_blank" rel="noopener noreferrer" className="tebing flex min-h-12 w-full items-center justify-center rounded-xl bg-green-700 px-5 py-3 text-center text-base font-extrabold text-white" style={{ ['--tebing' as string]: '#14532d' }}>
            Tanya admin lewat WhatsApp
          </a>
          {!bisaTrial && <p className="text-center text-sm leading-relaxed text-slate-600">{sisa > 0 ? `TKA tinggal ${sisa} hari, jadi masa coba gratis sudah ditutup.` : 'TKA tahun ini sudah berlangsung.'}</p>}
        </>
      )}
    </div>
  )
}

export default async function PersiapanTka({ searchParams }: { searchParams: Promise<{ mulai?: string }> }) {
  const { kode, nama, studentId } = await umumContext()
  const { mulai } = await searchParams
  const k = await muatKeadaan(kode)
  // Alamat soal yang dibuka lagi sesudah sesinya selesai: kembali ke halaman biasa (bilah bawah disembunyikan di alamat soal).
  if (mulai === '1' && k.jenis !== 'sesi') redirect('/umum/persiapan')

  if (k.jenis === 'tanpa_rencana') return <TawaranPersiapan kode={kode} nama={nama} siswaBimbel={!!studentId} />
  if (k.jenis === 'trial_habis') {
    const r = k.ringkasan
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={r} ikon="seedling" judul="Masa coba gratismu sudah selesai" sub={r.hariLatihan > 0 ? `Kamu sudah berlatih ${r.hariLatihan} hari dan mengerjakan ${r.soalDikerjakan} soal.` : 'Kamu belum sempat berlatih. Tidak apa-apa.'} />
        <Kartu className="space-y-2">
          <p className="text-base font-extrabold text-slate-900">Mau lanjut sampai TKA?</p>
          <p className="text-base leading-relaxed text-slate-700">Ajak orang tuamu melihat catatan latihanmu dulu. Catatannya tetap tersimpan, dan latihannya bisa dilanjutkan dari tempat terakhir.</p>
        </Kartu>
        <TombolUtama href="/umum/persiapan/orang-tua">Tunjukkan ke orang tua</TombolUtama>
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
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Paket ${NAMA_PRODUK} saya sedang dijeda, saya ingin melanjutkan.`)} target="_blank" rel="noopener noreferrer" className="inline-block text-sm font-bold text-green-700 hover:underline">
            Kabari admin lewat WhatsApp
          </a>
        </Kartu>
        <TautanPerjalanan />
      </div>
    )
  }
  if (k.jenis === 'belum_ada_hasil') {
    return (
      <div className="space-y-4">
        <Kartu className="space-y-2">
          <p className="text-sm font-bold text-slate-600">Langkah pertama</p>
          <p className="text-xl font-extrabold leading-tight">Kerjakan Try Out 1 dulu</p>
          <p className="text-sm leading-relaxed text-slate-700">Hasilnya dipakai untuk mengetahui posisi awalmu, supaya latihan harianmu pas. Belum ada soal latihan sebelum itu.</p>
          <TombolUtama href={await tautanTryOut1(kode)}>Kerjakan Try Out 1</TombolUtama>
        </Kartu>
        <Kartu className="space-y-1.5">
          <p className="text-sm font-bold text-slate-600">Belum bisa dikerjakan?</p>
          <p className="text-sm text-slate-700">Tanya admin lewat WhatsApp. Kami bantu.</p>
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya belum bisa mengerjakan Try Out 1.`)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </Kartu>
      </div>
    )
  }
  if (k.jenis === 'tes_menunggu') {
    const t = tautanTes(k.ringkasan, kode)
    return (
      <div className="space-y-4">
        <KepalaPersiapan r={k.ringkasan} {...sapaan(k.ringkasan, (k.ringkasan.hariTerlewat ?? 0) >= 2 ? 'tes' : (tautanTes(k.ringkasan, kode)?.nomor ?? 1) === 2 ? 'tes2' : 'tes1')} />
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
    const keadaan = k.tenang && k.ringkasan.hariLagi === 0 ? 'ujian' : k.tenang ? 'tenang' : k.hasilTes ? 'hasil' : k.istirahat ? 'istirahat' : 'selesai'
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
        {k.tenang && k.ringkasan.hariLagi === 0 && (
          <Kartu className="space-y-2">
            <p className="text-sm font-bold text-slate-600">Sebelum berangkat</p>
            <ul className="space-y-1 text-sm text-slate-800">
              <li>✓ Alat tulis dan kartu peserta</li>
              <li>✓ Sarapan dan air minum</li>
              <li>✓ Datang lebih awal</li>
            </ul>
          </Kartu>
        )}
        <KartuFakta fakta={pilihFakta({ hariKe: k.ringkasan.hariKe, hariLagi: k.ringkasan.hariLagi, tenang: !!k.tenang, ujian: !!k.tenang && k.ringkasan.hariLagi === 0, istirahat: k.istirahat, sesiPendek: false, salahBeruntun: k.ringkasan.salahBeruntun, intiTopik: null })} />
        {k.tenang ? <TautanPerjalanan /> : <KartuKemajuan r={k.ringkasan} />}
        <KartuPekan r={k.ringkasan} />
        <BarisTrial sampai={k.ringkasan.trialSampai} />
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
  const keadaanSapa = lanjut ? 'lanjut' : k.mode === 'habis' ? 'habisBaru' : mepet ? 'mepet' : k.mode === 'ulang' ? 'ulang' : k.mode === 'pendek' ? 'pendek' : dekat && (k.ringkasan.hariTerlewat ?? 0) < 2 ? 'dekat' : 'latihan'
  const judulKartu = k.mode === 'habis' ? 'Mengulang soal yang dulu salah' : k.mode === 'ulang' ? 'Mengulang dasar' : k.mode === 'pendek' ? 'Sesi pendek' : k.jenisHari === 'campuran' ? 'Latihan campuran' : 'Latihan hari ini'
  return (
    <div className="space-y-4">
      <KepalaPersiapan r={k.ringkasan} {...sapaan(k.ringkasan, keadaanSapa)} />
      <KartuTugas judul={judulKartu} butir={k.butir} sudah={k.sudahDijawab} tombol={lanjut ? 'Lanjutkan latihan' : k.ringkasan.hariKe <= 1 ? 'Mulai latihan pertamaku' : 'Mulai latihan'} href="/umum/persiapan?mulai=1" />
      <KartuTes r={k.ringkasan} kode={kode} ringkas />
      {k.mode === 'ulang' && (
        <Kartu className="space-y-1.5">
          <p className="text-sm font-bold text-slate-600">Ada kendala?</p>
          <p className="text-sm text-slate-700">Kalau kode masuk atau soalnya terasa sulit, tanya admin lewat WhatsApp. Kami siap membantu.</p>
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya sempat berhenti berlatih ${NAMA_PRODUK} dan ingin tanya.`)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </Kartu>
      )}
      <KartuKemajuan r={k.ringkasan} />
      <KartuPekan r={k.ringkasan} />
      <BarisTrial sampai={k.ringkasan.trialSampai} />
    </div>
  )
}
