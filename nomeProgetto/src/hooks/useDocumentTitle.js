import { useEffect } from 'react'

// Aggiorna il titolo della scheda del browser.
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ERFC Gallery` : 'ERFC Gallery'
  }, [title])
}
