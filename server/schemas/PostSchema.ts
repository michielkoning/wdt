import { z } from 'zod'
import { detailFields, publicationDates } from '~~/server/schemas/ContentFields'

export const PostSchema: z.ZodType<Post | undefined> = z.array(
  z.object({ ...detailFields, date: z.string() }).transform(item => ({
    id: item.id,
    date: item.date,
    ...publicationDates(item),
    title: item.title,
    excerpt: item.excerpt,
    content: item.content,
    image: item._embedded,
  })),
).transform(items => items[0])
