import { useEffect } from 'react'

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — 3DOVERPRINT` : '3DOVERPRINT'
  }, [title])
}
