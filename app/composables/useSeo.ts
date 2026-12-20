export const useSeo = ({
  title,
  description,
  image,
  articleModifiedTime,
}: {
  title?: string
  description?: string
  image?: Image
  articleModifiedTime?: string
}) => {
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
    articleModifiedTime: () => articleModifiedTime,
  })
}
