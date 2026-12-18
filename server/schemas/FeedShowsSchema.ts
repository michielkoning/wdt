import { z } from 'zod'

export const FeedShowsSchema = z.array(z.object({
  id: z.number(),
  title: z.object({ rendered: z.string() }),
  slug: z.string().min(1),
  excerpt: z.object({ rendered: z.string() }),
  date_gmt: z.string().transform(value => `${value}Z`).pipe(z.iso.datetime()).transform(value => new Date(value)),
  acf: z.object({
    dates: z.literal(false).or(z.array(z.object({ date: z.string() }))),
  }),
  _embedded: z.object({
    'wp:featuredmedia': z.array(z.object({ source_url: z.url() })).optional(),
  }).optional(),
}))
