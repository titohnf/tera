/* eslint-disable @next/next/no-img-element -- gambar kecil di public/tka */
import type { ReactNode } from 'react'
import { type Cerita, MANFAAT, type Manfaat } from '@/lib/persiapan-tka/cerita'
import { Judul } from './Judul'
import TombolGeser from './TombolGeser'

const IKON: Record<Manfaat['ikon'], ReactNode> = {
  topik: <><circle cx="12" cy="12" r="8.500" /><circle cx="12" cy="12" r="4" /><path d="M12 12l7-7" /></>,
  waktu: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M8 3v4M16 3v4M8.500 13.500l2.500 2.500 4.500-5" /></>,
  pembahasan: <><path d="M12 7c-2-1.500-4.500-2-8-2v13c3.500 0 6 .5 8 2 2-1.500 4.500-2 8-2V5c-3.500 0-6 .5-8 2zM12 7v13" /></>,
  laporan: <><path d="M4 4v16h16" /><path d="M8 15l3.500-4 3 2.500L19 8" /></>,
}

/**
 * Bila `cerita` kosong, segmen yang sama berisi manfaat untuk orang tua (tanpa nama, wajah, dan kutipan).
 * Di layar lebar ceritanya berjalan pelan ke samping dan bisa dihentikan; deretnya digandakan supaya sambungannya tidak
 * terlihat. Di HP tidak berjalan sendiri: satu cerita utuh per layar, digeser dengan jari atau tombol.
 */
export default function CeritaOrangTua({ cerita }: { cerita: Cerita[] }) {
  const asli = cerita.length > 0
  const nama = asli ? 'cerita orang tua' : 'manfaat untuk orang tua'
  return (
    <section className="t-segmen" style={{ backgroundColor: '#fafafa', borderTop: '1px solid #e1e9fb', borderBottom: '1px solid #e1e9fb' }}>
      <div className="ld-isi ld-bagian t-atas" style={{ paddingBottom: 0 }}>
        <Judul label={asli ? 'Cerita orang tua' : 'Untuk orang tua'}>Anak lebih siap, Anda lebih tenang</Judul>
      </div>
      <div className="t-jalan">
        <input className="t-henti" type="checkbox" id="t-henti" aria-label="Hentikan kartu yang berjalan" />
        <div className="t-jalur" id="geser-cerita">
          <div className="t-lari">
            {[0, 1, 2].map((ulang) => (
              <ul key={ulang} className="t-deret" {...(ulang ? { 'aria-hidden': true } : { 'aria-label': nama })}>
                {!asli && MANFAAT.map((m) => (
                  <li key={m.judul}>
                    <svg className="t-manfaat" style={{ backgroundColor: m.warna }} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#0b4199" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{IKON[m.ikon]}</svg>
                    <h3>{m.judul}</h3>
                    <p>{m.isi}</p>
                  </li>
                ))}
                {cerita.map((c) => (
                  <li key={c.nama}>
                    <h3>{c.judul}</h3>
                    <p>“{c.isi}”</p>
                    <div>
                      <img loading="lazy" src={c.gambar} alt="" style={{ backgroundColor: c.warna }} />
                      <span><b>{c.nama}</b>{c.asal}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <label className="t-tombol" htmlFor="t-henti">
          <svg className="t-ikon1" aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><rect x="4" y="3" width="3.5" height="12" rx="1" /><rect x="10.5" y="3" width="3.5" height="12" rx="1" /></svg>
          <svg className="t-ikon2" aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="M5 2.5v13l10-6.5z" /></svg>
        </label>
        <TombolGeser untuk="geser-cerita" kartu=".t-deret:first-child li" jumlah={asli ? cerita.length : MANFAAT.length} nama={nama} />
      </div>
    </section>
  )
}
