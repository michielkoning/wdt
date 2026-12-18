import { Feed } from 'feed'
import { FeedShowsSchema } from '../../schemas/FeedShowsSchema'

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
      rss: `${url}feeds/shows.xml`,
    },
    author: {
      name: title,
      email,
      link: url,
    },
  })

  const showsUrl = getUrl({
    type: 'shows',
    parent: 0,
    pageSize: 12,
    image: true,
    fields: ['title', 'slug', 'excerpt', 'date_gmt', 'acf.dates'],
  })
  const shows = parseData(await $fetch(showsUrl), FeedShowsSchema)

  for (const show of shows) {
    if (!show.acf.dates || !show.acf.dates.length) continue

    feed.addItem({
      title: parseTitle(show.title.rendered),
      id: `${url}#show-${show.id}`,
      link: `${url}voorstellingen/${show.slug}`,
      description: show.excerpt.rendered,
      image: show._embedded?.['wp:featuredmedia']?.[0]?.source_url,
      date: show.date_gmt,
    })
  }

  setHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  return feed.rss2()
})
