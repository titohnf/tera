'use server'

import { redirect } from 'next/navigation'
import { belajarContext } from '@/lib/belajar/konteks'
import { allowedCurriculumGradeLevels } from '@/lib/curriculum-grade'
import { SEMUA_KELAS } from '@/lib/curriculum-config'
import { createClient } from '@/lib/supabase/server'
import { materiMapel } from '@/lib/belajar/materi'
import type { MateriTopik } from '@/lib/belajar/sematan'
import {
  bukaPaket,
  keadaanPaket,
  jawabSoal,
  kunciPaket,
  paketSesi,
  type PaketTopik,
  pemilikSesi,
  topikLatihan,
  tutupSesi,
  type HasilJawab,
  type JejakButir,
  type TopikLatihan,
} from '@/lib/belajar/sesi'
import {
  bukaPaketTopik,
  keadaanPaketTopik,
  kunciPaketTopik,
  paketTopikSesi,
  type PaketPeta,
} from '@/lib/belajar/topik-peta'
import { langkahTopik } from '@/lib/belajar/langkah'

/**
 * Aksi permukaan belajar — tipis dengan sengaja.
 *
 * Tiap aksi menetapkan ulang "atas nama siapa" sebelum berbuat apa pun, dan
 * TIDAK pernah menerima learner id dari pemanggilnya. Yang boleh datang dari
 * browser cuma id anak (`anak`) dan id sesi — keduanya diperiksa ulang di
 * database, oleh `practice_start_as_child()` dan `practice_actor()`. Server
 * action adalah endpoint HTTP seperti yang lain: siapa pun yang punya sesi
 * login bisa memanggilnya dengan argumen karangan sendiri.
 */

/**
 * Topik satu mapel beserta materinya, dalam satu perjalanan.
 *
 * Dua aksi terpisah akan terasa lebih rapi tapi justru lebih lambat: server
 * action di Next berjalan berurutan, jadi `Promise.all` atas dua aksi tetap
 * menghasilkan dua perjalanan yang saling menunggu. Materi satu mapel cuma
 * beberapa baris tautan — murah dibawa sekalian, dan menyaringnya ke topik yang
 * dicentang cukup terjadi di browser, tanpa perjalanan baru tiap kali kotak
 * centang disentuh.
 *
 * Pelanggan langganan ikut membawa materi sejak migrasi 119, dan sejak 121 ia
 * juga mendapat seluruh bank soal — yang membayar diperlakukan sama dengan
 * murid bimbel. Tidak ada lagi percabangan "ini pelanggan atau bukan" di sini,
 * dan itu memang tujuannya: batasnya dijaga RLS dan `practice_only_public()`,
 * bukan kode pemanggil. Cabang yang lupa dipasang di satu pemanggil adalah cara
 * termudah membocorkan yang bukan haknya — dan cabang yang lupa DIHAPUS adalah
 * cara termudah menyembunyikan yang sudah jadi haknya.
 */
export async function muatTopik(
  anak: string | undefined,
  subjectId: string
): Promise<{ topik: TopikLatihan[]; materi: MateriTopik[]; jenjang: string[] }> {
  // Jenjang ikut dari sini, bukan dari prop halaman: `belajarContext()` sudah
  // dipanggil di baris pertama aksi ini, jadi tidak ada perjalanan tambahan —
  // dan sumbernya tinggal satu tempat, tidak bisa berbeda antara daftar topik
  // dan jenjang yang dipakai menyorotinya.
  const { learnerId, kelas, studentId } = await belajarContext(anak)
  // Rubriknya TIDAK ikut. Daftar topik menyebutkan persentase, bukan label
  // penilaiannya — menilai adalah pekerjaan halaman Penguasaan, dan mengambil
  // rubrik untuk sesuatu yang tidak ditampilkan cuma satu perjalanan yang
  // dibayar tanpa ditagih siapa pun.
  // Tiga pembacaan yang tidak saling menunggu dijalankan bersamaan: topik beserta
  // kemajuannya, jenjang, dan materi satu mapel. Dulu ketiganya berurutan dan
  // anak yang mengetuk sebuah mapel membayar tiga perjalanan ke database.
  const supabase = await createClient()
  const [topik, jenjang, materiSemua] = await Promise.all([
    topikLatihan(learnerId, subjectId),
    // Penerjemah yang sama dengan halaman sesi tutor dan admin: kelas si anak,
    // ditambah pengecualian per mapel kalau ada (migrasi 105 — mis. siswa kelas 8
    // yang IPA-nya dari kurikulum Kelas 7). Sifatnya MENAMBAH: elemen pertama
    // selalu kelas aslinya, dan itu yang dipakai layar membedakan "kelas kamu"
    // dari kurikulum tambahan. Null berarti kelasnya tidak diketahui — daftar
    // kosong, dan tidak ada yang disorot.
    allowedCurriculumGradeLevels(supabase, {
      sessionGrade: kelas,
      subjectId,
      studentIds: studentId ? [studentId] : [],
    }),
    materiMapel(subjectId),
  ])
  // Hanya materi topik yang memang ditampilkan: sama dengan yang dulu dibaca
  // lewat daftar id topik.
  const idTopik = new Set(topik.map((t) => t.group_id))
  const materi = materiSemua.filter((m) => idTopik.has(m.group_id))

  return {
    topik,
    materi,
    // `Semua Kelas` (Fondasi Berhitung) milik dropdown tutor; di sini ia bukan
    // kelas siapa pun dan topiknya sudah disembunyikan di `topikLatihan`.
    jenjang: (jenjang ?? []).filter((j) => j !== SEMUA_KELAS),
  }
}

export async function periksaJawaban(
  sesiId: string,
  itemId: string,
  jawaban: unknown,
  jejak: JejakButir = {}
): Promise<HasilJawab | null> {
  const pemilik = await pemilikSesi(sesiId)
  if (!pemilik) return null

  // SENGAJA TIDAK me-`revalidatePath` halaman sesinya. Dulu ada di sini, dan
  // itu yang membuat sesi pertama di produksi berakhir tanpa `finished_at`:
  // revalidasi memaksa halaman sesi dirender ulang di server sesudah TIAP
  // jawaban, dan sesudah jawaban terakhir penjaga "semua sudah dijawab" di sana
  // berbunyi — pembacanya tersentak pindah sebelum sempat membaca pembahasan
  // soal terakhir, dan tombol "Selesai" yang memanggil `practice_finish_session`
  // tidak pernah tertekan.
  //
  // Tidak ada yang hilang dengan menghapusnya: rute sesi selalu dinamis, jadi
  // muat ulang sungguhan tetap membaca keadaan terbaru dari database.
  // `learnerId` tidak lagi ikut: sejak migrasi 137 database yang menurunkannya
  // dari sesinya sendiri, sekalian dengan skornya. Meneruskannya dari sini cuma
  // membuka jalan agar keduanya berbeda.
  return jawabSoal(sesiId, itemId, jawaban, jejak)
}

export async function selesaikanLatihan(sesiId: string): Promise<void> {
  const pemilik = await pemilikSesi(sesiId)
  if (!pemilik) redirect('/belajar')

  await tutupSesi(sesiId)
  redirect(`/belajar/${sesiId}/hasil`)
}

/** Keadaan seluruh paket sebuah topik, untuk layar pemilih. */
export async function muatPaket(
  anak: string | undefined,
  groupId: string
): Promise<PaketTopik[]> {
  const { learnerId } = await belajarContext(anak)
  return keadaanPaket(learnerId, groupId)
}

/**
 * Membuka satu putaran sebuah paket.
 *
 * Yang menentukan SOAL MANA adalah database: putaran pertama memuat seluruh isi
 * paket, putaran berikutnya hanya yang masih salah. Pemanggil cuma menyebut
 * topik dan nomor paketnya — dua angka yang boleh datang dari browser karena
 * keduanya diperiksa ulang di sana, tidak seperti daftar id soal yang tidak
 * punya cara diperiksa sama sekali.
 */
export async function mulaiPaket(
  anak: string | undefined,
  groupId: string,
  nomor: number
): Promise<{ error: string } | never> {
  const { learnerId } = await belajarContext(anak)
  const sesiId = await bukaPaket(learnerId, groupId, nomor)
  if (!sesiId) {
    return {
      error: 'Paket ini tidak bisa dikerjakan lagi — sudah benar semua, atau kuncinya sudah dibuka.',
    }
  }
  redirect(`/belajar/${sesiId}`)
}

/**
 * Mengerjakan lagi paket yang barusan dinilai — putaran berikutnya, isinya soal
 * yang masih salah.
 *
 * Topik dan nomor paketnya dibaca dari SESINYA, tidak diterima dari browser:
 * sesi sudah tahu ia paket yang mana, dan menanyakannya lagi ke pemanggil cuma
 * membuka kemungkinan dua jawaban yang berbeda.
 *
 * MELAYANI DUA JALUR, dan sampai sebelum ini cuma satu. Sesi jalur peta
 * membawa `paket_topik_id`, bukan grup dan nomor, jadi `paketSesi()`
 * memulangkan null untuknya — dan tombol "Kerjakan Lagi N Soal yang Salah"
 * menjawab dengan kalimat yang salah tentang latihan yang jelas-jelas bagian
 * dari sebuah paket. Kalimat itu benar cuma untuk sesi warisan sebelum migrasi
 * 134, dan tidak ada yang menyadarinya karena jalur peta baru saja mendapat
 * tombolnya sendiri.
 *
 * Bentuk putaran ulangnya sama di kedua jalur: paket yang sama dibuka lagi, dan
 * database yang memilih butir mana yang ikut — yang nilainya belum penuh saja.
 */
export async function ulangiPaket(sesiId: string): Promise<{ error: string } | never> {
  const pemilik = await pemilikSesi(sesiId)
  if (!pemilik) redirect('/belajar')

  const petaPaket = await paketTopikSesi(sesiId)
  if (petaPaket) {
    const { sesiId: baru, galat } = await bukaPaketTopik(pemilik.learnerId, petaPaket.paketId)
    if (galat) return { error: galat }
    if (!baru) {
      return {
        error: 'Paket ini tidak bisa dikerjakan lagi — sudah benar semua, atau kuncinya sudah dibuka.',
      }
    }
    redirect(`/belajar/${baru}`)
  }

  const paket = await paketSesi(sesiId)
  if (!paket) {
    return { error: 'Latihan ini bukan bagian dari sebuah paket, jadi tidak bisa diulang di sini.' }
  }

  const baru = await bukaPaket(pemilik.learnerId, paket.groupId, paket.nomor)
  if (!baru) {
    return {
      error: 'Paket ini tidak bisa dikerjakan lagi — sudah benar semua, atau kuncinya sudah dibuka.',
    }
  }
  redirect(`/belajar/${baru}`)
}

/**
 * Membuka kunci jawaban sebuah paket — dan MENGUNCI paketnya.
 *
 * Satu aksi, bukan dua, dan itu inti taruhannya: tidak ada jalan melihat kunci
 * tanpa menyerahkan kesempatan memperbaikinya. Kalau keduanya bisa dipisah,
 * "lihat kunci lalu ulangi" jadi jalan pintas menuju seratus persen yang tidak
 * mengajarkan apa pun.
 *
 * Penguncian yang gagal TIDAK menghalangi kuncinya terbuka: yang sudah terjadi
 * di layar sesudah ini tidak bisa ditarik kembali, dan menolak menampilkan
 * kunci karena satu baris gagal ditulis cuma menghukum orang yang salah.
 * Kegagalannya tercatat di log.
 */
export async function bukaKunciJawaban(sesiId: string): Promise<never> {
  const pemilik = await pemilikSesi(sesiId)
  if (!pemilik) redirect('/belajar')

  // Kedua jalur dikunci dari SATU tempat. Halaman hasil memanggil aksi ini apa
  // pun asal sesinya, dan cabang yang hanya mengurus jalur grup berarti anak
  // jalur peta mendapat kunci jawaban tanpa membayar apa pun — taruhannya
  // hilang diam-diam, justru pada jalur yang seluruh gunanya mengukur.
  const paket = await paketSesi(sesiId)
  if (paket) await kunciPaket(pemilik.learnerId, paket.groupId, paket.nomor)

  const petaPaket = await paketTopikSesi(sesiId)
  if (petaPaket) await kunciPaketTopik(pemilik.learnerId, petaPaket.paketId)

  redirect(`/belajar/${sesiId}/hasil?kunci=1`)
}

/* ---------------------------------------------------------------------------
 * Jalur peta kompetensi
 *
 * Kembaran tiga aksi paket di atas, berkunci topik. Gerbangnya sama persis —
 * `belajarContext()` yang memutuskan atas nama siapa, dan learner id tidak
 * pernah datang dari browser.
 * ------------------------------------------------------------------------- */

export async function muatPaketPeta(
  anak: string | undefined,
  topikId: string
): Promise<PaketPeta[]> {
  const { learnerId } = await belajarContext(anak)
  return keadaanPaketTopik(learnerId, topikId)
}

/**
 * Membuka satu putaran paket peta.
 *
 * Yang boleh datang dari browser cuma id paketnya; siapa pemiliknya, soal mana
 * yang masih perlu dikerjakan, dan boleh-tidaknya dibuka semuanya diputuskan di
 * database.
 */
export async function mulaiPaketPeta(
  anak: string | undefined,
  paketId: string
): Promise<{ error: string } | never> {
  const { learnerId } = await belajarContext(anak)
  const { sesiId, galat } = await bukaPaketTopik(learnerId, paketId)

  // Alasan dari database didahulukan. Kalimat umum di bawahnya cuma benar untuk
  // paket yang memang sudah tuntas — dipakai untuk penolakan lain, ia berbohong
  // dengan meyakinkan.
  if (galat) return { error: galat }

  if (!sesiId) {
    return {
      error:
        'Paket ini tidak bisa dikerjakan lagi — sudah benar semua, kuncinya sudah dibuka, atau Tantangan Akhir sudah pernah dikerjakan.',
    }
  }
  redirect(`/belajar/${sesiId}`)
}

/**
 * Membuka paket berikutnya sebuah topik — pintu alur Misi (190).
 *
 * Yang datang dari browser cuma id topiknya; paket mana yang berikutnya
 * diputuskan database, bukan layar yang mengetuk. Bedanya dengan
 * `mulaiPaketPeta` bukan kenyamanan melainkan siapa yang memilih: kalau layar
 * yang mengirim id paket, maka layar yang usang — tab yang dibiarkan terbuka
 * semalaman — akan membuka paket yang tadi pagi sudah dituntaskan anaknya.
 */
export async function mulaiLangkahTopik(
  anak: string | undefined,
  topikId: string
): Promise<{ error: string } | never> {
  const { learnerId } = await belajarContext(anak)
  const langkah = await langkahTopik(learnerId, topikId)

  if (!langkah) {
    return { error: 'Topik ini tidak ada di peta kompetensi, atau belum aktif.' }
  }
  if (!langkah.paketId) {
    return {
      error: 'Semua paket topik ini sudah selesai — tidak ada lagi yang perlu dikerjakan.',
    }
  }

  const { sesiId, galat } = await bukaPaketTopik(learnerId, langkah.paketId)
  if (galat) return { error: galat }
  if (!sesiId) {
    return {
      error: 'Paketnya belum bisa dibuka sekarang. Coba lihat daftar paketnya ya.',
    }
  }
  redirect(`/belajar/${sesiId}`)
}

export async function bukaKunciPaketPeta(
  anak: string | undefined,
  paketId: string
): Promise<boolean> {
  const { learnerId } = await belajarContext(anak)
  return kunciPaketTopik(learnerId, paketId)
}

/**
 * Membuka satu sesi retest (FR11).
 *
 * Seluruh syaratnya dijaga `retest_buka_sesi` (migrasi 164) — jatuh tempo,
 * kepemilikan, kolam probe yang cukup, dan satu probe berjalan pada satu waktu.
 * Aksi ini tidak mengulang satu pun pemeriksaan itu: yang diulang di sisi React
 * adalah yang akan tertinggal saat aturannya berubah.
 *
 * Null dari sana berarti "belum waktunya, atau belum bisa" — tiga sebab yang
 * sengaja tidak dibedakan di layar, sama seperti seluruh jalur peta lain.
 */
export async function mulaiRetest(
  topikId: string,
  anak?: string,
): Promise<{ error: string } | never> {
  const { learnerId } = await belajarContext(anak)

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('retest_buka_sesi', {
    p_topik_id: topikId,
    p_access_code: '',
    p_learner_id: learnerId,
  })
  if (error) {
    console.error('[belajar] gagal membuka sesi retest:', error)
    return { error: 'Retestnya belum bisa dibuka sekarang. Coba lagi sebentar lagi.' }
  }
  if (!data) {
    return {
      error: 'Retest topik ini belum bisa dibuka — belum jatuh tempo, atau soal probenya belum cukup.',
    }
  }
  redirect(`/belajar/${data as string}`)
}

/**
 * Membuka satu probe pemanasan sesudah jeda panjang (FR12).
 *
 * TIDAK MENGUBAH APA PUN. Hasilnya tidak menggerakkan status topik maupun
 * interval retest — penjaganya kolom `probe_pemanasan` yang dibaca trigger
 * retest, bukan kesopanan aksi ini. Yang ditawarkan memang cuma alat bantu
 * mengingat, dan tawaran yang diam-diam menilai adalah tawaran yang berbohong.
 */
export async function mulaiPemanasan(anak?: string): Promise<{ error: string } | never> {
  const { learnerId } = await belajarContext(anak)

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('pemanasan_buka_sesi', {
    p_access_code: '',
    p_learner_id: learnerId,
  })
  if (error) {
    console.error('[belajar] gagal membuka pemanasan:', error)
    return { error: 'Pemanasannya belum bisa dibuka sekarang.' }
  }
  if (!data) {
    return { error: 'Belum ada soal pemanasan untuk topik terakhirmu.' }
  }
  redirect(`/belajar/${data as string}`)
}

/**
 * Mencatat bahwa satu nudge beban belajar benar-benar sampai ke layar (FR10).
 *
 * Terpisah dari pembacanya karena pembacanya `stable` dan boleh dipanggil dari
 * komponen server mana pun. Sebuah nudge yang tercatat karena halamannya
 * kebetulan dirender ulang akan menghabiskan jatah dua-per-hari tanpa satu pun
 * kalimat sampai ke anaknya.
 *
 * Kegagalan ditelan: yang gagal cuma penghitungnya, dan menolak menampilkan
 * kalimat yang sudah terlanjur berguna karena satu baris log gagal ditulis
 * menghukum orang yang salah.
 */
export async function catatNudge(
  kategori: 'ringan' | 'formal',
  sinyal: string,
  anak?: string,
): Promise<void> {
  const { learnerId } = await belajarContext(anak)
  const supabase = await createClient()
  const { error } = await supabase.rpc('catat_nudge', {
    p_kategori: kategori,
    p_sinyal: sinyal,
    p_access_code: '',
    p_learner_id: learnerId,
  })
  if (error) console.error('[belajar] gagal mencatat nudge:', error)
}

/**
 * Mencatat satu jawaban "Coba jawab" di materi Tera (migrasi 275). Catatan belajar, bukan nilai:
 * tidak memengaruhi penguasaan atau gerbang paket apa pun. Kegagalan ditelan — yang gagal cuma
 * catatannya, dan siswa yang sudah dapat umpan baliknya tidak boleh melihat galat karenanya.
 */
export async function catatCoba(
  anak: string | undefined,
  groupId: string,
  kartu: string,
  soal: string,
  pilihan: string,
  benar: boolean,
): Promise<void> {
  try {
    const { learnerId } = await belajarContext(anak)
    const supabase = await createClient()
    const { error } = await supabase.rpc('catat_jawaban_coba', {
      p_learner_id: learnerId,
      p_group_id: groupId,
      p_kartu: kartu,
      p_soal: soal,
      p_pilihan: pilihan,
      p_benar: benar,
    })
    if (error) console.error('[belajar] gagal mencatat jawaban coba:', error)
  } catch (e) {
    console.error('[belajar] gagal mencatat jawaban coba:', e)
  }
}
