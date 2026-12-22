export const publicationDates = (item: { date_gmt: string, modified_gmt: string }): PublicationDates => ({
  publishedAt: item.date_gmt,
  modifiedAt: item.modified_gmt,
})
