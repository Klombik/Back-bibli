import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import type { User } from '../types'

type Props = {
  onLogin: (user: User) => void
}

export function LoginPage({ onLogin }: Props) {
  const [form, setForm] = useState({
    username: '',
    password: '',
  })
  const [status, setStatus] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const user = await api.login(form)
      onLogin(user)
      setStatus('Вход выполнен.')
      navigate('/books')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Ошибка входа.')
    }
  }

  return (
    <section className="card auth-card">
      <h2>Вход</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          placeholder="Логин"
          required
        />
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Пароль"
          required
        />
        <button className="button primary" type="submit">Войти</button>
      </form>
      {status && <p className="status">{status}</p>}
    </section>
  )
}