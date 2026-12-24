/**
 * Mengingat hasil bacaan di memori server selama `umurMs`, untuk data yang SAMA bagi semua orang (jangan pernah untuk
 * data milik satu anak). Permintaan bersamaan berbagi satu bacaan; bacaan yang gagal tidak diingat.
 */
export function ingatSebentar<T>(ambil: () => Promise<T>, umurMs: number, kini: () => number = Date.now): () => Promise<T> {
  let isi: { janji: Promise<T>; sampai: number } | null = null
  return () => {
    if (isi && kini() < isi.sampai) return isi.janji
    const baru = { janji: ambil(), sampai: kini() + umurMs }
    isi = baru
    baru.janji.catch(() => {
      if (isi === baru) isi = null
    })
    return baru.janji
  }
}
