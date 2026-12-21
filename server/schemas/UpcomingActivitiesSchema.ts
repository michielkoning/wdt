import { z } from 'zod'
import { parsedTitle } from '~~/server/schemas/ContentFields'

export const UpcomingActivitiesSchema: z.ZodType<Activity[]> = z.array(
  z.object({
    id: z.number(),
    title: parsedTitle,
    acf: z.object({
      date: z.string(),
    }),
    slug: z.string(),
  }).transform((item) => {
    return {
      slug: item.slug,
      id: item.id,
      title: item.title,
      date: item.acf.date,
      type: 'post',
    } satisfies Activity
  }),
)
