import 'katex/dist/katex.min.css'

/** Rumus di soal (KaTeX) butuh gayanya; layout ini memuatnya untuk halaman hasil peserta. */
export default function HasilLayout({ children }: { children: React.ReactNode }) {
  return <div className="tampilan-siswa">{children}</div>
}
