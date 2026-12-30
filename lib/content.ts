/** Semua teks, tautan, dan data halaman. Ubah konten cukup di file ini. */

const DOMAIN = 'dartenstudio.com';
const PREVIOUS_OFFICE_NOTE = 'Kami kerjakan di kantor sebelumnya.';
const WHATSAPP_NUMBER = '6282245101283';
const WHATSAPP_MESSAGE = 'Halo Darten, saya ingin ngobrol soal proyek.';

export const contact = {
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  phone: '+62 822-4510-1283',
  domain: DOMAIN,
};

/** Dipakai untuk metadata, structured data, sitemap, dan manifest. */
export const site = {
  name: 'Darten',
  // Domain utama di Vercel memakai www; tanpa www akan redirect.
  url: `https://www.${DOMAIN}`,
  title: 'Darten | Jasa Pembuatan Website & Aplikasi Web',
  description:
    'Darten, jasa pembuatan website dan aplikasi web di Indonesia: landing page, sistem informasi, dan dashboard. Satu tim, dari desain hingga digunakan.',
  keywords: [
    'jasa pembuatan website',
    'jasa pembuatan aplikasi web',
    'jasa pembuatan landing page',
    'jasa pembuatan sistem informasi',
    'jasa website company profile',
    'jasa desain UI/UX',
    'software house Indonesia',
    'dashboard',
    'Darten',
  ],
};

export const navLinks = [
  { href: '#karya', label: 'Karya' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#tim', label: 'Tim' },
  { href: '#faq', label: 'FAQ' },
  { href: '#kontak', label: 'Kontak' },
];

export type Project = {
  name: string;
  category: string;
  paragraphs: string[];
  /** Keterangan konteks proyek, misalnya dikerjakan sebelum Darten */
  note?: string;
  caseStudyUrl: string;
  projectUrl: string;
  image: { src: string; alt: string; width: number; height: number };
  /** contain: menempel di bawah; cover: penuh; framed: dengan bingkai */
  fit: 'contain' | 'cover' | 'framed';
  background: string;
};

export const projects: Project[] = [
  {
    name: 'Satria Muda Indonesia',
    category: 'Platform organisasi pencak silat',
    note: PREVIOUS_OFFICE_NOTE,
    paragraphs: [
      'Satria Muda Indonesia memerlukan sistem sendiri untuk mengelola kegiatan dan pertandingannya. Kami membangun website, dashboard, pengelolaan konten, dan penilaian digital secara real time dalam satu platform.',
      'Penilaian digitalnya diuji bertahap bersama wasit dan pengurus, lalu digunakan di pertandingan. Dikerjakan selama tujuh bulan, Februari hingga September 2026.',
    ],
    caseStudyUrl: 'https://portfolio-rahardipoetra.framer.website/projects/3-judges-one-verdict-zero-internet',
    projectUrl: 'https://satriamudaindonesia.com',
    image: {
      src: '/images/satria-muda.jpg',
      alt: 'Poster sistem penilaian PPS Satria Muda Indonesia, dengan tiga tablet yang menampilkan layar kontrol skor pertandingan',
      width: 2000,
      height: 1500,
    },
    fit: 'contain',
    background: '#DA0113',
  },
  {
    name: 'Hemdal',
    category: 'Pemantauan media dan sentimen publik',
    note: PREVIOUS_OFFICE_NOTE,
    paragraphs: [
      'Percakapan publik sulit diikuti jika dipantau satu per satu. Hemdal mengumpulkannya dari media sosial dan berita, membaca sentimennya, lalu memberi peringatan saat terjadi lonjakan.',
    ],
    // Titik di akhir URL memang bagian dari slug. Tanpa titik, halamannya error.
    caseStudyUrl:
      'https://portfolio-rahardipoetra.framer.website/projects/hemdal-%E2%80%93-ai-powered-public-sentiment-crisis-management-platform.',
    projectUrl: 'https://www.hemdal.id',
    image: {
      src: '/images/hemdal.webp',
      alt: 'Tampilan website Hemdal dengan dashboard pemantauan sentimen dan daftar fitur',
      width: 800,
      height: 600,
    },
    fit: 'cover',
    background: '#000000',
  },
  {
    name: 'SWIFT HRIS',
    category: 'Absensi, cuti, reimbursement, dan slip gaji',
    paragraphs: [
      'Urusan karyawan yang sebelumnya tersebar di Google Form dan email disatukan dalam satu aplikasi, untuk kantor berisi 13 orang.',
      'Dalam uji kemudahan penggunaan (SUS), aplikasi ini memperoleh skor 83,57 dari 7 responden.',
    ],
    caseStudyUrl: 'https://portfolio-rahardipoetra.framer.website/projects/stop-chasing-hr',
    // TODO: halaman ini belum bisa diakses publik. Cek sebelum rilis.
    projectUrl: 'https://github.com/asrafmi/hris-app',
    image: {
      src: '/images/swift-hris.webp',
      alt: 'Halaman utama website Swift, platform HRIS untuk absensi, cuti, reimbursement, dan penggajian',
      width: 1700,
      height: 1071,
    },
    fit: 'framed',
    background: '#DCDCD6',
  },
];

export const services = [
  {
    title: 'Desain produk',
    text: 'Desain UI/UX: kami mempelajari pengguna Anda, lalu merancang alur dan tampilan yang diuji sebelum dibangun.',
  },
  {
    title: 'Website dan landing page',
    text: 'Company profile dan landing page yang cepat, nyaman dibaca di ponsel, dan mudah ditemukan.',
  },
  {
    title: 'Aplikasi web',
    text: 'Sistem informasi, dashboard, dan pendaftaran online yang mengikuti cara kerja tim Anda.',
  },
  {
    title: 'Peluncuran dan perawatan',
    text: 'Kami mengurus server, pembaruan, dan perbaikan agar sistem Anda tetap berjalan.',
  },
];

export const steps = [
  { title: 'Memahami', text: 'Kami mempelajari cara kerja Anda saat ini dan bagian yang perlu dibenahi.' },
  { title: 'Merancang', text: 'Anda melihat dan mencoba prototype sebelum sistem dibangun.' },
  { title: 'Membangun', text: 'Hasil dikirim bertahap, sehingga Anda dapat memberi masukan sepanjang proses.' },
  { title: 'Mendampingi', text: 'Kami membantu peluncuran dan perawatan setelahnya.' },
];

export const featuredTestimonial = {
  quote: 'Mereka memiliki ownership yang luar biasa terhadap produk.',
  by: 'Echa Pangersa, CEO STK',
};

export const testimonials = [
  {
    quote:
      'Selama bekerja di kemendagri, asraf menunjukkan kinerja yang bagus. sampai dia kami sebut programmer tambal ban, karena dia bisa live coding feedback dari kami secara langsung dan kami tak perlu menunggu lama.',
    by: 'Yanuar, Kementerian Dalam Negeri',
  },
  {
    quote: 'Asraf kami beri award "Highest Achiever Employee 2025" karena kinerjanya yang outstanding.',
    by: 'Echa Pangersa, CEO STK',
  },
  {
    quote:
      'Rizki mendapatkan award "Most Versatile Player 2025" karena inisiatifnya untuk mengerjakan tanggung jawab yang melebihi scopenya.',
    by: 'Echa Pangersa, CEO STK',
  },
];

export const team = [
  {
    name: 'Rizki Rahardipoetra',
    role: 'Product Designer',
    bio: 'Merancang produk untuk kebutuhan enterprise dan pemerintahan sejak 2022. Di Darten, ia memastikan setiap layar mudah dipahami.',
    portfolioUrl: 'https://portfolio-rahardipoetra.framer.website',
    photo: '/images/rizki.jpg',
    photoBackground: '#5AA6EA',
    dark: false,
  },
  {
    name: 'Asraf Muhammad Izzuddin',
    role: 'Full Stack Engineer',
    bio: 'Technical Leader dengan pengalaman lebih dari empat tahun di pengembangan web. Di Darten, ia memastikan setiap rancangan berjalan sebagai sistem.',
    portfolioUrl: 'https://asrafmi.vercel.app',
    photo: '/images/asraf.jpg',
    photoBackground: '#000000',
    dark: true,
  },
];

export const faqs = [
  {
    question: 'Jasa apa saja yang dikerjakan Darten?',
    answer:
      'Desain UI/UX, pembuatan website company profile dan landing page, pembuatan aplikasi web seperti sistem informasi dan dashboard, serta peluncuran dan perawatannya.',
  },
  {
    question: 'Berapa biaya pembuatan website atau aplikasi web?',
    answer:
      'Biaya mengikuti cakupan pekerjaan. Setelah percakapan pertama, Anda menerima rincian fitur beserta pilihan harganya.',
  },
  {
    question: 'Berapa lama pengerjaannya?',
    answer:
      'Tergantung cakupan pekerjaan, bisa dalam hitungan minggu hingga beberapa bulan. Perkiraan jadwalnya kami berikan setelah cakupan disepakati.',
  },
  {
    question: 'Bagaimana jika ada kendala setelah peluncuran?',
    answer: 'Masa garansi dan biaya perawatan tertulis dalam kesepakatan sebelum pekerjaan dimulai.',
  },
  {
    question: 'Bisakah dimulai dari skala kecil?',
    answer: 'Bisa. Kami sarankan memulai dari satu proses yang paling penting, lalu mengembangkannya secara bertahap.',
  },
];
