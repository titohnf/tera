/** Centang hijau di daftar isi paket, jenjang yang siap, dan formulir yang terkirim. */
export function Centang({ ukuran = 22 }: { ukuran?: number }) {
  return (
    <svg aria-hidden="true" width={ukuran} height={ukuran} viewBox="0 0 22 22" style={{ flexShrink: 0, marginTop: 3 }}>
      <circle cx="11" cy="11" r="11" fill="#0f8f80" />
      <path d="M6.5 11.4l3 3 6-6.4" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
