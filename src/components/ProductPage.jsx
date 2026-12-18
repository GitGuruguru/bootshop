import { Link, useParams } from 'react-router-dom'
import { money, productById } from '../data/products'
import { useTitle } from '../hooks/useTitle'
import { NotFound } from './NotFound'

export function ProductPage({ addToCart }) {
  const { id } = useParams()
  const product = productById[id]
  useTitle(product ? product.name : 'Nie znaleziono')
  if (!product) return <NotFound />

  return (
    <section className="product-page">
      <Link className="back-link" to="/shop">← WRÓĆ DO SKLEPU</Link>
      <div className="product-layout">
        <div className="product-image"><span className="tag">{product.tag}</span><img src={product.image} alt={`${product.maker} ${product.name}`} /></div>
        <div className="product-details">
          <small>{product.maker}</small><h1>{product.name}</h1>
          <strong className="product-price">{money(product.price)}</strong>
          <p className="product-description">{product.description}</p>
          <h2>Parametry</h2>
          <ul>{product.specs.map(spec => <li key={spec}>{spec}</li>)}</ul>
          <button type="button" className="product-add" onClick={() => addToCart(product.id)}>Dodaj do koszyka — {money(product.price)}</button>
        </div>
      </div>
    </section>
  )
}
