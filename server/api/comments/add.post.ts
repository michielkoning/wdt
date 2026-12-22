import { z } from 'zod'
import { CommentSchema } from '~~/server/schemas/CommentSchema'

const bodySchema = z.object({
  name: z.string().regex(/\S/),
  email: z.email(),
  id: z.coerce.number().int().positive(),
  comment: z.string().regex(/\S/),
})

export default defineEventHandler(async (event): Promise<void> => {
  const body = await readValidatedBody(event, bodySchema.parse)
  const ip = getRequestIP(event)

  const config = useRuntimeConfig()

  const credentials = `${config.user}:${config.password}`

  const key = Buffer.from(credentials, 'utf8').toString('base64')

  const response = await $fetch('wp-json/wp/v2/comments', {
    baseURL: config.apiUrl,
    method: 'POST',
    body: {
      author_name: body.name,
      content: body.comment,
      post: body.id,
      author_email: body.email,
      author_ip: ip,
    },
    headers: {
      Authorization: `Basic ${key}`,
    },
  }).catch(() => {
    throw createError({ statusCode: 502 })
  })

  parseData(response, CommentSchema)
  setResponseStatus(event, 204)
})
