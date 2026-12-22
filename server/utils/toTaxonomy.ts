export const toTaxonomy = (term: { id: number, name: string }): Taxonomy => ({
  value: term.id,
  title: term.name,
})
