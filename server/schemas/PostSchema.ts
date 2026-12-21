import { z } from 'zod'
import { ImageSchema } from '~~/server/schemas/ImageSchema'
import { WordPressDateSchema } from '~~/server/schemas/WordPressDateSchema'

export const PostSchema: z.ZodType<Post | undefined> = z.array(
  z.object({
    id: z.number(),
    date_gmt: WordPressDateSchema,
    modified_gmt: WordPressDateSchema,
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
      publishedAt: item.date_gmt,
      modifiedAt: item.modified_gmt,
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
