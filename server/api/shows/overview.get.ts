import { z } from 'zod'
import { ShowsSchema } from '~~/server/schemas/ShowsSchema'

const taxonomyId = z.coerce.number().int().nonnegative()
const taxonomyFilter = taxonomyId
  .transform(id => id === 0 ? undefined : [id])
  .or(z.array(taxonomyId))
  .optional()

const querySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().default(12),
  search: z.string().optional(),
  directors: taxonomyFilter,
  authors: taxonomyFilter,
  upcoming: z.enum(['true', 'false']).optional().transform(value => value === 'true'),
})

export default defineCachedEventHandler(async (event): Promise<ShowList> => {
  const query = await getValidatedQuery(event, querySchema.parse)

  const url = getUrl({
    page: query.page,
    search: query.search,
    directors: query.directors,
    authors: query.authors,
    pageSize: query.pageSize,
    image: true,
    type: 'shows',
    upcoming: query.upcoming,
    orderby: 'premiere_date',
    order: query.upcoming ? 'asc' : 'desc',
    parent: 0,
    fields: ['title', 'slug', 'excerpt', 'date_gmt', 'acf', 'link'],
    orderby: 'premiere_date',
    order: query.upcoming ? 'asc' : 'desc',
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
