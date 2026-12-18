import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './components/Home'
import { Shop } from './components/Shop'
import { ProductPage } from './components/ProductPage'
import { Cart } from './components/Cart'
import { Contact } from './components/Contact'
import { NotFound } from './components/NotFound'
import { CART_KEY, readCart } from './utils/cart'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const [cart, setCart] = useState(readCart)

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)) } catch { /* Storage can be unavailable in privacy mode. */ }
  }, [cart])

  const addToCart = id => setCart(current => ({ ...current, [id]: Math.min((current[id] || 0) + 1, 99) }))
  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <ScrollTop />
      <Layout cartCount={cartCount}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop addToCart={addToCart} />} />
          <Route path="/shop/:id" element={<ProductPage addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
