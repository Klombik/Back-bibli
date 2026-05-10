import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { Order } from '../types'

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [status, setStatus] = useState('')

  useEffect(() => {
    api.getOrders()
      .then(setOrders)
      .catch((error) => {
        setStatus(error instanceof Error ? error.message : 'Не удалось загрузить заказы.')
      })
  }, [])

  return (
    <section>
      <h2>Мои заказы</h2>
      {status && <p className="status">{status}</p>}
      <div className="grid">
        {orders.map((order) => (
          <article key={order.id} className="card">
            <h3>{order.book_title}</h3>
            <p><strong>Статус:</strong> {order.status}</p>
            <p><strong>Дата заказа:</strong> {new Date(order.ordered_at).toLocaleString()}</p>
          </article>
        ))}
      </div>
    </section>
  )
}