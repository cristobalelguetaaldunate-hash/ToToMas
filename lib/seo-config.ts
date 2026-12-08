export const seoConfig = {
  siteName: 'TOTOMAS DS',
  title: 'TOTOMAS DS - Plataforma de Dropshipping Profesional',
  description:
    'Herramientas profesionales para analizar productos, precios e imágenes. Guías paso a paso para montar tu tienda Shopify rentable desde cero.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://totomas-ds.vercel.app',
  image: '/og-image.png',
  twitterHandle: '@totalomas',
}

export const generateMetaTags = (props?: {
  title?: string
  description?: string
  url?: string
  image?: string
}) => {
  const title = props?.title || seoConfig.title
  const description = props?.description || seoConfig.description
  const url = props?.url || seoConfig.url
  const image = props?.image || seoConfig.image

  return {
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:image': image,
    'og:type': 'website',
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
    'twitter:creator': seoConfig.twitterHandle,
  }
}

export const jsonLd = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'TOTOMAS DS',
    url: seoConfig.url,
    logo: `${seoConfig.url}/logo.png`,
    description: seoConfig.description,
  },
  website: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: seoConfig.url,
    name: seoConfig.siteName,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${seoConfig.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  },
}
