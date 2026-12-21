import { Feed } from 'feed'

export default defineEventHandler(async (event) => {
  const { title, url, email, description, language } = useAppConfig()

  const feed = new Feed({
    title,
    description,
    id: url,
    link: url,
    language,
    copyright: `All rights reserved ${new Date().getFullYear()}, ${title}`,
    feedLinks: {
      rss: `${url}feeds/shows.xml`,
    },
    author: {
      name: title,
      email,
      link: url,
    },
  })

  const shows = await $fetch('/api/shows/overview')

  for (const show of shows.items) {
    feed.addItem({
      title: show.title,
      id: `${url}#show-${show.id}`,
      link: `${url}voorstellingen/${show.slug}`,
      description: show.excerpt,
      image: show.image?.src,
      date: new Date(show.publishedAt),
    })
  }

  setHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  return feed.rss2()
})
