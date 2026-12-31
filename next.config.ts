import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fkieereilqfiqtjmpher.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  // Rute lama "Materi dan Bank Soal" tetap hidup: link ini sudah beredar di
  // bookmark dan pesan WhatsApp ke staf. Sementara, bukan permanen (308) —
  // pengalihan permanen di-cache browser dan sulit ditarik kembali kalau
  // penamaannya ternyata masih berubah lagi.
  // Noindex untuk seluruh panel. Ditaruh di sini, bukan di netlify.toml:
  // `[[headers]]` Netlify hanya kena ke berkas statis, sementara semua halaman
  // di app ini dirender di server — terbukti hilang di respons /login setelah
  // deploy pertama. Ini kerapian, bukan pengaman; aksesnya dijaga RLS +
  // proxy.ts.
  // Satu-satunya yang boleh muncul di mesin pencari: halaman publik SiapTKA di tka.bimbeltera.com.
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
    return [
      { source: '/:path((?!(?:coba|contoh-soal|contoh-soal/[^/]+|privasi|syarat)$).+)', headers: noindex },
      ...['/', '/coba', '/contoh-soal', '/contoh-soal/:topik', '/privasi', '/syarat'].map((source) => ({ source, missing: [{ type: 'host' as const, value: 'tka\\.bimbeltera\\.com' }], headers: noindex })),
      {
        source: '/:path*',
        headers: [
          // Halaman kita tidak boleh dibingkai situs lain (penipuan klik), dan alamatnya, yang bisa memuat kode
          // peserta (`?kode=`), tidak ikut terkirim ke situs luar.
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
        ],
      },
      {
        // Berkas materi membawa kebijakannya sendiri yang lebih ketat, jadi dikecualikan.
        source: '/((?!api/materi/).*)',
        headers: [{ key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" }],
      },
    ]
  },
  /**
   * Sora (aplikasi try out) dipasang di bawah `/tryout` pada alamat Tera
   * (multi-zone): satu alamat, dan cookie sesi login dibagi karena keduanya
   * memakai proyek Supabase yang sama. Sora di sisinya memakai `basePath:
   * '/tryout'`, jadi jalurnya diteruskan apa adanya.
   */
  async rewrites() {
    const sora = (process.env.SORA_ORIGIN ?? 'https://sora-teralearningcenter.vercel.app').replace(/\/$/, '')
    return {
      // Halaman hasil peserta (/tryout/hasil) kini dilayani Tera sendiri, supaya tampilannya satu kode
      // dengan hasil di akun keluarga. Sisanya (/tryout/q, /tryout/dashboard, dan seterusnya) tetap ke Sora.
      beforeFiles: [
        { source: '/tryout', destination: `${sora}/tryout` },
        { source: '/tryout/:path((?!hasil(?:/|$)).+)', destination: `${sora}/tryout/:path` },
      ],
    }
  },
  async redirects() {
    return [
      // Halaman contoh soal hanya milik SiapTKA; halamannya statis, jadi alamatnya dijaga di sini.
      ...['app', 'sora'].map((a) => ({ source: '/contoh-soal/:sisa*', has: [{ type: 'host' as const, value: `${a}\\.bimbeltera\\.com` }], destination: 'https://tka.bimbeltera.com/contoh-soal/:sisa*', permanent: true })),
      // Tautan try out lama yang beredar di alamat Sora ("sora.bimbeltera.com/q/<kode>"): alamat itu
      // kini dilayani Tera, dan Sora tinggal di bawah /tryout (lihat rewrites di atas).
      { source: '/q/:path*', destination: '/tryout/q/:path*', permanent: false },
      // Peserta tanpa identitas: Sora mengalihkan ke /tryout/masuk, dan di sini diantar ke /login pada alamat yang sama.
      { source: '/tryout/masuk', destination: '/login', permanent: false },
      { source: '/hasil', destination: '/tryout/hasil', permanent: false },
      { source: '/hasil/:path*', destination: '/tryout/hasil/:path*', permanent: false },
      { source: '/dashboard/:path*', destination: '/tryout/dashboard/:path*', permanent: false },
      {
        source: '/admin/materi-bank-soal',
        destination: '/admin/materi-latihan-soal',
        permanent: false,
      },
      // Tab bilah bawah keluarga sempat tayang bernama "x" — nama sementara
      // yang ikut terbawa ke alamatnya. Hidup satu hari saja, dan hanya
      // dicapai dari bilah, jadi nyaris tidak ada tautan beredar. Yang
      // ditolong pengalihan ini adalah tab yang masih terbuka di ponsel:
      // sebuah 404 tepat di bilah navigasi terbaca sebagai "aplikasinya
      // rusak". Boleh dihapus setelah satu rilis.
      {
        source: '/keluarga/:studentId/x',
        destination: '/keluarga/:studentId/misi',
        permanent: false,
      },
    ]
  },
  experimental: {
    // Cache disk Turbopack untuk dev dimatikan: di laptop 8 GB ia membengkak sampai 17 GB
    // (sejak Juli, tak pernah dibersihkan), memenuhi disk, dan memperlambat semuanya.
    turbopackFileSystemCacheForDev: false,
    staleTimes: {
      dynamic: 0,
      static: 30,
    },
    serverActions: {
      bodySizeLimit: '52mb',
    },
  },
};

export default nextConfig;
