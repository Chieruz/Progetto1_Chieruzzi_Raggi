import { apiGet } from './apiClient.js'
import { PERIODS } from './periods.js'
import { IIIF_FALLBACK_URL } from './images.js'

export const PAGE_SIZE = 6
// L'API non permette di superare 10.000 risultati con nessuna combinazione di limit e page.
export const MAX_PAGES = Math.floor(10000 / PAGE_SIZE)

const LIST_FIELDS = ['id', 'title', 'image_id', 'artist_title', 'date_display', 'thumbnail']

const DETAIL_FIELDS = [
  'id',
  'title',
  'image_id',
  'artist_title',
  'date_display',
  'medium_display',
  'place_of_origin',
  'department_title',
  'description',
  'credit_line',
  'is_public_domain',
  'thumbnail',
]

// Opere in evidenza nella home (id del catalogo dell'Art Institute of Chicago).
export const FEATURED_IDS = [27992, 6565, 28560, 111628]

// Converte un record dell'API in un oggetto con testi alternativi già pronti.
function mapArtwork(raw, iiifUrl) {
  const title = raw.title || 'Senza titolo'

  return {
    id: raw.id,
    title,
    artist: raw.artist_title || 'Autore sconosciuto',
    date: raw.date_display || 'Data non disponibile',
    medium: raw.medium_display || 'Non disponibile',
    origin: raw.place_of_origin || 'Non disponibile',
    department: raw.department_title || 'Non disponibile',
    description: raw.description || null,
    credit: raw.credit_line || null,
    isPublicDomain: raw.is_public_domain === true,
    image: raw.image_id ? { id: raw.image_id, iiifUrl: iiifUrl || IIIF_FALLBACK_URL } : null,
    imageAlt: (raw.thumbnail && raw.thumbnail.alt_text) || `${title}, ${raw.artist_title || 'autore sconosciuto'}`,
  }
}

// Ricerca: testo libero (q) + filtri Elasticsearch passati nel parametro "params".
export async function searchArtworks({ q = '', department = '', period = '', publicDomain = false, page = 1 }) {
  const filters = []
  const range = PERIODS.find((item) => item.id === period)

  if (publicDomain) {
    filters.push({ term: { is_public_domain: true } })
  }
  if (department) {
    filters.push({ term: { 'department_title.keyword': department } })
  }
  if (range && range.from !== null) {
    filters.push({ range: { date_start: { gte: range.from } } })
  }
  if (range && range.to !== null) {
    filters.push({ range: { date_end: { lte: range.to } } })
  }

  const body = { fields: LIST_FIELDS, limit: PAGE_SIZE, page }
  if (q) {
    body.q = q
  }
  if (filters.length > 0) {
    body.query = { bool: { filter: filters } }
  }

  const json = await apiGet('/artworks/search', { params: body })
  const iiifUrl = json.config && json.config.iiif_url

  return {
    items: json.data.map((raw) => mapArtwork(raw, iiifUrl)),
    total: json.pagination.total,
    totalPages: Math.min(json.pagination.total_pages, MAX_PAGES),
    page: json.pagination.current_page,
  }
}

// Dettaglio di una singola opera.
export async function getArtwork(id) {
  const json = await apiGet(`/artworks/${encodeURIComponent(id)}`, { fields: DETAIL_FIELDS.join(',') })
  return mapArtwork(json.data, json.config && json.config.iiif_url)
}

// Opere in evidenza: una sola richiesta con il parametro ids.
export async function getFeaturedArtworks() {
  const json = await apiGet('/artworks', { ids: FEATURED_IDS.join(','), fields: LIST_FIELDS.join(',') })
  const iiifUrl = json.config && json.config.iiif_url
  const mapped = json.data.map((raw) => mapArtwork(raw, iiifUrl))

  return FEATURED_IDS.map((id) => mapped.find((item) => item.id === id)).filter(Boolean)
}

// Elenco dei dipartimenti per il filtro (i titoli coincidono con department_title delle opere).
export async function getDepartments() {
  const json = await apiGet('/category-terms/search', {
    params: { query: { term: { subtype: 'department' } }, fields: ['title'], limit: 100 },
  })

  return json.data.map((item) => item.title).sort((a, b) => a.localeCompare(b))
}
