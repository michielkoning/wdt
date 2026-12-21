import { z } from 'zod'

export const CommentSchema: z.ZodType<Pick<ShowComment, 'id'>> = z.object({
  id: z.int().positive(),
})
