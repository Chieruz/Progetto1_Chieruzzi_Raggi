import { useState } from 'react'
import { getImageUrl } from '../services/images.js'

export default function ArtworkImage({ image, alt }) {
  const [failedId, setFailedId] = useState(null)
  const hasImage = image !== null && failedId !== image.id

  return hasImage ? (
    <img
      className="artwork-image"
      src={getImageUrl(image)}
      alt={alt}
      loading="lazy"
      onError={() => setFailedId(image.id)}
    />
  ) : (
    <div
      className="artwork-image artwork-image--placeholder"
      role="img"
      aria-label="Immagine non disponibile"
    >
      <span aria-hidden="true">Immagine non disponibile</span>
    </div>
  )
}