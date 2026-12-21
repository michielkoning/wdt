export type ContentSummary = {
  id: number
  title: string
  excerpt: string
}

export type ContentPreview = ContentSummary & {
  image?: Image
}

export type ContentDetail = ContentPreview & PublicationDates & {
  content: string
}

export type ContentListItem = ContentPreview & {
  slug: string
}
