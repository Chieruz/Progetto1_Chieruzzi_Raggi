import { Link, useLocation, useParams } from 'react-router-dom'
import ArtworkImage from '../components/ArtworkImage.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import useAsync from '../hooks/useAsync.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { ApiError } from '../services/apiClient.js'
import { getArtwork } from '../services/artworksApi.js'
import { getImageUrl } from '../services/images.js'
import { htmlToText } from '../utils/text.js'
import '../styles/artworks.css'
import '../styles/detail.css'

export default function Dettaglio() {
  const { id } = useParams()
  const location = useLocation()
  // Un id non numerico non può esistere: si evita la richiesta e si mostra "Opera non trovata".
  const artwork = useAsync(
    () => (/^\d+$/.test(id) ? getArtwork(id) : Promise.reject(new ApiError('Opera non trovata.', 404))),
    id,
  )
  useDocumentTitle(artwork.data ? artwork.data.title : 'Opera')

  // Le card salvano nello state l'indirizzo da cui si arriva (ricerca, filtri e pagina compresi).
  const from = (location.state && location.state.from) || '/risultati'
  const backLabel = from === '/' ? '← Torna alla home' : '← Torna ai risultati'

  const backLink = (
    <Link to={from} className="btn-back">
      {backLabel}
    </Link>
  )

  const data = artwork.data
  const hdSize = data && data.isPublicDomain ? 1686 : 843
  const description = data && data.description ? htmlToText(data.description) : ''

  return (
    <div className="container detail-page">
      {backLink}

      {artwork.status === 'loading' ? (
        <div role="status" aria-live="polite">
          <p className="loading-text">Caricamento dell'opera in corso…</p>
          <div className="detail detail--skeleton" aria-hidden="true">
            <div className="detail__figure">
              <div className="artwork-image artwork-image--skeleton" />
            </div>
            <div>
              <div className="skeleton-line" />
              <div className="skeleton-line skeleton-line--short" />
              <div className="skeleton-line" />
              <div className="skeleton-line" />
            </div>
          </div>
        </div>
      ) : null}

      {artwork.status === 'error' ? (
        <StatusMessage
          type="error"
          title={artwork.error.status === 404 ? 'Opera non trovata' : 'Non è stato possibile caricare l\'opera'}
          action={
            artwork.error.status === 404 ? (
              <Link to={from} className="btn btn-link-hd">
                {backLabel.replace('← ', '')}
              </Link>
            ) : (
              <button type="button" className="btn" onClick={artwork.retry}>
                Riprova
              </button>
            )
          }
        >
          {artwork.error.status === 404 ? 'L\'opera richiesta non esiste o non è più disponibile.' : artwork.error.message}
        </StatusMessage>
      ) : null}

      {artwork.status === 'success' ? (
        <article className="detail">
          <figure className="detail__figure">
            <ArtworkImage
              image={data.image}
              alt={data.imageAlt}
              widths={[600, 843]}
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </figure>

          <div className="detail__info">
            <h1 className="detail__title">{data.title}</h1>

            <dl className="detail__list">
              <div className="detail__row">
                <dt>Autore</dt>
                <dd>{data.artist}</dd>
              </div>
              <div className="detail__row">
                <dt>Data / Periodo</dt>
                <dd>{data.date}</dd>
              </div>
              <div className="detail__row">
                <dt>Tecnica / Materiali</dt>
                <dd>{data.medium}</dd>
              </div>
              <div className="detail__row">
                <dt>Dipartimento</dt>
                <dd>{data.department}</dd>
              </div>
              <div className="detail__row">
                <dt>Provenienza</dt>
                <dd>{data.origin}</dd>
              </div>
              <div className="detail__row">
                <dt>Descrizione</dt>
                <dd className="detail__description">{description || 'Descrizione non disponibile.'}</dd>
              </div>
              <div className="detail__row">
                <dt>Crediti</dt>
                <dd>{data.credit || 'Non disponibili'}</dd>
              </div>
            </dl>

            {data.image ? (
              <a
                className="btn btn-link-hd"
                href={getImageUrl(data.image.iiifUrl, data.image.id, hdSize)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {data.isPublicDomain ? 'Immagine HD' : 'Immagine ingrandita'}
                <span className="visually-hidden"> (si apre in una nuova scheda)</span>
              </a>
            ) : null}
          </div>
        </article>
      ) : null}
    </div>
  )
}
