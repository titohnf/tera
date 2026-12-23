import Link from 'next/link'
import { umumContext } from '@/lib/umum'
import { muatKeadaan, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import SesiHarian from '@/components/persiapan/SesiHarian'
import { tautanWaAdmin } from '@/lib/kontak'
import { LABEL_TAHAP } from '@/lib/persiapan-tka/kemajuan'

export const metadata = { title: 'Persiapan TKA' }
export const dynamic = 'force-dynamic'

function teksMenujuTka(hariLagi: number | null): string | null {
  if (hariLagi === null) return null
  if (hariLagi > 0) return `${hariLagi} hari lagi menuju TKA`
  if (hariLagi === 0) return 'Hari ini TKA dimulai. Semangat!'
  return 'TKA sedang berlangsung. Semangat!'
}

function KartuPerjalanan({ r, tamat = false, kodeMulai }: { r: RingkasanRencana; tamat?: boolean; kodeMulai?: string }) {
  const menuju = teksMenujuTka(r.hariLagi)
  const lalui = Math.max(0, r.hariKe - 1)
  return (
    <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
      <p className="text-base font-semibold text-gray-900">Perjalananmu</p>
      <p className="mt-1 text-sm text-gray-600">
        {lalui} hari latihan sudah kamu lalui{menuju && !tamat ? ` · ${menuju}` : ''}
      </p>
      {r.bagianLewat !== null && (
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-green-500" style={{ width: `${Math.round((tamat ? 1 : r.bagianLewat) * 100)}%` }} />
        </div>
      )}
      <Link href="/umum/persiapan/posisi" className="mt-3 inline-block text-sm font-medium text-blue-700 hover:underline">
        Lihat posisimu
      </Link>
      <Link href="/umum/persiapan/peta" className="ml-4 mt-3 inline-block text-sm font-medium text-blue-700 hover:underline">
        Peta jalanmu
      </Link>
      {r.cekAkhir.map((c) => (
        <div key={c.nomor} className="mt-4 rounded-xl bg-amber-50 p-3 ring-1 ring-amber-200">
          <p className="text-sm font-semibold text-amber-900">Tes Perkembangan {c.nomor}</p>
          {c.selesai ? (
            <p className="mt-1 text-sm text-amber-900">
              Soal barunya kamu jawab benar <span className="font-semibold">{c.persenCek}%</span>
              {c.persenTryout !== null ? ` (di try out pertama: ${c.persenTryout}%)` : ''}. Hasil ini untuk melihat seberapa jauh kamu maju.
            </p>
          ) : (
            <>
              <p className="mt-1 text-sm text-amber-900">Saatnya melihat kemajuanmu dengan soal baru yang belum pernah kamu lihat. Kerjakan sekali saja, tanpa buru-buru.</p>
              <a href={`/tryout/q/${c.kode}${kodeMulai ? `?kode=${encodeURIComponent(kodeMulai)}` : '?akun=1'}`} className="mt-2 inline-block rounded-lg bg-amber-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-amber-700">
                Mulai Tes Perkembangan {c.nomor}
              </a>
            </>
          )}
        </div>
      ))}
      {r.cek && r.cek.topik.length > 0 && (
        <div className="mt-4 rounded-xl bg-green-50 p-3 ring-1 ring-green-200">
          <p className="text-sm font-semibold text-green-900">Cek kemajuan hari ke-{r.cek.hari}</p>
          <ul className="mt-1 space-y-1 text-sm text-green-900">
            {r.cek.topik.map((t) => (
              <li key={t.nama}>
                {t.nama}: {t.persenTryout !== null ? `${t.persenTryout}% di try out → ` : ''}
                <span className="font-semibold">{t.persenCek}%</span> di cek
              </li>
            ))}
          </ul>
        </div>
      )}
      {r.kemajuan.length > 0 && (
        <>
          <p className="mt-4 text-sm font-medium text-gray-700">{tamat ? 'Posisimu sekarang:' : 'Posisimu di topik yang sedang kita perkuat:'}</p>
          <ul className="mt-2 space-y-3">
            {r.kemajuan.map((k) => (
              <li key={k.nama}>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm text-gray-800">{k.nama}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                      k.tahap === 'kuat' ? 'bg-green-100 text-green-800' : k.tahap === 'lancar' ? 'bg-sky-100 text-sky-800' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {k.tahap ? LABEL_TAHAP[k.tahap] : 'Baru mulai'}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-gray-500">
                  {k.persenTryout !== null ? `Try out: ${k.persenTryout}%` : 'Belum ada di try out'}
                  {k.persenLatihan !== null ? ` · Latihan terakhir: ${k.persenLatihan}%` : ` · ${k.terlatih} soal dilatih`}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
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
    <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
      <p className="text-base font-semibold text-gray-900">Lembar sakti</p>
      <p className="mt-1 text-sm text-gray-600">Baca pelan-pelan saja, tanpa soal dan tanpa nilai.</p>
      <div className="mt-3 space-y-3">
        {LEMBAR_SAKTI.map((b) => (
          <div key={b.judul}>
            <p className="text-sm font-medium text-gray-800">{b.judul}</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-gray-700">
              {b.isi.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default async function PersiapanTka() {
  const { kode, nama } = await umumContext()
  const k = await muatKeadaan(kode)

  if (k.jenis === 'tanpa_rencana') {
    return (
      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Persiapan TKA belum dibuka</p>
        <p className="mt-1 text-sm text-gray-600">
          Latihan harian yang disesuaikan dengan hasil try out-mu dibuka oleh admin.{' '}
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin tahu rencana belajar menuju TKA di Tera.`)} target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </p>
      </div>
    )
  }
  if (k.jenis === 'belum_ada_hasil') {
    return (
      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
        <p className="font-semibold text-gray-900">Kerjakan try out dulu</p>
        <p className="mt-1 text-sm text-gray-600">Latihan harianmu disusun dari hasil try out Matematika SD. Setelah hasilnya ada, latihan akan muncul di sini.</p>
        <Link href="/umum/tryout" className="mt-3 inline-block text-sm font-medium text-green-700 hover:underline">
          Ke Try Out
        </Link>
      </div>
    )
  }
  if (k.jenis === 'tes_menunggu') {
    const nomor = k.ringkasan.cekAkhir.find((c) => !c.selesai)?.nomor
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
          <p className="text-base font-semibold text-gray-900">Hari ini waktunya Tes Perkembangan{nomor ? ` ${nomor}` : ''}</p>
          <p className="mt-1 text-sm text-gray-600">
            Tidak ada latihan lain hari ini. Kerjakan tesnya dulu, santai saja: tidak ada lulus atau gagal, hasilnya hanya untuk menyusun latihanmu berikutnya.
          </p>
        </div>
        <KartuPerjalanan r={k.ringkasan} kodeMulai={kode} />
      </div>
    )
  }
  if (k.jenis === 'habis') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
          <p className="font-semibold text-gray-900">Belum ada soal baru hari ini</p>
          <p className="mt-1 text-sm text-gray-600">Soal yang cocok untukmu sudah kamu kerjakan semua. Admin akan menambah soal baru.</p>
        </div>
        <KartuPerjalanan r={k.ringkasan} kodeMulai={kode} />
      </div>
    )
  }
  if (k.jenis === 'tamat') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-6 text-center shadow ring-1 ring-gray-900/5">
          <p className="text-xl font-bold text-gray-900">Latihanmu sudah selesai 🎉</p>
          <p className="mt-2 text-sm text-gray-600">Kamu sudah menjalani {Math.max(0, k.ringkasan.hariKe - 1)} hari latihan menuju TKA. Hebat! Terima kasih sudah berjuang.</p>
        </div>
        <KartuPerjalanan r={k.ringkasan} tamat />
      </div>
    )
  }
  if (k.jenis === 'selesai_hari_ini') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-6 text-center shadow ring-1 ring-gray-900/5">
          <p className="text-xl font-bold text-gray-900">{k.tenang ? 'Kamu sudah siap 🌟' : k.istirahat ? 'Hari ini istirahat 😴' : 'Latihan hari ini selesai 🎉'}</p>
          <p className="mt-2 text-sm text-gray-600">
            {k.tenang ? 'Hari ini tidak ada soal baru. Tidur yang cukup, sarapan dulu, dan percaya pada dirimu. Semangat!' : k.istirahat ? 'Tidak ada soal hari ini. Besok kita lanjut lagi.' : `${k.benar} dari ${k.total} soal kamu jawab dengan benar. Sampai ketemu besok.`}
          </p>
        </div>
        {k.tenang && k.ringkasan.hariLagi !== null && k.ringkasan.hariLagi >= 1 && <LembarSakti />}
        <KartuPerjalanan r={k.ringkasan} kodeMulai={kode} />
      </div>
    )
  }
  return (
    <div className="space-y-4">
      {k.sudahDijawab === 0 && (
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">{k.jenisHari === 'cek' ? 'Cek kemajuan' : k.jenisHari === 'campuran' ? 'Latihan campuran' : 'Latihan hari ini'}</h1>
          <p className="mt-0.5 text-sm text-gray-500">Hari ke-{k.ringkasan.hariKe}{k.ringkasan.hariLagi !== null && k.ringkasan.hariLagi > 0 ? ` · ${k.ringkasan.hariLagi} hari lagi menuju TKA` : ''} · sekitar 15 menit, pelan-pelan saja.{k.jenisHari === 'cek' ? ' Soalnya baru semua, dari topik yang tadinya paling sulit. Ini untuk melihat seberapa jauh kamu sudah maju.' : ''}</p>
        </div>
      )}
      <SesiHarian sesiId={k.sesiId} butir={k.butir} sudahDijawab={k.sudahDijawab} total={k.total} sisaAlasan={k.sisaAlasan} cek={k.jenisHari === 'cek'} />
    </div>
  )
}
