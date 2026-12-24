import { Titik } from './Hiasan'
import { Judul } from './Judul'
import KartuMetode, { type Metode } from './KartuMetode'

/**
 * Empat cara belajar yang dipakai. `terapan` harus cocok dengan aturan di lib/persiapan-tka/{pemilih,susun-sesi}.ts, dan angka
 * penelitian harus cocok dengan sumber yang ditautkan.
 */
const METODE: Metode[] = [
  {
    label: 'Spaced practice',
    judul: 'Materi lama diulang lagi',
    isi: 'Supaya yang sudah dipelajari minggu lalu tidak lupa.',
    teori: 'Otak cepat melupakan hal yang hanya dipelajari sekali. Kalau materinya ditemui lagi setelah beberapa hari, anak perlu mengingatnya kembali, dan ingatan itu jadi lebih kuat.',
    terapan: [
      'Latihan harian dibuka dengan soal pemanasan dari topik yang sudah dipelajari beberapa hari sebelumnya.',
      'Topik yang jawabannya masih salah dijadwalkan muncul lagi setelah minimal tiga hari.',
      'Soalnya berbeda, supaya anak ingat caranya, bukan hafal jawabannya.',
    ],
    riset: 'Tinjauan atas 317 eksperimen tentang mengingat menunjukkan belajar yang diberi jarak lebih awet daripada belajar sekaligus.',
    sumber: { nama: 'Cepeda dkk., 2006', url: 'https://pubmed.ncbi.nlm.nih.gov/16719566/' },
    ilus: (
      <svg viewBox="0 0 120 120">
      <rect x="18" y="24" width="84" height="80" rx="13" fill="#fff" stroke="#c4d7f6" strokeWidth="2" />
      <path d="M18 46V37a13 13 0 0 1 13-13h58a13 13 0 0 1 13 13v9z" fill="#0060f0" />
      <rect x="36" y="16" width="7" height="16" rx="3.5" fill="#0f2344" />
      <rect x="77" y="16" width="7" height="16" rx="3.5" fill="#0f2344" />
      <circle cx="32" cy="60.0" r="3.6" fill="#d5e2f7" />
      <circle cx="46" cy="60.0" r="3.6" fill="#d5e2f7" />
      <circle cx="60" cy="60.0" r="3.6" fill="#d5e2f7" />
      <circle cx="74" cy="60.0" r="3.6" fill="#d5e2f7" />
      <circle cx="88" cy="60.0" r="3.6" fill="#d5e2f7" />
      <circle cx="32" cy="74.5" r="3.6" fill="#d5e2f7" />
      <circle cx="46" cy="74.5" r="3.6" fill="#d5e2f7" />
      <circle cx="60" cy="74.5" r="3.6" fill="#d5e2f7" />
      <circle cx="74" cy="74.5" r="3.6" fill="#d5e2f7" />
      <circle cx="88" cy="74.5" r="3.6" fill="#d5e2f7" />
      <circle cx="32" cy="89.0" r="3.6" fill="#d5e2f7" />
      <circle cx="46" cy="89.0" r="3.6" fill="#d5e2f7" />
      <circle cx="60" cy="89.0" r="3.6" fill="#d5e2f7" />
      <circle cx="74" cy="89.0" r="3.6" fill="#d5e2f7" />
      <circle cx="88" cy="89.0" r="3.6" fill="#d5e2f7" />
      <g className="ki-muncul" style={{ animationDelay: '0.0s', transformOrigin: '32px 60.0px' }}>
        <circle cx="32" cy="60.0" r="7" fill="#14a594" />
        <path d="M28.9 60.4l2.3 2.4 4.2-4.8" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="ki-muncul" style={{ animationDelay: '0.5s', transformOrigin: '60px 60.0px' }}>
        <circle cx="60" cy="60.0" r="7" fill="#14a594" />
        <path d="M56.9 60.4l2.3 2.4 4.2-4.8" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="ki-muncul" style={{ animationDelay: '1.0s', transformOrigin: '46px 74.5px' }}>
        <circle cx="46" cy="74.5" r="7" fill="#14a594" />
        <path d="M42.9 74.8l2.3 2.4 4.2-4.8" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="ki-muncul" style={{ animationDelay: '1.5s', transformOrigin: '88px 89.0px' }}>
        <circle cx="88" cy="89.0" r="7" fill="#14a594" />
        <path d="M84.8 89.3l2.3 2.4 4.2-4.8" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx="101" cy="28" r="16" fill="#ffc94d" stroke="#fff" strokeWidth="3" />
      <g className="ki-putar" style={{ transformOrigin: '101px 28px' }}>
        <path d="M107.500 24.500A7.500 7.500 0 1 0 108.500 29.500" fill="none" stroke="#0f2344" strokeWidth="3" strokeLinecap="round" />
        <path d="M108.800 19.500v5.800h-5.800" fill="none" stroke="#0f2344" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
    ),
  },
  {
    label: 'Mastery learning',
    judul: 'Mulai dari yang mudah',
    isi: 'Dasarnya dikuatkan dulu, baru masuk ke soal TKA.',
    teori: 'Materi Matematika saling bersambung. Kalau dasarnya belum kuat, materi berikutnya terasa makin sulit. Karena itu anak menguasai satu tahap dulu sebelum naik ke tahap berikutnya.',
    terapan: [
      'Try out pertama menunjukkan topik mana yang belum kuat.',
      'Latihan dipusatkan pada paling banyak tiga topik sekaligus, dimulai dari topik yang menjadi dasar topik lain.',
      'Soal seperti TKA baru diberikan setelah anak bisa menjawab soal dasarnya.',
    ],
    riset: 'Rangkuman 108 penelitian menunjukkan cara belajar tuntas seperti ini membantu meningkatkan hasil ujian.',
    sumber: { nama: 'Kulik dkk., 1990', url: 'https://doi.org/10.3102/00346543060002265' },
    ilus: (
      <svg viewBox="0 0 120 120">
      <rect x="12" y="78" width="33" height="28" rx="7" fill="#9cc2ff" />
      <rect x="43" y="59" width="33" height="47" rx="7" fill="#4a8df5" />
      <rect x="74" y="40" width="34" height="66" rx="7" fill="#0060f0" />
      <path d="M103 41V5" stroke="#0f2344" strokeWidth="3.500" strokeLinecap="round" />
      <path className="ki-kibar" style={{ transformOrigin: '103px 11px' }} d="M102 4H82l4.500 6-4.500 6h20z" fill="#ff8a1f" />
      <g className="ki-lompat">
        <circle cx="87" cy="30.500" r="9.500" fill="#ffc94d" />
        <circle cx="84" cy="29" r="1.400" fill="#0f2344" />
        <circle cx="90" cy="29" r="1.400" fill="#0f2344" />
        <path d="M83.500 32.500q3.500 3.500 7 0" fill="none" stroke="#0f2344" strokeWidth="1.700" strokeLinecap="round" />
      </g>
      <text x="28.5" y="97" textAnchor="middle" fontWeight="800" fontSize="15" fill="#0f2344">1</text>
      <text x="59.5" y="97" textAnchor="middle" fontWeight="800" fontSize="15" fill="#fff">2</text>
      <text x="91" y="97" textAnchor="middle" fontWeight="800" fontSize="15" fill="#fff">3</text>
    </svg>
    ),
  },
  {
    label: 'Retrieval practice',
    judul: 'Coba dulu, baru dibahas',
    isi: 'Anak menjawab sendiri sebelum melihat pembahasan.',
    teori: 'Membaca ulang catatan sering membuat anak merasa sudah paham. Mencoba menjawab sendiri melatih anak mengingat, sekaligus menunjukkan bagian yang sebenarnya belum dikuasai.',
    terapan: [
      'Anak menjawab dulu setiap soal, tanpa melihat pembahasan.',
      'Begitu dijawab, hasil dan pembahasannya langsung muncul.',
      'Jawaban itu dipakai untuk menentukan latihan berikutnya.',
    ],
    riset: 'Dalam sebuah penelitian pada mahasiswa, yang menguji diri masih mengingat 61% isi bacaan seminggu kemudian. Yang hanya membaca ulang mengingat 40%.',
    sumber: { nama: 'Roediger & Karpicke, 2006', url: 'https://pubmed.ncbi.nlm.nih.gov/16507066/' },
    ilus: (
      <svg viewBox="0 0 120 120">
      <rect x="14" y="14" width="72" height="92" rx="11" fill="#fff" stroke="#c4d7f6" strokeWidth="2" />
      <rect x="25" y="27" width="42" height="6" rx="3" fill="#0060f0" />
      <rect x="25" y="39" width="29" height="6" rx="3" fill="#0060f0" />
      <circle cx="31" cy="59" r="5.500" fill="#fff" stroke="#a9c0e4" strokeWidth="2" />
      <rect x="42" y="56.5" width="28" height="5" rx="2.500" fill="#d5e2f7" />
      <circle cx="31" cy="75" r="5.500" fill="#fff" stroke="#a9c0e4" strokeWidth="2" />
      <rect x="42" y="72.5" width="32" height="5" rx="2.500" fill="#d5e2f7" />
      <circle cx="31" cy="91" r="5.500" fill="#fff" stroke="#a9c0e4" strokeWidth="2" />
      <rect x="42" y="88.5" width="24" height="5" rx="2.500" fill="#d5e2f7" />
      <g className="ki-pilih" style={{ transformOrigin: '31px 75px' }}>
        <circle cx="31" cy="75" r="8" fill="#14a594" />
        <path d="M27.4 75.4l2.6 2.8 4.8-5.4" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="ki-tulis">
        <g transform="translate(40 78) rotate(24)">
          <path d="M0 0L13-6.500V6.500z" fill="#ffe3c2" />
          <path d="M0 0l5-2.500v5z" fill="#0f2344" />
          <rect x="13" y="-6.500" width="40" height="13" fill="#ff8a1f" />
          <rect x="13" y="-2" width="40" height="4" fill="#ffa552" />
          <rect x="51" y="-6.500" width="10" height="13" rx="4" fill="#0f2344" />
        </g>
      </g>
      <g className="ki-lampu" style={{ transformOrigin: '92px 34px' }}>
        <circle cx="92" cy="34" r="19" fill="#ffc94d" stroke="#fff" strokeWidth="3" />
        <path d="M92 23a8.500 8.500 0 0 0-4.500 15.700V42h9v-3.300A8.500 8.500 0 0 0 92 23z" fill="#fff" stroke="#0f2344" strokeWidth="2.400" strokeLinejoin="round" />
        <path d="M89 46h6" stroke="#0f2344" strokeWidth="2.400" strokeLinecap="round" />
      </g>
    </svg>
    ),
  },
  {
    label: 'Interleaving',
    judul: 'Soalnya campur, seperti ujian',
    isi: 'Anak terbiasa mengenali soal dan cara mengerjakannya.',
    teori: 'Kalau semua soal di satu halaman sejenis, anak tinggal mengulang cara yang sama. Saat soalnya campur, anak harus mengenali dulu jenis soalnya, lalu memilih cara yang tepat. Itu juga yang terjadi saat TKA.',
    terapan: [
      'Dalam satu latihan, anak bertemu soal dari beberapa topik.',
      'Seminggu sekali ada latihan campuran dari berbagai topik.',
      'Try out berisi soal dari berbagai topik, seperti saat ujian.',
    ],
    riset: 'Dalam penelitian pada siswa kelas 7, yang berlatih soal campur mendapat rata-rata nilai tes 72%. Yang berlatih per topik mendapat 38%.',
    sumber: { nama: 'Rohrer dkk., 2014', url: 'https://link.springer.com/article/10.3758/s13423-014-0588-3' },
    ilus: (
      <svg viewBox="0 0 120 120">
      <g className="ki-kiri">
        <g transform="translate(27 65) rotate(-13)">
          <rect x="-21" y="-30" width="42" height="60" rx="10" fill="#0060f0" stroke="#fff" strokeWidth="3" />
          <text x="-4" y="8" textAnchor="middle" fontWeight="800" fontSize="23" fill="#fff">½</text>
        </g>
      </g>
      <g className="ki-kanan">
        <g transform="translate(93 65) rotate(13)">
          <rect x="-21" y="-30" width="42" height="60" rx="10" fill="#ffc94d" stroke="#fff" strokeWidth="3" />
          <circle cx="5" r="9.500" fill="none" stroke="#0f2344" strokeWidth="3" />
          <path d="M5-5V0l3.500 2.500" fill="none" stroke="#0f2344" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <g className="ki-tengah">
        <g transform="translate(60 56)">
          <rect x="-21" y="-30" width="42" height="60" rx="10" fill="#14a594" stroke="#fff" strokeWidth="3" />
          <path d="M0-11L12.500 10h-25z" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
    ),
  },
]

export default function KenapaSiapTka() {
  return (
    <section className="d-wadah">
      <Titik />
      <div className="ld-isi ld-bagian" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
        <Judul label="Kenapa SiapTKA" isi="Empat cara SiapTKA membantu anak memahami soal TKA.">Bukan sekadar banyak latihan soal</Judul>
        <KartuMetode metode={METODE} />
      </div>
    </section>
  )
}
