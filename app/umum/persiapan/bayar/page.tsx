import Image from 'next/image'
import { Kartu } from '@/components/persiapan/BerandaPersiapan'
import TombolSalin from '@/components/persiapan/TombolSalin'
import { TombolTebing } from '@/components/ui/desain'
import { tautanWaAdmin } from '@/lib/kontak'
import { learnerIdDariKode, ringkasanUntukAdmin } from '@/lib/persiapan-tka/data'
import { QRIS, REKENING } from '@/lib/persiapan-tka/pembayaran'
import { HARGA_PAKET, rupiah, tanggalPanjang } from '@/lib/persiapan-tka/trial'
import { umumContext } from '@/lib/umum'

export const metadata = { title: 'Cara bayar · Persiapan TKA' }
export const dynamic = 'force-dynamic'

/** Cara melanjutkan paket sesudah trial, untuk orang tua. Pembayaran diperiksa admin; halaman ini tidak mengubah apa pun. */
export default async function CaraBayar() {
  const { kode, nama, namaPendek } = await umumContext()
  const learnerId = await learnerIdDariKode(kode)
  const r = (learnerId ? await ringkasanUntukAdmin(learnerId) : null)?.r ?? null
  const tka = r?.tanggalTka ? tanggalPanjang(r.tanggalTka) : null

  const lewat = r?.hariLagi !== null && r?.hariLagi !== undefined && r.hariLagi <= 0
  if (!r || !r.trialSampai || HARGA_PAKET === null || lewat) {
    return (
      <Kartu className="space-y-2">
        <p className="text-base font-extrabold text-slate-900">{lewat ? 'Paket ini sudah berakhir' : r && !r.trialSampai ? `Paket ${namaPendek} sudah aktif` : 'Belum perlu membayar'}</p>
        <p className="text-base leading-relaxed text-slate-700">
          {lewat ? 'TKA sudah berlangsung, jadi tidak ada yang perlu dibayar.' : r && !r.trialSampai ? `Tidak ada yang perlu dibayar lagi${tka ? ` sampai TKA ${tka}` : ''}.` : 'Mulai masa gratisnya dulu di halaman Persiapan TKA. Cara bayar muncul di sini sesudahnya.'}
        </p>
        <a href={tautanWaAdmin(`Halo Bimbel Tera, saya orang tua ${nama} (kode peserta ${kode}). Saya ingin bertanya tentang paket Persiapan TKA.`)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-base font-bold text-tera-tua underline underline-offset-4">
          Tanya admin
        </a>
      </Kartu>
    )
  }

  const pesan = `Halo Bimbel Tera, saya orang tua ${nama} (kode peserta ${kode}). Saya sudah membayar paket Persiapan TKA Matematika ${rupiah(HARGA_PAKET)}. Berikut bukti pembayarannya.`
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl leading-tight text-slate-900">Lanjutkan Persiapan TKA {namaPendek}</h2>
        <p className="mt-1 text-base leading-relaxed text-slate-700">Latihan harian Matematika SD dan Tes Perkembangan{tka ? `, sampai TKA ${tka}` : ''}. Belum termasuk Bahasa Indonesia.</p>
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
          <b>Pembayaran tidak dapat dikembalikan.</b> Pastikan {namaPendek} cocok dengan latihannya selama masa gratis.{r.hariLagi !== null ? ` TKA tinggal ${r.hariLagi} hari lagi.` : ''}
        </p>
      </Kartu>

      <Kartu className="space-y-3">
        <p className="text-base font-extrabold text-slate-900">Bayar dengan QRIS</p>
        <a href={QRIS.gambar} download="QRIS-Bimbel-Tera.png" className="block" aria-label="Simpan gambar QRIS">
          <Image src={QRIS.gambar} alt={`Kode QRIS ${rupiah(QRIS.nominal)} atas nama ${QRIS.nama}`} width={826} height={826} priority unoptimized className="mx-auto h-auto w-full max-w-64" />
        </a>
        <p className="text-center text-sm font-bold text-slate-900">{QRIS.nama}</p>
        <p className="text-sm leading-relaxed text-slate-700">
          Jumlah <b>{rupiah(QRIS.nominal)}</b> langsung muncul saat dipindai. Periksa nama penerimanya sebelum membayar. Memakai HP yang sama? Ketuk gambarnya untuk menyimpan, lalu pilih dari galeri di aplikasi bank atau dompet digital.
        </p>
        <a href={QRIS.gambarAsli} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-sm font-bold text-tera-tua underline underline-offset-4">
          Kodenya ditolak? Pakai QRIS tanpa jumlah
        </a>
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

      <Kartu className="space-y-2">
        <p className="text-base font-extrabold text-slate-900">Setelah membayar</p>
        <p className="text-base leading-relaxed text-slate-700">Kirim bukti pembayarannya ke admin. Paket dilanjutkan setelah admin memeriksa uangnya masuk, dan latihannya mulai dari tempat terakhir.</p>
      </Kartu>

      <a href={tautanWaAdmin(pesan)} target="_blank" rel="noopener noreferrer" className="block">
        <TombolTebing kelas="w-full">Kirim bukti lewat WhatsApp</TombolTebing>
      </a>
    </div>
  )
}
