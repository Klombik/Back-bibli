import { Link } from 'react-router-dom'
import type { User } from '../types'

type Props = {
  user: User | null
  onLogout: () => void
}

export function Header({ user, onLogout }: Props) {
  return (
    <header className="header">
      <div className="container nav">
        <h1 className="logo">Система управления библиотекой</h1>
        <nav className="nav-links">
          <Link to="/">Главная</Link>
          <Link to="/books">Книги</Link>
          {user && <Link to="/orders">Мои заказы</Link>}
          {!user && <Link to="/login">Вход</Link>}
          {!user && <Link to="/register">Регистрация</Link>}
          {user?.is_staff && <Link to="/admin-page">Панель администратора</Link>}
          {user && (
            <button className="button secondary small" onClick={onLogout}>
              Выйти
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}