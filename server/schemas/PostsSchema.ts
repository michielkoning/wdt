import { z } from 'zod'
import { listItemFields, paginationFields } from '~~/server/schemas/ContentFields'

export const PostsSchema: z.ZodType<PostList> = z.object({
  ...paginationFields,
  items: z.array(
    z.object({
      ...listItemFields,
      date: z.string(),
    }).transform(({ _embedded, ...item }) => ({ ...item, image: _embedded })),
  ),
})
