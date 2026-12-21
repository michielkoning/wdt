type ShowBase = {
  id: number
  title: string
  excerpt: string
  dates: string[]
  image?: Image
  banner?: Image
}

export type Show = ShowBase & PublicationDates & {
  content: string
  directors: Taxonomy[]
  authors: Taxonomy[]
  gallery: Image[]
  comments: ShowComment[]
  ticketsUrl?: string
  acts: Act[]
}

export type ShowListItem = ShowBase & {
  link: string
  slug: string
  publishedAt: string
  acts: string[]
}

export type ShowList = {
  items: ShowListItem[]
  totalPages: number
}
