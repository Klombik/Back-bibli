export type User = {
  id: number
  username: string
  is_staff: boolean
}

export type Book = {
  id: number
  title: string
  author: string
  published_year: number
  description: string
}

export type Order = {
  id: number
  user: number
  username: string
  book: number
  book_title: string
  ordered_at: string
  status: string
}