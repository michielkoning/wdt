import { z } from 'zod'
import { ImageSchema } from '~~/server/schemas/ImageSchema'
import { WordPressDateSchema } from '~~/server/schemas/WordPressDateSchema'

export const renderedText: z.ZodType<string> = z.object({
  rendered: z.string(),
}).transform(value => value.rendered)

export const parsedTitle: z.ZodType<string> = renderedText.transform(value => parseTitle(value))

export const summaryFields = {
  id: z.number(),
  title: renderedText,
  excerpt: renderedText,
}

export const featuredMediaFields = {
  'wp:featuredmedia': z.array(ImageSchema).default([]),
}

const featuredImage: z.ZodType<Image | undefined> = z.object(featuredMediaFields)
  .prefault({})
  .transform(media => getFeaturedImage(media['wp:featuredmedia']))

export const detailFields = {
  ...summaryFields,
  date_gmt: WordPressDateSchema,
  modified_gmt: WordPressDateSchema,
  content: renderedText,
  _embedded: featuredImage,
}

export const listItemFields = {
  ...summaryFields,
  slug: z.string(),
  _embedded: featuredImage,
}

export const paginationFields = {
  totalPages: z.coerce.number(),
}

export function publicationDates(item: { date_gmt: string, modified_gmt: string }): PublicationDates {
  return { publishedAt: item.date_gmt, modifiedAt: item.modified_gmt }
}
