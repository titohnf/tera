/** Nama panggilan untuk pesan. Nama depan yang umum atau disingkat ("Muhammad", "Siti", "M.") disertai kata berikutnya. */
export function panggilanAnak(nama: string): string {
  const kata = nama.trim().split(/\s+/)
  return kata.slice(0, /^(mu?o?hamm?[ae]d|siti|.{1,2}|.*\.)$/i.test(kata[0]) ? 2 : 1).join(' ')
}
