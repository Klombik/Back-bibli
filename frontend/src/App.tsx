import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { api } from './api/client'
import { Header } from './components/Header'
import { ProtectedRoute } from './components/ProtectedRoute'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { BooksPage } from './pages/BooksPage'
import { OrdersPage } from './pages/OrdersPage'
import { AdminPage } from './pages/AdminPage'
import type { User } from './types'

export default function App() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    api.me()
      .then((data) => {
        if ('username' in data) {
          setUser(data)
        } else {
          setUser(null)
        }
      })
      .catch(() => setUser(null))
  }, [])

  async function handleLogout() {
    try {
      await api.logout()
    } finally {
      setUser(null)
    }
  }

  return (
    <>
      <Header user={user} onLogout={handleLogout} />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage onLogin={setUser} />} />
          <Route path="/books" element={<BooksPage user={user} />} />
          <Route
            path="/orders"
            element={
              <ProtectedRoute user={user}>
                <OrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin-page"
            element={
              <ProtectedRoute user={user} adminOnly>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </>
  )
}