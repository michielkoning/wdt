import type { H3Event } from 'h3'
import { z } from 'zod'

const querySchema = z.object({
  slug: z.string().trim().min(1),
})

function sendEmptyResponse(event: H3Event, status: 400 | 404 | 502) {
  setResponseStatus(event, status)
  setResponseHeader(event, 'cache-control', 'no-store')
  return send(event, '')
}

export function defineDetailHandler<T>(options: {
  type: 'pages' | 'posts' | 'shows'
  fields: string[]
  schema: z.ZodType<T>
}) {
  return defineCachedEventHandler(async (event) => {
    const query = querySchema.safeParse(getQuery(event))
    if (!query.success) {
      return sendEmptyResponse(event, 400)
    }

    const url = getUrl({
      slug: query.data.slug,
      image: true,
      type: options.type,
      fields: [...options.fields],
    })

    let response: unknown
    try {
      response = await $fetch(url)
    }
    catch {
      return sendEmptyResponse(event, 502)
    }

    const result = options.schema.safeParse(response)
    if (!result.success) {
      return sendEmptyResponse(event, 502)
    }
    if (result.data === undefined) {
      return sendEmptyResponse(event, 404)
    }

    return result.data
  }, {
    maxAge: 60 * 60,
    staleMaxAge: 60 * 60 * 24,
  })
}
