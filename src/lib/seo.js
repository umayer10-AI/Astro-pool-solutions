import { company, serviceAreas } from '../data/site.js';

export function pageTitle(title) {
  return title ? `${title} | ${company.name}` : `${company.name} | Swimming Pool Contractor Singapore`;
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      localBusinessNode(),
      websiteNode(),
    ],
  };
}

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${company.url}/#organization`,
    name: company.name,
    url: company.url,
    logo: company.logo,
    email: company.email,
    telephone: company.phone,
    sameAs: company.sameAs,
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${company.url}/#website`,
    url: company.url,
    name: company.name,
    publisher: { '@id': `${company.url}/#organization` },
    inLanguage: 'en-SG',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${company.url}/services?search={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function localBusinessNode() {
  return {
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': `${company.url}/#localbusiness`,
    name: company.name,
    url: company.url,
    telephone: company.phone,
    email: company.email,
    image: company.logo,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address,
      addressLocality: 'Singapore',
      addressCountry: 'SG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 1.3521,
      longitude: 103.8198,
    },
    areaServed: serviceAreas.map((area) => ({
      '@type': 'Place',
      name: `${area}, Singapore`,
    })),
    priceRange: '$$',
    description: company.description,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${company.url}${item.href}`,
    })),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function serviceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${company.url}/services/${service.slug}/#service`,
    name: service.title,
    description: service.description,
    serviceType: `${service.title} Singapore`,
    category: service.category,
    areaServed: serviceAreas.map((area) => ({
      '@type': 'Place',
      name: `${area}, Singapore`,
    })),
    provider: {
      '@id': `${company.url}/#localbusiness`,
    },
    url: `${company.url}/services/${service.slug}/`,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'SGD',
      url: `${company.url}/contact/`,
    },
  };
}

export function webPageSchema({ title, description, url, image }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: pageTitle(title),
    description,
    image,
    isPartOf: { '@id': `${company.url}/#website` },
    about: { '@id': `${company.url}/#localbusiness` },
    inLanguage: 'en-SG',
  };
}
