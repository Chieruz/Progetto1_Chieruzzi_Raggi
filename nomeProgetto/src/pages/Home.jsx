import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import ArtworkCard from '../components/ArtworkCard.jsx'
import LoadingGrid from '../components/LoadingGrid.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import useAsync from '../hooks/useAsync.js'
import { getFeaturedArtworks } from '../services/artworksApi.js'

const SUGGERIMENTI = ['Impressionismo', 'Van Gogh', 'Scultura', 'Ritratti', 'Arte giapponese']

export default function Home() {
  const navigate = useNavigate()
  const featured = useAsync(getFeaturedArtworks, 'featured')

  return (
    <>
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

      <section className="container featured" aria-labelledby="titolo-evidenza">
        <h2 id="titolo-evidenza">Opere in evidenza</h2>
        {featured.status === 'loading' ? <LoadingGrid count={4} /> : null}
        {featured.status === 'error' ? (
          <StatusMessage
            type="error"
            title="Non è stato possibile caricare le opere in evidenza"
            action={
              <button type="button" className="btn" onClick={featured.retry}>
                Riprova
              </button>
            }
          >
            {featured.error.message}
          </StatusMessage>
        ) : null}
        {featured.status === 'success' && featured.data.length === 0 ? (
          <StatusMessage type="empty" title="Nessuna opera in evidenza disponibile" />
        ) : null}
        {featured.status === 'success' && featured.data.length > 0 ? (
          <div className="artwork-grid">
            {featured.data.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        ) : null}
      </section>
    </>
  )
}
