import type { WebPage } from 'schema-dts'

export const useSeo = ({
  title,
  description,
  image,
  publishedAt,
  modifiedAt,
}: {
  title?: string
  description?: string
  image?: Image
} & Partial<PublicationDates>) => {
  const seoImage = computed(() => {
    if (!image) {
      return
    }
    return {
      url: image.src,
      width: image.width,
      height: image.height,
      alt: image.alt,
    }
  })

  useSeoMeta({
    title: () => title,
    ogTitle: () => title,
    description: () => description,
    ogDescription: () => description,
    ogType: () => 'article',
    ogImage: () => seoImage.value,
    twitterTitle: () => title,
    twitterDescription: () => description,
    twitterImage: () => seoImage.value,
    articlePublishedTime: () => publishedAt,
    articleModifiedTime: () => modifiedAt,
  })

  if (publishedAt && modifiedAt) {
    const { url } = useAppConfig()
    const pageUrl = new URL(useRoute().path, url).href
    const page = {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      'url': pageUrl,
      'name': title,
      'isPartOf': { '@id': `${url}#website` },
      'datePublished': publishedAt,
      'dateModified': modifiedAt,
    } satisfies WebPage

    useHead({
      script: [{
        key: 'page-schema',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({ '@context': 'https://schema.org', ...page }).replace(/</g, '\\u003c'),
      }],
    })
  }
}
