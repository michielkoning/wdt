import { PostSchema } from '../schemas/PostSchema'

export default defineDetailHandler({
  type: 'posts',
  fields: ['title', 'content', 'date'],
  schema: PostSchema,
})
