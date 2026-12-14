import { useParams } from 'react-router-dom'

export default function Dettaglio() {
  const { id } = useParams()

  return (
    <main>
      <h1>Dettaglio opera</h1>
      <p>Scheda dell'opera con id {id} (da realizzare).</p>
    </main>
  )
}
