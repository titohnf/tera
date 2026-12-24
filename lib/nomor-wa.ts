/** 0812… / +62812… / 62812… / 812… → 62812… (untuk tautan wa.me). */
export function nomorWa(mentah: string): string | null {
  const angka = mentah.replace(/\D/g, '')
  if (angka.length < 8) return null
  if (angka.startsWith('62')) return angka
  if (angka.startsWith('0')) return '62' + angka.slice(1)
  return '62' + angka
}
