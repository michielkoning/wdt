type ShowBase = {
  dates: string[]
  banner?: Image
  directors: Taxonomy[]
  authors: Taxonomy[]
}

export type Show = ContentDetail & ShowBase & {
  gallery: Image[]
  comments: ShowComment[]
  ticketsUrl?: string
  acts: Act[]
}

export type ShowListItem = ContentListItem & ShowBase & Pick<PublicationDates, 'publishedAt'> & {
  link: string
  acts: string[]
}

export type ShowList = PaginatedList<ShowListItem>
