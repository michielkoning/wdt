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
  }).transform(({ acf, ...item }) => ({
    ...item,
    date: acf.date,
    type: 'post',
  } satisfies Activity)),
)
