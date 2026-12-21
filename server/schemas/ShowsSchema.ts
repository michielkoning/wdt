import { z } from 'zod'
import { listItemFields, paginationFields, parsedTitle } from '~~/server/schemas/ContentFields'
import { showFields } from '~~/server/schemas/ShowFields'
import { WordPressDateSchema } from '~~/server/schemas/WordPressDateSchema'

export const ShowsSchema: z.ZodType<ShowList> = z.object({
  ...paginationFields,
  items: z.array(
    z.object({
      ...listItemFields,
      date_gmt: WordPressDateSchema,
      title: parsedTitle,
      link: z.url(),
      acf: z.object(showFields),
    }).transform(({ _embedded, date_gmt, acf, ...item }) => ({
      ...item,
      publishedAt: date_gmt,
      image: _embedded,
      banner: acf.banner,
      dates: acf.dates,
      acts: acf.acts.map(act => act.title),
    })),
  ),
})
