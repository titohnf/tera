import { redirect } from 'next/navigation'

/** Alamat lama: digabung ke halaman Perjalananmu. */
export default function AlamatLama() {
  redirect('/umum/persiapan/perjalanan')
}
