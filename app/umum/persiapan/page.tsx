import { umumContext } from '@/lib/umum'
import { muatKeadaan, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import SesiHarian from '@/components/persiapan/SesiHarian'
import { tautanWaAdmin } from '@/lib/kontak'
import {
  BilahTombol,
  Kartu,
  KartuFakta,
  KartuLatihanHariIni,
  KartuMenuju,
  KartuPerjalananDesain,
  TautanDuaKartu,
  TombolUtama,
  menitSesi,
} from '@/components/persiapan/BerandaPersiapan'

export const metadata = { title: 'Persiapan TKA' }
export const dynamic = 'force-dynamic'

/** Judul dan kalimat penyemangat Perjalananmu menurut keadaan hari ini (nada: tenang, tanpa menyalahkan). */
function sapaan(r: RingkasanRencana, keadaan: 'latihan' | 'lanjut' | 'selesai' | 'istirahat' | 'tenang' | 'tes' | 'habis' | 'tamat' | 'pendek' | 'ulang' | 'ujian' | 'mepet'): { judul: string; sub: string; pil?: string } {
  if (keadaan === 'tamat') return { judul: 'Selamat, sudah lewat TKA! 🎉', sub: 'Apa pun hasilnya nanti, kamu sudah berusaha dengan baik. Kebiasaan belajar yang kamu bangun akan terus berguna.' }
  if (keadaan === 'ujian') return { judul: 'Hari-H TKA 🍀', sub: 'Hari ini harinya. Kamu sudah berlatih dengan baik, tinggal tenang dan kerjakan semampumu.' }
  if (keadaan === 'ulang') return { judul: 'Yuk, kita mulai lagi pelan-pelan 🌱', sub: 'Tidak ada yang tertinggal. Hari ini kita mengulang dasar dulu, tanpa soal baru, sampai kamu merasa nyaman lagi.' }
  if (keadaan === 'pendek') return { judul: 'Senang kamu kembali! 🌱', sub: 'Jeda beberapa hari itu wajar, dan yang sudah kamu pelajari tidak hilang. Hari ini cukup sesi pendek.' }
  if (keadaan === 'mepet') return { judul: 'Waktunya mepet, kita fokus 💪', sub: 'TKA sudah dekat. Hari ini sesi pendek pada topik yang paling berguna, tidak perlu panik.' }
  if (keadaan === 'tenang') return { judul: 'Kamu sudah siap! 🌟', sub: 'Kamu sudah melakukan bagianmu. Hari ini tidak ada soal baru, tinggal percaya pada dirimu sendiri.' }
  if (keadaan === 'istirahat') return { judul: 'Hari ini istirahat 🌙', sub: 'Hari ini tidak ada soal. Istirahat juga bagian dari belajar, dan kamu masih di jalur yang tepat. Sampai ketemu besok.' }
  if (keadaan === 'selesai') return { judul: 'Terus lanjut! 🔥', sub: 'Kamu di jalur yang tepat. Latihan hari ini sudah selesai, sampai ketemu besok.' }
  if (keadaan === 'tes') return { judul: 'Terus semangat! 💪', sub: 'Tes Perkembangan menunggu, tidak apa-apa. Setelah itu kita lanjut berlatih seperti biasa.' }
  if (keadaan === 'habis') return { judul: 'Kerja bagus! 🌟', sub: 'Soal yang cocok untukmu sudah kamu kerjakan semua. Admin akan menambah soal baru.' }
  if (keadaan === 'lanjut') return { judul: 'Tinggal sedikit lagi! 💪', sub: 'Kamu di jalur yang tepat, selesaikan lalu istirahat.' }
  if (r.hariKe <= 1) return { judul: 'Selamat datang! Ini hari pertamamu 🌱', sub: 'Tidak perlu buru-buru. Hari ini soalnya ringan, kita mulai dari yang kamu bisa.', pil: 'Perjalanan latihanmu dimulai hari ini' }
  const t = r.hariTerlewat ?? 0
  if (t >= 7) return { judul: 'Yuk, kita mulai lagi pelan-pelan 🌱', sub: 'Tidak ada yang tertinggal. Kita awali pelan-pelan, sampai kamu merasa nyaman lagi.' }
  if (t >= 3) return { judul: 'Senang kamu kembali! 🌱', sub: 'Jeda beberapa hari itu wajar, dan yang sudah kamu pelajari tidak hilang. Kita mulai pelan-pelan.' }
  if (t >= 2) return { judul: 'Selamat datang kembali! 🌱', sub: 'Jeda sebentar itu wajar. Hari ini kita lanjut seperti biasa.' }
  return { judul: 'Kamu hebat, terus lanjut! 🔥', sub: 'Kamu sudah di jalur yang tepat. Latihan 15 menit sehari seperti ini cukup untuk siap di hari TKA, tidak perlu ditambah.' }
}

function Kepala({ r, tamat = false, ...sap }: { r: RingkasanRencana; tamat?: boolean; judul: string; sub: string; pil?: string }) {
  return (
    <>
      <KartuMenuju r={r} tamat={tamat} />
      <KartuPerjalananDesain r={r} {...sap} />
    </>
  )
}

/** Hasil dan ajakan Tes Perkembangan, serta hasil cek kemajuan, dalam kartu bergaya desain. */
function KartuTes({ r, kodeMulai }: { r: RingkasanRencana; kodeMulai?: string }) {
  return (
    <>
      {r.cekAkhir.map((c) => (
        <Kartu key={c.nomor} className="space-y-2 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">TES PERKEMBANGAN {c.nomor}</p>
          {c.selesai ? (
            <>
              <p className="text-base font-extrabold leading-snug">Soal barunya kamu jawab benar {c.persenCek}%</p>
              <p className="text-[13px] leading-relaxed text-slate-700">
                {c.persenTryout !== null ? `Di try out pertama: ${c.persenTryout}%. ` : ''}Hasil ini untuk melihat seberapa jauh kamu maju, bukan untuk menilai kamu.
              </p>
            </>
          ) : (
            <>
              <p className="text-base font-extrabold leading-snug">Satu langkah lagi sebelum latihan berikutnya</p>
              <p className="text-[13px] leading-relaxed text-slate-700">
                Latihan harianmu terbuka lagi setelah soal ini selesai. Kerjakan kapan kamu siap, boleh sebagian dulu dan dilanjutkan nanti. Tidak ada lulus atau gagal, hanya untuk melihat posisimu.
              </p>
            </>
          )}
        </Kartu>
      ))}
      {r.cek && r.cek.topik.length > 0 && (
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">CEK KEMAJUAN HARI KE-{r.cek.hari}</p>
          <ul className="space-y-1 text-sm text-slate-800">
            {r.cek.topik.map((t) => (
              <li key={t.nama}>
                {t.nama}: {t.persenTryout !== null ? `${t.persenTryout}% di try out → ` : ''}
                <span className="font-extrabold">{t.persenCek}%</span> di cek
              </li>
            ))}
          </ul>
        </Kartu>
      )}
    </>
  )
}

function tautanTes(r: RingkasanRencana, kode: string): { href: string; nomor: number } | null {
  const c = r.cekAkhir.find((x) => !x.selesai)
  return c ? { href: `/tryout/q/${c.kode}?kode=${encodeURIComponent(kode)}`, nomor: c.nomor } : null
}

const LEMBAR_SAKTI: { judul: string; isi: string[] }[] = [
  { judul: 'Bangun datar', isi: ['Keliling persegi = 4 × sisi', 'Keliling persegi panjang = 2 × (panjang + lebar)', 'Luas persegi panjang = panjang × lebar', 'Luas segitiga = ½ × alas × tinggi', 'Jumlah sudut segitiga = 180°'] },
  { judul: 'Bangun ruang', isi: ['Volume kubus = sisi × sisi × sisi', 'Volume balok = panjang × lebar × tinggi', 'Luas permukaan kubus = 6 × sisi × sisi'] },
  { judul: 'Pecahan dan persen', isi: ['Pecahan senilai: kali atau bagi pembilang dan penyebut dengan bilangan yang sama', 'Membandingkan pecahan: samakan penyebutnya dulu', '½ = 50%, ¼ = 25%, ¾ = 75%, ⅕ = 20%'] },
  { judul: 'Bilangan', isi: ['KPK = kelipatan persekutuan terkecil, FPB = faktor persekutuan terbesar', 'Bilangan prima punya tepat dua faktor: 2, 3, 5, 7, 11, ...', 'Urutan hitung: kurung, lalu kali atau bagi, lalu tambah atau kurang'] },
  { judul: 'Satuan dan data', isi: ['1 km = 1.000 m, 1 m = 100 cm, 1 kg = 1.000 g, 1 jam = 60 menit', 'Sudut siku-siku 90°, lancip kurang dari 90°, tumpul lebih dari 90°', 'Rata-rata = jumlah semua data ÷ banyak data'] },
]

function LembarSakti() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-900/5">
      <p className="text-base font-semibold text-gray-900">Lembar sakti</p>
      <p className="mt-1 text-sm text-gray-600">Baca pelan-pelan saja, tanpa soal dan tanpa nilai.</p>
      <div className="mt-3 space-y-3">
        {LEMBAR_SAKTI.map((b) => (
          <div key={b.judul}>
            <p className="text-sm font-medium text-gray-800">{b.judul}</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-gray-700">
              {b.isi.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default async function PersiapanTka({ searchParams }: { searchParams: Promise<{ mulai?: string }> }) {
  const { kode, nama } = await umumContext()
  const { mulai } = await searchParams
  const k = await muatKeadaan(kode)

  if (k.jenis === 'tanpa_rencana') {
    return (
      <Kartu className="space-y-1.5">
        <p className="font-extrabold text-slate-900">Persiapan TKA belum dibuka</p>
        <p className="text-sm text-slate-700">
          Latihan harian yang disesuaikan dengan hasil try out-mu dibuka oleh admin.{' '}
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin tahu rencana belajar menuju TKA di Tera.`)} target="_blank" rel="noopener noreferrer" className="font-bold text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </p>
      </Kartu>
    )
  }
  if (k.jenis === 'jeda') {
    return (
      <div className="space-y-3.5">
        <Kartu className="space-y-2">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">PAKETMU SEDANG DIJEDA</p>
          <p className="text-[22px] font-extrabold leading-tight">Latihan harian berhenti sementara</p>
          <p className="text-[13px] leading-relaxed text-slate-700">Kemajuanmu tetap tersimpan. Kalau sudah siap lanjut, kabari admin supaya dibukakan lagi.</p>
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Paket Persiapan TKA saya sedang dijeda, saya ingin melanjutkan.`)} target="_blank" rel="noopener noreferrer" className="inline-block text-sm font-bold text-green-700 hover:underline">
            Kabari admin lewat WhatsApp
          </a>
        </Kartu>
        <TautanDuaKartu />
      </div>
    )
  }
  if (k.jenis === 'belum_ada_hasil') {
    return (
      <div className="space-y-3.5">
        <Kartu className="space-y-2">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">LANGKAH PERTAMA</p>
          <p className="text-[22px] font-extrabold leading-tight">Kerjakan Try Out 1 dulu</p>
          <p className="text-[13px] leading-relaxed text-slate-700">Hasilnya dipakai untuk mengetahui posisi awalmu, supaya latihan harianmu pas. Belum ada soal latihan sebelum itu.</p>
          <TombolUtama href="/umum/tryout">Buka Try Out 1</TombolUtama>
        </Kartu>
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">BELUM BISA DIKERJAKAN?</p>
          <p className="text-[13px] text-slate-700">Tanya admin lewat WhatsApp. Kami bantu.</p>
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya belum bisa mengerjakan Try Out 1.`)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </Kartu>
      </div>
    )
  }
  if (k.jenis === 'tes_menunggu') {
    const t = tautanTes(k.ringkasan, kode)
    return (
      <div className="space-y-3.5">
        <Kepala r={k.ringkasan} {...sapaan(k.ringkasan, 'tes')} />
        <KartuTes r={k.ringkasan} kodeMulai={kode} />
        <TautanDuaKartu />
        {t && (
          <BilahTombol>
            <TombolUtama href={t.href}>Mulai Tes Perkembangan {t.nomor}</TombolUtama>
          </BilahTombol>
        )}
      </div>
    )
  }
  if (k.jenis === 'habis') {
    return (
      <div className="space-y-3.5">
        <Kepala r={k.ringkasan} {...sapaan(k.ringkasan, 'habis')} />
        <KartuTes r={k.ringkasan} />
        <TautanDuaKartu />
      </div>
    )
  }
  if (k.jenis === 'tamat') {
    return (
      <div className="space-y-3.5">
        <Kepala r={k.ringkasan} tamat {...sapaan(k.ringkasan, 'tamat')} />
        <KartuTes r={k.ringkasan} />
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">LEMBAR SAKTI TETAP BISA DIBUKA</p>
          <p className="text-[13px] text-slate-700">Rumus ringkas masih tersedia kalau kamu ingin mengulang.</p>
        </Kartu>
        <LembarSakti />
        <TautanDuaKartu />
      </div>
    )
  }
  if (k.jenis === 'selesai_hari_ini') {
    const keadaan = k.tenang && k.ringkasan.hariLagi === 0 ? 'ujian' : k.tenang ? 'tenang' : k.istirahat ? 'istirahat' : 'selesai'
    return (
      <div className="space-y-3.5">
        <Kepala r={k.ringkasan} {...sapaan(k.ringkasan, keadaan)} />
        {!k.istirahat && (
          <Kartu className="space-y-1.5 !py-4">
            <p className="text-xs font-bold tracking-[.04em] text-slate-600">LATIHAN HARI INI SELESAI</p>
            <p className="text-lg font-extrabold">{k.benar} dari {k.total} soal benar</p>
            <p className="text-[13px] leading-relaxed text-slate-700">Kerja bagus. Besok kita lanjut dengan soal berikutnya.</p>
          </Kartu>
        )}
        <KartuTes r={k.ringkasan} />
        {k.tenang && k.ringkasan.hariLagi !== null && k.ringkasan.hariLagi >= 1 && <LembarSakti />}
        {k.tenang && k.ringkasan.hariLagi === 0 && (
          <Kartu className="space-y-2 !py-4">
            <p className="text-xs font-bold tracking-[.04em] text-slate-600">SEBELUM BERANGKAT</p>
            <ul className="space-y-1 text-sm text-slate-800">
              <li>✓ Alat tulis dan kartu peserta</li>
              <li>✓ Sarapan dan air minum</li>
              <li>✓ Datang lebih awal</li>
            </ul>
            <p className="text-[13px] leading-relaxed text-slate-700">Kalau ada soal yang terasa sulit, lewati dulu dan kembali lagi nanti. Jangan terpaku pada satu soal.</p>
          </Kartu>
        )}
        <KartuFakta hariKe={k.ringkasan.hariKe} tenang={k.tenang} />
        <TautanDuaKartu />
      </div>
    )
  }
  // Sesi berjalan. Layar soal hanya muncul setelah anak menekan "Mulai latihan" (?mulai=1).
  if (mulai === '1') {
    return (
      <div className="space-y-4">
        <SesiHarian sesiId={k.sesiId} butir={k.butir} sudahDijawab={k.sudahDijawab} total={k.total} sisaAlasan={k.sisaAlasan} cek={k.jenisHari === 'cek'} />
      </div>
    )
  }
  const lanjut = k.sudahDijawab > 0
  const sisa = k.butir.length
  const mepet = k.ringkasan.hariLagi !== null && k.ringkasan.hariLagi <= 14 && (k.ringkasan.hariTerlewat ?? 0) >= 2
  const keadaanSapa = lanjut ? 'lanjut' : k.mode === 'ulang' ? 'ulang' : mepet ? 'mepet' : k.mode === 'pendek' ? 'pendek' : 'latihan'
  const judulKartu = k.mode === 'ulang' ? 'Mengulang dasar' : k.mode === 'pendek' ? 'Sesi pendek' : k.jenisHari === 'cek' ? 'Cek kemajuan' : k.jenisHari === 'campuran' ? 'Latihan campuran' : 'Latihan hari ini'
  return (
    <div className="space-y-3.5">
      <Kepala r={k.ringkasan} {...sapaan(k.ringkasan, keadaanSapa)} />
      <KartuTes r={k.ringkasan} />
      {lanjut ? (
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">LATIHAN HARI INI</p>
          <p className="text-lg font-extrabold">Kamu sudah {k.sudahDijawab} dari {k.total} soal</p>
          <p className="text-[13px] leading-relaxed text-slate-700">Sisa {sisa} soal, sekitar {menitSesi(sisa)} menit. Jawabanmu tadi sudah tersimpan.</p>
        </Kartu>
      ) : (
        <KartuLatihanHariIni butir={k.butir} judul={judulKartu} />
      )}
      {k.mode === 'ulang' && (
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">ADA KENDALA?</p>
          <p className="text-[13px] text-slate-700">Kalau ada yang menghambat belajarmu, kabari admin. Kami bantu atur ulang.</p>
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya sempat berhenti berlatih Persiapan TKA dan ingin tanya.`)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </Kartu>
      )}
      <KartuFakta hariKe={k.ringkasan.hariKe} />
      <TautanDuaKartu />
      <BilahTombol>
        {lanjut ? <p className="mb-1.5 text-center text-xs font-semibold text-slate-600">Sisa {sisa} soal</p> : null}
        <TombolUtama href="/umum/persiapan?mulai=1">{lanjut ? 'Lanjutkan latihan' : k.mode === 'ulang' ? 'Mulai mengulang dasar' : k.mode === 'pendek' ? 'Mulai sesi pendek' : k.ringkasan.hariKe <= 1 ? 'Mulai latihan pertamaku' : 'Mulai latihan'}</TombolUtama>
      </BilahTombol>
    </div>
  )
}
