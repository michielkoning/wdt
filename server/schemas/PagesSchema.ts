import { z } from 'zod'

export const PagesSchema: z.ZodType<PageListItem[]> = z.array(
  z.object({
    id: z.number(),
    title: z.object({
      rendered: z.string(),
    }).transform(val => parseTitle(val.rendered)),
    excerpt: z.object({
      rendered: z.string(),
    }),
    content: z.object({
      rendered: z.string(),
    }),
  }).transform((item) => {
    return {
      id: item.id,
      title: item.title,
      excerpt: item.excerpt.rendered,
      content: item.content.rendered,
    }
  }),
)
