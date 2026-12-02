import { z } from 'zod'
import { acfImageSchema, ImageSchema } from '~~/shared/schemas/ImageSchema'

export const ShowsSchema = z.object({
  totalPages: z.coerce.number(),
  items: z.array(
    z.object({
      id: z.number(),
      title: z.object({
        rendered: z.string(),
      }).transform(val => parseTitle(val.rendered)),
      excerpt: z.object({
        rendered: z.string(),
      }).transform(val => val.rendered),
      slug: z.string(),
      _embedded: z.object({
        'wp:featuredmedia': z.array(ImageSchema).default([]),
      }).default({
        'wp:featuredmedia': [],
      }),
      acf: z.object({ banner: z.literal(false).or(acfImageSchema)
        .transform((val) => {
          if (val === false) {
            return undefined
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
      }),
    }),
  ).transform(val => val.map((item): ShowListItem => {
    return {
      id: item.id,
      excerpt: item.excerpt,
      slug: item.slug,
      title: item.title,
      image: getFeaturedImage(item._embedded['wp:featuredmedia']),
      banner: item.acf.banner,
      dates: item.acf.dates.map(item => item.date),

    }
  })),
})
