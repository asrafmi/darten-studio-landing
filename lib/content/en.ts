import { projectData, teamData, whatsappUrl } from './shared';
import type { Content } from './types';

const PREVIOUS_OFFICE_NOTE = 'We built this at our previous company.';

export const en: Content = {
  meta: {
    title: 'Darten | Website & Web App Development',
    description:
      'Darten designs and builds websites and web apps from Indonesia: landing pages, information systems, and dashboards. One team, from design to daily use.',
    keywords: [
      'website development',
      'web app development',
      'landing page design',
      'custom information system',
      'company profile website',
      'UI/UX design',
      'software house Indonesia',
      'dashboard',
      'Darten',
    ],
    ogImage: { url: '/images/og-en.jpg', alt: 'Darten, website and web app development' },
  },
  whatsappUrl: whatsappUrl("Hi Darten, I'd like to talk about a project."),
  common: { startConversation: 'Start a conversation', newTab: 'opens in a new tab' },
  header: {
    links: [
      { href: '#karya', label: 'Work' },
      { href: '#layanan', label: 'Services' },
      { href: '#tim', label: 'Team' },
      { href: '#faq', label: 'FAQ' },
      { href: '#kontak', label: 'Contact' },
    ],
    menu: 'Menu',
    close: 'Close',
    menuLabel: 'Main menu',
    languageLabel: 'Choose language',
  },
  hero: {
    titleDim: ['From', 'manual work'],
    title: ['to systems that', 'run themselves.'],
    lead: 'Darten builds websites and web apps.',
    leadDim: 'One team, from the first sketch to daily use.',
    viewWork: 'See our work',
    canvasLabel: 'Scattered chats and notes turning into two interlocking glass ribbons',
  },
  problem: {
    title: "Having a system doesn't mean the job is done.",
    text: "The app is there, but the team goes back to chat. The data is digital, but the reports are still done by hand. Often, the problem sits between design and code. That's where we work.",
  },
  work: {
    heading: { title: 'Selected work.', subtitle: 'Three products, one team.' },
    caseStudy: 'Read Case Study',
    viewProject: 'View Project',
    projects: [
      {
        ...projectData.satriaMuda,
        category: 'Platform for a pencak silat organization',
        note: PREVIOUS_OFFICE_NOTE,
        paragraphs: [
          'Satria Muda Indonesia needed its own system to manage its activities and competitions. We built the website, dashboard, content management, and real-time digital scoring in a single platform.',
          'The digital scoring was tested in stages with referees and officials, then used in live matches. Built over seven months, February to September 2026.',
        ],
        imageAlt:
          'Poster for the Satria Muda Indonesia PPS scoring system, with three tablets showing the match score controls',
      },
      {
        ...projectData.hemdal,
        category: 'Media and public sentiment monitoring',
        note: PREVIOUS_OFFICE_NOTE,
        paragraphs: [
          'Public conversation is hard to follow one post at a time. Hemdal collects it from social media and news, reads the sentiment, and raises an alert when there is a spike.',
        ],
        imageAlt: 'Hemdal website showing the sentiment monitoring dashboard and feature list',
      },
      {
        ...projectData.swiftHris,
        category: 'Attendance, leave, reimbursement, and payslips',
        paragraphs: [
          'Employee admin that used to be scattered across Google Forms and email now lives in one app, built for an office of 13 people.',
          'In a System Usability Scale (SUS) test, the app scored 83.57 across 7 respondents.',
        ],
        imageAlt: 'Swift home page, an HRIS platform for attendance, leave, reimbursement, and payroll',
      },
    ],
    government: {
      title: 'Public sector experience',
      lead: 'SIPD, Ministry of Home Affairs of Indonesia (2025).',
      text: 'Built a distribution map of national programs and a policy monitoring dashboard, and released the SIPD helpdesk app. All of them are used by more than 500 local governments.',
    },
  },
  services: {
    heading: { title: 'Services.', subtitle: 'One team for the whole process.' },
    items: [
      {
        title: 'Product design',
        text: 'UI/UX design: we study your users, then design flows and screens that are tested before they are built.',
      },
      {
        title: 'Websites and landing pages',
        text: 'Company profiles and landing pages that are fast, easy to read on a phone, and easy to find.',
      },
      {
        title: 'Web apps',
        text: 'Information systems, dashboards, and online registration that fit the way your team works.',
      },
      {
        title: 'Launch and maintenance',
        text: 'We handle servers, updates, and fixes so your system keeps running.',
      },
    ],
  },
  process: {
    heading: { title: 'How we work.', subtitle: 'Clear from the first step.' },
    steps: [
      { title: 'Understand', text: 'We learn how you work today and what needs fixing.' },
      { title: 'Design', text: 'You see and try a prototype before the system is built.' },
      { title: 'Build', text: 'We deliver in stages, so you can give feedback throughout.' },
      { title: 'Support', text: 'We help with the launch and the maintenance that follows.' },
    ],
  },
  testimonials: {
    heading: { title: 'In their words.', subtitle: 'About Darten.' },
    featured: { quote: 'They show remarkable ownership of the product.', by: 'Echa Pangersa, CEO of STK' },
    items: [
      {
        quote:
          'While working with us at the Ministry of Home Affairs, Asraf performed really well. We even came up with a nickname, the roadside tire-repair programmer, because Asraf could live code our feedback on the spot and we never had to wait long.',
        by: 'Yanuar, Ministry of Home Affairs',
      },
      {
        quote: 'We gave Asraf the "Highest Achiever Employee 2025" award for outstanding performance.',
        by: 'Echa Pangersa, CEO of STK',
      },
      {
        quote:
          'Rizki received the "Most Versatile Player 2025" award for taking the initiative on responsibilities beyond the role.',
        by: 'Echa Pangersa, CEO of STK',
      },
    ],
    note: 'Quotes translated from Indonesian.',
  },
  team: {
    heading: { title: 'Two people.', subtitle: 'Behind Darten.' },
    photoAlt: 'Photo of',
    portfolio: 'View portfolio',
    members: [
      {
        ...teamData.rizki,
        bio: 'Has designed products for enterprise and government since 2022. At Darten, Rizki makes sure every screen is easy to understand.',
      },
      {
        ...teamData.asraf,
        bio: 'A Technical Leader with more than four years in web development. At Darten, Asraf makes sure every design runs as a working system.',
      },
    ],
  },
  faq: {
    heading: { title: 'Common questions.', subtitle: 'Before we work together.' },
    items: [
      {
        question: 'What services does Darten offer?',
        answer:
          'UI/UX design, company profile websites and landing pages, web apps such as information systems and dashboards, plus launch and maintenance.',
      },
      {
        question: 'How much does a website or web app cost?',
        answer:
          'Cost depends on the scope. After the first conversation, you get a feature breakdown with pricing options.',
      },
      {
        question: 'How long does it take?',
        answer:
          'It depends on the scope, from a few weeks to several months. We give you an estimated schedule once the scope is agreed.',
      },
      {
        question: 'What if something goes wrong after launch?',
        answer: 'The warranty period and maintenance fees are written into the agreement before work starts.',
      },
      {
        question: 'Can we start small?',
        answer: 'Yes. We suggest starting with the one process that matters most, then expanding in stages.',
      },
    ],
  },
  contact: {
    title: 'Start with the process that slows you down.',
    lead: 'The first conversation is free,',
    leadDim: 'with no obligation to continue.',
  },
};
