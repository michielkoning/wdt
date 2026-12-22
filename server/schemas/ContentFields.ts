import { z } from 'zod'
import { ImageSchema } from '~~/server/schemas/ImageSchema'
import { WordPressDateSchema } from '~~/server/schemas/WordPressDateSchema'

export const renderedText: z.ZodType<string> = z.object({
  rendered: z.string(),
}).transform(value => value.rendered)

const parseTitle = (title: string) => {
  return title.replaceAll('&#038;', '&').replaceAll('&#8211;', '–')
}

export const parsedTitle: z.ZodType<string> = renderedText.transform(parseTitle)

export const summaryFields = {
  id: z.number(),
  title: renderedText,
  excerpt: renderedText.transform(text => text.replace(/<[^>]*>/g, '').trim()),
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
