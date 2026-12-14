import { useState } from 'react'
import { getImageUrl } from '../services/images.js'

// Immagine di un'opera con segnaposto se manca image_id o se il caricamento fallisce.
export default function ArtworkImage({ image, alt, widths = [400, 600], sizes = '(max-width: 600px) 100vw, 400px' }) {
  const [failedId, setFailedId] = useState(null)
  const hasImage = image !== null && failedId !== image.id

  return hasImage ? (
    <img
      className="artwork-image"
      src={getImageUrl(image.iiifUrl, image.id, widths[0])}
      srcSet={widths.map((width) => `${getImageUrl(image.iiifUrl, image.id, width)} ${width}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      onError={() => setFailedId(image.id)}
    />
  ) : (
    <div className="artwork-image artwork-image--placeholder" role="img" aria-label="Immagine non disponibile">
      <span aria-hidden="true">Immagine non disponibile</span>
    </div>
  )
}
