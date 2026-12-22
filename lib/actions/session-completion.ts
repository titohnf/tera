'use server'

import { ambilTautanLainSesi, pembahasanSah } from '@/lib/tautan-sesi'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUser } from '@/lib/supabase/get-user'
import { rosterForSession } from '@/lib/enrollment'
import { materiKurikulumSesi } from '@/lib/materi-sesi'
import { CUSTOM_TOPIC_KEY } from '@/lib/latihan-soal-topics'

/**
 * Boleh melihat / memicu penyelesaian sesi ini?
 *
 * Berkas ini `'use server'`, jadi setiap fungsi yang diekspornya adalah titik
 * masuk yang bisa dipanggil siapa pun yang punya sesi login — id server action
 * bukan rahasia dari orang yang bisa memuat bundel halaman. Sebelumnya
 * keduanya berjalan dengan service role tanpa satu pun pemeriksaan, dan
 * `checkAndCompleteSession()` MENGUBAH status sesi. Yang menahannya hanya
 * kebetulan bahwa tidak ada orang tak dikenal yang punya akun — persis asumsi
 * yang gugur begitu pendaftaran mandiri dibuka.
 *
 * Tidak memakai `isSessionTutor()`: fungsi itu mengunci sesi yang payroll-nya
 * sudah disetujui, sedangkan halaman tutor memanggil pemeriksa ini justru untuk
 * MENAMPILKAN keadaan sesi lama. Yang dibutuhkan di sini cuma "sesi ini memang
 * urusanmu".
 */
async function bolehLihatSesi(
  admin: ReturnType<typeof createAdminClient>,
  sessionId: string,
): Promise<boolean> {
  const user = await getUser()
  if (!user) return false

  const { data: profile } = await admin.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role === 'admin') return true

  const { data: session } = await admin
    .from('sessions')
    .select('tutor_id')
    .eq('id', sessionId)
    .single()
  return session?.tutor_id === user.id
}

/**
 * Sejak kapan pembahasan soal ikut menahan penyelesaian jurnal.
 *
 * Aturan ini lahir September 2026, dan sesi-sesi sebelumnya sudah lama selesai
 * dan digaji. Menagihkannya surut berarti ratusan sesi lama serentak berubah
 * jadi "belum lengkap" — panel review payroll-nya tersembunyi, dan tutor
 * diminta melengkapi pekerjaan yang saat dikerjakan memang belum diminta.
 * Jadi batas ini tanggal, bukan sakelar.
 *
 * Waktunya +07:00 karena `scheduled_at` selalu dibaca orang sebagai jam
 * setempat: sesi 1 September pagi harus jatuh di sisi "wajib", dan dengan UTC
 * sesi sebelum pukul 07.00 justru jatuh ke sisi sebelumnya.
 */
const PEMBAHASAN_WAJIB_SEJAK = new Date('2026-09-01T00:00:00+07:00')

/**
 * Sejak kapan pembahasan ujian Misi ditagih tanpa menunggu ada nilai.
 *
 * Nilai ujian Misi datang dari siswa (hasil ujiannya di Misi), bukan dari
 * tutor, jadi nilai kosong tidak boleh menahan jurnal: tutor tidak bisa
 * memaksa siswa mengerjakan ujian. Pembahasannya pekerjaan tutor sendiri,
 * maka ditagih untuk setiap ujian Misi di sesi yang siswanya hadir — walau
 * nilainya belum ada. Sebelumnya hanya ditagih setelah ada nilai (sesi 18 Des
 * 2026 lolos review dengan ujian yang belum dikerjakan dan tanpa pembahasan).
 * Tidak surut: sesi sebelum tanggal ini memakai aturan lama.
 */
const PEMBAHASAN_UJIAN_TANPA_NILAI_SEJAK = new Date('2026-12-01T00:00:00+07:00')

/** Tautan yang benar-benar terisi, bukan sekadar kolom yang ada. */
function adaTautan(url: string | null | undefined): boolean {
  return !!url?.trim()
}

export type CompletionCheck = {
  studentCount: number
  hasTopic: boolean
  attendanceCount: number
  presentLateCount: number
  notesCount: number
  materialsCount: number
  /**
   * Materi kurikulum untuk topik sesi ini — yang muncul sendiri untuk murid dan
   * yang membuat kolom lampiran tutor terkunci. Tidak pernah berupa baris
   * `materials`, jadi harus dihitung terpisah.
   */
  materiKurikulumCount: number
  assessmentsCount: number
  gradedCount: number
  /** Jumlah nilai yang wajib terisi = jumlah asesmen × siswa yang hadir/telat */
  gradesRequired: number
  /** Topik yang latihan soalnya lengkap (link soal + pembahasan yang berbeda dari soalnya). Pembahasan asesmen opsional, tidak dihitung. */
  pembahasanCount: number
  /** Berapa yang seharusnya ada: satu per topik sesi. */
  pembahasanRequired: number
  /**
   * Angka untuk TAMPILAN butir Asesmen: seluruh asesmen (termasuk ujian Misi)
   * dikali siswa hadir, dan nilai yang sudah terisi. Bukan syarat selesai; itu
   * tetap `gradedCount`/`gradesRequired`, yang tidak menagih nilai ujian.
   */
  gradedTampil: number
  gradesRequiredTampil: number
  /** Asesmen ujian Misi yang pembahasannya belum diisi (sejak PEMBAHASAN_UJIAN_TANPA_NILAI_SEJAK, nilai kosong pun ditagih). */
  ujianTanpaPembahasan: number
  /** Sesi ini sudah kena aturan pembahasan? Lihat PEMBAHASAN_WAJIB_SEJAK. */
  pembahasanWajib: boolean
  hasAllAttendance: boolean
  hasAllNotes: boolean
  hasMaterials: boolean
  hasAssessments: boolean
  hasPembahasan: boolean
  canComplete: boolean
}

export async function getSessionCompletionStatus(sessionId: string): Promise<CompletionCheck | null> {
  const admin = createAdminClient()
  if (!(await bolehLihatSesi(admin, sessionId))) return null

  const { data: session } = await admin
    .from('sessions')
    .select('id, status, topic, class_id, scheduled_at, curriculum_topic_id, selected_cp_ids, cp_urls, cp_pembahasan_urls, custom_learning_outcomes')
    .eq('id', sessionId)
    .single()

  if (!session) return null

  const [
    { data: enrollments },
    { count: attendanceCount },
    { data: presentLateAttendances },
    { data: notedStudents },
    { count: materialsCount },
    { data: assessmentList },
  ] = await Promise.all([
    // Jumlah siswa yang dinilai per sesi ini, bukan seluruh anggota kelas:
    // siswa yang baru bergabung setelah sesi ini tidak boleh ikut menahan
    // penyelesaian sesi karena presensinya kosong.
    admin.from('class_students').select('enrolled_at, unenrolled_at, is_active').eq('class_id', session.class_id),
    admin.from('attendances').select('*', { count: 'exact', head: true }).eq('session_id', sessionId),
    admin.from('attendances').select('student_id').eq('session_id', sessionId).in('status', ['present', 'late']),
    // A student may have up to one note per category — count distinct students, not rows
    admin.from('performance_notes').select('student_id').eq('session_id', sessionId),
    admin.from('materials').select('*', { count: 'exact', head: true }).eq('session_id', sessionId),
    admin.from('assessments').select('id, link_url, pembahasan_url, quiz_id, topik_id').eq('session_id', sessionId),
  ])

  // Materi yang datang dari Kurikulum tidak pernah menjadi baris `materials`:
  // begitu topiknya bermateri, `MaterialUploader` justru MENGUNCI kolom lampiran
  // dan memberi tahu tutor bahwa bahannya sudah otomatis muncul untuk murid.
  // Menghitung baris `materials` saja karena itu menagih tutor atas pekerjaan
  // yang sengaja dilarang dikerjakannya — lencana "Materi" merah selamanya, dan
  // sesi yang tidak pernah bisa diselesaikan.
  const materiKurikulum = await materiKurikulumSesi(
    admin,
    session.curriculum_topic_id ?? null,
    session.selected_cp_ids ?? [],
  )
  const notesCount = new Set((notedStudents ?? []).map(n => n.student_id)).size

  const sc = rosterForSession(enrollments ?? [], session.scheduled_at).length
  // Asesmen ujian Misi dimiliki sistem (`topik_id` terisi, migrasi 217): nilainya
  // datang dari hasil ujian siswa di Misi, dan ujian baru terbuka setelah
  // latihan tuntas. Banyak sesi karenanya belum punya nilai ujian, dan menagih
  // nilai untuk semua siswa membuat sesi itu tak pernah bisa selesai. Asesmen ini
  // tetap dihitung sebagai asesmen, tetapi tidak ikut tagihan nilai.
  const asesmenSistem = (assessmentList ?? []).filter(a => a.topik_id)
  const assessmentIds = (assessmentList ?? []).filter(a => !a.topik_id).map(a => a.id)
  const assessmentsCount = (assessmentList ?? []).length
  const presentLateIds = (presentLateAttendances ?? []).map(a => a.student_id)
  const presentLateCount = presentLateIds.length

  // Only students who actually attended need a score — an absent student has
  // nothing to be assessed on, so their blank row must not block completion.
  let gradedCount = 0
  if (assessmentIds.length > 0 && presentLateCount > 0) {
    const { count } = await admin
      .from('assessment_results')
      .select('*', { count: 'exact', head: true })
      .in('assessment_id', assessmentIds)
      .in('student_id', presentLateIds)
      .not('score', 'is', null)
    gradedCount = count ?? 0
  }
  const gradesRequired = assessmentIds.length * presentLateCount

  // Pembahasan asesmen opsional: asesmen menguji, bukan mengajari, jadi tutor
  // boleh mengisinya tapi tidak ditagih. Yang wajib adalah latihan soal: SETIAP
  // topik sesi harus punya link soal DAN link pembahasannya. Pembahasan tanpa
  // soal tidak berarti apa-apa, jadi satu topik baru terhitung bila keduanya
  // terisi.
  //
  // Daftar topiknya dibangun sama persis dengan kartu di `LatihanSoalTab`
  // (CP terpilih yang punya capaian, dikelompokkan per topik, ditambah satu
  // kartu 'custom' untuk CP bebas kelas privat) — kunci yang beda berarti
  // topik yang ditagih tapi tidak punya kolom untuk diisi.
  const cpUrls: Record<string, string> = session.cp_urls ?? {}
  const cpPembahasanUrls: Record<string, string> = session.cp_pembahasan_urls ?? {}

  const selectedCpIds: string[] = session.selected_cp_ids ?? []
  const { data: cpRows } = selectedCpIds.length > 0
    ? await admin
        .from('curriculum_topics')
        .select('id, group_id, learning_outcomes')
        .in('id', selectedCpIds)
    : { data: [] as { id: string; group_id: string | null; learning_outcomes: string | null }[] }
  // Topik Misi dikerjakan siswa di Misi (latihan C1-C6), jadi tidak punya link
  // soal maupun pembahasan yang bisa ditagih ke tutor. Dikenali dari `topik_id`
  // di grupnya.
  const grupCp = [...new Set((cpRows ?? []).map(r => r.group_id).filter((g): g is string => !!g))]
  const { data: grupMisi } = grupCp.length > 0
    ? await admin.from('curriculum_topic_groups').select('id').in('id', grupCp).not('topik_id', 'is', null)
    : { data: [] as { id: string }[] }
  const idGrupMisi = new Set((grupMisi ?? []).map(g => g.id))
  const kunciTopik = new Set<string>(
    (cpRows ?? [])
      .filter(r => r.learning_outcomes && !(r.group_id && idGrupMisi.has(r.group_id)))
      .map(r => r.group_id ?? r.id),
  )
  const customOutcomes: string[] = session.custom_learning_outcomes ?? []
  if (customOutcomes.some(t => t?.trim())) kunciTopik.add(CUSTOM_TOPIC_KEY)

  const pembahasanRequired = kunciTopik.size
  // Pembahasan yang sama dengan soalnya, dengan Materi/asesmen sesi ini (tempat
  // tutor melampirkan Bank Soal), atau yang bukan tautan sungguhan (`tes.com`)
  // bukan pembahasan. Dibandingkan lewat ID berkas, bukan teks URL — lihat
  // `lib/tautan-sesi.ts`.
  const tautanLain = await ambilTautanLainSesi(admin, sessionId)
  const pembahasanCount = [...kunciTopik]
    .filter(key => adaTautan(cpUrls[key]) && adaTautan(cpPembahasanUrls[key])
      && pembahasanSah(cpPembahasanUrls[key], cpUrls[key], tautanLain)).length

  const pembahasanWajib = new Date(session.scheduled_at) >= PEMBAHASAN_WAJIB_SEJAK
  // Tanpa topik, 0 dari 0 bukan "lengkap": belum ada yang bisa ditagih. Butir
  // ini baru boleh hijau setelah topik dipilih (topik Misi memang 0 dari 0:
  // latihannya dikerjakan di Misi, tidak ada tautan untuk ditagih).
  const hasPembahasan = !!(session.topic?.trim()) && pembahasanCount >= pembahasanRequired

  // Asesmen dari Sora (`quiz_id` terisi) dikerjakan di Belajar, jadi tidak punya
  // tautan dan tidak boleh ditagih satu.
  // Asesmen ujian Misi juga tanpa tautan: dikerjakan di Misi.
  const asesmenTanpaLink = (assessmentList ?? []).filter(a => !a.quiz_id && !a.topik_id && !adaTautan(a.link_url)).length

  // Pembahasan ujian Misi wajib, tetapi hanya bila sudah ada siswa hadir yang
  // ujian: tanpa nilai tidak ada yang perlu dibahas. Pembahasan latihan C1-C6
  // tidak ditagih sama sekali.
  let ujianTanpaPembahasan = 0
  let ujianBernilai = 0
  if (asesmenSistem.length > 0 && presentLateIds.length > 0) {
    const { data: nilaiUjian } = await admin
      .from('assessment_results')
      .select('assessment_id')
      .in('assessment_id', asesmenSistem.map(a => a.id))
      .in('student_id', presentLateIds)
      .not('score', 'is', null)
    ujianBernilai = (nilaiUjian ?? []).length
    const adaNilai = new Set((nilaiUjian ?? []).map(r => r.assessment_id))
    const tanpaNilaiJugaDitagih = new Date(session.scheduled_at) >= PEMBAHASAN_UJIAN_TANPA_NILAI_SEJAK
    ujianTanpaPembahasan = asesmenSistem
      .filter(a => (tanpaNilaiJugaDitagih || adaNilai.has(a.id)) && !adaTautan(a.pembahasan_url)).length
  }

  const hasTopic = !!(session.topic?.trim())
  const hasAllAttendance = (attendanceCount ?? 0) >= sc && sc > 0
  // Notes required for present/late students; skip only if attendance is fully submitted and none are present/late
  const hasAllNotes = !hasAllAttendance
    ? false
    : presentLateCount === 0
      ? true
      : notesCount >= presentLateCount
  const hasMaterials = (materialsCount ?? 0) + materiKurikulum.length >= 1
  // Mirrors the notes rule: needs at least 1 assessment with every attending
  // student graded, and is skipped entirely when nobody attended.
  const hasAssessments = !hasAllAttendance
    ? false
    : presentLateCount === 0
      ? true
      : assessmentsCount >= 1 && gradedCount >= gradesRequired
        // Link soal asesmen wajib sejak PEMBAHASAN_WAJIB_SEJAK; sesi lama
        // yang asesmennya tanpa link tidak ikut menjadi belum lengkap.
        && (!pembahasanWajib || asesmenTanpaLink === 0)
  const canComplete = hasTopic && hasAllAttendance && hasAllNotes && hasMaterials && hasAssessments
    && (!pembahasanWajib || (hasPembahasan && ujianTanpaPembahasan === 0))

  return {
    studentCount: sc,
    hasTopic,
    attendanceCount: attendanceCount ?? 0,
    presentLateCount,
    notesCount,
    materialsCount: materialsCount ?? 0,
    materiKurikulumCount: materiKurikulum.length,
    assessmentsCount,
    gradedCount,
    gradesRequired,
    pembahasanCount,
    pembahasanRequired,
    ujianTanpaPembahasan,
    gradedTampil: gradedCount + ujianBernilai,
    gradesRequiredTampil: assessmentsCount * presentLateCount,
    pembahasanWajib,
    hasAllAttendance,
    hasAllNotes,
    hasMaterials,
    hasAssessments,
    hasPembahasan,
    canComplete,
  }
}

/**
 * Auto-complete a session when all required items are filled:
 * topic, attendance for every student, notes for every student,
 * at least 1 material, and at least 1 assessment.
 */
export async function checkAndCompleteSession(sessionId: string) {
  const admin = createAdminClient()
  if (!(await bolehLihatSesi(admin, sessionId))) return

  const check = await getSessionCompletionStatus(sessionId)
  if (!check?.canComplete) return

  const { data: session } = await admin
    .from('sessions')
    .select('status')
    .eq('id', sessionId)
    .single()

  if (!session) return
  if (session.status === 'completed' || session.status === 'cancelled') return

  await admin
    .from('sessions')
    .update({ status: 'completed', updated_at: new Date().toISOString() })
    .eq('id', sessionId)
}
