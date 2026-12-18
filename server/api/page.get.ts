import { PageSchema } from '../schemas/PageSchema'

export default defineDetailHandler({
  type: 'pages',
  fields: ['title', 'content', 'acf'],
  schema: PageSchema,
})
