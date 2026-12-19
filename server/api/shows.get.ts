import { z } from 'zod'
import { ShowsSchema } from '../schemas/ShowsSchema'

const querySchema = z.object({
  page: z.coerce.number().default(1),
  pageSize: z.coerce.number().default(12),
  search: z.string().optional(),
  directors: z.coerce.number()
    .transform(val => val > 0 ? [val] : undefined)
    .or(z.array(z.coerce.number()))
    .optional(),
  authors: z.coerce.number()
    .transform(val => val > 0 ? [val] : undefined)
    .or(z.array(z.coerce.number()))
    .optional(),
  upcoming: z.preprocess(val => val === 'true', z.boolean()),
})

export default defineCachedEventHandler(async (event): Promise<ShowList> => {
  const query = await getValidatedQuery(event, input => z.safeParse(querySchema, input))

  if (!query.success) {
    throw createError({
      message: z.prettifyError(query.error),
    })
  }

  const url = getUrl({
    page: query.data.page,
    search: query.data.search,
    directors: query.data.directors,
    authors: query.data.authors,
    pageSize: query.data.pageSize,
    image: true,
    type: 'shows',
    upcoming: query.data.upcoming,
    parent: 0,
    fields: ['title', 'slug', 'excerpt', 'date_gmt', 'acf', 'link'],
  })

  const response = await $fetch.raw(url)

  return parseData({
    items: response._data,
    totalPages: response.headers.get('X-WP-TotalPages'),
  }, ShowsSchema)
}, {
  maxAge: 60 * 60,
  staleMaxAge: 60 * 60 * 24,
})
