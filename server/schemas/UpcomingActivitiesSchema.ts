import { z } from 'zod'

export const UpcomingActivitiesSchema: z.ZodType<Activity[]> = z.array(
  z.object({
    id: z.number(),
    title: z.object({
      rendered: z.string(),
    }).transform(val => parseTitle(val.rendered)),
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
