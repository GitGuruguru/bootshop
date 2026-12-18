import { Link } from 'react-router-dom'
import { money, products } from '../data/products'
import { useTitle } from '../hooks/useTitle'



export function Shop({ addToCart }) {
  useTitle('Sklep')
  return (
    <section className="shop page-shop">
      <div className="grid">
        {products.map((product, index) => (
          <article className="card" key={product.id}>
            <div className="card__top"><span>{String(index + 1).padStart(2, '0')}</span><span className="tag">{product.tag}</span></div>
            <div className="card__image"><img loading="lazy" src={product.image} alt={`${product.maker} ${product.name}`} /></div>
            <div className="card__info">
              <div><small>{product.maker}</small><h3><Link className="card__link" to={`/shop/${product.id}`}>{product.name}</Link></h3></div>
              <div className="price"><strong>{money(product.price)}</strong><button type="button" aria-label={`Dodaj ${product.name} do koszyka`} onClick={() => addToCart(product.id)}>+</button></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
