import type { Book, Order, User } from '../types'

const API_URL = 'http://localhost:8000/api'

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.error || data?.detail || 'Ошибка запроса')
  }

  return data
}

export const api = {
  register: (payload: { username: string; email: string; password: string }) =>
    request<User>(`${API_URL}/register/`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { username: string; password: string }) =>
    request<User>(`${API_URL}/login/`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  logout: () =>
    request<{ message: string }>(`${API_URL}/logout/`, {
      method: 'POST',
    }),

  me: () =>
    request<User | { user: null }>(`${API_URL}/me/`),

  getBooks: () =>
    request<Book[]>(`${API_URL}/books/`),

  addBook: (payload: Omit<Book, 'id'>) =>
    request<Book>(`${API_URL}/books/`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteBook: (id: number) =>
    request<void>(`${API_URL}/books/${id}/`, {
      method: 'DELETE',
    }),

  getOrders: () =>
    request<Order[]>(`${API_URL}/orders/`),

  createOrder: (book: number) =>
    request<Order>(`${API_URL}/orders/`, {
      method: 'POST',
      body: JSON.stringify({ book, status: 'создан' }),
    }),
}