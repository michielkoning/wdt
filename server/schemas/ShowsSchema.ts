import { z } from 'zod'
import { acfImageSchema, ImageSchema } from '~~/server/schemas/ImageSchema'
import { WordPressDateSchema } from '~~/server/schemas/WordPressDateSchema'

export const ShowsSchema: z.ZodType<ShowList> = z.object({
  totalPages: z.coerce.number(),
  items: z.array(
    z.object({
      id: z.number(),
      date_gmt: WordPressDateSchema,
      title: z.object({
        rendered: z.string(),
      }).transform(val => parseTitle(val.rendered)),
      excerpt: z.object({
        rendered: z.string(),
      }).transform(val => val.rendered),
      slug: z.string(),
      link: z.url(),
      _embedded: z.object({
        'wp:featuredmedia': z.array(ImageSchema).default([]),
      }).default({
        'wp:featuredmedia': [],
      }),
      acf:
        z.object({ banner: z.literal(false).or(acfImageSchema)
          .transform((val) => {
            if (val === false) {
              return undefined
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
          return val.map(act => act.title)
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
        }),
    }),
  ).transform(val => val.map((item) => {
    return {
      id: item.id,
      link: item.link,
      publishedAt: item.date_gmt,
      excerpt: item.excerpt,
      slug: item.slug,
      title: item.title,
      image: getFeaturedImage(item._embedded['wp:featuredmedia']),
      banner: item.acf.banner,
      dates: item.acf.dates.map(item => item.date),
      acts: item.acf.acts,
    }
  })),
})
