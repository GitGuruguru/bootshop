import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { money, productById } from '../data/products'
import { useTitle } from '../hooks/useTitle'

export function Cart({ cart, setCart }) {
  useTitle('Koszyk')
  const navigate = useNavigate()
  const [confirmStep, setConfirmStep] = useState(null)
  const [showSecret, setShowSecret] = useState(false)
  const entries = Object.entries(cart).filter(([id]) => productById[id])
  const count = entries.reduce((sum, [, qty]) => sum + qty, 0)
  const total = entries.reduce((sum, [id, qty]) => sum + productById[id].price * qty, 0)

  const confirmYes = () => {
    if (confirmStep === 1) setConfirmStep(2)
    if (confirmStep === 2) {
      setConfirmStep(null)
      setShowSecret(true)
    }
  }

  const changeQty = (id, delta) => setCart(current => {
    const next = { ...current }
    const qty = (next[id] || 0) + delta
    if (qty <= 0) delete next[id]
    else next[id] = Math.min(qty, 99)
    return next
  })
  const remove = id => setCart(current => {
    const next = { ...current }
    delete next[id]
    return next
  })

  return (
    <section className="cart-page page">
      <div className="page-title"><h1>KOSZYK</h1><span>{count} szt.</span></div>
      {entries.length === 0 ? (
        <div className="empty-cart"><p>Brak sprzętu w koszyku.</p><Link className="button" to="/shop">Przejdź do sklepu ↗</Link></div>
      ) : (
        <>
          {entries.map(([id, qty]) => {
            const product = productById[id]
            return (
              <div className="cart-row" key={id}>
                <img src={product.image} alt="" />
                <div><small>{product.maker}</small><h2>{product.name}</h2></div>
                <div className="qty">
                  <button type="button" aria-label={`Mniej: ${product.name}`} onClick={() => changeQty(id, -1)}>−</button>
                  <b>{qty}</b>
                  <button type="button" aria-label={`Więcej: ${product.name}`} onClick={() => changeQty(id, 1)}>+</button>
                </div>
                <strong>{money(product.price * qty)}</strong>
                <button className="remove" type="button" onClick={() => remove(id)}>Usuń</button>
              </div>
            )
          })}
          <div className="cart-total"><span>RAZEM</span><strong>{money(total)}</strong></div>
          <button className="buy-button" type="button" onClick={() => setConfirmStep(1)}>Kup teraz ↗</button>
        </>
      )}

      {confirmStep && (
        <div className="confirm-overlay" role="presentation">
          <div className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
            <span>POTWIERDZENIE {confirmStep}/2</span>
            <h2 id="confirm-title">ARE YOU SURE?</h2>
            <p className="confirm-modal__test-note">
              To strona testowa. Jeśli naciśniesz „Tak” dwa razy, kupisz nic — nie zostanie złożone ani opłacone prawdziwe zamówienie.
            </p>
            <div className="confirm-modal__actions">
              <button type="button" onClick={confirmYes}>Tak</button>
              <button type="button" onClick={() => setConfirmStep(null)}>Nie</button>
            </div>
          </div>
        </div>
      )}

      {showSecret && (
        <div className="secret-overlay" role="dialog" aria-modal="true" aria-label="Sekretne gratulacje">
          <div className="secret-content">
            <img src={`${import.meta.env.BASE_URL}assets/secret.webp`} alt="Sekretny kot" />
            <h2>congrats on buying nothing</h2>
            <div className="secret-content__actions">
              <button type="button" onClick={() => setShowSecret(false)}>Zamknij</button>
              <button type="button" onClick={() => navigate('/')}>Wróć na stronę główną</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
