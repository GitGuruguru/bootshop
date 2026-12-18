import { productById } from '../data/products'

export const CART_KEY = '3doverprint_cart'

export function readCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '{}')
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const clean = {}
    for (const [id, qty] of Object.entries(parsed)) {
      if (productById[id] && Number.isInteger(qty) && qty > 0) clean[id] = Math.min(qty, 99)
    }
    return clean
  } catch {
    return {}
  }
}
