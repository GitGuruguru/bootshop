import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export function Layout({ children, cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <div className="school-banner" role="status">PROJEKT SZKOLNY — STRONA DEMONSTRACYJNA, JESLI KTOŚ NATRAFIL NA NIA PRZYPADKOWO TO NIE SPRZEDAJE DRUKAREK 3D !!!!!</div>
      <header className="topbar">
        <Link className="brand" to="/">3DOVERPRINT</Link>
        <nav id="main-nav" className={menuOpen ? 'open' : ''} aria-label="Główna nawigacja">
          <NavLink to="/shop">Sklep</NavLink>
          <NavLink to="/contact">Kontakt</NavLink>
        </nav>
        <div className="topbar__right">
          <Link className="cart" to="/cart">
            <span className="cart__label">Koszyk</span>
            <b aria-live="polite" aria-label={`Produktów w koszyku: ${cartCount}`}>{cartCount}</b>
          </Link>
          <button type="button" className="menu-btn" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>
      <main>{children}</main>
    </>
  )
}
