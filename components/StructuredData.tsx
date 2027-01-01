import { contact, content, site } from '@/lib/content';
import { localeInfo, type Locale } from '@/lib/i18n';

const organizationId = `${site.url}/#organization`;

function buildData(locale: Locale) {
  const { meta, services, team, faq } = content[locale];
  const { path, tag } = localeInfo[locale];
  const url = new URL(path, site.url).toString();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': organizationId,
        name: site.name,
        url: site.url,
        description: meta.description,
        logo: `${site.url}/apple-icon.png`,
        image: `${site.url}${meta.ogImage.url}`,
        telephone: contact.phone,
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        knowsAbout: meta.keywords,
        member: team.members.map((person) => ({
          '@type': 'Person',
          name: person.name,
          jobTitle: person.role,
          url: person.portfolioUrl,
        })),
        makesOffer: services.items.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service.title, description: service.text },
        })),
      },
      { '@type': 'WebSite', name: site.name, url, inLanguage: tag, publisher: { '@id': organizationId } },
      {
        '@type': 'FAQPage',
        mainEntity: faq.items.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };
}

/** JSON-LD untuk mesin pencari. Karakter "<" di-escape agar aman di dalam tag script. */
export function StructuredData({ locale }: { locale: Locale }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildData(locale)).replace(/</g, '\\u003c') }}
    />
  );
}
