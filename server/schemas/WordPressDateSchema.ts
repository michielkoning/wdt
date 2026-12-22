import { z } from 'zod'

export const WordPressDateSchema: z.ZodType<string> = z.string()
  .transform(value => `${value}Z`)
  .pipe(z.iso.datetime())
