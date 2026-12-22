import { z } from 'zod'

export const termFields = {
  id: z.number(),
  name: z.string(),
}

export const TaxonomySchema: z.ZodType<Taxonomy[]> = z.array(
  z.object(termFields).transform(toTaxonomy),
)
