import { Link } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'

export function NotFound() {
  useTitle('404')
  return (
    <section className="page">
      <div className="empty-cart"><p>404 — nie znaleziono strony.</p><Link className="button" to="/shop">Wróć do sklepu ↗</Link></div>
    </section>
  )
}
