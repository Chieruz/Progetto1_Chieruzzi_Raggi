import { apiGet } from './apiClient.js'
import { PERIODS } from './periods.js'

export const PAGE_SIZE = 6
export const MAX_PAGES = Math.floor(100000 / PAGE_SIZE)

const DEPARTMENTS = [
  'African Art',
  'American Painting and Sculpture',
  'Art of the Americas',
  'Chinese Art',
  'Contemporary Art',
  'Decorative Art and Design',
  'Drawings',
  'Egyptian and Ancient Near Eastern Art',
  'European Painting and Sculpture',
  'Greek and Roman Art',
  'Indian and South East Asian Art',
  'Islamic Art',
  'Japanese Art',
  'Korean Art',
  'Medieval Art',
  'Modern European Painting and Sculpture',
  'Oceania',
  'Performing Arts, Music, & Film',
  'Photography',
  'Prints',
  'Textiles',
]

function mapArtwork(raw) {
  const title = raw.title || 'Senza titolo'

  const artist = Array.isArray(raw.creators)
    ? raw.creators
        .map((creator) => creator.description || creator.name)
        .filter(Boolean)
        .join(', ')
    : ''

  const webImage = raw.images?.web?.url
  const printImage = raw.images?.print?.url
  const support = Array.isArray(raw.support_materials)
    ? raw.support_materials.join(', ')
    : ''

  return {
    id: raw.id,
    title,
    artist: artist || 'Autore sconosciuto',
    date: raw.creation_date || raw.date_text || 'Data non disponibile',
    medium: raw.technique || support || 'Non disponibile',
    origin: Array.isArray(raw.culture)
      ? raw.culture.join(', ')
      : raw.culture || 'Non disponibile',
    department: raw.department || 'Non disponibile',
    description: raw.description || null,
    credit: raw.creditline || null,
    isPublicDomain: raw.share_license_status === 'CC0',
    image: webImage
      ? { id: raw.id, url: webImage, printUrl: printImage || webImage }
      : null,
    imageAlt: `${title}, ${artist || 'autore sconosciuto'}`,
  }
}

export async function searchArtworks({
  q = '',
  department = '',
  period = '',
  publicDomain = false,
  page = 1,
}) {
  const params = {
    has_image: 1,
    skip: (page - 1) * PAGE_SIZE,
    limit: PAGE_SIZE,
  }

  if (q.trim()) params.q = q.trim()
  if (department) params.department = department
  if (publicDomain) params.cc0 = 1

  const range = PERIODS.find((item) => item.id === period)
  if (range && range.from !== null) params.created_after = range.from - 1
  if (range && range.to !== null) params.created_before = range.to + 1

  const json = await apiGet('/artworks/', params)
  const total = json.info?.total || 0

  return {
    items: (json.data || []).map(mapArtwork),
    total,
    totalPages: Math.min(Math.ceil(total / PAGE_SIZE), MAX_PAGES),
    page,
  }
}

export async function getArtwork(id) {
  const json = await apiGet(`/artworks/${encodeURIComponent(id)}`)

  if (!json.data) {
    throw new Error('Il servizio non ha restituito i dati dell’opera.')
  }

  return mapArtwork(json.data)
}

export async function getFeaturedArtworks() {
  const json = await apiGet('/artworks/', {
    highlight: 1,
    cc0: 1,
    has_image: 1,
    limit: 100,
  })

  const artworks = (json.data || []).map(mapArtwork)

  // Mescola casualmente le opere (algoritmo Fisher-Yates).
  for (let i = artworks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[artworks[i], artworks[j]] = [artworks[j], artworks[i]]
  }

  return artworks.slice(0, 4)
}

export async function getDepartments() {
  return DEPARTMENTS
}