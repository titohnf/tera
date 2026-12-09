import { createClient } from '@/lib/supabase/server'

type Baris = { group_id: string; kartu: string; dicoba: number | string; salah: number | string; terakhir_pada: string }

/**
 * Bagian materi yang sering membuat siswa salah, dari soal "Coba jawab" di materi Tera (migrasi 275).
 *
 * Catatan belajar, bukan nilai: tidak ikut penguasaan topik dan tidak memengaruhi gerbang paket apa
 * pun. Dipakai di portal keluarga dan di halaman siswa milik tutor. Dibaca lewat client SESI
 * (bukan service role) karena `ringkasan_jawaban_coba()` menimbang siapa pembacanya lewat
 * `practice_actor()` — keluarga anak itu, tutor yang mengajarnya, atau admin.
 */
export default async function KartuJawabanCoba({ learnerId }: { learnerId: string | null }) {
  if (!learnerId) return null
  const supabase = await createClient()
  const { data } = await supabase.rpc('ringkasan_jawaban_coba', { p_learner_id: learnerId, p_group_id: null })
  const baris = ((data as Baris[] | null) ?? []).map(b => ({
    ...b,
    dicoba: Number(b.dicoba),
    salah: Number(b.salah),
  }))
  if (baris.length === 0) return null

  const idTopik = [...new Set(baris.map(b => b.group_id))]
  const { data: topik } = await supabase.from('curriculum_topic_groups').select('id, topic, grade_level').in('id', idTopik)
  const nama = new Map((topik ?? []).map(t => [t.id as string, `${t.topic as string} · ${t.grade_level as string}`]))

  // Per topik; di dalamnya yang paling sering salah di atas. Topik yang punya kartu bermasalah naik lebih dulu.
  const perTopik = new Map<string, typeof baris>()
  for (const b of baris) perTopik.set(b.group_id, [...(perTopik.get(b.group_id) ?? []), b])
  const urut = [...perTopik.entries()]
    .map(([id, isi]) => ({
      id,
      isi: [...isi].sort((a, b) => b.salah / b.dicoba - a.salah / a.dicoba || b.salah - a.salah),
    }))
    .sort((a, b) => Math.max(...b.isi.map(x => x.salah / x.dicoba)) - Math.max(...a.isi.map(x => x.salah / x.dicoba)))

  return (
    <section className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200/60">
      <h2 className="text-base font-semibold text-gray-900">Bagian materi yang masih sulit</h2>
      <p className="mt-0.5 text-xs text-gray-500">
        Dari soal “Coba jawab” saat membaca materi. Hanya catatan belajar, bukan nilai.
      </p>
      <div className="mt-3 space-y-4">
        {urut.map(t => (
          <div key={t.id}>
            <p className="text-sm font-medium text-gray-900">{nama.get(t.id) ?? 'Topik'}</p>
            <ul className="mt-1 divide-y divide-slate-100">
              {t.isi.map(k => {
                const sering = k.salah > 0 && k.salah / k.dicoba >= 0.5
                return (
                  <li key={k.kartu} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <span className="min-w-0 text-gray-700">{k.kartu}</span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        k.salah === 0
                          ? 'bg-emerald-50 text-emerald-700'
                          : sering
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-gray-600'
                      }`}
                    >
                      {k.salah === 0 ? `${k.dicoba}× benar` : `salah ${k.salah} dari ${k.dicoba}`}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
