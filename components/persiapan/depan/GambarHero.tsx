/* eslint-disable @next/next/no-img-element -- gambar kecil yang sudah diperkecil sendiri (public/tka) */
import type { CSSProperties } from 'react'
import { BentukHero } from './Hiasan'

/** Foto ibu dan anak dengan dua kartu contoh rencana belajar. Posisinya hasil geseran pemilik di kanvas. */
export default function GambarHero() {
  return (
    <div className="h-wadah" role="img" aria-label="Seorang anak menulis di buku di depan laptop, ibunya duduk di sampingnya sambil tersenyum, dengan contoh rencana belajar: minggu ini pecahan, 15 menit sehari">
      <div aria-hidden="true" style={{ position: 'relative', height: '113cqw', color: '#0f2344', fontWeight: '800' }}>
        <BentukHero />
        <img src="/tka/ibu-anak.webp" alt="" width={1080} height={1440} fetchPriority="high" style={{ position: 'absolute', left: '11cqw', top: '0', width: '78cqw', height: 'auto', borderRadius: '7cqw' }} />
        <div className="h-muncul" style={{ '--r': '-4deg', animationDelay: '.35s', position: 'absolute', left: 'var(--kx)', top: 'var(--ky)', boxSizing: 'border-box', padding: '2.600cqw 3cqw 3cqw', borderRadius: '4.500cqw', backgroundColor: '#ffffff', boxShadow: '0 14px 32px -8px rgba(15,50,120,.34)', transform: 'rotate(-4deg)' } as CSSProperties}>
          <p style={{ margin: '0', whiteSpace: 'nowrap', fontSize: '6.200cqw', lineHeight: '7cqw', letterSpacing: '-.03em' }}>15 menit</p>
          <p style={{ margin: '0 0 1.800cqw', fontSize: '4cqw', fontWeight: '700', lineHeight: '5cqw', color: '#4a5a73' }}>sehari</p>
          <div style={{ display: 'flex', gap: '.7cqw' }}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <span key={n} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '3.5cqw', height: '3.5cqw', borderRadius: '50%', boxSizing: 'border-box', ...(n <= 4 ? { backgroundColor: '#20c5b5' } : { border: '.5cqw solid #c5d3e6' }) }}>
                {n <= 4 && (
                  <svg viewBox="0 0 22 22" width="60%">
                    <path d="M4 11.6l4.5 4.5L18 6" fill="none" stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            ))}
          </div>
        </div>
        <div className="h-muncul" style={{ '--r': '0deg', animationDelay: '.6s', position: 'absolute', right: 'var(--px)', bottom: 'var(--py)', width: '60cqw', boxSizing: 'border-box', padding: '3.400cqw 4.600cqw 4.200cqw', borderRadius: '5.500cqw', backgroundColor: '#ffffff', boxShadow: '0 0 0 1px rgba(40,110,230,.08),0 18px 40px -8px rgba(15,50,120,.34)' } as CSSProperties}>
          <p style={{ margin: '0 0 2cqw', fontSize: '4.400cqw', fontWeight: '700', lineHeight: '5.600cqw', color: '#4a5a73' }}>Rencana minggu ini</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4cqw' }}>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0', width: '14cqw', height: '14cqw', borderRadius: '3.92cqw', backgroundColor: '#ffe9c7' }}>
              <svg viewBox="0 0 40 40" width="68%" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="20" cy="20" r="16" fill="#ffffff" />
                <path d="M20 20V4a16 16 0 1 1-16 16z" fill="#ff8a1f" />
                <path d="M20 4v32M4 20h32" stroke="#ffe9c7" strokeWidth="2.4" />
              </svg>
            </span>
            <div style={{ flex: '1' }}>
              <p style={{ margin: '0', fontSize: '7.400cqw', lineHeight: '8.600cqw', letterSpacing: '-.03em' }}>Pecahan</p>
              <span style={{ display: 'block', height: '2.400cqw', marginTop: '1.800cqw', borderRadius: '9cqw', background: 'linear-gradient(90deg,#ff8a1f 62%,#e9eef7 62%)' }} />
            </div>
          </div>
        </div>
        <img className="h-roket" src="/tka/rocket.webp" alt="" />
      </div>
    </div>
  )
}
