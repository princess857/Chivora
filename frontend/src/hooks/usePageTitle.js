import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | CHIVORA` : 'CHIVORA | Luxury Hospitality'
  }, [title])
}
