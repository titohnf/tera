/** Kepala segmen: label kecil, judul, dan (bila ada) satu kalimat penjelas. */
export function Judul({ label, warna = '#0048b8', isi, lebar = 760, children }: { label: string; warna?: string; isi?: string; lebar?: number; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: lebar }}>
      <p style={{ margin: 0, fontSize: 18, fontWeight: 800, lineHeight: '24px', color: warna }}>{label}</p>
      <h2 className="ld-h2" style={{ margin: 0, fontWeight: 800, letterSpacing: '-0.022em', textWrap: 'balance' }}>{children}</h2>
      {isi && <p style={{ margin: 0, fontSize: 19, lineHeight: '29px', color: '#4a5a73', textWrap: 'pretty' }}>{isi}</p>}
    </div>
  )
}
