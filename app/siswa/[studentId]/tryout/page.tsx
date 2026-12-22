import { anakOrRedirect } from '@/lib/keluarga'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/server-admin'
import DaftarTryOut, { paketTryOutTerbit } from '@/components/tryout/DaftarTryOut'
import type { HasilTryOut } from '@/components/tryout/HasilPeserta'
import TautanLaporan from '@/components/tryout/TautanLaporan'
import { muatNilaiAnak } from '@/lib/tryout/hasil-anak'
import { jenjangAnak } from '@/lib/tryout/jenjang-anak'
import { kodeAnak } from '@/lib/tryout/kode-anak'
import { jadwalSudahDikirim } from '@/lib/tryout/jadwal'

export const metadata = { title: 'Try Out' }
export const dynamic = 'force-dynamic'

/** Try Out untuk siswa bimbel yang masuk dengan kode: daftar per jenjang dengan tombol Mulai berjadwal. */
export default async function TryOutSiswaPage({ params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params
  await anakOrRedirect(studentId)
  const jenjang = await jenjangAnak(studentId)
  // Hanya try out yang ditujukan untuk jenjang anak ini; kelas yang belum diisi menampilkan semuanya.
  const paket = (await paketTryOutTerbit(await createClient())).filter((p) => !jenjang || p.jenjang === jenjang || p.jenjang === 'Lainnya')
  const kode = await kodeAnak(studentId)
  // Akun penguji: tombol Mulai tidak menunggu jadwal (kartu tetap dikelompokkan menurut jadwal).
  const penguji = kode ? ((await (await createClient()).rpc('peserta_penguji', { p_kode: kode.kode })).data === true) : false

  // Yang sudah dikirim ditandai "sudah mengerjakan"; hasilnya dibuka admin kemudian.
  const selesai = new Map<string, boolean>()
  if (kode) {
    const { data } = await createAdminClient()
      .from('attempts')
      .select('quiz_id, quizzes!inner(kind, settings)')
      .eq('learner_id', kode.learnerId)
      .not('submitted_at', 'is', null)
      .is('jadwal_paket_id', null)
      .eq('quizzes.kind', 'tryout')
    for (const r of (data ?? []) as unknown as { quiz_id: string; quizzes: { settings: { hasil_dibuka?: boolean } | null } }[]) {
      selesai.set(r.quiz_id, selesai.get(r.quiz_id) === true || r.quizzes?.settings?.hasil_dibuka === true)
    }
  }
  const hasil: HasilTryOut = {
    nama: null,
    paket: [...selesai].filter(([, buka]) => buka).map(([quiz_id]) => ({ quiz_id }) as unknown as HasilTryOut['paket'][number]),
    menunggu: [...selesai].filter(([, buka]) => !buka).map(([quiz_id]) => ({ quiz_id, judul: '' })),
  }

  return (
    <div className="space-y-5">
      {/* Selalu tampil: `hasil` di atas hanya mengenal percobaan tanpa jadwal, sedangkan laporan juga memuat percobaan di jadwal.
          Bila belum ada hasil yang dibuka, halaman laporannya sendiri menjelaskannya. */}
      <TautanLaporan href={`/siswa/${studentId}/tryout/laporan`} />
      <DaftarTryOut
        paket={paket}
        hasil={hasil}
        petunjukMasuk="Tekan Mulai, periksa datamu, lalu kerjakan."
        hrefHasil={(id, j) => `/siswa/${studentId}/tryout/${id}${j ? `?j=${j}` : ''}`}
        kode={kode?.kode}
        lewatiJadwal={penguji}
        nilai={await muatNilaiAnak(studentId)}
        selesaiJadwal={await jadwalSudahDikirim(kode?.learnerId)}
      />
    </div>
  )
}
