import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Pagina non trovata')

  return (
    <div className="container not-found">
      <h1>Pagina non trovata</h1>
      <p>L'indirizzo richiesto non esiste.</p>
      <Link to="/">Torna alla home</Link>
    </div>
  )
}
