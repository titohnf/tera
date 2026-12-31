/* eslint-disable @next/next/no-img-element -- gambar kecil yang sudah diperkecil sendiri (public/tka) */
import { Caveat } from 'next/font/google'
import Link from 'next/link'
import { NOMOR_WA_ADMIN, tautanWaAdmin } from '@/lib/kontak'
import { HARI_UJIAN, selisihHari, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { ALAMAT_PRODUK, NAMA_PRODUK, NAMA_PRODUK_LENGKAP, PEMILIK_PRODUK } from '@/lib/persiapan-tka/merek'
import { HARGA_PAKET, HARI_MINIMAL_TRIAL, LAMA_TRIAL_HARI, rupiah, tambahHari, tanggalPanjang, tawaranPendaftar } from '@/lib/persiapan-tka/trial'
import { ceritaTampil } from '@/lib/persiapan-tka/cerita'
import CeritaOrangTua from './depan/CeritaOrangTua'
import FormKabari from './depan/FormKabari'
import GambarHero from './depan/GambarHero'
import Gerak from './depan/Gerak'
import { BentukKenalin, BentukTanya, Goresan, Pesawat, Pita } from './depan/Hiasan'
import { Centang } from './depan/Ikon'
import { Judul } from './depan/Judul'
import KenapaSiapTka from './depan/KenapaSiapTka'
import Kenyataannya from './depan/Kenyataannya'
import Kepala from './depan/Kepala'
import Peragaan from './depan/Peragaan'
import Pencatat from './Pencatat'
import './depan/depan.css'

/** Tulisan tangan untuk catatan kecil di segmen "Faktanya". */
const caveat = Caveat({ subsets: ['latin'], weight: '700', variable: '--font-tangan' })

const TAUTAN: React.CSSProperties = { fontWeight: 800, textUnderlineOffset: 4 }
const TAHUN_TKA = TANGGAL_TKA_SD_2027.slice(0, 4)
const AKHIR_TKA = tambahHari(TANGGAL_TKA_SD_2027, HARI_UJIAN - 1)

/** Keterangan untuk mesin pencari: nama situs dan siapa pengelolanya. */
const DATA_TERSTRUKTUR = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: NAMA_PRODUK, alternateName: NAMA_PRODUK_LENGKAP, url: `${ALAMAT_PRODUK}/`, inLanguage: 'id-ID', publisher: { '@id': 'https://bimbeltera.com/#organisasi' } },
    { '@type': 'EducationalOrganization', '@id': 'https://bimbeltera.com/#organisasi', name: 'Bimbel Tera', url: 'https://bimbeltera.com/', telephone: `+${NOMOR_WA_ADMIN}`, address: { '@type': 'PostalAddress', streetAddress: 'Jl. Rawageni No. 9K Ratujaya', addressLocality: 'Depok', addressCountry: 'ID' } },
  ],
}

/** Tombol ajakan. Ukurannya dari rancangan; `besar` untuk layar pertama. */
function Ajakan({ teks, besar = false, putih = false, lekat = false }: { teks: string; besar?: boolean; putih?: boolean; lekat?: boolean }) {
  return (
    <Link
      className={`tebing ${lekat ? 'ld-tombol' : 'ld-tombol ld-ajak'}`}
      href="/coba"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        minHeight: besar ? 64 : 58,
        marginTop: besar ? 6 : 0,
        padding: besar ? '14px 36px' : '12px 30px',
        borderRadius: 12,
        ['--tebing' as string]: putih ? 'rgba(15,23,42,0.28)' : undefined,
        backgroundColor: putih ? '#ffffff' : '#0060f0',
        color: putih ? '#0048b8' : '#ffffff',
        fontSize: besar ? 21 : 19,
        fontWeight: 800,
        lineHeight: '26px',
        textDecoration: 'none',
      }}
    >
      {teks}
    </Link>
  )
}

/** Kotak yang berkedip pelan di kartu ajakan akhir: [kiri, atas, lama, tunda, hijau]. */
const KOTAK: [number, number, number, number, boolean?][] = [
  [48, 0, 3.4, 0], [144, 192, 4.6, 1.2, true], [288, 48, 5.2, 2.1], [384, 144, 3.8, 0.6, true],
  [480, 0, 4.9, 3], [576, 192, 4.2, 1.8], [720, 48, 5.4, 0.3, true], [240, 240, 3.6, 2.6],
]

/**
 * Halaman depan tka.bimbeltera.com untuk orang tua yang belum masuk. Rancangannya di kanvas (halaman A00).
 * Kurang dari 27 hari sebelum TKA tidak ada masa gratis: Try Out 1 gratis, sisanya dibuka dengan membayar. Kurang dari
 * 4 hari: hanya Try Out 1, dan bagian biaya disembunyikan.
 */
export default function HalamanDepan() {
  const kini = new Date()
  const tawaran = tawaranPendaftar(kini)
  const trial = tawaran === 'gratis'
  const berbayar = tawaran !== 'tryout' && HARGA_PAKET !== null
  const harga = HARGA_PAKET === null ? '' : rupiah(HARGA_PAKET)
  const hariIni = new Date(kini.getTime() + 7 * 3600e3).toISOString().slice(0, 10)
  const sisa = selisihHari(hariIni, TANGGAL_TKA_SD_2027)
  const perHari = HARGA_PAKET === null ? 0 : Math.round(HARGA_PAKET / Math.max(1, sisa) / 100) * 100
  const ajakan = trial ? `Coba Gratis ${LAMA_TRIAL_HARI} Hari` : tawaran === 'bayar' ? 'Coba Try Out 1 Gratis' : 'Coba Satu Try Out'
  const cerita = ceritaTampil()

  const tanya: [string, React.ReactNode][] = [
    ...(berbayar
      ? ([
          trial
            ? [`Apakah benar gratis ${LAMA_TRIAL_HARI} hari?`, `Benar, dan tidak ditagih otomatis. Kalau cocok, lanjutkan dengan ${harga}, sekali bayar sampai TKA.`]
            : ['Apa saja yang gratis?', `Try Out 1 beserta hasil dan pembahasannya. Kalau cocok, lanjutkan dengan ${harga} untuk membuka Try Out 2, Try Out 3, dan latihan harian sampai TKA.`],
          ['Bagaimana cara membayarnya?', 'Lewat QRIS atau transfer bank. Kirim buktinya ke WhatsApp admin, lalu paketnya kami aktifkan.'],
          ['Kapan Try Out 2 dan Try Out 3 dikerjakan?', 'Try Out 2 setelah sekitar 4 minggu latihan, dan Try Out 3 sekitar 2 minggu sebelum TKA. Jadwalnya mengikuti tanggal anak mulai, jadi tiap anak bisa berbeda. Kalau terlewat, masih bisa dikerjakan sampai 3 hari sebelum TKA.'],
          ['Kalau baru mendaftar menjelang TKA, apakah tetap dapat 3 try out?', `Tetap. Jarak antar try out-nya kami rapatkan supaya semuanya sempat dikerjakan.${trial ? ` Kalau mulai kurang dari ${HARI_MINIMAL_TRIAL} hari sebelum TKA, yang gratis Try Out 1, lalu ${harga} untuk membuka sisanya.` : ''} Paling lambat mulai 4 hari sebelum TKA.`],
        ] as [string, React.ReactNode][])
      : []),
    [
      `Kapan TKA SD ${TAHUN_TKA}, dan apakah wajib?`,
      `TKA SD dijadwalkan ${Number(TANGGAL_TKA_SD_2027.slice(8))}–${tanggalPanjang(AKHIR_TKA)} ${TAHUN_TKA}. Tidak wajib dan tidak menentukan kelulusan, tetapi nilainya bisa dipakai untuk mendaftar SMP lewat jalur prestasi, sesuai aturan daerah.`,
    ],
    ['Materi TKA Matematika SD apa saja yang dilatih?', 'Bilangan, geometri dan pengukuran, serta data. Semuanya terbagi menjadi 19 topik, dari pecahan dan KPK sampai volume dan diagram batang.'],
    ['Apakah ada guru yang mengajar?', 'Tidak ada kelas langsung. Anak belajar mandiri dengan ringkasan materi dan pembahasan di setiap soal.'],
    ['Bisa dibuka di HP?', 'Bisa. Di tablet dan laptop juga bisa, tanpa memasang aplikasi.'],
    ['Bagaimana kalau anak melewatkan sehari?', 'Tidak apa-apa. Anak melanjutkan dari latihan terakhirnya.'],
    ['Sudah pernah ikut Try Out di Tera?', <><Link href="/login" style={TAUTAN}>Masuk dengan kode lama</Link>, hasilnya langsung dipakai.</>],
  ]

  return (
    <div className={`ld-akar ${caveat.variable}`} style={{ width: '100%', backgroundColor: '#ffffff', color: '#0f2344', fontFamily: 'var(--font-nunito), system-ui, sans-serif', fontSize: 18, fontWeight: 500, lineHeight: '28px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA_TERSTRUKTUR).replace(/</g, '\\u003c') }} />
      <Gerak />
      <Kepala biaya={berbayar} />
      <main className="d-lapis">
        <div className="d-wadah" style={{ background: 'linear-gradient(180deg,#ffffff 30%,#f0f5ff 100%)' }}>
          <section className="ld-isi ld-buka">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22, minWidth: 0 }}>
              {sisa > 0 && (
                <p style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 9, margin: 0, padding: '9px 18px 9px 13px', borderRadius: 99, backgroundColor: '#ffffff', border: '2px solid #e2e8f0', fontSize: 17, fontWeight: 600, lineHeight: '24px' }}>
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" style={{ flexShrink: 0 }}>
                    <circle cx="12" cy="12" r="9.5" stroke="#fdb913" />
                    <path d="M12 7v5.3l3.3 2" stroke="#0f2344" />
                  </svg>
                  <span><strong style={{ fontWeight: 800 }}>{sisa} hari lagi</strong> menuju TKA SD</span>
                </p>
              )}
              <h1 className="ld-h1" style={{ margin: 0, fontWeight: 800, letterSpacing: '-0.025em', textWrap: 'balance' }}>
                <span style={{ display: 'block', marginBottom: 10, fontSize: 19, fontWeight: 800, lineHeight: '26px', letterSpacing: 0, color: '#0048b8' }}>TKA Matematika SD Kelas 6</span>
                <span className="ld-sorot">Siap hadapi TKA,</span>
                <br />
                <span className="ld-sorot">belajar tanpa drama</span>
              </h1>
              <p className="ld-des" style={{ margin: 0, fontWeight: 600, color: '#4a5a73', textWrap: 'pretty' }}>
                {berbayar ? 'Latihan soal TKA 15 menit sehari, sesuai kemampuan anak' : 'Satu try out TKA, lengkap dengan hasil dan pembahasannya'}
              </p>
              <Ajakan teks={ajakan} besar />
              {/* Anak yang membuka alamat depan dengan kode di tangan: di HP, tombol "Masuk" tersembunyi di dalam menu. */}
              <p className="ld-punya">Sudah punya kode? <Link href="/login" style={TAUTAN}>Masuk</Link></p>
              {/* Angka nyata dari data bimbel per 25 Des 2026: 12 tutor aktif (13 dengan yang nonaktif), 539 sesi selesai. Foto tutor asli: hanya tayang dengan izin orangnya. */}
              <div className="h-bimbel">
                <p>Dibuat bimbel dengan <span role="img" aria-label="sepenuh hati">❤️</span></p>
                <div aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <img key={n} src={`/tka/tutor/${n}.webp`} alt="" width={38} height={38} />)}</div>
                <b>12+ tutor, 500+ sesi mengajar</b>
              </div>
            </div>
            <GambarHero />
          </section>
        </div>

        <Kenyataannya />

        <section id="cara" className="d-wadah" style={{ backgroundColor: '#0f2344', backgroundImage: 'radial-gradient(ellipse 70% 90% at 74% 55%,#27477f,transparent)', color: '#ffffff' }}>
          <BentukKenalin />
          <div className="ld-isi ld-bagian">
            <div className="s-teks">
              <Judul label={`Kenalin ${NAMA_PRODUK_LENGKAP}`} warna="#20c5b5" lebar={780}>Satu sistem latihan,<br />dari try out sampai hari&nbsp;TKA</Judul>
            </div>
            <Peragaan />
          </div>
        </section>

        <KenapaSiapTka />
        <CeritaOrangTua cerita={cerita} />

        {berbayar && (
          <section id="biaya">
            <div className="ld-isi ld-bagian h-segmen">
              <div className="t-atas">
                <Judul label="Biayanya">{trial ? `Coba gratis ${LAMA_TRIAL_HARI} hari` : 'Try Out 1 gratis'}, lanjut kalau cocok</Judul>
              </div>
              <div className="h-kartu">
                <Pita />
                <Goresan />
                <div className="h-kiri">
                  <p className="h-nama">Harga khusus TKA {Number(TAHUN_TKA) - 1}/{TAHUN_TKA}</p>
                  <p className="h-harga">{harga}</p>
                  <p className="h-kali">Sekali bayar sampai TKA{perHari <= 1000 ? `, sekitar ${rupiah(perHari)} sehari` : ''}</p>
                  <Ajakan teks={ajakan} />
                  <p className="h-catat">Tidak ditagih otomatis. Bayar hanya kalau ingin lanjut.</p>
                </div>
                <ul className="h-isi">
                  {['3 kali try out', 'Latihan 15 menit sehari', '900+ soal dengan pembahasan', 'Ringkasan materi 19 topik', 'Laporan untuk orang tua', 'Khusus mapel Matematika SD'].map((x) => (
                    <li key={x} style={{ display: 'flex', gap: 12, fontSize: 18, fontWeight: 600, lineHeight: '28px' }}>
                      <Centang />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        <section id="jenjang" className="d-wadah" style={{ backgroundColor: '#fafafa', borderTop: '1px solid #e1e9fb', borderBottom: '1px solid #e1e9fb' }}>
          <Pesawat />
          <div className="ld-isi ld-bagian k-dua">
            <div className="k-kiri">
              <Judul label="Jenjang dan pelajaran yang tersedia">Saat ini khusus Matematika SD</Judul>
              <ul className="k-daftar">
                <li className="k-siap"><Centang ukuran={26} /><b>Matematika SD</b><span>Sudah bisa dipakai</span></li>
                {['Bahasa Indonesia SD', 'Mapel wajib SMP', 'Mapel wajib SMA'].map((x) => (
                  <li key={x}><i className="k-putar" aria-hidden="true" /><b>{x}</b><span>Sedang disiapkan</span></li>
                ))}
              </ul>
            </div>
            <FormKabari />
          </div>
        </section>

        <section id="tanya" className="d-wadah">
          <BentukTanya />
          <div className="ld-isi ld-bagian">
            <div className="ld-faq">
              <div className="t-atas">
                <Judul label="Tanya jawab">Seputar TKA&nbsp;SD dan {NAMA_PRODUK}</Judul>
              </div>
              <div className="q-daftar">
                {tanya.map(([t, j], i) => (
                  <details key={t} className="ld-tanya" name="tanya" open={i === 0}>
                    <summary>
                      {t}
                      <svg className="ld-tanda" aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#0060f0" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d="M5 8.5l6 6 6-6" /></svg>
                    </summary>
                    <p>{j}</p>
                  </details>
                ))}
              </div>
              <p style={{ margin: 0, textAlign: 'center', color: '#4a5a73' }}>
                Masih ragu? <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ingin bertanya tentang ${NAMA_PRODUK} Matematika SD.`)} target="_blank" rel="noopener noreferrer" style={TAUTAN}>Tanya admin lewat WhatsApp</a>
              </p>
            </div>
          </div>
        </section>

        <section className="y-segmen">
          <div className="ld-isi">
            <div className="y-kartu">
              <div className="y-pola" aria-hidden="true">
                {KOTAK.map(([kiri, atas, lama, tunda, hijau]) => (
                  <i key={`${kiri}-${atas}`} className={hijau ? 'y-hijau' : undefined} style={{ left: kiri, top: atas, animationDuration: `${lama}s`, animationDelay: `${tunda}s` }} />
                ))}
              </div>
              <div className="y-teks">
                <h2 className="ld-h2" style={{ margin: 0, fontWeight: 800, letterSpacing: '-0.022em', textWrap: 'balance' }}>Makin awal mulai, makin&nbsp;siap&nbsp;hadapi&nbsp;TKA</h2>
                <p>Kenali dulu topik yang perlu dilatih lewat try&nbsp;out pertama. Setelah itu, anak cukup latihan 15&nbsp;menit sehari.</p>
                <Ajakan teks={ajakan} putih />
              </div>
              <img className="y-orang" loading="lazy" src="/tka/ajakan.webp" alt="" width={600} height={792} />
            </div>
          </div>
        </section>
      </main>

      <footer className="kaki-kaki">
        <div className="ld-isi kaki-dalam">
          <div className="kaki-merek">
            <div className="kaki-logo"><span><img src="/logo-icon.png" alt="" /></span><b>{NAMA_PRODUK}</b><small>{PEMILIK_PRODUK}</small></div>
            <p>Teman belajar anak agar siap hadapi TKA</p>
          </div>
          <nav className="kaki-kol" aria-label="Jelajahi">
            <h2>Jelajahi</h2>
            <ul>
              <li><a href="#cara">Cara kerja</a></li>
              {berbayar && <li><a href="#biaya">Biaya</a></li>}
              <li><a href="#tanya">Tanya jawab</a></li>
              <li><Link href="/contoh-soal">Contoh soal TKA</Link></li>
            </ul>
          </nav>
          <nav className="kaki-kol" aria-label="Bagian dari Tera">
            <h2>Bagian dari Tera</h2>
            <ul>
              <li><a href="https://tera.or.id">Tera</a></li>
              <li><a href="https://bimbeltera.com">Bimbel Tera</a></li>
              <li><a href="https://terafoundation.or.id">Tera Foundation</a></li>
              <li><a href="https://komunitas.tera.or.id">Komunitas Tera</a></li>
            </ul>
          </nav>
          <nav className="kaki-kol" aria-label="Kontak">
            <h2>Kontak</h2>
            <ul>
              <li><span>Jl. Rawageni No. 9K Ratujaya, Depok</span></li>
              <li><span>Senin–Sabtu, 09.00–21.00</span></li>
              <li><a href={`https://wa.me/${NOMOR_WA_ADMIN}`}>{`0${NOMOR_WA_ADMIN.slice(2)}`.replace(/(\d{4})(?=\d)/g, '$1 ')} (WhatsApp)</a></li>
              <li><a href="mailto:teralearningcenter.id@gmail.com">teralearningcenter.id@gmail.com</a></li>
            </ul>
          </nav>
        </div>
        <div className="kaki-bawah">
          <div className="ld-isi">
            <p>© {hariIni.slice(0, 4)} Tera. Bagian dari ekosistem yang berkomitmen pada pendidikan yang lebih baik.</p>
            <nav aria-label="Ketentuan"><Link href="/privasi">Kebijakan Privasi</Link><Link href="/syarat">Syarat dan Ketentuan</Link></nav>
          </div>
        </div>
      </footer>
      <Pencatat halaman="depan" />
      <div className="ld-lekat" style={{ padding: '12px 20px 16px', backgroundColor: '#ffffff', borderTop: '1px solid #d8e2ef' }}>
        <Ajakan teks={ajakan} lekat />
      </div>
    </div>
  )
}
