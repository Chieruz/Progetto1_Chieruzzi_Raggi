// Costruzione degli URL delle immagini con l'API IIIF dell'Art Institute of Chicago.
// Larghezze consigliate dalla documentazione: 200, 400, 600, 843 (1686 solo per il pubblico dominio).

export const IIIF_FALLBACK_URL = 'https://openaccess-api.clevelandart.org'

export function getImageUrl(iiifUrl, imageId, width) {
  const base = iiifUrl || IIIF_FALLBACK_URL
  return imageId ? `${base}/${imageId}/full/${width},/0/default.jpg` : null
}
