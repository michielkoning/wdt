import { Feed } from 'feed'

export default defineEventHandler(async (event) => {
  const { title, url, email, description } = useAppConfig()

  const feed = new Feed({
    title,
    description,
    id: url,
    link: url,
    language: 'nl',
    copyright: `All rights reserved ${new Date().getFullYear()}, ${title}`,
    feedLinks: {
      rss2: `${url}/feed.xml`,
    },
    author: {
      name: title,
      email,
      link: url,
    },
  })

  const shows = await $fetch('/api/shows')

  for (const show of shows.items) {
    if (show.dates.length) {
      feed.addItem({
        title: show.title,
        id: `${url}shows/${show.slug}`,
        link: url,
        description: show.excerpt,
        image: show.image?.src,
        date: new Date(),
      })
    }
  }

  setHeader(event, 'Content-Type', 'application/xml')
  return feed.rss2()
})
