import Link from 'next/link'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { nomorTesDari } from '@/lib/persiapan-tka/judul-tes'
import { pilihTryOutBersama, type TryOutBersama } from '@/lib/tryout/bersama'
import { entriJadwalAktif, jadwalSudahDikirim, learnerDariKode } from '@/lib/tryout/jadwal'
import { infoPaket } from '@/lib/tryout/paket'
import { KARTU_TKA_TEKAN } from './gaya'
import PanahKartu from './PanahKartu'

/** `dari=siaptka`: panah kembalinya ke beranda SiapTKA, dan halamannya tidak memulangkan anak ke layar hasil Try Out 1. */
const ALAMAT = '/umum/tryout?dari=siaptka'

export function IsiKartuBersama({ t }: { t: TryOutBersama }) {
  return (
    <Link href={ALAMAT} className={`flex items-center gap-3 px-5 py-4 ${KARTU_TKA_TEKAN}`}>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="text-sm font-bold text-slate-600">Try out bersama</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${t.terbuka ? 'bg-tera text-white' : 'bg-slate-200 text-slate-700'}`}>{t.label}</span>
        </span>
        <span className="mt-1.5 block text-base font-extrabold leading-snug text-slate-900">{t.mapel}</span>
        <span className="mt-0.5 block text-sm leading-[22px] text-slate-700">{t.waktu.map((x) => <span key={x} className="block">{x}</span>)}</span>
      </span>
      <PanahKartu />
    </Link>
  )
}

/**
 * Try out yang dijadwalkan admin untuk semua peserta SD. Tidak ada jadwal, atau bacaannya gagal: tidak ada kartu.
 * `hanyaTerbuka`: tugas utama layarnya juga try out, jadi yang belum dibuka tidak ditampilkan supaya anak tidak melihat dua try out.
 */
export default async function KartuBersama({ kode, hanyaTerbuka = false }: { kode: string; hanyaTerbuka?: boolean }) {
  const t = await muat(kode)
  return t && (t.terbuka || !hanyaTerbuka) && <IsiKartuBersama t={t} />
}

async function muat(kode: string): Promise<TryOutBersama | null> {
  try {
    const sekarang = new Date().getTime()
    const entri = await entriJadwalAktif()
    // Hampir selalu hanya jadwal lama: berhenti di sini, tanpa bacaan lain.
    if (!entri.some((e) => e.bukaPada && (!e.tutupPada || Date.parse(e.tutupPada) > sekarang))) return null
    const [{ data }, dikirim] = await Promise.all([
      createAdminClient().from('quizzes').select('id, title, settings').in('id', [...new Set(entri.map((e) => e.quizId))]).eq('kind', 'tryout').eq('status', 'published').not('share_code', 'is', null),
      learnerDariKode(kode).then(jadwalSudahDikirim),
    ])
    const kuis = new Map(((data ?? []) as { id: string; title: string; settings: Record<string, unknown> | null }[]).filter((q) => !q.title.startsWith('Cek Akhir') && nomorTesDari(q.title) === null).map((q) => [q.id, infoPaket(q.title, q.settings)]))
    const paket = entri.flatMap((e) => {
      const q = kuis.get(e.quizId)
      return q ? [{ ...e, mapel: q.mapel, jenjang: q.jenjang }] : []
    })
    return pilihTryOutBersama(paket, { jenjang: 'SD', dikirim: new Set(dikirim.map((d) => d.id)), sekarang })
  } catch {
    return null
  }
}
