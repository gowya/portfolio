import { ABOUT } from './about-data'
import { LINKEDIN_URL, SITE_URL } from './links'
import { PRICING_FR } from './pricing-data'
import type { ProjectDetail } from './types'

// schema.org data injected once in the root layout. It tells search engines and
// AI assistants who is behind the site, using only facts already shown on it.
export const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Margaux Francillard',
  url: SITE_URL,
  image: `${SITE_URL}/margaux.png`,
  jobTitle: 'Senior Product Designer',
  description: ABOUT.fr.bio.split('\n\n')[0],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Montpellier',
    addressCountry: 'FR',
  },
  alumniOf: { '@type': 'Organization', name: 'Waalaxy' },
  knowsAbout: ['Product design', 'Design system', 'UX design', 'SaaS B2B', 'Figma', 'Claude Code'],
  knowsLanguage: ['fr', 'en'],
  sameAs: [LINKEDIN_URL],
}

// Where a case study sits in the site. Google reads the FR version, so the names are in French.
export function breadcrumbJsonLd({ slug, title }: Pick<ProjectDetail, 'slug' | 'title'>) {
  const steps = [
    { name: 'Accueil', url: SITE_URL },
    { name: 'Mes projets', url: `${SITE_URL}/projects` },
    { name: title, url: `${SITE_URL}/projects/${slug}` },
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: steps.map(({ name, url }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: url,
    })),
  }
}

// '2 199 €' → 2199
const toAmount = (price: string) => Number(price.replace(/\D/g, ''))

// Offers shown with "dès" carry a minimum price, the others a firm one
export const PRICING_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: PRICING_FR.title,
  description: PRICING_FR.subtitle,
  url: `${SITE_URL}/pricing`,
  provider: { '@id': `${SITE_URL}/#person` },
  offers: [
    ...PRICING_FR.starters.map(({ name, price, fixedPrice }) => ({
      '@type': 'Offer',
      name,
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'EUR',
        [fixedPrice ? 'price' : 'minPrice']: toAmount(price),
      },
    })),
    ...PRICING_FR.plans.map(({ name, price }) => ({
      '@type': 'Offer',
      name,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'EUR',
        minPrice: toAmount(price),
        // UN/CEFACT code for one month
        unitCode: 'MON',
      },
    })),
  ],
}
