import { projectData, teamData, whatsappUrl } from './shared';
import type { Content } from './types';

const PREVIOUS_OFFICE_NOTE = 'Kami kerjakan di kantor sebelumnya.';

export const id: Content = {
  meta: {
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
    ogImage: { url: '/images/og-id.jpg', alt: 'Darten, jasa pembuatan website dan aplikasi web' },
  },
  whatsappUrl: whatsappUrl('Halo Darten, saya ingin ngobrol soal proyek.'),
  common: { startConversation: 'Mulai percakapan', newTab: 'buka tab baru' },
  header: {
    links: [
      { href: '#karya', label: 'Karya' },
      { href: '#layanan', label: 'Layanan' },
      { href: '#tim', label: 'Tim' },
      { href: '#faq', label: 'FAQ' },
      { href: '#kontak', label: 'Kontak' },
    ],
    menu: 'Menu',
    close: 'Tutup',
    menuLabel: 'Menu utama',
    languageLabel: 'Pilih bahasa',
  },
  hero: {
    titleDim: ['Dari proses', 'manual'],
    title: ['jadi sistem yang', 'jalan sendiri.'],
    lead: 'Darten melayani pembuatan website dan aplikasi web.',
    leadDim: 'Satu tim, dari rancangan pertama hingga digunakan.',
    viewWork: 'Lihat karya',
    canvasLabel: 'Chat dan catatan yang berantakan berubah jadi dua pita kaca yang saling mengait',
  },
  problem: {
    title: 'Memiliki sistem belum berarti selesai.',
    text: 'Aplikasinya tersedia, tetapi tim kembali ke chat. Datanya digital, tetapi rekapnya tetap manual. Sering kali, masalahnya berada di antara desain dan kode. Di sanalah kami bekerja.',
  },
  work: {
    heading: { title: 'Karya pilihan.', subtitle: 'Tiga produk, satu tim.' },
    caseStudy: 'Lihat Case Study',
    viewProject: 'Lihat Proyek',
    projects: [
      {
        ...projectData.satriaMuda,
        category: 'Platform organisasi pencak silat',
        note: PREVIOUS_OFFICE_NOTE,
        paragraphs: [
          'Satria Muda Indonesia memerlukan sistem sendiri untuk mengelola kegiatan dan pertandingannya. Kami membangun website, dashboard, pengelolaan konten, dan penilaian digital secara real time dalam satu platform.',
          'Penilaian digitalnya diuji bertahap bersama wasit dan pengurus, lalu digunakan di pertandingan. Dikerjakan selama tujuh bulan, Februari hingga September 2026.',
        ],
        imageAlt:
          'Poster sistem penilaian PPS Satria Muda Indonesia, dengan tiga tablet yang menampilkan layar kontrol skor pertandingan',
      },
      {
        ...projectData.hemdal,
        category: 'Pemantauan media dan sentimen publik',
        note: PREVIOUS_OFFICE_NOTE,
        paragraphs: [
          'Percakapan publik sulit diikuti jika dipantau satu per satu. Hemdal mengumpulkannya dari media sosial dan berita, membaca sentimennya, lalu memberi peringatan saat terjadi lonjakan.',
        ],
        imageAlt: 'Tampilan website Hemdal dengan dashboard pemantauan sentimen dan daftar fitur',
      },
      {
        ...projectData.swiftHris,
        category: 'Absensi, cuti, reimbursement, dan slip gaji',
        paragraphs: [
          'Urusan karyawan yang sebelumnya tersebar di Google Form dan email disatukan dalam satu aplikasi, untuk kantor berisi 13 orang.',
          'Dalam uji kemudahan penggunaan (SUS), aplikasi ini memperoleh skor 83,57 dari 7 responden.',
        ],
        imageAlt: 'Halaman utama website Swift, platform HRIS untuk absensi, cuti, reimbursement, dan penggajian',
      },
    ],
    government: {
      title: 'Pengalaman di sektor pemerintahan',
      lead: 'SIPD, Kementerian Dalam Negeri (2025).',
      text: 'Membangun peta sebaran program nasional dan dashboard pemantauan kebijakan, serta merilis aplikasi helpdesk SIPD. Semuanya digunakan di lebih dari 500 pemerintah daerah.',
    },
  },
  services: {
    heading: { title: 'Layanan.', subtitle: 'Satu tim untuk seluruh prosesnya.' },
    items: [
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
    ],
  },
  process: {
    heading: { title: 'Cara kerja.', subtitle: 'Jelas sejak langkah pertama.' },
    steps: [
      { title: 'Memahami', text: 'Kami mempelajari cara kerja Anda saat ini dan bagian yang perlu dibenahi.' },
      { title: 'Merancang', text: 'Anda melihat dan mencoba prototype sebelum sistem dibangun.' },
      { title: 'Membangun', text: 'Hasil dikirim bertahap, sehingga Anda dapat memberi masukan sepanjang proses.' },
      { title: 'Mendampingi', text: 'Kami membantu peluncuran dan perawatan setelahnya.' },
    ],
  },
  testimonials: {
    heading: { title: 'Kata mereka.', subtitle: 'Tentang Darten.' },
    featured: { quote: 'Mereka memiliki ownership yang luar biasa terhadap produk.', by: 'Echa Pangersa, CEO STK' },
    items: [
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
    ],
  },
  team: {
    heading: { title: 'Dua orang.', subtitle: 'Dari Darten.' },
    photoAlt: 'Foto',
    portfolio: 'Lihat portfolio',
    members: [
      {
        ...teamData.rizki,
        bio: 'Merancang produk untuk kebutuhan enterprise dan pemerintahan sejak 2022. Di Darten, ia memastikan setiap layar mudah dipahami.',
      },
      {
        ...teamData.asraf,
        bio: 'Technical Leader dengan pengalaman lebih dari empat tahun di pengembangan web. Di Darten, ia memastikan setiap rancangan berjalan sebagai sistem.',
      },
    ],
  },
  faq: {
    heading: { title: 'Pertanyaan umum.', subtitle: 'Sebelum bekerja sama.' },
    items: [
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
        answer:
          'Bisa. Kami sarankan memulai dari satu proses yang paling penting, lalu mengembangkannya secara bertahap.',
      },
    ],
  },
  contact: {
    title: 'Mulai dari proses yang paling membebani.',
    lead: 'Percakapan pertama gratis,',
    leadDim: 'tanpa kewajiban melanjutkan.',
  },
};
