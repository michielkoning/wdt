import type { Image } from './Image'
import type { Taxonomy } from './Taxonomy'
import type { Comment } from './Comment'
import type { Act } from './Act'

type ShowBase = {
  id: number
  title: string
  excerpt: string
  dates: string[]
  image?: Image
  banner?: Image
}

export type Show = ShowBase & {
  content: string
  directors: Taxonomy[]
  authors: Taxonomy[]
  gallery: Image[]
  comments: Comment[]
  ticketsUrl?: string
  acts: Act[]
}

export type ShowListItem = ShowBase & {
  slug: string
  acts: string[]
}

export type ShowList = {
  items: ShowListItem[]
  totalPages: number
}
