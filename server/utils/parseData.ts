import z from 'zod'

export const parseData = <T>(data: unknown, schema: z.ZodType<T>) => {
  const parsed = schema.safeParse(data)

  if (!parsed.success) {
    throw createError({
      message: z.prettifyError(parsed.error),
    })
  }

  return parsed.data
}
