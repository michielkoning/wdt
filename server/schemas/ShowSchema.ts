import { z } from 'zod'
import { detailFields, featuredMediaFields, parsedTitle, publicationDates, renderedText } from '~~/server/schemas/ContentFields'
import { acfImageSchema } from '~~/server/schemas/ImageSchema'
import { showFields } from '~~/server/schemas/ShowFields'

export const ShowSchema: z.ZodType<Show | undefined> = z.array(
  z.object({
    ...detailFields,
    title: parsedTitle,
    _embedded: z.object({
      ...featuredMediaFields,
      'wp:term': z.array(
        z.array(
          z.object({
            id: z.number(),
            name: z.string(),
            taxonomy: z.literal(['director', 'author']),
          })))
        .transform(val => val.flat()).default([]),
      'replies': z.array(
        z.array(
          z.object({
            id: z.number(),
            author_name: z.string(),
            content: renderedText,
            date: z.string(),
          })))
        .transform(val => val.flat()).default([]),
    }).prefault({}),
    acf: z.object({
      ...showFields,
      gallery: z.literal(false).or(z.array(acfImageSchema)).transform(value => value || []),
      tickets_url: z.literal('').or(
        z.url())
        .transform((val) => {
          if (val === '') {
            return undefined
          }
          return val
        }),
    }),
  }).transform((item) => {
    return {
      id: item.id,
      ...publicationDates(item),
      title: item.title,
      excerpt: item.excerpt,
      content: item.content,
      image: getFeaturedImage(item._embedded['wp:featuredmedia']),
      directors: item._embedded['wp:term'].filter(item => item.taxonomy === 'director').map((taxonomy) => {
        return {
          value: taxonomy.id,
          title: taxonomy.name,
        }
      }),
      acts: item.acf.acts,
      authors: item._embedded['wp:term'].filter(item => item.taxonomy === 'author').map((taxonomy) => {
        return {
          value: taxonomy.id,
          title: taxonomy.name,
        }
      }),
      gallery: item.acf.gallery,
      banner: item.acf.banner,
      comments: item._embedded.replies.map((item) => {
        return {
          id: item.id,
          author: item.author_name,
          content: item.content,
          date: item.date,
        }
      }),
      ticketsUrl: item.acf.tickets_url,
      dates: item.acf.dates,
    }
  }),
).transform(items => items[0])
