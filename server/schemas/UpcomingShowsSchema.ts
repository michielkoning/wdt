import { ShowsSchema } from './ShowsSchema'

export const UpcomingShowsSchema = ShowsSchema.transform((items) => {
  return items.items
})
