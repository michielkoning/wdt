import type { Graph, ImageObject, TheaterGroup, WebSite } from 'schema-dts'

export const useSiteSchema = () => {
  const { title, url, description, foundingDate, logo, social, language, siteDescription } = useAppConfig()
  const groupId = `${url}#group`

  const imageSchema: ImageObject = {
    '@type': 'ImageObject',
    'url': new URL(logo.src, url).href,
    'width': String(logo.width),
    'height': String(logo.height),
    'description': logo.description,
  }

  const theaterGroupSchema: TheaterGroup = {
    '@type': 'TheaterGroup',
    '@id': groupId,
    'name': title,
    url,
    description,
    foundingDate,
    'sameAs': Object.values(social),
    'logo': imageSchema,
  }

  const webSiteSchema: WebSite = {
    '@type': 'WebSite',
    '@id': `${url}#website`,
    'name': title,
    url,
    'inLanguage': language,
    'publisher': {
      '@id':
          groupId,
    },
    'description': siteDescription,
  }

  const graph: Graph = {
    '@context': 'https://schema.org',
    '@graph': [
      theaterGroupSchema,
      webSiteSchema,
    ],
  }

  useHead({
    script: [{
      key: 'site-schema',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(graph),
    }],
  })
}
