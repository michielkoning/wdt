import { z } from 'zod'
import { acfImageSchema } from '~~/server/schemas/ImageSchema'

const acts: z.ZodType<Act[]> = z.literal(false).or(z.array(z.object({
  title: z.string(),
  content: z.string(),
  authors: z.preprocess(value => value === false ? [] : value, z.array(z.object({
    term_id: z.number(),
    name: z.string(),
  }).transform(author => ({ value: author.term_id, title: author.name })))),
}))).transform(value => value || [])

export const showFields = {
  acts,
  dates: z.literal(false).or(z.array(z.object({
    date: z.string(),
  }))).transform(value => value === false ? [] : value.map(item => item.date)),
  banner: z.literal(false).or(acfImageSchema).transform(value => value || undefined),
}
