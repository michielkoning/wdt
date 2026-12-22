type PostDate = {
  date: string
}

export type Post = ContentDetail & PostDate

export type PostListItem = ContentListItem & PostDate

export type PostList = PaginatedList<PostListItem>
