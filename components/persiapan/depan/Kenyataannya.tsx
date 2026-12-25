import type { ReactNode } from 'react'
import { Judul } from './Judul'

/**
 * Rata-rata nasional Matematika wajib, TKA 2026: tka.kemendikdasmen.go.id/hasiltka ("Statistik Nilai", semua jenis sekolah),
 * dibaca 25 Des 2026. SD dan SMP bernilai 0-100; SMA/SMK mulai 2026 bernilai 200-800 (Kepmendikdasmen 56/2026), jadi tiap
 * jenjang digambar pada rentangnya sendiri. Mapel wajib lain semuanya lebih tinggi: Bahasa Indonesia SD 60,15, SMP 60,83,
 * SMA/SMK 500,29; Bahasa Inggris SMA/SMK 547,96. Periksa lagi kalimat "paling rendah" bila angkanya diperbarui.
 */
const NILAI = [
  { jenjang: 'SD', nilai: 43.45, dari: 0, sampai: 100 },
  { jenjang: 'SMP', nilai: 40.42, dari: 0, sampai: 100 },
  { jenjang: 'SMA/SMK', nilai: 492.21, dari: 200, sampai: 800 },
]

/** Tepi kertas yang disobek. Acaknya tetap (benih), supaya hasil server dan peramban sama. */
function sobek(sisi: 'kiri' | 'bawah', benih: number, masuk = 0) {
  let n = benih
  const titik: string[] = []
  for (let i = 36; i >= 0; i--) {
    n = (n * 73 + 41) % 997
    const maju = ((i / 36) * 100).toFixed(1)
    const dalam = masuk + (n % 10)
    titik.push(sisi === 'bawah' ? `${maju}% calc(100% - ${dalam}px)` : `${dalam}px ${maju}%`)
  }
  return sisi === 'bawah' ? `polygon(0 0,100% 0,${titik.join(',')})` : `polygon(100% 0,100% 100%,${titik.join(',')})`
}

const Stabilo = ({ children }: { children: ReactNode }) => <mark className="m-stabilo">{children}</mark>
const Garis = ({ children }: { children: ReactNode }) => <span className="m-garis">{children}</span>
const Lingkar = ({ children }: { children: ReactNode }) => <span className="m-lingkar">{children}</span>

/** Segmen masalah, satu alur: faktanya (rata-rata nasional semua jenjang), kenapa penting, lalu yang terjadi di rumah. */
export default function Kenyataannya() {
  return (
    <section>
      <div className="ld-isi ld-bagian m-susun">
        <Judul label="Faktanya" lebar={900} isi="Padahal nilainya bisa dipakai untuk mendaftar ke jenjang berikutnya lewat jalur prestasi.">Nilai TKA anak Indonesia masih rendah</Judul>

        <figure className="m-grafik" data-gerak="">
          <figcaption>
            <svg aria-hidden="true" viewBox="0 0 40 38" fill="none" stroke="#d9361e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 4C15 13 9 22 4 32c11 1.500 21 .5 33-.5C32 22 27 13 19.500 3.500M20.500 13.500l-.5 9M20 27.500v.3" /></svg>
            <span>Di semua jenjang, <mark className="m-sapuan">Matematika paling rendah</mark></span>
          </figcaption>
          <dl className="m-jenjang">
            {NILAI.map(({ jenjang, nilai, dari, sampai }) => (
              <div key={jenjang}>
                <dt>{jenjang}</dt>
                <dd>
                  <b>{nilai.toFixed(2).replace('.', ',')}</b> <small>dari {sampai}</small>
                  <span aria-hidden="true"><i style={{ width: `${((nilai - dari) / (sampai - dari)) * 100}%` }} /></span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="m-sumber">Rata-rata nasional TKA 2026. SMA/SMK memakai skala baru, 200–800. Sumber: Pusat Asesmen Pendidikan.</p>
        </figure>

        <div className="m-rumah">
          <h3 className="m-jembatan">Di rumah, ceritanya sering begini</h3>
          <div className="m-tiga">
            <div className="m-kertas">
              <div className="m-buku" style={{ clipPath: sobek('kiri', 17) }}>
                <h4>Anak sudah belajar, tapi…</h4>
                <ul>
                  <li>materi minggu lalu <Stabilo>sudah lupa</Stabilo></li>
                  <li><Garis>bingung</Garis> saat bertemu <Lingkar>soal cerita</Lingkar></li>
                  <li><Garis>masih salah</Garis> di topik yang sama</li>
                </ul>
              </div>
            </div>
            <div className="m-kertas m-kanan">
              <span className="m-selotip" aria-hidden="true" />
              <div className="m-sobek" style={{ clipPath: sobek('bawah', 77) }}>
                <div className="m-memo" style={{ clipPath: sobek('bawah', 301, 6) }}>
                  <h4>Orang tua ingin membantu, tapi…</h4>
                  <ul>
                    {['pulang kerja sudah malam', 'belum tahu topik mana yang perlu dibantu', 'ragu harus mulai dari mana'].map((x) => (
                      <li key={x}>
                        <svg aria-hidden="true" viewBox="0 0 28 28" fill="none"><rect x="3" y="5" width="20" height="20" rx="4" /><path d="M8 14l5 6L26 3" /></svg>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <span className="m-stempel" aria-hidden="true">Valid</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
