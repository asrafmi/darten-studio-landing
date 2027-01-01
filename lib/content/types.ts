export type Project = {
  name: string;
  category: string;
  paragraphs: string[];
  /** Keterangan konteks proyek, misalnya dikerjakan sebelum Darten */
  note?: string;
  caseStudyUrl: string;
  projectUrl: string;
  image: { src: string; width: number; height: number };
  imageAlt: string;
  /** contain: menempel di bawah; cover: penuh; framed: dengan bingkai */
  fit: 'contain' | 'cover' | 'framed';
  background: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  portfolioUrl: string;
  photo: string;
  photoBackground: string;
  dark: boolean;
};

type Heading = { title: string; subtitle: string };
type TitleText = { title: string; text: string };
type Quote = { quote: string; by: string };

export type Content = {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: { url: string; alt: string };
  };
  whatsappUrl: string;
  common: { startConversation: string; newTab: string };
  header: {
    links: { href: string; label: string }[];
    menu: string;
    close: string;
    menuLabel: string;
    languageLabel: string;
  };
  hero: {
    /** Tiap baris judul dipecah dua: di ponsel, potongan kedua turun ke baris baru. */
    titleDim: [string, string];
    title: [string, string];
    lead: string;
    leadDim: string;
    viewWork: string;
    canvasLabel: string;
  };
  problem: { title: string; text: string };
  work: {
    heading: Heading;
    caseStudy: string;
    viewProject: string;
    projects: Project[];
    government: { title: string; lead: string; text: string };
  };
  services: { heading: Heading; items: TitleText[] };
  process: { heading: Heading; steps: TitleText[] };
  testimonials: { heading: Heading; featured: Quote; items: Quote[]; note?: string };
  team: { heading: Heading; photoAlt: string; portfolio: string; members: TeamMember[] };
  faq: { heading: Heading; items: { question: string; answer: string }[] };
  contact: { title: string; lead: string; leadDim: string };
};
