import Link from 'next/link'
import { alamatMisi } from '@/lib/belajar/alamat-misi'
import { redirect } from 'next/navigation'
import {
  labelPenguasaan,
  pemilikSesi,
  isiPaket,
  keadaanPaket,
  paketSesi,
  ringkasanSesi,
  rubrikMapel,
  tinjauanSesi,
  topikLatihan,
  tutupSesi,
  type PitaPenguasaan,
} from '@/lib/belajar/sesi'
import {
  isiPaketTopik,
  keadaanPaketTopik,
  paketTopikSesi,
  pesanPendampingan,
} from '@/lib/belajar/topik-peta'
import { namaPaketAnak, namaPengayaanAnak } from '@/lib/belajar/nama-paket'
import { persenDari } from '@/lib/belajar/penilaian'
import { createClient } from '@/lib/supabase/server'
import { materiMapel, materiTopik } from '@/lib/belajar/materi'
import { probeSesi } from '@/lib/belajar/retest'
import { nudgeBeban } from '@/lib/belajar/beban'
import NudgeBeban from '@/components/belajar/NudgeBeban'
import TinjauanSesi from '@/components/belajar/TinjauanSesi'
import { hasilSoal, KeteranganJawaban, NomorJawaban } from '@/components/belajar/BilahJawaban'
import PilihanSesudahSkor from '@/components/belajar/PilihanSesudahSkor'
import TombolKunciJawaban from '@/components/belajar/TombolKunciJawaban'
import PulangKe from '@/components/belajar/PulangKe'
import { langkahTopik } from '@/lib/belajar/langkah'

/**
 * Hasil satu sesi, dirinci per topik.
 *
 * Soal yang bertag dua topik dihitung di keduanya — itu memang tujuannya.
 * Pertanyaan yang dijawab halaman ini adalah "sejauh apa penguasaan topik ini",
 * bukan "apakah angkanya berjumlah seratus persen".
 *
 * Labelnya (mis. "Mahir", "Cakap") datang dari rubrik mapel di database, bukan
 * dari daftar yang ditulis di sini. Mapel tanpa rubrik menampilkan persentase
 * mentah — tanpa label lebih jujur daripada label yang dikarang halaman ini.
 */
export default async function HasilSesi({
  params,
  searchParams,
}: {
  params: Promise<{ sesiId: string }>
  searchParams: Promise<{ soal?: string; kunci?: string }>
}) {
  const { sesiId } = await params
  const { soal: soalDiminta, kunci: kunciDiminta } = await searchParams

  const pemilik = await pemilikSesi(sesiId)
  if (!pemilik) redirect('/belajar')

  // Halaman inilah tanda sesi itu selesai, jadi di sinilah ia ditutup — bukan
  // di tombol yang membawa orang ke sini. Sebuah tombol bisa tidak tertekan
  // (dan memang pernah tidak: sesi pertama di produksi berakhir dengan
  // `finished_at` null), sementara halaman ini pasti dilewati siapa pun yang
  // sampai di akhir. `practice_finish_session` memakai `coalesce`, jadi membuka
  // halaman ini dua kali tidak memundurkan waktu selesainya.
  await tutupSesi(sesiId)

  // Sesudah `tutupSesi`, tidak sebelumnya: `practice_session_review` cuma
  // membuka sesi yang `finished_at`-nya terisi, dan syarat itulah yang menjaga
  // kunci jawaban di dalamnya (migrasi 131).
  const [rincian, tinjauan, paket, petaPaket, pendampingan, probe, nudge] =
    await Promise.all([
    ringkasanSesi(pemilik.learnerId, sesiId),
    tinjauanSesi(sesiId),
    paketSesi(sesiId),
    paketTopikSesi(sesiId),
    // Sesudah `tutupSesi` juga, dan itu syarat: pendeteksi eskalasi (149)
    // adalah trigger pada `finished_at`, jadi barisnya baru ada setelah sesi
    // ini benar-benar ditutup. Hampir selalu null.
    pesanPendampingan(pemilik.learnerId, sesiId),
    probeSesi(sesiId),
    nudgeBeban(pemilik.learnerId, sesiId),
  ])

  // Sesi yang BUKAN paket: probe retest. Ia tidak menawarkan putaran ulang
  // maupun kunci jawaban, dan harus dikecualikan di tempat yang sama persis —
  // cabang yang melewatkannya akan memperlakukannya seperti sesi warisan
  // sebelum migrasi 134, yang kuncinya memang terbuka.
  const bukanPaket = probe

  // Keadaan paketnya SESUDAH putaran ini ditutup — berapa dari kesepuluh soal
  // yang kini benar, sudah berapa putaran, dan apakah kuncinya sudah dibuka.
  // Ini yang dinilai, bukan putaran yang barusan: putaran kedua yang berisi
  // empat soal dan benar semua bukan "100%", melainkan paket yang naik dari
  // 6/10 jadi 10/10.
  //
  // DUA JALUR, SATU BENTUK. Paket grup dan paket peta menjawab pertanyaan yang
  // sama untuk halaman ini — berapa nilai paketnya sekarang, berapa soal yang
  // masih salah, kuncinya sudah dibuka atau belum — jadi keduanya diperas jadi
  // satu bentuk di sini, dan sisa halaman tidak perlu tahu sesi ini datang dari
  // mana. Cabang yang menyebar ke seluruh berkas adalah cabang yang suatu hari
  // lupa dipasang di satu tempat.
  const [semuaPaket, isi] = paket
    ? await Promise.all([
        keadaanPaket(pemilik.learnerId, paket.groupId),
        isiPaket(pemilik.learnerId, paket.groupId),
      ])
    : petaPaket
      ? await Promise.all([
          keadaanPaketTopik(pemilik.learnerId, petaPaket.topikId),
          isiPaketTopik(pemilik.learnerId, petaPaket.paketId),
        ])
      : [[], []]

  const paketIni = paket
    ? (semuaPaket.find(p => p.nomor === paket.nomor) ?? null)
    : petaPaket
      ? ((semuaPaket as { paketId?: string }[]).find(
          p => p.paketId === petaPaket.paketId,
        ) as (typeof semuaPaket)[number] | undefined) ?? null
      : null

  // Nomor soal DI DALAM PAKETNYA, bukan di dalam putaran ini.
  //
  // Putaran ketiga yang isinya enam sisa soal menomori mereka 1..6, dan nomor
  // itu tidak berarti apa-apa di luar putaran itu: soal yang sama muncul
  // sebagai "nomor 5" di rincian topik dan "nomor 2" di sini, dan orang tua
  // yang mengetuk petak nomor 5 mendarat di layar yang berkata "Soal 2".
  // Nomor paket tetap seumur paketnya, jadi itu yang dipakai di mana pun.
  const ordPaket = new Map(isi.map(b => [b.itemId, b.ord]))
  // Dinomori ulang SEKALI di sini, bukan diterjemahkan di tiap pemakaian: satu
  // saja pemakaian yang lupa diterjemahkan akan menampilkan dua nomor berbeda
  // untuk soal yang sama di layar yang sama.
  const soal = tinjauan.map(t => ({ ...t, nomor: ordPaket.get(t.id) ?? t.nomor }))

  // Rubriknya milik mapel sesi ini. Dibaca lewat sesinya, bukan diterima dari
  // alamat, supaya halaman ini tidak bisa dipakai mengintip rubrik mapel lain.
  const supabase = await createClient()
  const { data: sesi } = await supabase
    .from('practice_sessions')
    .select('subject_id, group_ids')
    .eq('id', sesiId)
    .single()
  const rubrik: PitaPenguasaan[] | null = sesi?.subject_id
    ? await rubrikMapel(sesi.subject_id as string)
    : null

  // Nilai PAKET (kesepuluh soalnya, keadaan sekarang) kalau sesi ini bagian
  // dari paket. Sesi lama yang lahir sebelum paket ada jatuh ke nilai sesinya
  // sendiri — satu-satunya angka yang memang dimilikinya.
  const total = rincian.reduce((s, b) => s + Number(b.score), 0)
  const maksimum = rincian.reduce((s, b) => s + Number(b.max_score), 0)
  const persen = paketIni
    ? persenDari(paketIni.skor, paketIni.maks)
    : persenDari(total, maksimum)
  const label = labelPenguasaan(rubrik, persen)

  const kembali = pemilik.profileId ? `/belajar?anak=${pemilik.profileId}` : '/belajar'
  // Topik yang barusan dikerjakan, supaya "Ulangi" kembali ke bahannya dan
  // bukan ke daftar mapel. Yang dipakai `group_ids` SESINYA, bukan rincian di
  // layar: rincian bisa memuat topik kedua karena satu soal bertanda dua topik
  // (lihat catatan di atas), dan yang dipilih anak tadi cuma satu.
  //
  // Rinciannya jadi cadangan untuk sesi lama yang `group_ids`-nya kosong.
  const groupIds = (sesi?.group_ids as string[] | null) ?? []
  const topikTadi = groupIds[0] ?? rincian[0]?.group_id ?? null
  // Tautan materi hanya kalau topiknya PUNYA materi. "Baca materinya dulu" yang
  // mendarat di topik bertuliskan "0 materi" adalah janji yang tidak ditepati —
  // dan itu terjadi pada topik yang paling mungkin dibuka lewat tautan ini,
  // yaitu topik yang nilainya kurang.
  const punyaMateri = topikTadi ? (await materiTopik([topikTadi])).length > 0 : false
  const ulangi =
    topikTadi && punyaMateri ? `${kembali}${pemilik.profileId ? '&' : '?'}topik=${topikTadi}` : null

  // Materi berikutnya di jenjang yang sama (urutan kurikulum, hanya yang bermateri Tera) —
  // alurnya: materi, Paket Soal, skor dan pembahasan, lalu lanjut ke materi berikutnya.
  let materiLanjut: { judul: string; href: string } | null = null
  const idMapel = (sesi?.subject_id as string | null) ?? null
  if (topikTadi && idMapel) {
    const [daftarTopik, bahanMapel] = await Promise.all([topikLatihan(pemilik.learnerId, idMapel), materiMapel(idMapel)])
    const posisi = daftarTopik.findIndex(t => t.group_id === topikTadi)
    const sekarang = daftarTopik[posisi]
    const berikut =
      posisi < 0
        ? undefined
        : daftarTopik
            .slice(posisi + 1)
            .find(t => t.grade_level === sekarang.grade_level && bahanMapel.some(m => m.group_id === t.group_id && m.tera))
    if (berikut) {
      materiLanjut = { judul: berikut.topic, href: `${kembali}${pemilik.profileId ? '&' : '?'}topik=${berikut.group_id}` }
    }
  }

  // "Baca lagi": bagian materi yang menjelaskan soal-soal yang salah. Materi Tera menandai tiap bagiannya
  // dengan `data-soal` (awalan prompt soal bank yang diuji bagian itu). Yang ditampilkan cuma NAMA bagiannya
  // dan tautannya, bukan kunci: ini peta apa yang perlu dibaca, bukan jawabannya.
  const bacaUlang: { judul: string; href: string }[] = []
  if (ulangi && topikTadi) {
    const brsTera = (await materiTopik([topikTadi])).find(m => m.tera)
    if (brsTera) {
      const { data: baris } = await supabase.from('curriculum_resources').select('konten_html').eq('id', brsTera.id).maybeSingle()
      const html = (baris?.konten_html as string | null) ?? ''
      const urai = (t: string) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
      const bagian = Array.from(html.matchAll(/<section data-soal="([^"]*)"[^>]*>\s*<h2>([^<]*)<\/h2>/g)).map(m => ({
        awalan: urai(m[1]).split('|'),
        judul: urai(m[2]),
      }))
      for (const t of soal) {
        if (hasilSoal(t.skor, t.skorMaks, t.sudahDijawab) === 'benar') continue
        const b = bagian.find(x => x.awalan.some(a => a && t.prompt.startsWith(a)))
        if (b && !bacaUlang.some(x => x.judul === b.judul)) bacaUlang.push({ judul: b.judul, href: `${ulangi}#bagian=${encodeURIComponent(b.judul)}` })
      }
    }
  }

  // Tiga tampilan, satu rute — dan yang membedakannya BUKAN kerapian melainkan
  // urutan belajar:
  //
  //   tanpa parameter  nilainya dan nomor mana yang salah, TANPA kunci
  //   ?kunci=1         seluruh soal beserta kunci dan pembahasannya
  //   ?soal=6          satu soal itu saja
  //
  // Kuncinya di belakang satu ketukan, dan itu inti alurnya: anak yang sudah
  // membaca kunci tidak lagi mengerjakan ulang soal yang salah, ia menyalinnya.
  // Kesempatan mencoba dengan kepala sendiri cuma ada sekali, tepat sebelum
  // kunci itu terbaca — jadi di situlah "Perbaiki" berdiri, sendirian di atas.
  //
  // Ketukannya SATU, bukan gembok: siapa pun yang menyunting alamat sampai juga
  // ke kuncinya, dan memang tidak apa-apa. Yang dijaga di sini urutan yang
  // ditawarkan, bukan rahasia — rahasianya dijaga migrasi 131, yang menolak
  // membuka kunci sesi yang belum selesai.
  //
  // Nomor yang tidak dikenali (sesi lain, alamat yang disunting tangan)
  // dianggap tidak ada, dan halamannya kembali jadi halaman nilai — memulangkan
  // galat untuk sebuah nomor yang meleset lebih mahal daripada menampilkan
  // halaman yang memang jadi asal nomor itu.
  const petak = soal.map(t => ({
    nomor: t.nomor,
    hasil: hasilSoal(t.skor, t.skorMaks, t.sudahDijawab),
  }))
  const jumlahSalah = petak.filter(p => p.hasil !== 'benar').length
  const cacah = {
    correct: petak.filter(p => p.hasil === 'benar').length,
    partial: petak.filter(p => p.hasil === 'sebagian').length,
    wrong: petak.filter(p => p.hasil === 'salah').length,
    belum: petak.filter(p => p.hasil === 'belum').length,
  }
  const jalurHasil = `/belajar/${sesiId}/hasil`
  const nomorDiminta = Number(soalDiminta)
  const terpilih = Number.isInteger(nomorDiminta)
    ? (soal.find(t => t.nomor === nomorDiminta) ?? null)
    : null
  // KUNCI HANYA UNTUK PAKET YANG SUDAH TERKUNCI.
  //
  // Sebelumnya `?soal=5` menampilkan kunci sebuah soal tanpa mengunci apa pun,
  // dan itu lubang di seluruh taruhannya: anak yang mengetik alamat itu
  // mendapat kunci gratis, sementara yang menekan tombolnya membayar dengan
  // paketnya. Sekarang keduanya menuntut hal yang sama — satu-satunya jalan
  // menuju kunci tetap tombol yang mengunci.
  //
  // Sesi tanpa paket (lahir sebelum migrasi 134) dibiarkan terbuka: tidak ada
  // paket yang bisa dikunci, jadi tidak ada yang bisa dipertaruhkan.
  //
  // SESI PROBE tidak pernah membuka kunci, dan pengecualiannya harus ditulis
  // eksplisit justru karena sesi probe tidak punya paket: tanpa baris ini ia
  // jatuh ke cabang "sesi tanpa paket" di atas — cabang untuk sesi warisan
  // sebelum migrasi 134 — dan seluruh kolam probe sebuah topik terbaca dalam
  // sekali duduk. Kolam itu kecil dan dipakai berbulan-bulan (FR11).
  const kunciBoleh =
    !bukanPaket && ((!paket && !petaPaket) || (paketIni?.terkunci ?? false))
  const kunciTerbuka = kunciBoleh && (kunciDiminta === '1' || terpilih !== null)

  // Alamatnya ikut diluruskan, bukan cuma isinya: `?kunci=1` yang menampilkan
  // halaman nilai adalah alamat yang berbohong tentang apa yang sedang dilihat.
  if (!kunciBoleh && (kunciDiminta === '1' || soalDiminta)) redirect(jalurHasil)
  const tautanPetak = (n: number) => `${jalurHasil}?soal=${n}`

  // Yang tersisa dihitung dari PAKETNYA, bukan dari putaran ini. Putaran kedua
  // yang berisi empat soal dan benar semua tidak berarti paketnya selesai —
  // yang menentukan tinggal berapa dari kesepuluh soal itu yang masih salah.
  const sisa = paketIni ? paketIni.total - paketIni.benar : jumlahSalah
  // ARAH PULANG, dan sejak layar ini kehilangan dua tombol navigasinya ia
  // dipakai satu-satunya oleh panah kembali di header (lihat `PulangKe` di
  // bawah). Tanpanya panahnya mendarat di "/" — beranda yang memaksa anak
  // mencari lagi dari nol apa yang baru saja ia tinggalkan.
  //
  // JALUR PETA PULANG KE BERANDA MISI. Dulu `/belajar`, karena petanya memang
  // berdiri di halaman itu; sejak peta pindah ke `/keluarga/[studentId]/misi`,
  // alamat lama mendaratkan anak di pemilih mapel yang tidak memuat petanya
  // sama sekali.
  //
  // Dan ke BERANDANYA, bukan ke halaman topik yang barusan dikerjakan. Sesudah
  // baris peta membuka soal secara langsung, halaman topik bukan lagi layar
  // yang dilewati anak saat berangkat — memulangkannya ke sana berarti
  // mendaratkannya di tempat yang belum pernah ia lihat dalam perjalanan ini.
  // Beranda Misi tempat ia benar-benar berangkat, dan satu-satunya layar yang
  // menjawab "sekarang apa" dengan seluruh topiknya sekaligus.
  //
  // ONGKOSNYA DIBAYAR SADAR: selama paket wajib sebuah topik belum tuntas,
  // halaman topik tidak punya pintu lain — barisnya di peta membuka soal, dan
  // layar ini tidak lagi menunjuk ke sana. Artinya daftar "Semua paket" dan
  // kelompok Pengayaan praktis tidak terjangkau sampai wajibnya habis. Itu
  // dipilih, bukan terlewat: pengayaan memang bukan pekerjaan yang kita minta,
  // dan alur satu jalan lebih berharga daripada pintu samping yang jarang
  // diketuk. Kalau suatu saat pengayaan perlu dibuka lebih awal, pintunya
  // dipasang di BARIS PETA — bukan dengan memulangkan anak ke halaman topik.
  //
  // Jalur grup kurikulum tidak ikut: ia tidak punya peta, dan daftar paket
  // babnya memang layar tempat anak memilih tadi.
  //
  // Pelajar berkode akses tidak punya halaman keluarga, jadi untuk mereka
  // `/belajar` tetap yang paling masuk akal.
  const pulangKe =
    paket && pemilik.profileId
      ? `/belajar?anak=${pemilik.profileId}&topik=${paket.groupId}`
      : paket
        ? `/belajar?topik=${paket.groupId}`
        : petaPaket || probe
          // Probe retest ikut pulang ke Misi meski ia bukan paket: kartu
          // jatuh temponya berdiri di beranda itu, dan tidak ada satu pun
          // permukaan lain yang menyebut retest. Memulangkannya ke pemilih
          // mapel berarti mendaratkan anak sejauh mungkin dari satu-satunya
          // layar yang tahu apa yang barusan ia kerjakan.
          ? alamatMisi(pemilik.milikSendiri ? undefined : pemilik.profileId)
          : kembali

  // Langkah berikutnya topik ini, kalau sesi tadi memang paket peta.
  //
  // DITANYAKAN KE DATABASE, tidak disimpulkan dari layar. Yang menentukan boleh
  // tidaknya melangkah adalah Skor Putaran 1 melewati ambang — angka yang FR3
  // larang ditampilkan ke murid "dalam bentuk apa pun". Halaman ini tidak
  // pernah melihat angkanya: ia cuma bertanya "berikutnya apa", dan jawaban
  // yang menyebut paket yang sama berarti paket ini belum lolos. Kesimpulannya
  // sampai, angkanya tidak.
  const langkah = petaPaket ? await langkahTopik(pemilik.learnerId, petaPaket.topikId) : null
  const bolehLanjut =
    langkah != null &&
    langkah.paketId != null &&
    langkah.paketId !== petaPaket?.paketId &&
    !langkah.terkunci
  const lanjut =
    bolehLanjut && langkah
      ? {
          topikId: langkah.topikId,
          anak: pemilik.milikSendiri ? null : (pemilik.profileId ?? null),
          label:
            langkah.jenis === 'ujian'
              ? 'Lanjut ke Tantangan Akhir'
              : langkah.pengayaan
                ? langkah.levelBloom != null
                  ? `Lanjutkan ke Level ${langkah.levelBloom} (${namaPengayaanAnak(langkah.levelBloom)})`
                  : `Lanjut ke ${namaPengayaanAnak(langkah.levelBloom)}`
                : `Lanjut ke ${namaPaketAnak({
                    jenis: 'latihan',
                    levelBloom: langkah.levelBloom,
                    nomor: langkah.levelBloom ?? 1,
                  })}`,
          // Ujian TIDAK dibuka langsung dari sini. Sampelnya lahir saat sesinya
          // dibuka dan tidak ada putaran kedua (189), jadi ia harus lewat
          // halaman topik yang menyebutkan itu lebih dulu — satu ketukan
          // tambahan untuk sesuatu yang tidak bisa dibatalkan.
          alamatTopik:
            langkah.jenis === 'ujian' && pemilik.profileId
              ? alamatMisi(pemilik.milikSendiri ? undefined : pemilik.profileId, langkah.topikId)
              : null,
        }
      : null

  // Paket biasa (jalur grup): tawarkan paket BERIKUTNYA di topik yang sama, yang belum terkunci dan belum benar semua.
  // Jalur peta sudah punya `lanjut` sendiri (ambang skor, migrasi 190), jadi ini hanya untuk sesi paket grup.
  const paketBerikut = paket
    ? (semuaPaket as { nomor: number; terkunci: boolean | null; benar: number; total: number }[]).find(
        p => p.nomor > paket.nomor && !p.terkunci && p.benar < p.total,
      ) ?? null
    : null
  const paketLanjut = paket && paketBerikut
    ? { groupId: paket.groupId, nomor: paketBerikut.nomor, anak: pemilik.milikSendiri ? null : (pemilik.profileId ?? null) }
    : null

  // Pengayaan direkomendasikan lebih dulu (220), tetapi ujiannya tidak ditutup:
  // kalau paket wajib sudah lolos dan ujian masih menunggu, ia tetap ditawarkan
  // sebagai pilihan kedua, lewat halaman topik.
  const ujianLangsung =
    langkah?.pengayaan && langkah.ujianPaketId && petaPaket && pemilik.profileId
      ? { alamatTopik: alamatMisi(pemilik.milikSendiri ? undefined : pemilik.profileId, langkah.topikId) }
      : null

  // JALAN PULANG DIPASANG DI HEADER, bukan sebagai tombol di badan halaman.
  // "Pilih Paket Lain" dan "Pilih Latihan Lain" pernah berdiri paling bawah di
  // sini; keduanya kendali navigasi yang menyamar jadi isi, dan lima tombol
  // sederajat membuat yang paling penting tenggelam di antaranya. Yang tersisa
  // di badan halaman cuma yang MELAKUKAN sesuatu pada paket tadi.
  const pilihan = (
    <>
      <PulangKe href={pulangKe} />
      <PilihanSesudahSkor
        sesiId={sesiId}
        sisa={sisa}
        terkunci={paketIni?.terkunci ?? false}
        kunciTerbuka={kunciTerbuka}
        materi={ulangi}
        materiLanjut={materiLanjut}
        probe={bukanPaket !== null}
        lanjut={lanjut}
        paketLanjut={paketLanjut}
        menuBelajar={kembali}
        ujian={ujianLangsung}
        namaPaket={petaPaket ? namaPaketAnak(petaPaket) : null}
        kunciDiKartu={!!(petaPaket && paketIni)}
      />
    </>
  )

  if (terpilih) {
    return (
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-3 px-1">
          <p className="font-semibold tracking-tight text-gray-900">
            Soal {terpilih.nomor}
            {paket ? ` · Paket ${paket.nomor}` : ` dari ${soal.length}`}
          </p>
          <Link href={jalurHasil} className="shrink-0 text-sm font-medium text-blue-600">
            Hasil selengkapnya
          </Link>
        </div>

        {/* Deretannya tetap lengkap, jadi soal salah berikutnya berjarak satu
            ketukan — tanpa ini, membaca tiga soal yang salah berarti tiga kali
            kembali ke daftar. */}
        <NomorJawaban
          soal={petak}
          tautan={tautanPetak}
          aktif={terpilih.nomor}
          className="px-1"
        />

        <TinjauanSesi soal={[terpilih]} nama={pemilik.nama} />

        {pilihan}
      </div>
    )
  }

  if (kunciTerbuka) {
    return (
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-3 px-1">
          <p className="font-semibold tracking-tight text-gray-900">Kunci jawaban</p>
          <Link href={jalurHasil} className="shrink-0 text-sm font-medium text-blue-600">
            Kembali ke nilai
          </Link>
        </div>

        {/* Deretan nomornya juga jadi daftar isi: mengetuk salah satunya
            menyisakan soal itu saja. */}
        <NomorJawaban soal={petak} tautan={tautanPetak} className="px-1" />

        <TinjauanSesi soal={soal} nama={pemilik.nama} />

        {pilihan}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Nilainya, dan nomor mana yang salah — tidak lebih.

          Ini layar yang paling menentukan di seluruh alur: yang dilihat anak di
          sini menentukan apakah langkah berikutnya mencoba lagi atau menyalin.
          Soalnya tidak dicetak, kuncinya tidak dicetak, pembahasannya tidak
          dicetak. Yang ada cuma cukup untuk memutuskan — berapa, dan yang mana.

          Deretan nomor tanpa tautan, sengaja: di layar ini nomor bukan pintu
          menuju kunci, melainkan peta soal mana yang akan dikerjakan ulang. */}
      <div className="rounded-2xl bg-white p-5 shadow-kartu">
        <div className="text-center">
          {/* Yang dinilai PAKET ini, bukan putaran yang barusan. Putaran kedua
              yang berisi empat soal dan benar semua bukan "100%" — ia paket
              yang naik dari 6/10 jadi 10/10, dan angka yang dicetak di sini
              harus angka yang sama dengan yang dibawa pulang ke daftar paket. */}
          <p className="text-base text-gray-500">
            <span className="font-semibold text-gray-800">
              {/* Nama yang sama dengan yang dibaca di layar pengerjaannya.
                  Sebuah probe yang di halaman soalnya bernama "Pengecekan
                  Ulang" lalu di halaman nilainya bernama "Latihan" membuat
                  anak mengira ia sedang melihat nilai sesuatu yang lain. */}
              {probe
                ? `Pengecekan Ulang — ${probe.nama}`
                : paket
                  ? `Paket ${paket.nomor}`
                  : petaPaket
                    ? namaPaketAnak(petaPaket)
                    : 'Latihan'}
            </span>
          </p>
          <p className="mt-1 text-4xl font-bold tracking-tight text-gray-900">{persen}%</p>
          {label && <p className="mt-0.5 text-base font-bold text-[#3b6fd8]">{label}</p>}
          {paketIni && (
            <p className="mt-1 text-base text-gray-600">
              {paketIni.benar} dari {paketIni.total} soal benar
              {paketIni.putaran > 1 && ` · putaran ke-${paketIni.putaran}`}
            </p>
          )}
          {paketIni?.terkunci && (
            <p className="mt-2 text-xs text-gray-400">
              Kuncinya sudah dibuka, jadi paket ini tidak bisa dikerjakan lagi.
            </p>
          )}
        </div>

        {/* Petak di bawah menggambar PUTARAN INI, bukan paketnya — itulah soal
            yang barusan dikerjakan, dan nomornya nomor yang tadi dilihat di
            layar. Judul kecilnya yang menjaga agar tidak terbaca sebagai
            kesepuluh soal paketnya. */}
        {petak.length > 0 && (
          <>
            <p className="mt-4 text-sm font-medium text-gray-500">
              Putaran ini — {petak.length} soal
            </p>
            <KeteranganJawaban rincian={cacah} className="mt-2" />
            <NomorJawaban soal={petak} className="mt-3" />
          </>
        )}
      </div>

      {/* Kalimat pendampingan (FR7), tepat di bawah nilainya dan di atas segala
          rincian: ia menjawab pertanyaan yang baru saja muncul di kepala anak
          saat membaca angka itu, dan menaruhnya di dasar halaman berarti ia
          dibaca sesudah anak selesai menyimpulkan sendiri.

          Teksnya datang dari `pengaturan`, bukan dari berkas ini — tim konten
          yang memiliki kalimatnya (FR7). Tidak ada angka di sekitarnya, dan
          tidak ada penjelasan kenapa ia muncul: yang memicunya Skor Putaran 1,
          angka yang FR3 larang sampai ke layar ini dalam bentuk apa pun,
          termasuk dalam bentuk kalimat yang menerangkannya.

          Bukan peringatan dan bukan pagar — warnanya biru muda, bukan merah,
          dan tidak ada satu pun kendali yang dinonaktifkan olehnya. */}
      {pendampingan && (
        <div className="rounded-2xl bg-blue-50 p-4">
          <p className="text-base leading-[1.7] text-blue-900">{pendampingan}</p>
        </div>
      )}

      {/* Nudge beban belajar (FR10), SESUDAH pesan pendampingan. Keduanya jarang
          muncul bersamaan, dan kalau itu terjadi urutan ini yang benar: yang
          satu tentang topik yang sedang sulit, yang lain tentang hari yang
          sudah panjang, dan anak perlu membaca soal dirinya sendiri sebelum
          soal jadwalnya. */}
      {nudge && (
        <NudgeBeban nudge={nudge} kembali={kembali} anak={pemilik.profileId ?? undefined} />
      )}

      {/* Rincian per topik KURIKULUM — sesi jalur peta tidak punya satu pun,
          karena butirnya sengaja tidak bertag bab sejak migrasi 148. Untuk sesi
          itu yang ditampilkan topik petanya, satu baris, dengan angka yang sama
          dengan nilai di atas: bukan pengulangan tanpa guna, melainkan satu-
          satunya tempat nama topiknya muncul di layar hasil. */}
      {petaPaket && paketIni ? (
        <div className="overflow-hidden rounded-2xl bg-white shadow-kartu">
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="text-base font-semibold text-gray-900">{petaPaket.topikNama}</p>
              <p className="text-sm text-gray-400">
                {petaPaket.topikId} · {namaPaketAnak(petaPaket)}
              </p>
              <p className="text-sm text-gray-400">{paketIni.total} Soal</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-base font-bold text-gray-900">{persen}%</p>
              {label && <p className="text-sm text-gray-500">{label}</p>}
              {/* Kunci jawaban milik paket ini, jadi tinggal di kartunya: link
                  kecil tepat di bawah nilai yang dikuncinya. */}
              {bukanPaket === null && !kunciTerbuka && (
                <TombolKunciJawaban
                  sesiId={sesiId}
                  terkunci={paketIni.terkunci ?? false}
                  dalamKartu
                />
              )}
            </div>
          </div>
        </div>
      ) : rincian.length === 0 ? (
        <div className="rounded-2xl bg-white p-4 shadow-kartu">
          <p className="text-base leading-relaxed text-gray-500">
            Tidak ada rincian topik untuk sesi ini.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl bg-white shadow-kartu">
          {rincian.map(baris => {
            const p = persenDari(Number(baris.score), Number(baris.max_score))
            const l = labelPenguasaan(rubrik, p)
            return (
              <div key={baris.group_id} className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="text-base font-semibold text-gray-900">{baris.topic}</p>
                  {baris.theme && <p className="text-sm text-gray-400">{baris.theme}</p>}
                  <p className="text-sm text-gray-400">
                    {paketIni ? 'Putaran ini · ' : ''}{baris.answered} Soal
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold text-gray-900">{p}%</p>
                  {paketIni && <p className="text-xs text-gray-500">nilai putaran ini</p>}
                  {l && <p className="text-xs text-gray-500">{l}</p>}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {bacaUlang.length > 0 && (
        <div className="rounded-2xl bg-white p-4 shadow-kartu">
          <p className="text-base font-bold text-gray-900">Baca lagi bagian ini</p>
          <p className="mt-0.5 text-sm text-gray-500">Soal yang masih salah berhubungan dengan bagian materi berikut.</p>
          <div className="mt-2 divide-y divide-gray-100">
            {bacaUlang.map(b => (
              <Link key={b.judul} href={b.href} className="flex items-center justify-between gap-3 py-3 text-base font-medium text-[#3b6fd8]">
                <span>{b.judul}</span>
                <span aria-hidden>→</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {pilihan}
    </div>
  )
}
