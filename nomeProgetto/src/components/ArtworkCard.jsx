import { Link, useLocation } from 'react-router-dom'
import ArtworkImage from './ArtworkImage.jsx'
import '../styles/artworks.css'

export default function ArtworkCard({ artwork }) {
  const location = useLocation()

  return (
    <article className="artwork-card">
      <Link
        to={`/opera/${artwork.id}`}
        state={{ from: location.pathname + location.search }}
        className="artwork-card__link"
      >
        <ArtworkImage image={artwork.image} alt={artwork.imageAlt} />
        <div className="artwork-card__body">
          <h3 className="artwork-card__title">{artwork.title}</h3>
          <p className="artwork-card__meta">
            <span className="artwork-card__artist">{artwork.artist}</span> · {artwork.date}
          </p>
        </div>
      </Link>
    </article>
  )
}
