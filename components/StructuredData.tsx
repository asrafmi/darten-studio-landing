import { contact, faqs, services, site, team } from '@/lib/content';

const organizationId = `${site.url}/#organization`;

const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': organizationId,
      name: site.name,
      url: site.url,
      description: site.description,
      logo: `${site.url}/apple-icon.png`,
      image: `${site.url}/opengraph-image.jpg`,
      telephone: contact.phone,
      areaServed: { '@type': 'Country', name: 'Indonesia' },
      knowsAbout: site.keywords,
      member: team.map((person) => ({
        '@type': 'Person',
        name: person.name,
        jobTitle: person.role,
        url: person.portfolioUrl,
      })),
      makesOffer: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.title, description: service.text },
      })),
    },
    { '@type': 'WebSite', name: site.name, url: site.url, inLanguage: 'id-ID', publisher: { '@id': organizationId } },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
};

/** JSON-LD untuk mesin pencari. Karakter "<" di-escape agar aman di dalam tag script. */
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
