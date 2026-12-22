import { z } from 'zod'
import { PostsSchema } from '~~/server/schemas/PostsSchema'

const querySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().default(6),
  excludeId: z.coerce.number().int().nonnegative().optional(),
})

export default defineCachedEventHandler(async (event): Promise<PostList> => {
  const query = await getValidatedQuery(event, querySchema.parse)

  const url = getUrl({
    page: query.page,
    pageSize: query.pageSize,
    exclude: query.excludeId,
    image: true,
    type: 'posts',
    fields: ['title', 'slug', 'excerpt', 'date'],
  })

  const response = await $fetch.raw(url)

  return parseData({
    items: response._data,
    totalPages: response.headers.get('X-WP-TotalPages'),
  }, PostsSchema)
}, {
  maxAge: 60 * 60,
  staleMaxAge: 60 * 60 * 24,
})
