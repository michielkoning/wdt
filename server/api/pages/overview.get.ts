import { z } from 'zod'
import { PagesSchema } from '~~/server/schemas/PagesSchema'

const querySchema = z.object({
  parentId: z.coerce.number().int().nonnegative(),
})

export default defineCachedEventHandler(async (event): Promise<PageListItem[]> => {
  const query = await getValidatedQuery(event, querySchema.parse)

  const url = getUrl({
    parent: query.parentId,
    type: 'pages',
    fields: ['title', 'content', 'excerpt'],
    order: 'asc',
    orderby: 'menu_order',
  })

  const response = await $fetch(url)

  return parseData(response, PagesSchema)
}, {
  maxAge: 60 * 60,
  staleMaxAge: 60 * 60 * 24,
})
