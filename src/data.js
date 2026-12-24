// Semua isi web ada di file ini. Ubah di sini, tampilan ikut berubah.
// Bagian yang masih kosong ([] atau '') tidak ditampilkan di web.
import { siLaravel, siMysql, siOpencv, siPhp, siPython, siReact, siTailwindcss } from 'simple-icons'
import { ChartColumn, ScanEye, ShoppingCart, Table2 } from 'lucide-react'
import sandwichbank from './assets/sandwichbank.webp'
import studiobook from './assets/studiobook.webp'

export const profil = {
  nama: 'Alfan Zuhdi Assyura',
  peran: 'Backend Developer, Data Analyst, dan IT Support',
  ringkas: 'Saya membantu mengubah proses bisnis menjadi sistem digital yang rapi, dan mengubah data menjadi dasar keputusan.',
  lokasi: 'Indonesia',
  status: '',
  musik: '', // contoh: '/lagu.mp3' di folder public, tombol musik akan muncul
  cv: '', // contoh: '/cv-alfan.pdf', filenya ditaruh di folder public
}

export const tentang = [
  'Saya pernah bekerja di logistik, pengadaan, dukungan IT, analisis data, dan implementasi sistem. Dari sana saya belajar memahami cara kerja bisnis lebih dulu, baru memilih teknologinya.',
  'Sekarang saya fokus membantu organisasi merapikan proses, memakai data untuk mengambil keputusan, dan beralih ke solusi digital.',
]

export const bidang = ['Logistik', 'Pengadaan', 'Dukungan IT', 'Analisis data', 'Implementasi sistem']

// contoh: { waktu: '2024 - sekarang', judul: 'Jabatan', tempat: 'Nama perusahaan', isi: 'Yang dikerjakan' }
export const pengalaman = []
// contoh: { waktu: '2020 - 2024', judul: 'Jurusan', tempat: 'Nama kampus', isi: '' }
export const pendidikan = []

// Logo memakai simple-icons (logo) atau lucide-react (ikon)
export const keahlian = {
  kiri: [
    { nama: 'Laravel', isi: 'Framework backend', logo: siLaravel },
    { nama: 'PHP', isi: 'Bahasa sisi server', logo: siPhp },
    { nama: 'React', isi: 'Antarmuka web', logo: siReact },
    { nama: 'Tailwind CSS', isi: 'Gaya tampilan', logo: siTailwindcss },
    { nama: 'SQL', isi: 'Database', logo: siMysql },
  ],
  kanan: [
    { nama: 'Python', isi: 'Pengolahan data', logo: siPython },
    { nama: 'OpenCV', isi: 'Computer vision', logo: siOpencv },
    { nama: 'Excel', isi: 'Analisis data', ikon: Table2 },
    { nama: 'Power BI', isi: 'Visualisasi data', ikon: ChartColumn },
  ],
}

// Proyek tanpa gambar memakai ikon sebagai sampul. Tanpa tautan, tombolnya tidak muncul.
export const proyek = [
  {
    nama: 'SandwichBank', jenis: 'Aplikasi web',
    isi: 'Pencatat uang untuk generasi sandwich: atur porsi keluarga, diri sendiri, dan masa depan, lalu pindai struk dari HP.',
    alat: ['React', 'TypeScript', 'Supabase'],
    gambar: sandwichbank, alt: 'Beranda SandwichBank dengan porsi uang berbentuk lapisan sandwich', hp: true,
    tautan: 'https://sandwichbank.netlify.app', label: 'Coba aplikasinya',
  },
  {
    nama: 'StudioBook', jenis: 'Sistem booking',
    isi: 'Penyewa memesan jadwal studio musik dan mengunggah bukti bayar. Admin memverifikasi dan memantau pendapatan.',
    alat: ['Laravel', 'MySQL', 'Bootstrap'],
    gambar: studiobook, alt: 'Dashboard admin StudioBook di layar laptop',
    tautan: 'https://github.com/alfanassyura14/studio-book', label: 'Lihat kode',
  },
  {
    nama: 'Aplikasi kasir', jenis: 'Point of sale',
    isi: 'Menu, pesanan, invoice, dan laporan penjualan dalam satu aplikasi, dengan pembayaran lewat Midtrans.',
    alat: ['Laravel', 'Chart.js', 'Midtrans'], ikon: ShoppingCart,
    tautan: 'https://github.com/alfanassyura14/pos-app', label: 'Lihat kode',
  },
  {
    nama: 'Deteksi lampu lalu lintas', jenis: 'Computer vision',
    isi: 'Model untuk mengenali dan mengelompokkan lampu lalu lintas dari gambar jalanan.',
    alat: ['Python', 'OpenCV'], ikon: ScanEye,
  },
  {
    nama: 'Dashboard analisis data', jenis: 'Business intelligence',
    isi: 'Dashboard interaktif untuk membaca tren penjualan dan efisiensi operasional.',
    alat: ['Excel', 'Power BI'], ikon: ChartColumn,
  },
]

// harga kosong = tampil "Harga sesuai kebutuhan". Contoh harga: 'Rp500.000'
export const layanan = [
  {
    nama: ['Pembuatan', 'Website'], jenis: 'Web', harga: '',
    isi: 'Website dan sistem berbasis web yang mengikuti alur kerja bisnismu.',
    contoh: ['Profil perusahaan', 'Portofolio', 'Sistem booking', 'Aplikasi kasir', 'Dashboard admin', 'Pencatatan keuangan'],
  },
  {
    nama: ['Analisis', 'Data'], jenis: 'Data', harga: '',
    isi: 'Data yang berserakan dirapikan menjadi laporan dan dashboard yang mudah dibaca.',
    contoh: ['Dashboard Power BI', 'Laporan Excel', 'Tren penjualan', 'Olah data Python'],
  },
]

export const kontak = {
  email: 'alfanassyura@gmail.com',
  whatsapp: '62895328239446',
  linkedin: 'https://www.linkedin.com/in/alfanzuhdiassyura/',
  github: 'https://github.com/alfanassyura14',
}
