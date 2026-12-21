type PostBase = {
  id: number
  title: string
  excerpt: string
  image?: Image
  date: string
}

export type Post = PostBase & PublicationDates & {
  content: string
}

export type PostListItem = PostBase & {
  slug: string
}

export type PostList = {
  items: PostListItem[]
  totalPages: number
}
