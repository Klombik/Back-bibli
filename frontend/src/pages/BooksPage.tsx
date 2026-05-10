import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { Book, User } from '../types'

type Props = {
  user: User | null
}

export function BooksPage({ user }: Props) {
  const [books, setBooks] = useState<Book[]>([])
  const [status, setStatus] = useState('')

  async function loadBooks() {
    try {
      const data = await api.getBooks()
      setBooks(data)
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Не удалось загрузить книги.')
    }
  }

  async function orderBook(bookId: number) {
    if (!user) {
      setStatus('Для заказа нужно войти.')
      return
    }

    try {
      await api.createOrder(bookId)
      setStatus('Книга успешно заказана.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Не удалось оформить заказ.')
    }
  }

  useEffect(() => {
    loadBooks()
  }, [])

  return (
    <section>
      <h2>Каталог книг</h2>
      {status && <p className="status">{status}</p>}
      <div className="grid">
        {books.map((book) => (
          <article key={book.id} className="card">
            <h3>{book.title}</h3>
            <p><strong>Автор:</strong> {book.author}</p>
            <p><strong>Год:</strong> {book.published_year}</p>
            <p>{book.description}</p>
            {user && !user.is_staff && (
              <button className="button primary" onClick={() => orderBook(book.id)}>
                Заказать
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}