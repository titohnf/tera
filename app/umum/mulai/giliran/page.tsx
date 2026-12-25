import { redirect } from 'next/navigation'

/** Alamat lama. Aba-aba sebelum Try Out 1 sekarang ada di aplikasi try out, tepat sebelum waktunya berjalan. */
export default function GiliranAnak() {
  redirect('/umum/persiapan')
}
