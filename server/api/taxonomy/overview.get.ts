import { z } from 'zod'
import { TaxonomySchema } from '~~/server/schemas/TaxonomySchema'

const querySchema = z.object({
  type: z.literal(['authors', 'directors']),
})

export default defineCachedEventHandler(async (event): Promise<Taxonomy[]> => {
  const { type } = await getValidatedQuery(event, querySchema.parse)

  const url = getUrl({
    type,
    fields: ['name'],
    pageSize: 99,
  })

  const response = await $fetch(url)

  return parseData(response, TaxonomySchema)
}, {
  maxAge: 60 * 60,
  staleMaxAge: 60 * 60 * 24,
})
