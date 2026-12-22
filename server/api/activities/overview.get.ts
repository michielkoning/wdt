import { z } from 'zod'
import { UpcomingActivitiesSchema } from '~~/server/schemas/UpcomingActivitiesSchema'

const querySchema = z.object({
  upcoming: z.enum(['true', 'false']).optional().transform(value => value === 'true'),
})

export default defineCachedEventHandler(async (event): Promise<Activity[]> => {
  const { upcoming } = await getValidatedQuery(event, querySchema.parse)
  if (!upcoming) {
    return []
  }

  const url = getUrl({
    type: 'posts',
    fields: ['title', 'acf', 'slug'],
    dateAfter: new Date(),
  })

  const response = await $fetch(url)

  return parseData(response, UpcomingActivitiesSchema)
}, {
  maxAge: 60 * 60,
  staleMaxAge: 60 * 60 * 24,
})
