import { ShowSchema } from '../schemas/ShowSchema'

export default defineDetailHandler({
  type: 'shows',
  fields: ['title', 'content', 'acf', 'excerpt'],
  schema: ShowSchema,
})
