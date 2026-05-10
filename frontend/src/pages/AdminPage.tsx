import { FormEvent, useEffect, useState } from 'react'
import { api } from '../api/client'
import type { Book } from '../types'

export function AdminPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [status, setStatus] = useState('')
  const [form, setForm] = useState({
    title: '',
    author: '',
    published_year: 2024,
    description: '',
  })

  async function loadBooks() {
    try {
      const data = await api.getBooks()
      setBooks(data)
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Не удалось загрузить книги.')
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      await api.addBook(form)
      setForm({ title: '', author: '', published_year: 2024, description: '' })
      setStatus('Книга добавлена.')
      loadBooks()
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Ошибка добавления книги.')
    }
  }

  async function handleDelete(id: number) {
    try {
      await api.deleteBook(id)
      setStatus('Книга удалена.')
      loadBooks()
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Ошибка удаления книги.')
    }
  }

  useEffect(() => {
    loadBooks()
  }, [])

  return (
    <section>
      <h2>Панель администратора</h2>
      {status && <p className="status">{status}</p>}

      <form className="card form" onSubmit={handleSubmit}>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Название книги"
          required
        />
        <input
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          placeholder="Автор"
          required
        />
        <input
          type="number"
          value={form.published_year}
          onChange={(e) => setForm({ ...form, published_year: Number(e.target.value) })}
          placeholder="Год публикации"
          required
        />
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Описание"
          rows={4}
        />
        <button className="button primary" type="submit">Добавить книгу</button>
      </form>

      <div className="grid">
        {books.map((book) => (
          <article key={book.id} className="card">
            <h3>{book.title}</h3>
            <p><strong>Автор:</strong> {book.author}</p>
            <p><strong>Год:</strong> {book.published_year}</p>
            <button className="button danger" onClick={() => handleDelete(book.id)}>
              Удалить
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}