import { z } from 'zod'
import { detailFields, publicationDates } from '~~/server/schemas/ContentFields'

export const PageSchema: z.ZodType<Page | undefined> = z.array(
  z.object(detailFields).transform(item => ({
    id: item.id,
    ...publicationDates(item),
    title: item.title,
    excerpt: item.excerpt,
    content: item.content,
    image: item._embedded,
  })),
).transform(items => items[0])
