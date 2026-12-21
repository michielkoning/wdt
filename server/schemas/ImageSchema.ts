import { z } from 'zod'

const dimensions = {
  width: z.number(),
  height: z.number(),
}

const srcsetEntry = (src: string, width: number) => `${src} ${width}w`

const acfSrcset: z.ZodType<string> = z.object({
  'medium': z.string(),
  'medium-width': z.number(),
  'medium_large': z.string(),
  'medium_large-width': z.number(),
  'large': z.string(),
  'large-width': z.number(),
  '1536x1536': z.string(),
  '1536x1536-width': z.number(),
  '2048x2048': z.string(),
  '2048x2048-width': z.number(),
}).transform(sizes => [
  srcsetEntry(sizes.medium, sizes['medium-width']),
  srcsetEntry(sizes.medium_large, sizes['medium_large-width']),
  srcsetEntry(sizes.large, sizes['large-width']),
  srcsetEntry(sizes['1536x1536'], sizes['1536x1536-width']),
  srcsetEntry(sizes['2048x2048'], sizes['2048x2048-width']),
].join(','))

export const acfImageSchema: z.ZodType<Image> = z.object({
  id: z.number(),
  ...dimensions,
  alt: z.string(),
  url: z.url(),
  sizes: acfSrcset,
}).transform(({ url, sizes, ...image }) => ({
  ...image,
  src: url,
  srcset: sizes,
}))

const wordPressSize: z.ZodType<string> = z.object({
  source_url: z.string(),
  ...dimensions,
}).transform(size => srcsetEntry(size.source_url, size.width))

const wordPressSrcset: z.ZodType<string> = z.object({
  medium: wordPressSize.optional(),
  medium_large: wordPressSize.optional(),
  large: wordPressSize.optional(),
  full: wordPressSize.optional(),
}).transform(sizes => [sizes.medium, sizes.medium_large, sizes.large, sizes.full]
  .filter(entry => entry !== undefined)
  .join(','))

export const ImageSchema: z.ZodType<Image> = z.object({
  id: z.number(),
  alt_text: z.string().default(''),
  media_details: z.object({
    ...dimensions,
    sizes: wordPressSrcset,
  }),
  source_url: z.string(),
}).transform(image => ({
  id: image.id,
  alt: image.alt_text,
  width: image.media_details.width,
  height: image.media_details.height,
  src: image.source_url,
  srcset: image.media_details.sizes,
}))
