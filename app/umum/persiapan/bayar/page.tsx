import Image from 'next/image'
import Link from 'next/link'
import { after } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { diAlamatProduk } from '@/lib/persiapan-tka/kunjungan-server'
import { Kartu } from '@/components/persiapan/BerandaPersiapan'
import TombolSalin from '@/components/persiapan/TombolSalin'
import KirimBukti from '@/components/persiapan/KirimBukti'
import KotakWaAdmin from '@/components/persiapan/KotakWaAdmin'
import { TOMBOL_WA } from '@/components/persiapan/gaya'
import { tautanWaAdmin } from '@/lib/kontak'
import { ringkasanDariKode } from '@/lib/persiapan-tka/data'
import { QRIS, REKENING } from '@/lib/persiapan-tka/pembayaran'
import { HARGA_PAKET, LAMA_TRIAL_HARI, masihPerluTawaran, rupiah, tanggalPanjang, tanpaMasaGratis, trialHabis } from '@/lib/persiapan-tka/trial'
import { tanggalWib } from '@/lib/tryout/paket'
import { umumContext } from '@/lib/umum'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

export const metadata = { title: `Cara bayar · ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

/** Cara melanjutkan paket sesudah trial, untuk orang tua. Pembayaran diperiksa admin; halaman ini hanya menandai bahwa buktinya sudah dikirim. */
export default async function CaraBayar({ searchParams }: { searchParams: Promise<{ qris?: string; dari?: string }> }) {
  const { qris, dari } = await searchParams
  const tanpaJumlah = qris === 'tanpa-jumlah'
  // Panah kembali membaca `dari` (lihat `kembaliHasil`), jadi ikut dibawa saat gambar QRIS-nya diganti.
  const asal = dari === 'orang-tua' ? { dari } : {}
  const { kode, nama, namaPendek } = await umumContext()
  const r = (await ringkasanDariKode(kode))?.r ?? null
  const bayarDulu = !!r && tanpaMasaGratis(r.mulai, r.trialSampai)
  const gratis = !!r && !trialHabis(r.trialSampai, tanggalWib(new Date()))
  const tka = r?.tanggalTka ? tanggalPanjang(r.tanggalTka) : null

  // Tiga hari terakhir memang tanpa latihan: tidak ada yang perlu dibayar.
  const lewat = r?.hariLagi !== null && r?.hariLagi !== undefined && !masihPerluTawaran(r.hariLagi)
  if (!r || !r.trialSampai || HARGA_PAKET === null || lewat) {
    return (
      <Kartu className="space-y-2">
        <p className="text-base font-extrabold text-slate-900">{r?.siswaBimbel ? `Gratis untuk ${namaPendek}` : lewat ? 'Tidak ada yang perlu dibayar' : r && !r.trialSampai && !r.belumMulai ? `Paket ${namaPendek} sudah aktif` : 'Belum perlu membayar'}</p>
        <p className="text-base leading-relaxed text-slate-700">
          {r?.siswaBimbel ? `${NAMA_PRODUK} gratis selama ${namaPendek} menjadi siswa Bimbel Tera.` : lewat ? 'Latihan hariannya memang sudah selesai menjelang TKA.' : r && !r.trialSampai && !r.belumMulai ? `Tidak ada yang perlu dibayar lagi${tka ? ` sampai TKA ${tka}` : ''}.` : `${LAMA_TRIAL_HARI} hari gratisnya mulai dihitung saat ${namaPendek} mengerjakan latihan pertamanya. Cara bayar muncul di sini sesudah itu.`}
        </p>
        <a href={tautanWaAdmin(`Halo Bimbel Tera, saya orang tua ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang paket ${NAMA_PRODUK}.`)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-base font-bold text-tera-tua underline underline-offset-4">
          Tanya Admin
        </a>
      </Kartu>
    )
  }

  // Sekali per anak, untuk corong di admin: sampai melihat cara bayar tetapi belum membayar. Gagal tidak mengganggu.
  if (await diAlamatProduk()) {
    after(async () => {
      const { error } = await createAdminClient().from('learners').update({ bayar_dilihat_pada: new Date().toISOString() }).eq('access_code', kode).is('bayar_dilihat_pada', null)
      if (error) console.error('Kunjungan halaman bayar gagal dicatat:', error.message)
    })
  }

  const pesan = `Halo Bimbel Tera, saya orang tua ${nama} (kode peserta ${kode}). Saya sudah membayar paket ${NAMA_PRODUK} Matematika ${rupiah(HARGA_PAKET)}. Berikut bukti pembayarannya.`
  if (r.buktiDikirim) {
    return (
      <div className="space-y-4">
        <Kartu className="space-y-2">
          <p className="text-base font-extrabold text-slate-900">Pembayaran sedang kami periksa</p>
          <p className="text-base leading-relaxed text-slate-700">Terima kasih. Admin sedang mencocokkan bukti dari Anda dengan uang yang masuk.</p>
          <ul className="list-disc space-y-1 pl-5 text-base leading-relaxed text-slate-700">
            <li>Tidak perlu membayar lagi.</li>
            <li>Kami kabari lewat WhatsApp begitu paketnya aktif.</li>
            <li>{bayarDulu ? `Latihan ${namaPendek} langsung terbuka, dan try out-nya mengikuti jadwal.` : `Latihan ${namaPendek} lanjut dari tempat terakhir.`}</li>
          </ul>
        </Kartu>
        <Kartu className="space-y-3">
          <p className="text-base font-extrabold text-slate-900">Buktinya belum terkirim?</p>
          <p className="text-base leading-relaxed text-slate-700">Kirim lagi dari HP yang menyimpan buktinya. Admin melayani Senin–Sabtu, 09.00–21.00.</p>
          <KotakWaAdmin />
          <a href={tautanWaAdmin(pesan)} target="_blank" rel="noopener noreferrer" className={TOMBOL_WA}>Kirim Bukti Lewat WhatsApp</a>
        </Kartu>
      </div>
    )
  }
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-1 text-sm font-extrabold text-slate-600">Untuk orang tua</p>
        <h2 className="text-xl leading-tight text-slate-900">{bayarDulu ? 'Buka' : 'Lanjutkan'} {NAMA_PRODUK} {namaPendek}</h2>
        <p className="mt-1 text-base leading-relaxed text-slate-700">Latihan harian Matematika SD, Try Out 2, dan Try Out 3{tka ? `, sampai TKA ${tka}` : ''}. Belum termasuk Bahasa Indonesia.</p>
      </div>

      <Kartu className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-600">Sekali bayar</p>
          <p className="text-2xl font-extrabold tabular-nums text-slate-900">{rupiah(HARGA_PAKET)}</p>
        </div>
        <TombolSalin nilai={String(HARGA_PAKET)} label="Salin jumlah pembayaran" />
      </Kartu>

      <Kartu className="space-y-1.5">
        <p className="text-base font-extrabold text-slate-900">Baca dulu sebelum membayar</p>
        <p className="text-base leading-relaxed text-slate-700">
          <b>Pembayaran tidak dapat dikembalikan.</b> {bayarDulu ? `Karena TKA sudah dekat, masa gratis ${LAMA_TRIAL_HARI} hari tidak tersedia.` : gratis ? `Pastikan ${namaPendek} cocok dengan latihannya selama masa gratis.` : `Pastikan ${namaPendek} memang cocok dengan latihannya.`}{r.hariLagi !== null ? ` TKA tinggal ${r.hariLagi} hari lagi.` : ''}
        </p>
      </Kartu>

      <Kartu className="space-y-3">
        <p className="text-base font-extrabold text-slate-900">{tanpaJumlah ? 'QRIS tanpa jumlah' : 'Bayar dengan QRIS'}</p>
        <a href={tanpaJumlah ? QRIS.gambarAsli : QRIS.gambar} download="QRIS-Bimbel-Tera.png" className="block" aria-label="Simpan gambar QRIS">
          <Image src={tanpaJumlah ? QRIS.gambarAsli : QRIS.gambar} alt={`Kode QRIS ${tanpaJumlah ? 'tanpa jumlah' : rupiah(QRIS.nominal)} atas nama ${QRIS.nama}`} width={826} height={826} priority unoptimized className="mx-auto h-auto w-full max-w-64" />
        </a>
        <p className="text-center text-sm font-bold text-slate-900">{QRIS.nama}</p>
        <p className="text-sm leading-relaxed text-slate-700">
          {tanpaJumlah ? <>Ketik sendiri jumlahnya: <b>{rupiah(QRIS.nominal)}</b>.</> : <>Jumlah <b>{rupiah(QRIS.nominal)}</b> langsung muncul saat dipindai.</>} Periksa nama penerimanya sebelum membayar. Memakai HP yang sama? Ketuk gambarnya untuk menyimpan, lalu pilih dari galeri di aplikasi bank atau dompet digital.
        </p>
        <Link href={{ pathname: '/umum/persiapan/bayar', query: tanpaJumlah ? asal : { ...asal, qris: 'tanpa-jumlah' } }} scroll={false} className="flex min-h-11 items-center text-sm font-bold text-tera-tua underline underline-offset-4">
          {tanpaJumlah ? 'Kembali ke QRIS dengan jumlah' : 'Kodenya ditolak? Pakai QRIS tanpa jumlah'}
        </Link>
      </Kartu>

      <Kartu className="space-y-1">
        <p className="text-base font-extrabold text-slate-900">Atau transfer bank</p>
        <p className="text-sm text-slate-700">{REKENING.bank}</p>
        <div className="flex items-center justify-between gap-3">
          <p className="text-xl font-extrabold tabular-nums text-slate-900">{REKENING.nomor}</p>
          <TombolSalin nilai={REKENING.nomor} label="Salin nomor rekening" />
        </div>
        <p className="text-sm text-slate-700">a.n. {REKENING.atasNama}</p>
      </Kartu>

      <Kartu className="space-y-3">
        <p className="text-base font-extrabold text-slate-900">Setelah membayar</p>
        <p className="text-base leading-relaxed text-slate-700">Kirim buktinya dari HP yang dipakai membayar, ke WhatsApp admin. Tulis juga kode <b className="font-extrabold text-slate-900">{kode}</b>.</p>
        <KotakWaAdmin />
        <p className="text-base leading-relaxed text-slate-700">{bayarDulu ? 'Latihannya terbuka setelah admin memeriksa uangnya masuk.' : gratis ? `Selama diperiksa, latihan gratis ${namaPendek} tetap berjalan.` : 'Paket dilanjutkan setelah admin memeriksa uangnya masuk.'} Admin melayani Senin–Sabtu, 09.00–21.00.</p>
      </Kartu>

      <KirimBukti href={tautanWaAdmin(pesan)} />
    </div>
  )
}
