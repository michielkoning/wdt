import { z } from 'zod'

const size = z.object({
  source_url: z.string(),
  width: z.number(),
  height: z.number(),
})

const getSrcset = (images: Pick<Image, 'src' | 'width'>[]) =>
  images.map(image => `${image.src} ${image.width}w`).join(',')

export const acfImageSchema: z.ZodType<Image> = z.object({
  id: z.number(),
  width: z.number(),
  height: z.number(),
  alt: z.string(),
  url: z.url(),
  sizes: z.object({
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
  }).transform((val) => {
    return getSrcset([
      { src: val['medium'], width: val['medium-width'] },
      { src: val['medium_large'], width: val['medium_large-width'] },
      { src: val['large'], width: val['large-width'] },
      { src: val['1536x1536'], width: val['1536x1536-width'] },
      { src: val['2048x2048'], width: val['2048x2048-width'] },
    ])
  }),
}).transform((val) => {
  return {
    id: val.id,
    alt: val.alt,
    width: val.width,
    height: val.height,
    src: val.url,
    srcset: val.sizes,
  }
})

export const ImageSchema: z.ZodType<Image> = z.object({
  id: z.number(),
  alt_text: z.string().default(''),
  media_details: z.object({
    width: z.number(),
    height: z.number(),
    sizes: z.object({
      medium: size.optional(),
      medium_large: size.optional(),
      large: size.optional(),
      full: size.optional(),
    }).transform((val) => {
      const images = [val.medium, val.medium_large, val.large, val.full]
        .filter(image => image !== undefined)
        .map(image => ({ src: image.source_url, width: image.width }))
      return getSrcset(images)
    }),
  }),
  source_url: z.string(),
}).transform((val) => {
  return {
    id: val.id,
    alt: val.alt_text,
    width: val.media_details.width,
    height: val.media_details.height,
    src: val.source_url,
    srcset: val.media_details.sizes,
  }
})
