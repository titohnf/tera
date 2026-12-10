'use client'

import { useCallback, useEffect, useRef, useState, useTransition } from 'react'
import type { HitunganMapel, MapelLatihan, TopikLatihan } from '@/lib/belajar/sesi'
import type { MateriTopik } from '@/lib/belajar/sematan'
import { adalahVideo } from '@/lib/belajar/sematan'
import BilahJawaban, { KeteranganJawaban } from './BilahJawaban'
import { persenDari } from '@/lib/belajar/penilaian'
import { catatCoba, muatPaket, muatTopik, mulaiPaket } from '@/app/belajar/actions'
import { ALL_GRADES } from '@/lib/curriculum-config'
import IkonMapel from './IkonMapel'
import { useJudulKepala, useTombolKembali } from './Kepala'
import Materi from './Materi'
import { KonteksKeSoal, type TautanTopik } from './MateriTera'
import DaftarPaket from './DaftarPaket'

/**
 * Urutan sebuah jenjang di daftar, memakai `ALL_GRADES` sebagai acuan.
 *
 * Label yang tidak dikenal ditaruh di belakang, BUKAN dibuang: daftar yang
 * diam-diam kehilangan topik lebih buruk daripada daftar dengan satu kelompok
 * bernama aneh di ujung.
 */
function urutanKelas(label: string): number {
  const i = ALL_GRADES.indexOf(label)
  return i === -1 ? ALL_GRADES.length : i
}

/** Pembanding pencarian: tanpa beda huruf besar-kecil, tanpa spasi di ujung. */
function normal(teks: string): string {
  return teks.toLowerCase().trim()
}

/**
 * Langkah yang sedang dibuka, sebagaimana ia tercatat di riwayat peramban.
 *
 * `kelas` ikut karena mapel yang sama bisa dibuka lewat dua pintu — segmen
 * kelasnya, atau katalog seluruh kelas — dan yang membedakan isi layarnya
 * cuma itu. Tanpa disimpan, mundur dari sebuah topik bisa mendarat di daftar
 * yang lebih panjang daripada yang tadi ditinggalkan.
 */
type Langkah = { mapel: string | null; topik: string | null; kelas: boolean }

/** Isi satu mapel yang sudah dimuat, disimpan supaya tidak diminta dua kali. */
type Daftar = {
  topik: TopikLatihan[]
  materi: MateriTopik[]
  jenjang: string[]
}

/** Panah kanan, dipakai baris topik dan pembuka kelompok kelas. */
/**
 * Penanda status di kiri baris topik: lingkaran kosong (belum mulai), cincin
 * terisi sebagian (sedang jalan), centang hijau (semua soal dikerjakan), putus-
 * putus abu (belum ada soal). Bentuknya, bukan cuma warnanya, yang membedakan.
 */
function PenandaTopik({ t }: { t: TopikLatihan }) {
  const dikerjakan = Math.min(t.answered_count ?? 0, t.question_count)
  if (t.question_count === 0)
    return <span className="h-6 w-6 shrink-0 rounded-full border-2 border-dashed border-slate-200" aria-hidden />
  if (dikerjakan >= t.question_count)
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white" aria-hidden>
        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
          <path d="M2.5 6.5 5 9l4.5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    )
  if (dikerjakan > 0)
    return (
      <span
        className="h-6 w-6 shrink-0 rounded-full"
        style={{
          background: `conic-gradient(#3b82f6 ${(dikerjakan / t.question_count) * 360}deg, #e2e8f0 0)`,
          mask: 'radial-gradient(circle, transparent 9px, #000 10px)',
          WebkitMask: 'radial-gradient(circle, transparent 9px, #000 10px)',
        }}
        aria-hidden
      />
    )
  return <span className="h-6 w-6 shrink-0 rounded-full border-2 border-slate-200" aria-hidden />
}

/**
 * Ilustrasi folder untuk satu tema. Dua lapis (punggung dan sampul depan) supaya
 * terbaca sebagai folder, bukan kotak; saat accordion terbuka sampulnya miring
 * sedikit memperlihatkan isinya. Tiga rupa menurut kelengkapan isi di data: kosong (putus-putus abu, tanpa
 * soal dan materi), salah satu (biru muda polos), lengkap (biru tua, kertas
 * mengintip).
 */
type IsiTema = 'kosong' | 'sebagian' | 'lengkap'

function FolderTema({ isi }: { isi: IsiTema }) {
  const kosong = isi === 'kosong'
  return (
    <svg viewBox="0 0 48 40" className="h-7 w-8 shrink-0" aria-hidden>
      {/* punggung dengan tab */}
      <path
        d="M4 8a4 4 0 0 1 4-4h10l4 4h18a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z"
        className={kosong ? 'fill-slate-100 stroke-slate-300' : isi === 'sebagian' ? 'fill-blue-200' : 'fill-blue-300'}
        strokeWidth={kosong ? 2 : 0}
        strokeDasharray={kosong ? '4 3' : undefined}
      />
      {isi === 'sebagian' && (
        <path
          d="M4 18a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z"
          className="fill-blue-400"
        />
      )}
      {isi === 'lengkap' && (
        <>
          {/* kertas yang mengintip: hanya folder lengkap yang berisi */}
          <rect x="9" y="10" width="30" height="18" rx="2" className="fill-white" />
          <rect x="13" y="15" width="16" height="2" rx="1" className="fill-slate-200" />
          <rect x="13" y="20" width="10" height="2" rx="1" className="fill-slate-200" />
          <g className="origin-bottom-left transition-transform duration-200 [transform-box:fill-box] group-open:-skew-x-6">
            <path
              d="M4 18a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z"
              className="fill-blue-600"
            />
            <path d="M4 18a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v2H4v-2Z" className="fill-white/25" />
          </g>
        </>
      )}
    </svg>
  )
}

/**
 * Ilustrasi papan tulis untuk kartu pilihan kelas: bingkai kayu, papan hijau tua,
 * angka kelas, dan kapur di rak. Warna papan menandai jenjang: SD hitam, SMP hijau, SMA putih; makin tinggi jenjang makin ramai isinya. Angkanya diambil dari label
 * ("Kelas 6" -> 6); label tanpa angka memakai coretan kapur saja.
 */
function jenjangKelas(label: string): { nama: 'SD' | 'SMP' | 'SMA' | ''; tingkat: 1 | 2 | 3 } {
  const n = Number(label.match(/\d+/)?.[0])
  if (n >= 1 && n <= 6) return { nama: 'SD', tingkat: 1 }
  if (n >= 7 && n <= 9) return { nama: 'SMP', tingkat: 2 }
  if (n >= 10 && n <= 12) return { nama: 'SMA', tingkat: 3 }
  return { nama: '', tingkat: 1 }
}

/** Coretan rumus di papan: [teks, x, y, ukuran]. */
const RUMUS_SMP: [string, number, number, number][] = [
  ['x² + y²', 14, 22, 8],
  ['π', 95, 25, 12],
  ['a + b = c', 14, 56, 8],
]
const RUMUS_SMA: [string, number, number, number][] = [
  ['f(x) = x²', 14, 21, 8],
  ['Σ', 96, 24, 13],
  ['∫', 14, 42, 16],
  ['√x', 91, 44, 11],
  ['sin θ', 14, 57, 8],
  ['eˣ', 92, 57, 9],
]

/**
 * Papan tulis hijau untuk kartu pilihan kelas. Papan, bingkai, dan rak sama di
 * semua jenjang; yang bertambah adalah coretan rumus di BELAKANG angkanya, makin
 * tinggi jenjang makin ramai: SD polos, SMP mulai ada rumus, SMA paling padat.
 * Coretannya lapisan tembus pandang (overlay) supaya angka kelas tetap yang utama.
 */
function PapanKelas({ label }: { label: string }) {
  const angka = label.match(/\d+/)?.[0]
  const { tingkat } = jenjangKelas(label)
  const kapur = '#f4f7f4'
  const rumus = tingkat === 3 ? RUMUS_SMA : tingkat === 2 ? RUMUS_SMP : []
  return (
    <svg viewBox="0 0 120 80" className="block w-full" aria-hidden>
      <rect x="4" y="4" width="112" height="62" rx="5" fill="#c08457" />
      <rect x="4" y="4" width="112" height="62" rx="5" fill="none" stroke="#a46c42" strokeWidth="1.5" />
      <rect x="9" y="9" width="102" height="52" rx="2.5" fill="#2f5d50" />
      {/* lapisan coretan */}
      <g fill={kapur} fillOpacity="0.32" stroke={kapur} strokeOpacity="0.32" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">
        {rumus.map(([teks, x, y, ukuran]) => (
          <text key={`${teks}${x}${y}`} x={x} y={y} fontSize={ukuran} stroke="none">
            {teks}
          </text>
        ))}
        {tingkat === 2 && <path d="M88 56h16l-16-11z" fill="none" strokeWidth="1.2" strokeLinejoin="round" />}
        {tingkat >= 3 && (
          <>
            <path d="M46 58q10-18 20 0" fill="none" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M44 58h24" fill="none" strokeWidth="1" />
          </>
        )}
      </g>
      {angka ? (
        <text
          x="60"
          y="46"
          textAnchor="middle"
          fontSize="34"
          fontWeight="700"
          fill={kapur}
          fontFamily="ui-rounded, 'Comic Sans MS', system-ui, sans-serif"
        >
          {angka}
        </text>
      ) : (
        <path d="M44 38q8-14 16 0t16 0" fill="none" stroke={kapur} strokeWidth="3" strokeLinecap="round" />
      )}
      {/* rak dengan penghapus (kiri) dan dua batang kapur (kanan) */}
      <rect x="10" y="66" width="100" height="6" rx="2" fill="#a46c42" />
      <rect x="16" y="60.5" width="18" height="6.5" rx="1.5" fill="#e5e7eb" />
      <rect x="16" y="64" width="18" height="3" rx="1" fill="#475569" />
      <rect x="76" y="62.5" width="14" height="4.5" rx="2" fill="#fff" />
      <rect x="94" y="63.5" width="8" height="3.5" rx="1.7" fill="#fde68a" />
    </svg>
  )
}

/**
 * Pemisah dua bagian halaman topik: Materi lebih dulu, lalu Paket Soal.
 * Keduanya tetap terpasang dan hanya disembunyikan, supaya berpindah tab tidak
 * memuat ulang daftar paket atau menutup bingkai materi yang sedang dibaca.
 * Tanpa materi, tab tidak ditampilkan sama sekali.
 */
function TabTopik({
  anak,
  kunci,
  jumlahPaket,
  jumlahMateri,
  berikutnya,
  paket,
  materi,
}: {
  anak: string | undefined
  kunci: string
  jumlahPaket: number
  jumlahMateri: number
  berikutnya: TautanTopik['berikutnya']
  paket: React.ReactNode
  materi: React.ReactNode
}) {
  // Materi dulu, baru Paket Soal: baca atau tonton sebelum mengerjakan.
  const awal = jumlahMateri > 0 ? 'materi' : 'paket'
  const [tab, setTab] = useState<'paket' | 'materi'>(awal)
  const [sibuk, mulai] = useTransition()
  // "Kerjakan Paket Soal" dari kartu terakhir materi: langsung membuka paket pertama yang masih bisa
  // dikerjakan (belum tuntas, belum terkunci). Tak ada yang bisa dibuka -> jatuh ke tab Paket Soal.
  function kerjakanSoal() {
    mulai(async () => {
      try {
        const daftar = await muatPaket(anak, kunci)
        const p = daftar.find(x => !x.terkunci && x.benar < x.total)
        if (p) {
          const hasil = await mulaiPaket(anak, kunci, p.nomor)
          if (!(hasil && 'error' in hasil)) return
        }
      } catch (e) {
        // redirect() dari server action dilempar sebagai galat khusus; biarkan Next menanganinya.
        if (e && typeof e === 'object' && 'digest' in e && String((e as { digest: unknown }).digest).startsWith('NEXT_REDIRECT')) throw e
      }
      setTab('paket')
      window.scrollTo({ top: 0 })
    })
  }
  // Tombol "Soal" di bilah bawah pembaca materi: tampilkan DAFTAR paket (semua paket, bukan hanya yang berikutnya).
  function keDaftar() {
    setTab('paket')
    window.scrollTo({ top: 0 })
  }
  const [kunciSebelumnya, setKunciSebelumnya] = useState(kunci)
  if (kunci !== kunciSebelumnya) {
    setKunciSebelumnya(kunci)
    setTab(awal)
  }
  const tabs: ['paket' | 'materi', string, number][] = [
    ['materi', 'Materi', jumlahMateri],
    ['paket', 'Paket Soal', jumlahPaket],
  ]
  return (
    <div className="space-y-3">
      {jumlahMateri > 0 && (
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1" role="tablist">
          {tabs.map(([nilai, label, n]) => (
            <button
              key={nilai}
              type="button"
              role="tab"
              aria-selected={tab === nilai}
              onClick={() => setTab(nilai)}
              className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-sm font-medium transition ${
                tab === nilai ? 'bg-white text-gray-900 shadow-[0_1px_2px_rgba(15,23,42,0.1)]' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {label}
              <span className={`rounded-full px-1.5 text-xs ${tab === nilai ? 'bg-blue-50 text-blue-700' : 'bg-white/70 text-gray-400'}`}>
                {n}
              </span>
            </button>
          ))}
        </div>
      )}
      <div className={tab === 'paket' || jumlahMateri === 0 ? '' : 'hidden'}>{paket}</div>
      {jumlahMateri > 0 && (
        <div className={tab === 'materi' ? '' : 'hidden'}>
          <KonteksKeSoal.Provider value={{ keSoal: kerjakanSoal, keDaftar, sibuk, berikutnya, catat: (k, q, p, b) => { void catatCoba(anak, kunci, k, q, p, b) } }}>{materi}</KonteksKeSoal.Provider>
        </div>
      )}
    </div>
  )
}

function Panah({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  )
}

/**
 * Matematika masuk dari banyak folder Drive dengan nama tema sendiri-sendiri
 * ("Bilangan sampai 100", "Evaluasi Bilangan", "Pengayaan Bilangan", ...), sehingga
 * satu unsur pecah jadi banyak folder. Untuk tampilan saja, tema dilipat ke lima
 * unsur CP; nama tema aslinya tetap muncul sebagai label di atas judul topik.
 * Data tidak diubah. Tema tak dikenali dibiarkan apa adanya.
 */
function unsurMatematika(tema: string | null): string {
  const t = (tema ?? '').toLowerCase()
  if (!t) return ''
  if (/geometri|pythagoras|bangun|transformasi|trigonometri|vektor/.test(t)) return 'Geometri'
  if (/pengukuran|waktu/.test(t)) return 'Pengukuran'
  if (/data|peluang|statistik/.test(t)) return 'Analisis Data dan Peluang'
  if (/aljabar|persamaan|pertidaksamaan|relasi|fungsi|barisan|deret|eksponen|logaritma|matriks/.test(t)) return 'Aljabar'
  if (/bilangan|pecahan|penjumlahan|pengurangan|perkalian|rasio|perbandingan|keuangan/.test(t)) return 'Bilangan'
  if (/evaluasi|persiapan|pengayaan|ujian|asesmen|diagnostik|latihan|simulasi|pemantapan|uts|uas|ats|aas/.test(t)) return 'Evaluasi dan Persiapan'
  return tema ?? ''
}

/** "Past Tense (Kejadian Masa Lampau)" dan "Past Tense" adalah satu folder: keterangan dalam kurung dibuang dari kunci. */
function tanpaKurung(tema: string | null): string {
  const t = (tema ?? '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim()
  return t || (tema ?? '')
}

/**
 * Bahasa Indonesia dikelompokkan menurut empat elemen CP resmi (046/2025): Menyimak,
 * Membaca dan Memirsa, Berbicara dan Mempresentasikan, Menulis. Topiknya tidak
 * menyimpan elemen, jadi ditebak dari kata kunci judul; yang tak berciri keempatnya
 * jatuh ke Membaca dan Memirsa (mayoritas topik teks).
 */
function elemenBahasaIndonesia(topik: string | null): string {
  const t = (topik ?? '').toLowerCase()
  // Judul berawalan "Menyimak:", "Berbicara:", "Menulis:" sudah menyatakan elemennya.
  if (/^menyimak\b/.test(t)) return 'Menyimak'
  if (/^berbicara\b/.test(t)) return 'Berbicara dan Mempresentasikan'
  if (/^menulis\b/.test(t)) return 'Menulis'
  if (/menyimak|simak|mendengar/.test(t)) return 'Menyimak'
  if (/menulis|penulisan|\btulis\b|\bsurat\b|proposal|laporan|\bcv\b|karangan|kerangka|bagan|ikhtisar/.test(t)) return 'Menulis'
  if (/berbicara|presentasi|pidato|debat|diskusi|berdiskusi|bercerita|wawancara|bertanya|menjawab|menceritakan|menanggapi/.test(t)) return 'Berbicara dan Mempresentasikan'
  return 'Membaca dan Memirsa'
}

/**
 * Bahasa Inggris menurut tiga elemen CP resmi (046/2025): Menyimak - Berbicara
 * (Listening - Speaking), Membaca - Memirsa (Reading - Viewing), Menulis -
 * Mempresentasikan (Writing - Presenting). Elemen tidak tersimpan di topik, jadi
 * ditebak dari kata kunci judul; kosakata, tata bahasa, dan teks masuk Membaca - Memirsa.
 */
function elemenBahasaInggris(topik: string | null): string {
  const t = (topik ?? '').toLowerCase()
  if (/^(listening|speaking)\b/.test(t)) return 'Menyimak - Berbicara'
  if (/^writing\b/.test(t)) return 'Menulis - Mempresentasikan'
  if (/writing|\bwrite\b|letter|paragraph|e-?mail|essay|diary|poster|invitation|announcement|menulis/.test(t)) return 'Menulis - Mempresentasikan'
  if (/listening|speaking|dialog|conversation|greeting|introducing|self-introduction|asking (and|for)|giving|interview|debate|storytelling|retelling|presentation|role.?play|menyimak|berbicara|percakapan|bercerita/.test(t)) return 'Menyimak - Berbicara'
  return 'Membaca - Memirsa'
}

/**
 * Elemen/cabang resmi (CP 046/2025) untuk mapel yang topiknya tidak menyimpan elemen.
 * Pancasila: Pancasila, UUD 1945, Bhinneka Tunggal Ika, NKRI. PJOK: Terampil Bergerak,
 * Belajar Melalui Gerak, Bergaya Hidup Aktif, Memilih Hidup yang Menyehatkan. Seni
 * Budaya: Musik, Rupa, Tari, Teater. Aturan diperiksa berurutan; yang terakhir adalah
 * bawaan bila tak ada kata kunci yang cocok. Ditebak dari judul topik.
 */
const ATURAN_ELEMEN: Record<string, [string, RegExp][]> = {
  'Pendidikan Pancasila': [
    ['Bhinneka Tunggal Ika', /bhinneka|keberagaman|beragam|toleransi|suku|budaya|kebinekaan|gotong|kerukunan|perbedaan/],
    ['Negara Kesatuan Republik Indonesia', /nkri|negara kesatuan|kemerdekaan|proklamasi|wilayah|bela negara|membela|nasional|geopolitik|ketahanan|wawasan|global|tatanan|tanah air|identitas|lambang|bendera|kedaulatan|bangsa|internasional/],
    ['Undang-Undang Dasar 1945', /uud|undang|konstitusi|hukum|norma|aturan|hak|kewajiban|demokrasi|pemilu|lembaga|warga|keadilan|pemerintah|korupsi|musyawarah/],
    ['Pancasila', /.*/],
  ],
  'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)': [
    ['Memilih Hidup yang Menyehatkan', /sehat|kesehatan|gizi|makanan|bersih|narkoba|pubertas|reproduksi|penyakit|tidur|istirahat|p3k|cedera|rokok|higiene|mental|stres/],
    ['Belajar Melalui Gerak', /strategi|taktik|kerja sama|sportivitas|fair play|kooperatif|kepemimpinan/],
    ['Bergaya Hidup Aktif', /kebugaran|bugar|aktivitas|kesegaran|ritmik|rekreasi|outdoor|perkemahan|olahraga|daya tahan/],
    ['Terampil Bergerak', /.*/],
  ],
  'Seni Budaya': [
    ['Seni Teater', /teater|drama|naskah|monolog|boneka|pentas|lakon|akting|pantomim|panggung/],
    ['Seni Tari', /\btari\b|penari|koreografi|gerak tari|gerak kreatif/],
    ['Seni Musik', /musik|nada|irama|ritme|lagu|vokal|aransemen|instrumen|notasi|ansambel|paduan|menyanyi|melodi|tempo|bunyi|berirama/],
    ['Seni Rupa', /.*/],
  ],
  // Elemen Informatika di CP 046/2025.
  Informatika: [
    ['Berpikir Komputasional', /komputasional|dekomposisi|pola|abstraksi/],
    ['Jaringan Komputer dan Internet', /jaringan|internet/],
    ['Sistem Komputer', /sistem komputer|sistem operasi|perangkat/],
    ['Analisis Data', /data|visualisasi/],
    ['Algoritma dan Pemrograman', /algoritma|pemrograman|program|struktur data|objek|aplikasi|web/],
    ['Dampak Sosial Informatika', /dampak|etika|jejak|keamanan|kecerdasan|artifisial|hak cipta/],
    ['Praktik Lintas Bidang', /.*/],
  ],
  // Lingkup Pemahaman IPA di CP 046/2025.
  IPA: [
    ['Gelombang', /gelombang|bunyi|cahaya|getaran|optik|akustik|lensa|cermin/],
    ['Bumi dan Antariksa', /\bbumi\b|tata surya|antariksa|bulan|planet|atmosfer|batuan|gempa|gunung|cuaca|iklim|lempeng|bencana/],
    ['Energi dan Perubahannya', /energi|listrik|magnet|gaya|gerak|usaha|kalor|suhu|panas|tekanan|pesawat|pemuaian/],
    ['Zat dan Sifatnya', /zat|materi|atom|unsur|senyawa|campuran|asam|basa|larutan|reaksi|molekul|partikel|massa jenis|wujud|hakikat|pengukuran|besaran|satuan/],
    ['Makhluk Hidup dan Lingkungannya', /.*/],
  ],
  // Lingkup Pemahaman IPS (selaras IPAS bagian sosial di CP 046/2025).
  IPS: [
    ['Perilaku Ekonomi dan Kesejahteraan', /ekonomi|keuangan|perdagangan|produksi|konsumsi|pasar|koperasi|kesejahteraan|pekerjaan/],
    ['Institusi Sosial', /lembaga|keluarga|institusi|norma|pranata|nilai sosial/],
    ['Konektivitas Ruang dan Waktu', /geografi|peta|ruang|sejarah|kerajaan|kolonial|wilayah|letak|bentang|migrasi|transportasi|penjajah|kemerdekaan|proklamasi/],
    ['Perubahan dan Keberlanjutan', /perubahan|keberlanjutan|lingkungan|globalisasi|bencana|sumber daya/],
    ['Interaksi, Komunikasi, dan Sosialisasi', /.*/],
  ],
  // Unsur Pendidikan Agama Islam dan Budi Pekerti di CP 046/2025.
  'Pendidikan Agama Islam': [
    ['Al-Qur’an Hadis', /qur|surah|surat|ayat|hadis|hijaiah|fatihah/],
    ['Akidah', /iman|asmaulhusna|sifat-sifat|qada|qadar|takdir|akidah|moderasi|kitab/],
    ['Sejarah Peradaban Islam', /kisah|nabi|dakwah|hijrah|bani|abbasiyah|umayyah|fatimiyah|usmani|syafawi|mughal|khulafa|abu bakar|utsman|ali bin|peradaban|ulama|organisasi|penyebaran|madinah|makkah|nusantara|sains/],
    ['Fikih', /salat|puasa|zakat|wudu|bersuci|tayamum|haji|umrah|jenazah|kurban|akikah|sujud|azan|halal|taklif|balig|hukum|muamalah|ekonomi|wakaf|infak|sedekah|nikah|waris|syahadatain|rukun islam|filantropi|penyembelihan/],
    ['Akhlak', /.*/],
  ],
  // Mapel pilihan SMA: CP 046/2025 hanya punya elemen "Pemahaman" dan "Keterampilan Proses";
  // folder mengikuti lingkup materi yang disebut di CP Pemahaman (keterampilan proses/penelitian
  // dikumpulkan di folder sendiri).
  Fisika: [
    ['Evaluasi dan Persiapan', /persiapan|try out|simulasi|review komprehensif/],
    ['Hakikat Fisika dan Pengukuran', /hakikat|besaran|satuan|notasi|pengukuran|kesalahan|metode ilmiah/],
    ['Fisika Digital', /digital/],
    ['Fisika Modern', /relativitas|modern|kuantum|inti atom|radioaktif/],
    ['Elektromagnetik', /magnet|induksi/],
    ['Listrik dan Rangkaian', /listrik|rangkaian|arus/],
    ['Gelombang', /gelombang|bunyi|cahaya/],
    ['Kalor dan Termodinamika', /suhu|kalor|termodinamika/],
    ['Fluida', /fluida/],
    ['Gerak dan Gaya', /.*/],
  ],
  Kimia: [
    ['Evaluasi dan Persiapan', /persiapan|try out|simulasi|review komprehensif/],
    ['Hakikat dan Peran Ilmu Kimia', /ilmu kimia|keselamatan|kimia hijau|nanotek|pendahuluan|kimia lingkungan/],
    ['Senyawa Karbon dan Makromolekul', /hidrokarbon|minyak bumi|organik|polimer|biomolekul|benzena|gugus fungsi/],
    ['Redoks dan Elektrokimia', /redoks|elektrokimia/],
    ['Kesetimbangan Kimia dan Penerapannya', /kesetimbangan|asam-basa|\basam\b|\bbasa\b|penyangga|hidrolisis|kelarutan|ksp/],
    ['Larutan dan Sifat Koligatif', /elektrolit|koligatif|koloid|larutan/],
    ['Laju Reaksi', /laju/],
    ['Termokimia', /termokimia|entalpi/],
    ['Ikatan Kimia dan Molekul', /ikatan|kovalen|\bion\b|molekul/],
    ['Struktur Atom dan Sistem Periodik', /.*/],
  ],
  Biologi: [
    ['Evaluasi dan Persiapan', /persiapan|try out|simulasi|review komprehensif/],
    ['Bioteknologi', /bioteknologi/],
    ['Pewarisan Sifat dan Evolusi', /pewarisan|genetika|mutasi|evolusi/],
    ['Pertumbuhan dan Perkembangan', /pertumbuhan/],
    ['Sel dan Bioproses', /\bsel\b|membran|metabolisme|enzim|molekuler|bioproses/],
    ['Sistem Organ', /pencernaan|pernapasan|peredaran|ekskresi|saraf|hormon|imun|reproduksi|sistem gerak|jaringan|organ/],
    ['Ekosistem dan Lingkungan', /ekosistem|lingkungan|peran manusia/],
    ['Keanekaragaman Hayati dan Klasifikasi', /.*/],
  ],
  Ekonomi: [
    ['Evaluasi dan Persiapan', /persiapan|try out|simulasi|review komprehensif/],
    ['Akuntansi Keuangan', /akuntansi|laporan keuangan/],
    ['Ekonomi Internasional', /internasional|globalisasi/],
    ['Ketenagakerjaan', /ketenagakerjaan|upah|pengangguran/],
    ['Pendapatan Nasional, Pertumbuhan, dan Pembangunan', /pendapatan|pertumbuhan|kemiskinan|kesenjangan|pembangunan|berkelanjutan|disrupsi/],
    ['Uang, Lembaga Keuangan, dan Investasi', /uang|bank|lembaga keuangan|pasar modal|investasi|moneter|inflasi|literasi keuangan|digital/],
    ['Konsep Dasar Ekonomi', /.*/],
  ],
  Geografi: [
    ['Evaluasi dan Persiapan', /persiapan|try out|simulasi|review komprehensif/],
    ['Konsep Dasar, Peta, dan SIG', /konsep dasar|\bpeta\b|pemetaan|pengindraan|penginderaan|\bsig\b|sistem informasi|penelitian/],
    ['Penduduk dan Keruangan', /penduduk|migrasi|desa-kota|keruangan/],
    ['Iklim, Bencana, dan Lingkungan Hidup', /iklim|bencana|mitigasi|lingkungan hidup/],
    ['Alam Indonesia dan Sumber Daya', /litosfer|atmosfer|hidrosfer|biosfer|antroposfer|sumber daya/],
    ['Kewilayahan, Pembangunan, dan Kerja Sama', /.*/],
  ],
  Sosiologi: [
    ['Evaluasi dan Persiapan', /persiapan|try out|simulasi|review komprehensif/],
    ['Penelitian Sosial', /penelitian|metode|etika|penyajian data/],
    ['Hakikat dan Teori Sosiologi', /hakikat|teori/],
    ['Keragaman, Konflik, dan Integrasi', /keragaman|integrasi|konflik/],
    ['Pemberdayaan dan Kebijakan Sosial', /kebijakan|gerakan|pemberdayaan/],
    ['Perubahan dan Masalah Sosial', /masalah|perubahan|modernisasi|kesenjangan|kemiskinan|globalisasi|digital|isu/],
    ['Interaksi, Sosialisasi, dan Struktur Sosial', /.*/],
  ],
  Sejarah: [
    ['Evaluasi dan Persiapan', /persiapan|try out|simulasi|review komprehensif/],
    ['Berpikir dan Penelitian Sejarah', /konsep dasar|penelitian|penulisan|sejarah lokal/],
    ['Masa Penjajahan dan Perlawanan', /kolonial|perlawanan/],
    ['Pergerakan Nasional dan Kemerdekaan', /pergerakan|jepang|proklamasi|revolusi|mempertahankan/],
    ['Masa Sukarno, Suharto, dan Reformasi', /demokrasi|orde|integrasi nasional|reformasi/],
    ['Sejarah Dunia', /dunia modern|perang dunia|hubungan internasional/],
    ['Masa Praaksara dan Kerajaan', /.*/],
  ],
}
/** Urutan tampil = urutan di CP resmi, bukan urutan pencocokan di atas. */
const URUTAN_ELEMEN: Record<string, string[]> = {
  'Pendidikan Pancasila': ['Pancasila', 'Undang-Undang Dasar 1945', 'Bhinneka Tunggal Ika', 'Negara Kesatuan Republik Indonesia'],
  'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)': ['Terampil Bergerak', 'Belajar Melalui Gerak', 'Bergaya Hidup Aktif', 'Memilih Hidup yang Menyehatkan'],
  'Seni Budaya': ['Seni Musik', 'Seni Rupa', 'Seni Tari', 'Seni Teater'],
  Informatika: ['Berpikir Komputasional', 'Sistem Komputer', 'Jaringan Komputer dan Internet', 'Analisis Data', 'Algoritma dan Pemrograman', 'Dampak Sosial Informatika', 'Praktik Lintas Bidang'],
  IPA: ['Makhluk Hidup dan Lingkungannya', 'Zat dan Sifatnya', 'Energi dan Perubahannya', 'Gelombang', 'Bumi dan Antariksa'],
  IPS: ['Interaksi, Komunikasi, dan Sosialisasi', 'Konektivitas Ruang dan Waktu', 'Institusi Sosial', 'Perilaku Ekonomi dan Kesejahteraan', 'Perubahan dan Keberlanjutan'],
  'Pendidikan Agama Islam': ['Al-Qur’an Hadis', 'Akidah', 'Akhlak', 'Fikih', 'Sejarah Peradaban Islam'],
  Fisika: ['Hakikat Fisika dan Pengukuran', 'Gerak dan Gaya', 'Fluida', 'Kalor dan Termodinamika', 'Gelombang', 'Listrik dan Rangkaian', 'Elektromagnetik', 'Fisika Modern', 'Fisika Digital'],
  Kimia: ['Hakikat dan Peran Ilmu Kimia', 'Struktur Atom dan Sistem Periodik', 'Ikatan Kimia dan Molekul', 'Termokimia', 'Laju Reaksi', 'Kesetimbangan Kimia dan Penerapannya', 'Larutan dan Sifat Koligatif', 'Redoks dan Elektrokimia', 'Senyawa Karbon dan Makromolekul'],
  Biologi: ['Keanekaragaman Hayati dan Klasifikasi', 'Ekosistem dan Lingkungan', 'Sel dan Bioproses', 'Sistem Organ', 'Pewarisan Sifat dan Evolusi', 'Pertumbuhan dan Perkembangan', 'Bioteknologi'],
  Ekonomi: ['Konsep Dasar Ekonomi', 'Pendapatan Nasional, Pertumbuhan, dan Pembangunan', 'Ketenagakerjaan', 'Uang, Lembaga Keuangan, dan Investasi', 'Akuntansi Keuangan', 'Ekonomi Internasional'],
  Geografi: ['Konsep Dasar, Peta, dan SIG', 'Alam Indonesia dan Sumber Daya', 'Penduduk dan Keruangan', 'Iklim, Bencana, dan Lingkungan Hidup', 'Kewilayahan, Pembangunan, dan Kerja Sama'],
  Sosiologi: ['Hakikat dan Teori Sosiologi', 'Interaksi, Sosialisasi, dan Struktur Sosial', 'Keragaman, Konflik, dan Integrasi', 'Pemberdayaan dan Kebijakan Sosial', 'Perubahan dan Masalah Sosial', 'Penelitian Sosial'],
  Sejarah: ['Berpikir dan Penelitian Sejarah', 'Masa Praaksara dan Kerajaan', 'Masa Penjajahan dan Perlawanan', 'Pergerakan Nasional dan Kemerdekaan', 'Masa Sukarno, Suharto, dan Reformasi', 'Sejarah Dunia'],
}
function elemenDariAturan(aturan: [string, RegExp][], topik: string | null, tema: string | null): string {
  // Tema bawaan migrasi ATP ("Fase D - Semester 1") tak berisi makna; tema bab dari Drive ikut dicocokkan.
  const t = `${topik ?? ''} ${tema && !/^fase /i.test(tema) ? tema : ''}`.toLowerCase()
  for (const [nama, pola] of aturan) if (pola.test(t)) return nama
  return aturan[aturan.length - 1][0]
}

/** IPAS memuat puluhan tema sempit per kelas; dilipat ke lima kelompok untuk tampilan. */
function kelompokIpas(tema: string | null): string {
  const t = (tema ?? '').toLowerCase()
  if (/ekonomi|finansial|geografi|kebudayaan|budaya|sejarah|masyarakat|suku|kerajaan|perdagangan|negara/.test(t)) return 'Manusia, Masyarakat, dan Budaya'
  if (/pencernaan|pernapasan|peredaran|gerak|pubertas|reproduksi|organ|kesehatan|tubuh/.test(t)) return 'Tubuh Manusia dan Kesehatan'
  if (/ekosistem|lingkungan|hidrologi|tumbuhan|hewan|makhluk|habitat|siklus|bencana/.test(t)) return 'Makhluk Hidup dan Lingkungan'
  if (/akustik|optik|bunyi|cahaya|energi|gaya|listrik|panas|magnet|wujud|benda|bumi|cuaca/.test(t)) return 'Energi, Gaya, dan Bumi'
  return tema ?? ''
}

/** Tema ulangan/persiapan ("Evaluasi Tema X", "Persiapan ATS", ...) dikumpulkan jadi satu folder di akhir. */
function temaEvaluasi(tema: string | null): boolean {
  return /^(evaluasi|persiapan|pengayaan|ujian|asesmen|latihan soal|simulasi|pemantapan|review|uts|uas|ats|aas)\b/i.test((tema ?? '').trim())
}

/**
 * `sort_order` berulang dari 1 di tiap tema, jadi setelah beberapa tema dilipat jadi
 * satu, urutannya bercampur ("sampai 1000" di atas "sampai 50"). Di sini: tema
 * diurutkan menurut kemunculan pertamanya, kecuali yang hanya beda angka
 * ("sampai 50/100/1000") yang diurutkan menurut angkanya; tema evaluasi dan
 * pengayaan di akhir. Di dalam satu tema urutan aslinya dipertahankan.
 */
function urutkanDalamUnsur(isi: TopikLatihan[]): TopikLatihan[] {
  const akhir = /evaluasi|persiapan|pengayaan|ujian|asesmen|diagnostik|latihan|simulasi|pemantapan/i
  const dasar = (t: string | null) => (t ?? '').toLowerCase().replace(/[\d.]+/g, '#')
  const angka = (t: string | null) => Number(((t ?? '').match(/\d[\d.]*/)?.[0] ?? '0').replace(/\./g, ''))
  const pertama = new Map<string, number>()
  isi.forEach((t, i) => {
    const d = dasar(t.theme)
    if (!pertama.has(d)) pertama.set(d, i)
  })
  return isi
    .map((t, i) => ({ t, i }))
    .sort((a, b) => {
      const ea = akhir.test(a.t.theme ?? '') ? 1 : 0
      const eb = akhir.test(b.t.theme ?? '') ? 1 : 0
      if (ea !== eb) return ea - eb
      const ra = pertama.get(dasar(a.t.theme)) ?? 0
      const rb = pertama.get(dasar(b.t.theme)) ?? 0
      if (ra !== rb) return ra - rb
      const na = angka(a.t.theme)
      const nb = angka(b.t.theme)
      if (na !== nb) return na - nb
      return a.i - b.i
    })
    .map(x => x.t)
}

/** Penanda "sedang diambil", untuk kartu mapel yang barusan diketuk. */
function Pemutar({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`animate-spin ${className}`} aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={3} className="opacity-20" />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Memilih mapel, lalu satu topik, lalu membaca dan berlatih.
 *
 * Tiga langkah, bukan satu layar panjang: daftar topik satu mapel bisa puluhan
 * baris, dan menampilkan semuanya sekaligus membuat langkah pertama tenggelam.
 *
 * SATU topik sekali jalan, bukan sekumpulan centang. Yang dikerjakan anak dalam
 * sekali duduk memang satu topik, dan centang jamak menjanjikan susunan yang
 * tidak pernah ia butuhkan. Sekali ketuk pada nama topik langsung membuka
 * materinya; dari situ tinggal satu tombol.
 *
 * Sesi belum ada sampai tombol terakhir ditekan. Itu sebabnya seluruh keadaan
 * di sini boleh hidup di browser — tidak ada yang hilang kalau halamannya
 * ditutup di tengah, karena belum ada yang tercatat. Begitu sesi terbuka,
 * tempatnya bukan di sini lagi melainkan di `/belajar/[sesiId]`, yang bisa
 * dibuka ulang.
 *
 * Ketiga langkahnya PUNYA ALAMAT, meski tidak satu pun berpindah halaman.
 * Setiap ketukan mendorong satu entri riwayat lewat `history.pushState`, dan
 * tombol kembali perangkat memundurkan langkah persis seperti tombol di header.
 * Sebelumnya keduanya berbeda: yang di header mundur selangkah, yang di
 * perangkat melompat keluar dari seluruh permukaan — dan di ponsel tombol
 * itulah yang paling sering dipakai. Yang didorong cuma alamat; datanya tetap
 * di sini, jadi mundur-maju tidak memanggil server sama sekali.
 */
export default function PemilihLatihan({
  mapel,
  anak,
  labelKelas,
  awal,
}: {
  mapel: MapelLatihan[]
  /** Diteruskan apa adanya ke aksi; yang memeriksa haknya tetap database. */
  anak?: string
  /** Kelas si anak sebagai teks ('Kelas 7'), atau null kalau belum diisi. */
  labelKelas: string | null
  /**
   * Topik yang harus langsung terbuka, dari `?topik=` — dipakai rincian sesi di
   * portal keluarga supaya "Materi" di sana menuju bahannya, bukan sekadar ke
   * daftar mapel yang menyuruh anak mencarinya sendiri. Halaman hasil memakai
   * pintu yang sama untuk "Ulangi Topik Ini".
   *
   * Mapelnya ikut karena daftar topik baru dimuat setelah mapel diketahui;
   * halaman yang menautkan sudah menelusurinya, jadi layar ini tidak perlu
   * menebak.
   *
   * Tanpa `groupId` berarti yang diminta cuma mapelnya (`?mapel=`) — alamat
   * langkah kedua yang dibuka ulang. `kelas` menyebut lewat pintu mana ia
   * dibuka; tidak disebut berarti diputuskan di sini, dari kelas si anak.
   */
  awal?: { subjectId: string; groupId?: string; kelas?: boolean } | null
}) {
  const [dipilih, setDipilih] = useState<MapelLatihan | null>(null)
  const [daftarTopik, setDaftarTopik] = useState<TopikLatihan[]>([])
  const [materi, setMateri] = useState<MateriTopik[]>([])
  /**
   * Jenjang kurikulum yang berlaku untuk pelajar ini, dari `muatTopik()`.
   * Elemen pertama adalah kelas aslinya; sisanya pengecualian per mapel.
   * Kosong berarti kelasnya belum diisi — lihat `konteks.ts`.
   */
  const [jenjang, setJenjang] = useState<string[]>([])
  // Kelas lain yang sedang dibuka dari daftar pilihan kelas; null = daftar pilihannya.
  const [kelasLihat, setKelasLihat] = useState<string | null>(null)
  const [terpilih, setTerpilih] = useState<TopikLatihan | null>(null)
  /**
   * Mapelnya dibuka dari segmen "Tersedia di Kelasmu", jadi yang ditampilkan
   * hanya jenjang si anak. Membuka mapel yang sama dari katalog seluruh kelas
   * memberi daftar yang utuh — pintunya yang berbeda, bukan mapelnya.
   */
  const [lingkupKelas, setLingkupKelas] = useState(false)
  const [galat, setGalat] = useState<string | null>(null)
  /** Mapel yang isinya sedang diambil, untuk penanda di kartunya. */
  const [memuat, setMemuat] = useState<string | null>(null)
  const [cariMapel, setCariMapel] = useState('')
  const [cariTopik, setCariTopik] = useState('')
  /** Saringan daftar topik. Lihat `SARINGAN` di bawah. */
  const [saringan, setSaringan] = useState<Saringan>('semua')
  const [, mulai] = useTransition()

  /**
   * Isi mapel yang sudah pernah diambil, seumur halaman ini terbuka.
   *
   * Mundur ke daftar mapel lalu masuk lagi ke mapel yang sama dulu berarti
   * satu perjalanan penuh ke server untuk daftar yang tidak berubah — dan
   * itulah gerak yang paling sering dilakukan orang yang sedang mencari-cari.
   * Kemajuannya boleh ikut tersimpan: yang mengubahnya cuma sesi yang selesai,
   * dan sesi selesai selalu kembali ke sini lewat pemuatan halaman baru.
   */
  const simpanan = useRef(new Map<string, Daftar>())

  // ── Riwayat peramban ──────────────────────────────────────────────────────
  // Berapa entri yang SUDAH kita dorong sendiri. Disimpan di dalam entrinya,
  // bukan cuma di ref: `popstate` bisa mundur maupun maju, dan hitungan yang
  // dinaik-turunkan sendiri akan meleset begitu orang menekan "maju".
  const kedalaman = useRef(0)

  const alamat = useCallback(
    (l: Langkah) => {
      const q = new URLSearchParams()
      if (anak) q.set('anak', anak)
      if (l.mapel) q.set('mapel', l.mapel)
      if (l.topik) q.set('topik', l.topik)
      if (l.kelas) q.set('lingkup', 'kelas')
      const s = q.toString()
      return `${window.location.pathname}${s ? `?${s}` : ''}`
    },
    [anak]
  )

  const dorong = useCallback(
    (l: Langkah) => {
      kedalaman.current += 1
      window.history.pushState({ belajar: l, dalam: kedalaman.current }, '', alamat(l))
    },
    [alamat]
  )

  /** Mengganti entri yang sedang berlaku — dipakai saat layar dibuka, dan saat
      mundur tanpa entri milik sendiri untuk dimundurkan. */
  const ganti = useCallback(
    (l: Langkah) => {
      window.history.replaceState({ belajar: l, dalam: kedalaman.current }, '', alamat(l))
    },
    [alamat]
  )

  /** Memasang isi sebuah mapel ke layar, tanpa menyentuh riwayat. */
  const terapkan = useCallback((m: MapelLatihan, d: Daftar, l: Langkah) => {
    setDaftarTopik(d.topik)
    setMateri(d.materi)
    setJenjang(d.jenjang)
    const dibuka = l.topik ? d.topik.find(t => t.group_id === l.topik) : null
    // Lingkup kelas DIBATALKAN kalau topik yang diminta bukan dari jenjang si
    // anak. Tautan `?topik=` dari luar tidak menyebutkan lewat pintu mana ia
    // dibuka, dan tebakan bawaannya "lewat kelasnya sendiri" — jadi topik Kelas
    // 9 yang dibuka dari halaman Penguasaan mendarat di bawah judul "Matematika
    // Kelas 7", dan mundur selangkah memberi daftar yang tidak memuat topik
    // yang barusan dilihat.
    const kelas = l.kelas && (!dibuka || d.jenjang.includes(dibuka.grade_level))
    // Yang terbuka begitu mapelnya dibuka — dan itu tergantung pintunya.
    // Lewat segmen kelas, daftarnya memang sudah sebatas kelas itu dan
    // semuanya dibuka. Lewat katalog seluruh kelas, TIDAK ADA yang dibuka
    // lebih dulu: di sana kelas si anak bukan kelas istimewa, dan membukanya
    // sendiri berarti katalog yang seharusnya netral tetap berpihak. Kecuali
    // untuk topik yang memang diminta — kelompoknya harus terbuka, kalau tidak
    // mundur dari topik itu mendarat di daftar yang tidak memuatnya.
    // Kelas lain: kalau topik yang diminta berasal dari kelas lain, langsung
    // dibuka supaya mundur dari topik itu mendarat di daftar yang memuatnya.
    setKelasLihat(!kelas && dibuka ? dibuka.grade_level : null)
    // Topik yang diminta tidak ada di daftar — sudah dihapus dari kurikulum,
    // atau tidak berhak dibaca — cuma membuat layar berhenti di daftar topik.
    // Itu keadaan yang wajar untuk tautan lama, dan tidak pantas jadi galat.
    setTerpilih(dibuka ?? null)
    setLingkupKelas(kelas)
    setDipilih(m)
    setCariTopik('')
    setSaringan('semua')
    // Alamatnya ikut dikoreksi kalau lingkupnya ternyata bukan yang tertulis.
    // Sebuah entri riwayat yang menyebut `lingkup=kelas` untuk layar yang tidak
    // sedang dalam lingkup kelas akan membuka layar yang berbeda begitu
    // dimuat ulang — dan alamat yang tidak bisa dipercaya lebih buruk daripada
    // tidak punya alamat sama sekali.
    if (kelas !== l.kelas) ganti({ ...l, kelas })
  }, [ganti])

  /**
   * Membuka sebuah mapel. Dari simpanan kalau ada — seketika, tanpa penanda
   * memuat yang berkelip untuk sesuatu yang sudah ada di tangan.
   */
  const buka = useCallback(
    (m: MapelLatihan, l: Langkah) => {
      setGalat(null)
      const ada = simpanan.current.get(m.subject_id)
      if (ada) {
        terapkan(m, ada, l)
        return
      }
      setMemuat(m.subject_id)
      mulai(async () => {
        try {
          const d = await muatTopik(anak, m.subject_id)
          simpanan.current.set(m.subject_id, d)
          terapkan(m, d, l)
        } finally {
          setMemuat(null)
        }
      })
    },
    [anak, terapkan]
  )

  function pilihMapel(m: MapelLatihan, hanyaKelas = false) {
    const l: Langkah = { mapel: m.subject_id, topik: null, kelas: hanyaKelas }
    dorong(l)
    buka(m, l)
  }

  function pilihTopik(t: TopikLatihan) {
    setGalat(null)
    dorong({ mapel: dipilih?.subject_id ?? null, topik: t.group_id, kelas: lingkupKelas })
    setTerpilih(t)
  }

  // Satu tombol kembali untuk tiga langkah, dan tempatnya di header. Yang
  // dimundurkan tergantung sejauh mana anaknya sudah masuk: dari topik terbuka
  // kembali ke daftar topik, dari daftar topik kembali ke daftar mapel, dan di
  // daftar mapel tidak ada yang bisa dimundurkan — header tidak menampilkan
  // tombolnya sama sekali.
  //
  // Yang dipanggil riwayat peramban, supaya tombol ini dan tombol kembali
  // perangkat menempuh jalan yang sama persis. Kecuali kalau tidak ada entri
  // milik kita untuk dimundurkan — halaman yang langsung dibuka di sebuah topik
  // lewat `?topik=` — di situ `history.back()` akan melempar orang keluar dari
  // permukaan ini, dan langkahnya dimundurkan di tempat.
  const kembali = useCallback(() => {
    setGalat(null)
    if (kedalaman.current > 0) {
      window.history.back()
      return
    }
    if (terpilih) {
      setTerpilih(null)
      ganti({ mapel: dipilih?.subject_id ?? null, topik: null, kelas: lingkupKelas })
    } else if (dipilih) {
      setDipilih(null)
      setTerpilih(null)
      ganti({ mapel: null, topik: null, kelas: false })
    }
  }, [terpilih, dipilih, lingkupKelas, ganti])
  useTombolKembali(terpilih || dipilih ? kembali : null)
  // Topik terbuka: header langsung memakai nama TOPIK (bukan mapel), supaya
  // konteksnya jelas sejak layar pertama, termasuk saat membaca materi.
  useJudulKepala(
    terpilih
      ? terpilih.topic
      : dipilih ? (lingkupKelas && labelKelas ? `${dipilih.subject_name} ${labelKelas}` : dipilih.subject_name) : null
  )

  // Sekali jalan, saat halaman dibuka. `?topik=` yang sudah ditelusuri server
  // (`awal`) membuka topiknya langsung; tanpa itu, yang dikerjakan cuma
  // mencatat langkah pertama ke entri riwayat yang sedang berlaku, supaya
  // mundur dari langkah kedua punya tujuan yang jelas.
  const sudahBuka = useRef(false)
  useEffect(() => {
    if (sudahBuka.current) return
    sudahBuka.current = true
    if (!awal) {
      ganti({ mapel: null, topik: null, kelas: false })
      return
    }
    const m = mapel.find(x => x.subject_id === awal.subjectId)
    if (!m) {
      ganti({ mapel: null, topik: null, kelas: false })
      return
    }
    const l: Langkah = {
      mapel: m.subject_id,
      topik: awal.groupId ?? null,
      kelas: awal.kelas ?? (m.di_kelas && !!m.kelas),
    }
    ganti(l)
    // Memang menyetel keadaan dari dalam efek, dan memang harus: yang dibuka
    // ditentukan alamat halaman, dan isinya cuma bisa diminta setelah komponen
    // ini terpasang. Jalannya sekali seumur halaman, dijaga `sudahBuka`.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    buka(m, l)
  }, [awal, mapel, buka, ganti])

  // Mundur dan maju di peramban. Yang dipulihkan langkahnya, bukan datanya:
  // isi mapel diambil dari simpanan, dan cuma benar-benar diminta ulang kalau
  // entri yang dituju milik mapel yang belum pernah dibuka di halaman ini.
  useEffect(() => {
    function pulihkan(e: PopStateEvent) {
      const l = (e.state as { belajar?: Langkah; dalam?: number } | null)?.belajar ?? {
        mapel: null,
        topik: null,
        kelas: false,
      }
      kedalaman.current = (e.state as { dalam?: number } | null)?.dalam ?? 0
      setGalat(null)
      const m = l.mapel ? mapel.find(x => x.subject_id === l.mapel) : null
      if (!m) {
        setDipilih(null)
        setTerpilih(null)
        return
      }
      buka(m, l)
    }
    window.addEventListener('popstate', pulihkan)
    return () => window.removeEventListener('popstate', pulihkan)
  }, [mapel, buka])

  /**
   * Satu kartu mapel. Angkanya DIOPER, bukan diambil dari `m`: mapel yang sama
   * muncul dua kali di layar ini — sekali dengan angka kelasnya, sekali dengan
   * angka seluruh jenjang — dan kartunya tidak perlu tahu ia sedang jadi yang
   * mana.
   *
   * `tegak` menyusunnya untuk grid dua kolom: ikonnya naik ke barisnya sendiri
   * dan semuanya rata tengah. Ukuran ikon, nama, dan angkanya SAMA PERSIS
   * dengan versi satu kolom — yang berubah cuma susunannya. Mengecilkan
   * salah satunya akan membuat mapel yang sama terlihat lebih kecil di segmen
   * kedua, seolah kelasnya sendiri yang membuatnya lebih penting.
   */
  function kartuMapel(m: MapelLatihan, angka: HitunganMapel, awalan: string, tegak = false) {
    // Nol dikerjakan diperlakukan SAMA dengan belum diketahui: tanpa cincin,
    // tanpa pembilang. Cincin kosong dan "0/31" hanya menyampaikan hal yang
    // sudah jelas dari angka soalnya sendiri, dan sebagai kabar pertama yang
    // dilihat anak di sebuah mapel, keduanya cuma menegaskan bahwa ia belum
    // berbuat apa-apa. Satu nilai untuk cincin dan angkanya, supaya keduanya
    // tidak pernah bercerita beda.
    const dikerjakan =
      angka.answered_count && angka.question_count > 0 ? angka.answered_count : null
    // Penanda memuat menggantikan ikonnya, bukan menumpang di sebelahnya:
    // yang perlu dijawab layar ini cuma "ketukanku masuk atau tidak", dan
    // jawabannya harus muncul persis di kartu yang diketuk.
    const sedang = memuat === m.subject_id

    const ikon = sedang ? (
      <span className={`flex shrink-0 items-center justify-center ${tegak ? 'h-16 w-16' : 'h-14 w-14'}`}>
        <Pemutar className="h-7 w-7 text-blue-600" />
      </span>
    ) : (
      <IkonMapel
        nama={m.subject_name}
        size={tegak ? 64 : 56}
        persen={dikerjakan == null ? null : (dikerjakan / angka.question_count) * 100}
      />
    )
    const judul = (
      <span className="block font-semibold tracking-tight text-gray-900">{m.subject_name}</span>
    )
    {/* Kemajuannya menumpang di angka soal, tanpa baris kedua yang mendorong
        hitungan materi ke seberang kartu. Kata "dikerjakan" WAJIB ikut: "11/31
        soal" sendirian terbaca sebagai "cuma 11 yang ada dari 31 yang tercatat"
        — pecahan di sebelah kata benda memang lebih sering berarti "sekian
        dari sekian yang tersedia". Satu kata itu yang membedakannya, dan
        bunyinya sama dengan yang tertulis di baris topik. */}
    const hitungan = (
      <span className="mt-0.5 block text-xs text-gray-400">
        {sedang
          ? 'Membuka…'
          : (
            <>
              {`${angka.topik_count} Topik`}
            </>
          )}
      </span>
    )

    return (
      <button
        key={`${awalan}-${m.subject_id}`}
        type="button"
        // Yang ditahan cuma ketukan KEDUA selagi yang pertama berjalan; kartunya
        // sendiri tidak diredupkan, karena kartu yang sedang dibuka sudah punya
        // penanda sendiri dan sisanya tidak sedang mengerjakan apa-apa.
        disabled={memuat !== null && !sedang}
        onClick={() => pilihMapel(m, awalan === 'kelas')}
        className={`flex w-full rounded-xl bg-white p-4 shadow-kartu transition hover:shadow-kartu-naik active:bg-slate-100 disabled:opacity-60 ${
          tegak
            ? 'flex-col items-center gap-2 text-center'
            : 'items-center gap-3 text-left'
        }`}
      >
        {ikon}
        <span className="min-w-0 w-full">
          {judul}
          {hitungan}
        </span>
      </button>
    )
  }

  // Alamat yang sudah menyebut mapel atau topik, isinya belum sampai. Yang
  // BELUM boleh muncul di sela itu adalah daftar mapel: ia layar yang sah,
  // jadi kedipnya tidak terbaca sebagai "sedang memuat" melainkan sebagai
  // langkah yang hilang — dan sepersekian detik kemudian layar melompat lagi.
  if (awal && !dipilih && memuat !== null) {
    return (
      <div className="space-y-4" aria-busy>
        <span className="sr-only">Membuka topiknya…</span>
        <div className="space-y-2 rounded-xl bg-white p-4 shadow-kartu">
          <div className="h-3 w-40 animate-pulse rounded bg-slate-100" />
          <div className="h-5 w-56 animate-pulse rounded bg-slate-200" />
          <div className="h-3 w-24 animate-pulse rounded bg-slate-100" />
        </div>
        <div className="h-40 animate-pulse rounded-xl bg-white shadow-kartu" />
      </div>
    )
  }

  if (mapel.length === 0) {
    return (
      <div className="rounded-xl bg-white p-4 shadow-kartu">
        <p className="text-sm text-gray-500 leading-relaxed">
          Belum ada mapel yang siap dibuka — baik soal maupun materinya belum ada.
        </p>
      </div>
    )
  }

  if (!dipilih) {
    // Dua segmen yang TUMPANG TINDIH dengan sengaja. Yang pertama menjawab
    // "apa yang untukku", dengan angka kelasnya sendiri; yang kedua adalah
    // katalog utuh — mapel yang sama boleh muncul lagi di sana dengan angka
    // seluruh jenjang, karena anak yang mau mengulang kelas bawah atau menengok
    // kelas atas mencarinya di daftar yang lengkap, bukan di sisa-sisa daftar
    // pertama.
    const diKelas = mapel.filter(m => m.di_kelas && m.kelas)
    const kata = normal(cariMapel)
    const cocok = kata ? mapel.filter(m => normal(m.subject_name).includes(kata)) : []

    return (
      <div className="space-y-2">
        <Pencarian
          nilai={cariMapel}
          ubah={setCariMapel}
          petunjuk="Mau latihan apa? Cari mapelnya"
        />

        {/* Selagi ada yang dicari, kedua segmen menyingkir. Katalog yang tetap
            berdiri di bawah hasil pencarian membuat orang menggulung melewati
            jawaban yang sudah ia minta. */}
        {kata ? (
          cocok.length === 0 ? (
            <p className="rounded-xl bg-white p-4 text-sm text-gray-500 shadow-kartu">
              Belum ada mapel “{cariMapel.trim()}”. Coba kata lain.
            </p>
          ) : (
            <div className="space-y-2 pt-1">
              {/* Angka seluruh jenjang, seperti di katalog: pencarian tidak
                  membatasi diri pada kelas si anak, jadi angkanya pun tidak. */}
              {cocok.map(m => kartuMapel(m, m, 'cari'))}
            </div>
          )
        ) : (
          <>
            {diKelas.length > 0 && (
              <div className="space-y-2">
                {/* Judulnya menyebut apa isi segmen ini, bukan cuma nomor kelasnya.
                    "Kelas 7" sendirian menuntut anak menyimpulkan kenapa kelas itu
                    yang di atas; kalimatnya mengatakannya langsung, dan nomornya
                    jadi keterangan di ujung barisnya. */}
                <div className="flex items-baseline justify-between gap-3 pt-4 pb-1">
                  <p className="font-semibold tracking-tight text-gray-900">Mapel kelasmu</p>
                  <p className="shrink-0 text-xs text-gray-500">{labelKelas}</p>
                </div>
                {diKelas.map(m => kartuMapel(m, m.kelas!, 'kelas'))}
              </div>
            )}

            <div>
              {/* Judul segmen hanya muncul kalau ada segmen pertama yang dipisahkan
                  darinya. Tanpa itu, daftar ini satu-satunya yang ada dan tidak
                  sedang dibedakan dari apa pun. */}
              {diKelas.length > 0 && (
                <p className="pt-4 pb-2 font-semibold tracking-tight text-gray-900">
                  Mapel kelas lain
                </p>
              )}
              {/* Dua kolom: katalog utuh yang berbaris satu-satu jadi gulungan
                  panjang, sementara yang dicari di sini biasanya nama mapel — dan
                  nama lebih cepat dipindai kalau lebih banyak yang muat sekaligus.
                  Segmen kelasnya tetap satu kolom: itu daftar pendek yang memang
                  ingin dibaca satu per satu. */}
              <div className="grid grid-cols-2 gap-2">
                {mapel.map(m => kartuMapel(m, m, 'semua', true))}
              </div>
            </div>
          </>
        )}
      </div>
    )
  }

  // TIDAK disaring di sini. Dulu baris ini membuang topik yang nol soal — dan
  // karena tidak ada satu pun topik yang punya soal sekaligus materi, seluruh 53
  // materi yang sudah dikumpulkan tidak bisa dicapai siapa pun. Yang belum
  // lengkap sekarang disebutkan, bukan disembunyikan: setiap topik seharusnya
  // punya keduanya, dan daftar yang diam soal yang belum ada cuma memindahkan
  // kejutannya ke orang tua. Topik tanpa soal tidak ikut saringan status —
  // lihat `lolos()` — jadi yang mencari sesuatu untuk dikerjakan tidak
  // tersandung padanya, dan yang mencari bahan bacaan tetap menemukannya.
  const tersedia = daftarTopik
  const materiPerTopik = new Map<string, { materi: number; video: number }>()
  for (const m of materi) {
    const hitung = materiPerTopik.get(m.group_id) ?? { materi: 0, video: 0 }
    if (adalahVideo(m.link_url)) hitung.video++
    else hitung.materi++
    materiPerTopik.set(m.group_id, hitung)
  }

  /** Berapa soal dan berapa materi. Temanya TIDAK di sini — tempatnya di atas
      nama topik, sebagai label, bukan disambung ke deretan angka. */
  function keterangan(t: TopikLatihan) {
    const hitung = materiPerTopik.get(t.group_id)
    const bacaan = hitung?.materi ?? 0
    const video = hitung?.video ?? 0
    return (
      <>
        {/* Angka, bukan "belum ada". Nol sudah mengatakan hal yang sama dengan
            lebih sedikit kata, dan sebaris angka lebih mudah dibandingkan
            sekilas daripada campuran angka dan kalimat. Warnanya yang tetap
            menandai mana yang masih kosong. */}
        <span className={bacaan > 0 ? '' : 'text-amber-600'}>{bacaan} Materi</span>
        {' · '}
        <span className={t.paket_total > 0 ? '' : 'text-amber-600'}>{t.paket_total} Paket Soal</span>
        {video > 0 && ` · ${video} video`}
      </>
    )
  }

  /**
   * Kemajuan sebuah topik — DUA hal, dan sengaja tidak dilebur jadi satu angka.
   *
   * Bilahnya CAKUPAN: berapa soal dari berapa yang sudah dikerjakan. Cuma itu
   * yang benar-benar berbentuk "sekian dari sekian", dan cuma itu yang pantas
   * digambar sebagai bilah yang terisi.
   *
   * Persennya PENGUASAAN atas seluruh soal topik (`score` dibagi
   * `max_available`, migrasi 129) — yang belum dikerjakan terhitung belum
   * dikuasai. Sejak migrasi 134 hanya putaran yang SELESAI yang dihitung, jadi
   * paket yang ditinggalkan di tengah tidak menggeser apa pun.
   *
   * Tidak muncul sama sekali kalau belum ada yang dikerjakan — alasan yang
   * sama dengan cincin di kartu mapel. "0/12 · 0%" sebagai kabar pertama
   * tentang sebuah topik cuma menegaskan bahwa anaknya belum berbuat apa-apa,
   * dengan nada yang tidak ia minta.
   *
   * TANPA label rubrik ("Kurang", "Istimewa"). Menilai adalah pekerjaan
   * halaman Penguasaan di portal keluarga, dan ini layar tempat seorang anak
   * MEMILIH apa yang mau dikerjakan — deretan penghakiman di setiap baris
   * daftar bukan yang ia butuhkan untuk memilih, dan satu kata penilaian yang
   * sama muncul di dua layar dengan maksud berbeda cepat kehilangan artinya di
   * keduanya. Angkanya tetap di sini: itu yang menjawab "mana yang perlu
   * kuulang".
   *
   * `rinci` menambahkan kenaikannya. Di baris daftar ia dilepas: barisnya sudah
   * memuat tema, nama, angka soal, dan cakupan, dan kalimat kelima di sana
   * membuat semuanya sama-sama tidak terbaca. Di kartu topik yang terbuka,
   * tempatnya cukup dan justru itu yang ingin dibaca.
   */
  function kemajuan(t: TopikLatihan, rinci = false) {
    const dikerjakan = t.answered_count
    if (!dikerjakan || t.question_count === 0) return null
    const persen = t.max_available > 0 ? persenDari(t.score, t.max_available) : null
    // Nilai pertama tiap soal, dan hanya disebut kalau memang BERBEDA dari
    // sekarang — yaitu kalau ada soal yang diulang. Anak yang mengulang setelah
    // membaca pembahasan naik dari 10% ke 100%, dan angka 100% sendirian
    // menyembunyikan justru bagian yang paling layak dibaca orang tuanya.
    const awal =
      t.max_available > 0 && t.first_score !== t.score
        ? persenDari(t.first_score, t.max_available)
        : null
    const rincian = {
      correct: t.correct,
      partial: t.partial,
      wrong: t.wrong,
      belum: Math.max(0, t.question_count - dikerjakan),
    }
    return (
      <span className="mt-1.5 block">
        <span className="flex items-center gap-2">
          <BilahJawaban rincian={rincian} total={t.question_count} className="flex-1" />
          <span className="shrink-0 text-xs text-gray-500">
            {dikerjakan}/{t.question_count} dikerjakan
            {persen != null && ` · ${persen}% benar`}
          </span>
        </span>
        {/* Berapa benar dan berapa salah — di baris daftar itu kalimat kelima
            dan membuat semuanya sama-sama tidak terbaca, tapi di kartu topik
            yang terbuka justru itu yang dicari sebelum menekan "Ulangi". */}
        {rinci && (
          <>
            <KeteranganJawaban rincian={rincian} className="mt-2.5" />
            {awal != null && persen != null && (
              <span className="mt-2 block text-xs text-gray-400">
                {awal < persen
                  ? `Naik dari ${awal}% saat soal-soalnya pertama dijawab.`
                  : `Saat pertama dijawab ${awal}%.`}
              </span>
            )}
          </>
        )}
      </span>
    )
  }

  // Langkah ketiga: satu topik terbuka, bahannya di layar, satu tombol. Materi
  // muncul SETELAH topiknya diketuk, bukan tergeletak di bawah daftar —
  // menumpahkan seluruh bahan mapel ke layar bukan menolong siapa pun.
  if (terpilih) {
    const materiTopik = materi.filter(m => m.group_id === terpilih.group_id)
    // Topik berikutnya di jenjang yang sama dan yang bermateri Tera, menurut urutan daftar.
    const posisi = daftarTopik.findIndex(t => t.group_id === terpilih.group_id)
    const lanjut =
      posisi < 0
        ? undefined
        : daftarTopik.slice(posisi + 1).find(
            t => t.grade_level === terpilih.grade_level && materi.some(m => m.group_id === t.group_id && m.tera)
          )
    const berikutnya: TautanTopik['berikutnya'] = lanjut
      ? { judul: lanjut.topic, buka: () => { pilihTopik(lanjut); window.scrollTo({ top: 0 }) } }
      : null
    return (
      <div className="space-y-4">
        <div className="overflow-hidden rounded-lg bg-white shadow-kartu">
          <div className="p-4">
            <div className="flex flex-wrap gap-1.5">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                {terpilih.grade_level}
              </span>
              {terpilih.theme && (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  {terpilih.theme}
                </span>
              )}
            </div>
            <h2 className="mt-3 text-lg leading-snug font-semibold tracking-tight text-gray-900">
              {terpilih.topic}
            </h2>
            <p className="mt-1 text-xs text-gray-400">{dipilih.subject_name}</p>
          </div>
          {kemajuan(terpilih, true) && (
            <div className="border-t border-slate-900/[0.05] px-4 pt-1 pb-4">
              {kemajuan(terpilih, true)}
            </div>
          )}
        </div>

        {galat && (
          <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800 ring-1 ring-amber-100">
            {galat}
          </p>
        )}

        <TabTopik
          anak={anak}
          kunci={terpilih.group_id}
          jumlahPaket={terpilih.paket_total}
          jumlahMateri={materiTopik.length}
          paket={
            <DaftarPaket
          anak={anak}
          sumber={{ jenis: 'grup', groupId: terpilih.group_id }}
          jumlahSoal={terpilih.question_count}
        />
          }
          berikutnya={berikutnya}
          materi={<Materi materi={materiTopik} />}
        />
      </div>
    )
  }

  // Dikelompokkan per jenjang. `practice_topics()` mengembalikan SELURUH topik
  // sebuah mapel, Kelas 1 sampai Kelas 12, dan sebagai daftar datar anak yang
  // membukanya tidak punya cara tahu mana barisnya. Kelompok kelasnya sendiri
  // ada di atas dan terbuka; sisanya tetap ada, terlipat — anak yang perlu
  // mengulang jenjang bawah tidak kehilangan apa pun.
  // Dibuka dari segmen kelasnya berarti daftarnya juga sebatas kelas itu.
  // Judul headernya sudah menyebutkan lingkupnya ("Matematika Kelas 7"), dan
  // menyodorkan Kelas 1 sampai 12 di bawah judul itu membatalkan janjinya.
  // Katalog seluruh kelas tetap ada, satu ketukan jauhnya, lewat pintu yang
  // lain.
  const dalamLingkup = lingkupKelas
    ? tersedia.filter(t => jenjang.includes(t.grade_level))
    : tersedia
  const kataTopik = normal(cariTopik)
  const lolos = (t: TopikLatihan) => {
    if (saringan !== 'semua') {
      // Ketiga saringan status bertanya tentang PENGERJAAN, jadi dua keadaan
      // dilewati semuanya, bukan dipaksa masuk salah satu:
      //
      // - Topik tanpa soal tidak punya status. "Menunggu" untuk topik yang
      //   tidak punya apa pun untuk dikerjakan adalah janji yang tidak bisa
      //   ditepati; bahannya tetap terbaca lewat "Semua".
      // - Kemajuan yang tidak diketahui (`answered_count` null, kuerinya
      //   gagal) tidak boleh mengaku "Menunggu". Yang tidak kita ketahui tidak
      //   kita namai — barisnya tetap ada di "Semua".
      if (t.question_count === 0 || t.answered_count == null) return false
      const dikerjakan = t.answered_count
      if (saringan === 'menunggu' && dikerjakan > 0) return false
      if (saringan === 'proses' && (dikerjakan === 0 || dikerjakan >= t.question_count))
        return false
      if (saringan === 'selesai' && dikerjakan < t.question_count) return false
    }
    if (kataTopik && !normal(t.topic).includes(kataTopik) && !normal(t.theme ?? '').includes(kataTopik))
      return false
    return true
  }
  const tersaring = dalamLingkup.filter(lolos)

  function barisTopik(t: TopikLatihan, denganJenjang = false, tanpaTema = false, polos = false) {
    return (
      <button
        key={t.group_id}
        type="button"
        onClick={() => pilihTopik(t)}
        className={
          polos
            ? 'flex w-full items-center gap-3 border-b border-slate-900/[0.05]! px-4 py-3 text-left transition last:border-b-0 hover:bg-slate-50 active:bg-slate-100'
            : 'flex w-full items-center gap-3 rounded-xl bg-white p-4 text-left shadow-kartu transition hover:shadow-kartu-naik active:bg-slate-100'
        }
      >
        {polos && <PenandaTopik t={t} />}
        <span className="min-w-0 flex-1">
          {/* Tema di ATAS namanya, sebagai label: ia yang memberi tahu topik ini
              bagian dari apa, dan sebagai ekor di baris angka ia terbaca seolah
              salah satu hitungan. Di hasil pencarian jenjangnya ikut di sini —
              daftarnya datar, jadi tidak ada judul kelompok yang menyebutkannya. */}
          {(denganJenjang || (t.theme && !tanpaTema)) && (
            <span className="block truncate text-xs text-gray-400">
              {[denganJenjang ? t.grade_level : null, tanpaTema ? null : t.theme].filter(Boolean).join(' · ')}
            </span>
          )}
          <span className={`block tracking-tight text-gray-900 ${polos ? 'text-[15px] font-medium' : 'font-semibold'}`}>{t.topic}</span>
          {/* Semester sengaja tidak ditampilkan: untuk kurikulum seperti TKA
              yang tidak mengenal semester, angkanya cuma kebisingan. Jenjangnya
              tidak lagi disembunyikan — sejak daftar ini dikelompokkan, justru
              itu yang membuat anak tahu baris mana miliknya. */}
          <span className="mt-0.5 block truncate text-xs text-gray-400">{keterangan(t)}</span>
          {kemajuan(t)}
        </span>
        <Panah className="h-4 w-4 shrink-0 text-gray-300" />
      </button>
    )
  }

  const perKelas = new Map<string, TopikLatihan[]>()
  for (const t of tersaring) {
    const daftar = perKelas.get(t.grade_level)
    if (daftar) daftar.push(t)
    else perKelas.set(t.grade_level, [t])
  }
  // Kelas si anak hanya diistimewakan kalau mapelnya dibuka lewat pintunya.
  // Dari katalog seluruh kelas, jenjangnya sengaja diabaikan: yang membuka dari
  // sana sedang mencari kelas lain, dan Kelas 7 yang tetap melompat ke atas
  // dengan lencananya sendiri membuat katalog itu menjawab pertanyaan yang
  // tidak diajukan.
  const jenjangIstimewa = lingkupKelas ? jenjang : []
  // Kelompok milik si anak naik ke atas dengan urutan aslinya: kelas
  // sesungguhnya dulu, baru kurikulum pengecualiannya.
  const pangkat = (label: string) => {
    const i = jenjangIstimewa.indexOf(label)
    return i === -1 ? jenjangIstimewa.length + urutanKelas(label) : i
  }
  const kelompok = [...perKelas.entries()].sort(([a], [b]) => pangkat(a) - pangkat(b))
  // Dua segmen, bukan satu tumpukan berurutan: kelas si anak berdiri sendiri di
  // atas, sisanya di bawah judulnya sendiri. Urutan saja sudah pernah cukup
  // waktu semuanya tinggal di dalam satu kartu — begitu kartunya dilepas,
  // yang membedakan "punyaku" dari "punya orang lain" tinggal jaraknya.
  const milik = kelompok.filter(([label]) => jenjangIstimewa.includes(label))
  const lainnya = kelompok.filter(([label]) => !jenjangIstimewa.includes(label))
  const kelasDibuka = lainnya.find(([label]) => label === kelasLihat) ?? null

  /**
   * Isi satu kelompok kelas, dikategorikan per tema. Tiap tema berjudul sendiri
   * (ikon, nama, jumlah topik, dan berapa yang sudah tuntas) sehingga puluhan
   * topik terbaca sebagai beberapa bagian, bukan satu tumpukan. Kalau hanya ada
   * satu tema (atau tak satu pun), daftarnya tetap datar.
   */
  function isiPerTema(daftar: TopikLatihan[]) {
    // Kurikulum lebih dulu, baru tema: "Bilangan" milik Kurikulum Merdeka dan
    // "Bilangan" milik TKA adalah dua bagian berbeda dengan isi berbeda.
    const kurikulum = new Map<string, TopikLatihan[]>()
    for (const t of daftar) {
      const k = t.kurikulum ?? ''
      const isi = kurikulum.get(k)
      if (isi) isi.push(t)
      else kurikulum.set(k, [t])
    }
    if (kurikulum.size <= 1) return bagianTema(daftar)
    return (
      <div className="space-y-7">
        {[...kurikulum.entries()].map(([k, isi]) => (
          <section key={k || 'umum'}>
            <div className="flex items-center gap-3 pb-3">
              <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                {k || 'Lainnya'}
              </span>
              <span className="h-px flex-1 bg-gray-200" aria-hidden />
              <span className="text-xs text-gray-400">{isi.length} Topik</span>
            </div>
            {bagianTema(isi)}
          </section>
        ))}
      </div>
    )
  }

  function bagianTema(daftar: TopikLatihan[]) {
    const tema = new Map<string, TopikLatihan[]>()
    const matematika = dipilih?.subject_name === 'Matematika'
    const ipas = dipilih?.subject_name === 'IPAS'
    const bin = dipilih?.subject_name === 'Bahasa Indonesia'
    const bing = dipilih?.subject_name === 'Bahasa Inggris'
    const aturanMapel = ATURAN_ELEMEN[dipilih?.subject_name ?? '']
    for (const t of daftar) {
      const kunci = matematika
        ? unsurMatematika(t.theme)
        : temaEvaluasi(t.theme)
          ? 'Evaluasi dan Persiapan'
          : aturanMapel
            ? elemenDariAturan(aturanMapel, t.topic, t.theme)
            : bing
            ? elemenBahasaInggris(t.topic)
            : bin
            ? elemenBahasaIndonesia(t.topic)
            : ipas
              ? kelompokIpas(t.theme)
              : tanpaKurung(t.theme)
      const isi = tema.get(kunci)
      if (isi) isi.push(t)
      else tema.set(kunci, [t])
    }
    for (const [k, isi] of tema) if (matematika || k === 'Evaluasi dan Persiapan') tema.set(k, urutkanDalamUnsur(isi))
    if (aturanMapel) {
      const urut = URUTAN_ELEMEN[dipilih?.subject_name ?? ''] ?? aturanMapel.map(a => a[0])
      const rank = (k: string) => (urut.indexOf(k) === -1 ? urut.length : urut.indexOf(k))
      const terurut = [...tema.entries()].sort((a, b) => rank(a[0]) - rank(b[0]))
      tema.clear()
      for (const [k, v] of terurut) tema.set(k, v)
    }
    if (bin || bing) {
      const urut = bin
        ? ['Menyimak', 'Membaca dan Memirsa', 'Berbicara dan Mempresentasikan', 'Menulis']
        : ['Menyimak - Berbicara', 'Membaca - Memirsa', 'Menulis - Mempresentasikan']
      const rank = (k: string) => (urut.indexOf(k) === -1 ? urut.length : urut.indexOf(k))
      const terurut = [...tema.entries()].sort((a, b) => rank(a[0]) - rank(b[0]))
      tema.clear()
      for (const [k, v] of terurut) tema.set(k, v)
    }
    // Folder evaluasi selalu terakhir, apa pun mapelnya.
    if (tema.has('Evaluasi dan Persiapan') && tema.size > 1) {
      const ev = tema.get('Evaluasi dan Persiapan')!
      tema.delete('Evaluasi dan Persiapan')
      tema.set('Evaluasi dan Persiapan', ev)
    }
    if (tema.size <= 1) {
      return <div className="flex flex-col gap-2">{(matematika ? urutkanDalamUnsur(daftar) : daftar).map(t => barisTopik(t, false, true))}</div>
    }
    return (
      <div className="space-y-5">
        {[...tema.entries()].map(([kunci, isi], i) => {
          const soal = isi.reduce((n, t) => n + t.question_count, 0)
          const dikerjakan = isi.reduce(
            (n, t) => n + Math.min(t.answered_count ?? 0, t.question_count),
            0
          )
          // Kelengkapan ISI di sisi data, bukan kemajuan pelajar: ada soal? ada materi?
          const adaSoal = soal > 0
          const adaMateri = isi.some(t => {
            const m = materiPerTopik.get(t.group_id)
            return (m?.materi ?? 0) + (m?.video ?? 0) > 0
          })
          const isiTema: IsiTema = adaSoal && adaMateri ? 'lengkap' : adaSoal || adaMateri ? 'sebagian' : 'kosong'
          return (
            // Accordion bawaan browser (<details>): tema pertama terbuka supaya
            // pelajar baru langsung melihat isinya, sisanya terlipat.
            <details
              key={kunci || 'lainnya'}
              open={i === 0}
              className="group overflow-hidden rounded-lg bg-white shadow-kartu"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 transition hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <FolderTema isi={isiTema} />
                    <p className="min-w-0 truncate font-semibold tracking-tight text-gray-900">{kunci || 'Lainnya'}</p>
                  </div>
                  <p className="mt-0.5 pl-10 text-xs text-gray-400">
                    {isi.length} Topik
                  </p>
                  {/* Bilah kemajuan tipis: seberapa banyak soal tema ini sudah dikerjakan. */}
                  <div className="mt-2 ml-10 h-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${soal > 0 ? Math.min(100, (dikerjakan / soal) * 100) : 0}%` }}
                    />
                  </div>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-gray-500 transition group-open:bg-blue-50 group-open:text-blue-600">
                  <Panah className="h-4 w-4 transition-transform group-open:rotate-90" />
                </span>
              </summary>
              <div className="border-t border-slate-900/[0.05]">
                {isi.map(t => barisTopik(t, false, (t.theme ?? '') === kunci, true))}
              </div>
            </details>
          )
        })}
      </div>
    )
  }

  /** Kelas si anak: terbuka, tanpa tombol lipat. Yang memang miliknya tidak
      perlu dibuka dulu setiap kali. */
  function kelasMilik([label, daftar]: [string, TopikLatihan[]]) {
    // Satu kelompok dalam lingkup kelas tidak perlu judul: headernya sudah
    // menyebut kelas yang sama, dan mengulanginya di baris pertama isi cuma
    // sekat kosong. Pengecualian jenjang (migrasi 105) membuat kelompoknya bisa
    // lebih dari satu — di situ judulnya kembali berguna.
    if (lingkupKelas && kelompok.length === 1) {
      return (
        <div key={label}>{isiPerTema(daftar)}</div>
      )
    }
    return (
      <div key={label}>
        <div className="flex items-center gap-2 pb-1">
          <span className="font-semibold tracking-tight text-gray-900">{label}</span>
          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
            {label === jenjangIstimewa[0] ? 'kelas kamu' : 'kurikulum kamu'}
          </span>
        </div>
        {isiPerTema(daftar)}
      </div>
    )
  }

  /** Kelas lain: baris pilihan kelas saja. Isinya (tema dan topik) baru muncul
      setelah kelasnya diketuk, supaya daftar kelasnya sendiri tetap pendek. */
  function pilihanKelas([label, daftar]: [string, TopikLatihan[]]) {
    return (
      <button
        key={label}
        type="button"
        onClick={() => setKelasLihat(label)}
        className="flex flex-col overflow-hidden rounded-lg bg-white p-3 text-left shadow-kartu transition hover:bg-slate-50 active:scale-[0.98]"
      >
        <PapanKelas label={label} />
        <span className="mt-2 block font-semibold tracking-tight text-gray-900">{label}</span>
        <span className="mt-0.5 block text-xs text-gray-400">
          {daftar.length} Topik
        </span>
      </button>
    )
  }

  return (
    <div className="space-y-4">
      {/* Pencarian dan saringan di atas daftar, bukan di dalam salah satu
          kelompoknya: keduanya berlaku untuk seluruh isi mapel ini, termasuk
          jenjang yang sedang terlipat. */}
      {tersedia.length > 0 && (
        <div className="space-y-2">
          <Pencarian nilai={cariTopik} ubah={setCariTopik} petunjuk="Cari topik" />
          {/* Saringan status baru berguna setelah ada yang dikerjakan. Bagi
              pelajar yang belum menjawab satu soal pun, "Menunggu" cuma "Semua"
              minus topik tanpa soal — dua tombol yang isinya nyaris sama dan
              membingungkan. Saringan yang sedang menyala tetap ditampilkan agar
              tidak hilang dari bawah tangan. */}
          {(saringan !== 'semua' || dalamLingkup.some(t => (t.answered_count ?? 0) > 0)) && (
          <div className="flex gap-2 overflow-x-auto pb-0.5">
            {SARINGAN.map(s => (
              <button
                key={s.nilai}
                type="button"
                onClick={() => setSaringan(s.nilai)}
                aria-pressed={saringan === s.nilai}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  saringan === s.nilai
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 shadow-kartu hover:bg-slate-100'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          )}
        </div>
      )}

      {tersedia.length === 0 && (
        <p className="text-sm text-gray-500">Belum ada topik di mapel ini.</p>
      )}

      {tersedia.length > 0 && tersaring.length === 0 && (
        <p className="rounded-xl bg-white p-4 text-sm leading-relaxed text-gray-500 shadow-kartu">
          {/* Yang disebut alasan yang SEBENARNYA. "Tidak ada topik bernama X"
              sementara yang membuang barisnya justru saringan yang menyala
              membuat orang mengetik ulang kata yang sudah benar. */}
          {kataTopik && saringan !== 'semua'
            ? `Tidak ada topik “${cariTopik.trim()}” yang lolos saringan ini.`
            : kataTopik
              ? `Tidak ada topik yang cocok dengan “${cariTopik.trim()}”.`
              : saringan !== 'semua'
                ? KOSONG[saringan]
                : 'Tidak ada topik yang cocok dengan saringan ini.'}
        </p>
      )}

      {/* Sedang mencari ATAU menyaring berarti daftarnya DATAR: pengelompokan
          per jenjang menjawab "aku di mana", sementara pencarian dan saringan
          menjawab "di mana yang begini" — dan jawaban itu tidak boleh terkubur
          di dalam kelompok yang terlipat. Menyaring "Selesai" lalu disodori
          sembilan kelompok tertutup adalah pertanyaan yang dijawab dengan
          pekerjaan rumah. Jenjangnya pindah ke barisnya masing-masing. */}
      {kataTopik || saringan !== 'semua' ? (
        <div className="flex flex-col gap-2">{tersaring.map(t => barisTopik(t, true))}</div>
      ) : (
        <>
          {kelasDibuka ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setKelasLihat(null)}
                className="flex items-center gap-1 text-sm text-gray-500 transition hover:text-gray-700"
              >
                <Panah className="h-4 w-4 rotate-180" />
                Pilih kelas lain
              </button>
              <p className="font-semibold tracking-tight text-gray-900">{kelasDibuka[0]}</p>
              {isiPerTema(kelasDibuka[1])}
            </div>
          ) : (
            <>
              {milik.length > 0 && <div className="space-y-4">{milik.map(kelasMilik)}</div>}

              {lainnya.length > 0 && (
                <div>
                  {/* Judul segmen hanya muncul kalau ada segmen pertama yang dipisahkan
                      darinya. Kelas si anak tidak diketahui — atau mapel ini tidak punya
                      apa pun di kelasnya — berarti tidak ada "lain"-nya. */}
                  {milik.length > 0 && (
                    <p className="border-t border-gray-200 pt-4 pb-3 text-sm text-gray-500">Kelas lain</p>
                  )}
                  <div className="space-y-9">
                    {['SD', 'SMP', 'SMA', ''].map(nama => {
                      const isi = lainnya.filter(([label]) => jenjangKelas(label).nama === nama)
                      if (isi.length === 0) return null
                      return (
                        <section key={nama || 'lain'}>
                          <div className="flex items-center gap-3 pb-2">
                            <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                              {nama || 'Lainnya'}
                            </span>
                            <span className="h-px flex-1 bg-slate-900/[0.06]" aria-hidden />
                          </div>
                          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{isi.map(pilihanKelas)}</div>
                        </section>
                      )
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  )
}

/**
 * Saringan daftar topik, menurut keadaan PENGERJAANNYA:
 *
 *   Menunggu  belum satu soal pun dijawab
 *   Proses    sebagian sudah, sisanya belum
 *   Selesai   seluruh soalnya sudah pernah dijawab
 *
 * Tiga keadaan yang saling meniadakan, bukan dua saringan yang bertanya soal
 * berbeda seperti sebelumnya ("Belum dikerjakan" dan "Ada soalnya" bisa
 * menyala bersama-sama dan tidak jelas apa artinya bersama). Yang dicari anak
 * di layar ini biasanya salah satu dari tiga: mulai yang baru, lanjutkan yang
 * tanggung, atau tengok yang sudah kelar.
 *
 * "Selesai" berkata SUDAH DIKERJAKAN, bukan sudah dikuasai — seberapa
 * dikuasainya dijawab persen dan labelnya di baris itu sendiri, dan dua kabar
 * berbeda tidak boleh berbagi satu kata.
 */
type Saringan = 'semua' | 'menunggu' | 'proses' | 'selesai'

const SARINGAN: { nilai: Saringan; label: string }[] = [
  { nilai: 'semua', label: 'Semua' },
  { nilai: 'menunggu', label: 'Menunggu' },
  { nilai: 'proses', label: 'Proses' },
  { nilai: 'selesai', label: 'Selesai' },
]

/** Kalimat untuk daftar yang kosong karena saringannya, per saringan. */
const KOSONG: Record<Exclude<Saringan, 'semua'>, string> = {
  menunggu: 'Semua topik di sini sudah mulai dikerjakan.',
  proses: 'Tidak ada topik yang baru dikerjakan sebagian.',
  selesai: 'Belum ada topik yang seluruh soalnya sudah dikerjakan.',
}

/** Kotak cari yang sama untuk mapel dan topik, lengkap dengan tombol hapusnya. */
function Pencarian({
  nilai,
  ubah,
  petunjuk,
}: {
  nilai: string
  ubah: (teks: string) => void
  petunjuk: string
}) {
  return (
    <div className="relative">
      <input
        type="search"
        value={nilai}
        onChange={e => ubah(e.target.value)}
        placeholder={petunjuk}
        aria-label={petunjuk}
        // Tombol hapus bawaan peramban disembunyikan: kotak ini sudah punya
        // tombolnya sendiri, dan dua silang berdampingan di ujung yang sama
        // bukan pilihan melainkan kebingungan.
        className="w-full rounded-lg border-0! bg-white py-2.5 pl-10 pr-9 text-sm text-gray-900 shadow-kartu outline-none ring-blue-500 placeholder:text-gray-400 focus:ring-2 [&::-webkit-search-cancel-button]:hidden"
      />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
        aria-hidden
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      {nilai && (
        <button
          type="button"
          onClick={() => ubah('')}
          aria-label="Hapus pencarian"
          className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 transition hover:text-gray-700"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-4 w-4"
            aria-hidden
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </div>
  )
}
