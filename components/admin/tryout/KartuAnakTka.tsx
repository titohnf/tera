import TombolPesanWa from '@/components/admin/TombolPesanWa'
import PesanTrialAdmin, { type KeadaanPesan } from '@/components/persiapan/PesanTrialAdmin'
import { buktiBelumMasukTka, catatPembayaranTka, ubahRencanaTka } from '@/lib/actions/admin/peserta-tryout'
import { METODE } from '@/lib/persiapan-tka/pembayaran'
import { HARGA_PAKET } from '@/lib/persiapan-tka/trial'
import type { Tahap } from '@/lib/persiapan-tka/tahap'

export interface AnakTka {
  id: string
  nama: string
  ket: string
  kode: string | null
  wa: string | null
  penguji: boolean
  rencana: 'aktif' | 'jeda' | null
  tahap: Tahap
  /** Satu baris keadaan sekarang, mis. "3 hari latihan, 27 soal · Belum bayar, masa gratis sampai …". */
  keadaan: string
  hariIni: string
  /** Kapan tiap pesan terakhir dibuka admin. */
  dibuka: Record<string, string>
  lunas: string | null
  pesan: KeadaanPesan | null
  pesanNilai: string | null
  pesanIngat: string | null
  pesanKemajuan: string | null
  bantu: string[]
  bisaBayar: boolean
}

const TOMBOL = 'rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-slate-50'

/** Satu anak di halaman SiapTKA admin: satu baris yang bisa dibuka, isinya hanya tindakan untuk tahapnya. */
export default function KartuAnakTka({ a }: { a: AnakTka }) {
  const wa = (teks: string) => `https://wa.me/${a.wa}?text=${encodeURIComponent(teks)}`
  const giliran = a.pesan?.sekarang && !a.dibuka[a.pesan.sekarang.kunci] ? a.pesan.sekarang.judul : null
  return (
    <details id={`anak-${a.id}`} className="group">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4 hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block font-medium text-gray-900">{a.nama}</span>
          <span className="block text-sm text-gray-600">{a.keadaan}</span>
        </span>
        <span className="flex items-center gap-3 text-sm">
          {giliran && <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-medium text-blue-800">Kirim: {giliran}</span>}
          {!a.wa && <span className="text-amber-800">Nomor WA belum diisi</span>}
          <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </summary>
      <div className="space-y-3 px-5 pb-5 text-sm">
        <p className="text-gray-600">{a.ket}{a.kode && <> · kode <span className="font-mono font-semibold tracking-widest text-gray-900">{a.kode}</span></>}</p>

        {a.tahap === 'periksa' && (
          <form action={buktiBelumMasukTka} className="flex flex-wrap items-center gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
            <input type="hidden" name="learner_id" value={a.id} />
            <span className="font-medium">Orang tua sudah mengirim bukti bayar. Cocokkan dengan rekening, lalu catat di bawah.</span>
            <button type="submit" className="rounded-lg border border-amber-400 bg-white px-3 py-1.5 font-medium">Uangnya belum masuk</button>
          </form>
        )}

        {/* Hanya masa gratis yang sudah berjalan (atau daftar tanpa masa gratis) yang bisa dilanjutkan dengan pembayaran.
            Tertutup selama belum ada bukti, supaya isian awalnya tidak terbaca sebagai catatan pembayaran. */}
        {a.bisaBayar && (
          <details open={a.tahap === 'periksa'}>
          <summary className={`w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden ${TOMBOL}`}>Catat pembayaran</summary>
          <form action={catatPembayaranTka} className="mt-2 flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="w-full text-gray-700">Isi hanya kalau uangnya sudah terlihat di rekening. Sesudah dicatat, latihannya terbuka sampai TKA.</p>
            <input type="hidden" name="learner_id" value={a.id} />
            <label className="text-gray-700">
              Jumlah (Rp)
              <input name="nominal" required inputMode="numeric" defaultValue={HARGA_PAKET ?? ''} className="mt-1 block w-28 rounded-lg border border-slate-300 bg-white px-3 py-1.5" />
            </label>
            <label className="text-gray-700">
              Cara
              <select name="metode" defaultValue="transfer" className="mt-1 block rounded-lg border border-slate-300 bg-white px-3 py-1.5">
                {Object.entries(METODE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
            <label className="text-gray-700">
              Tanggal bayar
              <input name="tanggal" type="date" required defaultValue={a.hariIni} max={a.hariIni} className="mt-1 block rounded-lg border border-slate-300 bg-white px-3 py-1.5" />
            </label>
            <button type="submit" className="rounded-lg bg-green-600 px-3 py-2 font-medium text-white hover:bg-green-700">Uang sudah masuk, lanjutkan paket</button>
          </form>
          </details>
        )}
        {a.lunas && <p className="font-medium text-green-700">{a.lunas}</p>}

        {a.wa && a.pesanIngat && <TombolPesanWa href={wa(a.pesanIngat)} learnerId={a.id} kunci="ingat-to1" nama="Pengingat" dibuka={a.dibuka['ingat-to1'] ?? null}>Kirim pengingat Try Out 1 lewat WhatsApp</TombolPesanWa>}
        {a.wa && a.pesanNilai && <TombolPesanWa href={wa(a.pesanNilai)} learnerId={a.id} kunci="nilai" nama="Pesan 1" dibuka={a.dibuka.nilai ?? null}>Pesan 1: kirim nilai try out lewat WhatsApp</TombolPesanWa>}
        {a.wa && a.pesanKemajuan && <TombolPesanWa href={wa(a.pesanKemajuan)} learnerId={a.id} kunci="kemajuan" nama="Ringkasan" dibuka={a.dibuka.kemajuan ?? null}>Kirim ringkasan kemajuan lewat WhatsApp</TombolPesanWa>}
        {a.pesan && <PesanTrialAdmin t={a.pesan} wa={a.wa} learnerId={a.id} dibuka={Object.fromEntries(a.pesan.pesan.map((x) => [x.kunci, a.dibuka[x.kunci] ?? null]))} />}

        {a.bantu.length > 0 && (
          <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-slate-900">
            <p className="font-medium">Perlu dibantu. Topik ini diganti dulu karena hasilnya belum membaik:</p>
            <ul className="mt-1 list-disc pl-5">{a.bantu.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        )}

        {a.tahap !== 'belum_tryout' && (
          <form action={ubahRencanaTka} className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
            <input type="hidden" name="learner_id" value={a.id} />
            {a.rencana === null && (
              <>
                <button name="aksi" value="trial" type="submit" className="rounded-lg bg-blue-600 px-3 py-1.5 font-medium text-white hover:bg-blue-700">Siapkan rencana latihannya</button>
                <button name="aksi" value="buka" type="submit" className={TOMBOL}>Buka penuh tanpa bayar</button>
              </>
            )}
            {a.rencana === 'aktif' && <button name="aksi" value="jeda" type="submit" className={TOMBOL}>Jeda latihan</button>}
            {a.rencana === 'jeda' && <button name="aksi" value="buka" type="submit" className={TOMBOL}>Buka lagi</button>}
          </form>
        )}
      </div>
    </details>
  )
}
