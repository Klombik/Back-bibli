import { FormEvent, useState } from 'react'
import { api } from '../api/client'

export function RegisterPage() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  })
  const [status, setStatus] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const user = await api.register(form)
      setStatus(`Пользователь ${user.username} зарегистрирован.`)
      setForm({ username: '', email: '', password: '' })
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Не удалось выполнить регистрацию.')
    }
  }

  return (
    <section className="card auth-card">
      <h2>Регистрация</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          placeholder="Логин"
          required
        />
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Электронная почта"
          required
        />
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Пароль"
          required
        />
        <button className="button primary" type="submit">Зарегистрироваться</button>
      </form>
      {status && <p className="status">{status}</p>}
    </section>
  )
}