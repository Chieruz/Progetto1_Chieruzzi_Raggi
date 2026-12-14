import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'

const SUGGERIMENTI = ['Impressionismo', 'Van Gogh', 'Scultura', 'Ritratti', 'Arte giapponese']

export default function Home() {
  const navigate = useNavigate()

  return (
    <section className="hero">
      <div className="container">
        <h1>Scopri l'arte dell'Art Institute of Chicago</h1>
        <p>Cerca per titolo o artista e consulta ogni opera nel dettaglio.</p>
        <SearchBar />
        <ul className="chips" aria-label="Ricerche suggerite">
          {SUGGERIMENTI.map((voce) => (
            <li key={voce}>
              <button
                type="button"
                className="chip"
                onClick={() => navigate(`/risultati?q=${encodeURIComponent(voce)}`)}
              >
                {voce}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
