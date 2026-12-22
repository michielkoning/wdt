import { z } from 'zod'
import { PostSchema } from '~~/server/schemas/PostSchema'
import { SlugSchema } from '~~/shared/schemas/SlugSchema'

const querySchema = z.object({
  slug: SlugSchema,
})

export default defineCachedEventHandler(async (event): Promise<Post> => {
  const { slug } = await getValidatedQuery(event, querySchema.parse)

  const url = getUrl({
    slug,
    image: true,
    type: 'posts',
    fields: ['date_gmt', 'modified_gmt', 'title', 'content', 'excerpt', 'date'],
  })

  const response = await $fetch(url)

  const data = parseData(response, PostSchema)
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
