import { z } from 'zod'
import { acfImageSchema } from '~~/server/schemas/ImageSchema'

const author: z.ZodType<Taxonomy> = z.object({
  term_id: z.number(),
  name: z.string(),
}).transform(item => ({ value: item.term_id, title: item.name }))

const act: z.ZodType<Act> = z.object({
  title: z.string(),
  content: z.string(),
  authors: z.preprocess(value => value === false ? [] : value, z.array(author)),
})

const performanceDate: z.ZodType<string> = z.object({
  date: z.string(),
}).transform(item => item.date)

export const showFields = {
  acts: z.literal(false).or(z.array(act)).transform(value => value || []),
  dates: z.literal(false).or(z.array(performanceDate)).transform(value => value || []),
  banner: z.literal(false).or(acfImageSchema).transform(value => value || undefined),
}
