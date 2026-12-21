import { z } from 'zod'
import { acfImageSchema, ImageSchema } from '~~/server/schemas/ImageSchema'
import { WordPressDateSchema } from '~~/server/schemas/WordPressDateSchema'

export const ShowSchema: z.ZodType<Show | undefined> = z.array(
  z.object({
    id: z.number(),
    date_gmt: WordPressDateSchema,
    modified_gmt: WordPressDateSchema,
    title: z.object({
      rendered: z.string(),
    }).transform(val => parseTitle(val.rendered)),
    content: z.object({
      rendered: z.string(),
    }),
    excerpt: z.object({
      rendered: z.string(),
    }),
    _embedded: z.object({
      'wp:featuredmedia': z.array(ImageSchema).default([]),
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
            content: z.object({
              rendered: z.string(),
            }),
            date: z.string(),
          })))
        .transform(val => val.flat()).default([]),
    }).default({
      'wp:featuredmedia': [],
      'wp:term': [],
      'replies': [],
    }),
    acf: z.object({
      gallery: z.literal(false).or(z.array(
        acfImageSchema,
      ))
        .transform((val) => {
          if (val === false) {
            return []
          }
          return val
        }),

      acts: z.literal(false).or(z.array(
        z.object({
          title: z.string(),
          content: z.string(),
          authors: z.preprocess(val => val === false ? [] : val, z.array(z.object({
            term_id: z.number(),
            name: z.string(),
          }).transform((val) => {
            return {
              value: val.term_id,
              title: val.name,
            }
          }))),
        }),
      )).transform((val) => {
        if (val === false) {
          return []
        }
        return val
      }),
      dates: z.literal(false).or(z.array(z.object({
        date: z.string(),
      })))
        .transform((val) => {
          if (val === false) {
            return []
          }
          return val
        }),
      banner: z.literal(false).or(
        acfImageSchema)
        .transform((val) => {
          if (val === false) {
            return undefined
          }
          return val
        }),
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
      publishedAt: item.date_gmt,
      modifiedAt: item.modified_gmt,
      title: item.title,
      excerpt: item.excerpt.rendered,
      content: item.content.rendered,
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
          content: item.content.rendered,
          date: item.date,
        }
      }),
      ticketsUrl: item.acf.tickets_url,
      dates: item.acf.dates.map(item => item.date),
    }
  }),
).transform((val) => {
  if (val.length) {
    return val[0]
  }
  return undefined
})
