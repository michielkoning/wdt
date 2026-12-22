import { z } from 'zod'
import { parsedTitle, renderedText, summaryFields } from '~~/server/schemas/ContentFields'

export const PagesSchema: z.ZodType<PageListItem[]> = z.array(
  z.object({
    ...summaryFields,
    title: parsedTitle,
    content: renderedText,
  }),
)
