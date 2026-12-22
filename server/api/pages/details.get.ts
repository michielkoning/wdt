import { z } from 'zod'
import { PageSchema } from '~~/server/schemas/PageSchema'
import { SlugSchema } from '~~/shared/schemas/SlugSchema'

const querySchema = z.object({
  slug: SlugSchema,
})

export default defineCachedEventHandler(async (event): Promise<Page> => {
  const { slug } = await getValidatedQuery(event, querySchema.parse)

  const url = getUrl({
    slug,
    image: true,
    type: 'pages',
    fields: ['date_gmt', 'modified_gmt', 'title', 'content', 'acf', 'excerpt'],
  })

  const response = await $fetch(url)

  const data = parseData(response, PageSchema)
  if (!data) {
    throw createError({
      statusCode: 404,
      message: 'Not found',
    })
  }

  return data
}, {
  maxAge: 60 * 60,
  staleMaxAge: 60 * 60 * 24,
})
