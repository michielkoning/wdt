import { z } from 'zod'
import { ImageSchema } from '~~/shared/schemas/ImageSchema'

export const PostSchema: z.ZodType<Post | undefined> = z.array(
  z.object({
    id: z.number(),
    title: z.object({
      rendered: z.string(),
    }),
    content: z.object({
      rendered: z.string(),
    }),
    excerpt: z.object({
      rendered: z.string(),
    }),
    date: z.string(),
    _embedded: z.object({
      'wp:featuredmedia': z.array(ImageSchema).default([]),
    }).default({
      'wp:featuredmedia': [],
    }),
  }).transform((item) => {
    return {
      content: item.content.rendered,
      excerpt: item.excerpt.rendered,
      id: item.id,
      title: item.title.rendered,
      date: item.date,
      image: getFeaturedImage(item._embedded['wp:featuredmedia']),
    }
  }),
).transform((val) => {
  if (val.length) {
    return val[0]
  }
  return undefined
})
