export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'NGO', // or 'Organization'
  name: 'Safe Foundation',
  url: 'https://safe-foundation.org',
  logo: 'https://safe-foundation.org/logo.png',
  description:
    'Safe Foundation provides free healthcare, eye care, education, sports, and senior citizen support in Karnataka.',
  email: ' Girish@safefoundation.co.in',
  telephone: '+91-98765-43210',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Bannerghatta Road',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560076',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://facebook.com/safefoundation',
    'https://twitter.com/safefoundation',
    'https://instagram.com/safefoundation',
    'https://youtube.com/safefoundation',
  ],
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Safe Foundation',
  url: 'https://safe-foundation.org',
  description:
    'Safe Foundation provides free healthcare, eye care, education, sports, and senior citizen support in Karnataka.',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://safe-foundation.org/search?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
}

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
})