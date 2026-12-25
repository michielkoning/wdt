import { z } from 'zod'
import { detailFields, parsedTitle, renderedText } from '~~/server/schemas/ContentFields'
import { acfImageSchema } from '~~/server/schemas/ImageSchema'
import { showEmbeddedFields, showFields } from '~~/server/schemas/ShowFields'

const reply: z.ZodType<ShowComment> = z.object({
  id: z.number(),
  author_name: z.string(),
  content: renderedText,
  date: z.string(),
}).transform(({ author_name, ...comment }) => ({ ...comment, author: author_name }))

const show: z.ZodType<Show> = z.object({
  ...detailFields,
  title: parsedTitle,
  _embedded: z.object({
    ...showEmbeddedFields,
    replies: z.array(z.array(reply)).transform(groups => groups.flat()).default([]),
  }).prefault({}),
  acf: z.object({
    ...showFields,
    gallery: z.literal(false).or(z.array(acfImageSchema)).transform(value => value || []),
    tickets_url: z.literal('').or(z.url()).transform(value => value || undefined),
  }),
}).transform(item => ({
  id: item.id,
  ...publicationDates(item),
  title: item.title,
  excerpt: item.excerpt,
  content: item.content,
  image: getFeaturedImage(item._embedded['wp:featuredmedia']),
  ...item._embedded['wp:term'],
  comments: item._embedded.replies,
  acts: item.acf.acts,
  gallery: item.acf.gallery,
  banner: item.acf.banner,
  ticketsUrl: item.acf.tickets_url,
  dates: item.acf.dates,
}))

export const ShowSchema: z.ZodType<Show | undefined> = z.array(show).transform(items => items[0])
