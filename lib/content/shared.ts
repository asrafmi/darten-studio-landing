/** Data yang sama di semua bahasa: tautan, gambar, dan identitas. */

const DOMAIN = 'dartenstudio.com';
const WHATSAPP_NUMBER = '6282245101283';

export const contact = {
  phone: '+62 822-4510-1283',
  domain: DOMAIN,
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Dipakai untuk metadata, structured data, sitemap, dan manifest. */
export const site = {
  name: 'Darten',
  // Domain utama di Vercel memakai www; tanpa www akan redirect.
  url: `https://www.${DOMAIN}`,
};

export const projectData = {
  satriaMuda: {
    name: 'Satria Muda Indonesia',
    caseStudyUrl: 'https://portfolio-rahardipoetra.framer.website/projects/3-judges-one-verdict-zero-internet',
    projectUrl: 'https://satriamudaindonesia.com',
    image: { src: '/images/satria-muda.jpg', width: 2000, height: 1500 },
    fit: 'contain',
    background: '#DA0113',
  },
  hemdal: {
    name: 'Hemdal',
    // Titik di akhir URL memang bagian dari slug. Tanpa titik, halamannya error.
    caseStudyUrl:
      'https://portfolio-rahardipoetra.framer.website/projects/hemdal-%E2%80%93-ai-powered-public-sentiment-crisis-management-platform.',
    projectUrl: 'https://www.hemdal.id',
    image: { src: '/images/hemdal.webp', width: 800, height: 600 },
    fit: 'cover',
    background: '#000000',
  },
  swiftHris: {
    name: 'SWIFT HRIS',
    caseStudyUrl: 'https://portfolio-rahardipoetra.framer.website/projects/stop-chasing-hr',
    // TODO: halaman ini belum bisa diakses publik. Cek sebelum rilis.
    projectUrl: 'https://github.com/asrafmi/hris-app',
    image: { src: '/images/swift-hris.webp', width: 1700, height: 1071 },
    fit: 'framed',
    background: '#DCDCD6',
  },
} as const;

export const teamData = {
  rizki: {
    name: 'Rizki Rahardipoetra',
    role: 'Product Designer',
    portfolioUrl: 'https://portfolio-rahardipoetra.framer.website',
    photo: '/images/rizki.jpg',
    photoBackground: '#5AA6EA',
    dark: false,
  },
  asraf: {
    name: 'Asraf Muhammad Izzuddin',
    role: 'Full Stack Engineer',
    portfolioUrl: 'https://asrafmi.vercel.app',
    photo: '/images/asraf.jpg',
    photoBackground: '#000000',
    dark: true,
  },
};
