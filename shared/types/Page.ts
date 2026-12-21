export type PageListItem = {
  id: number
  title: string
  excerpt: string
  content: string
}

export type Page = PageListItem & PublicationDates & {
  image?: Image
}
