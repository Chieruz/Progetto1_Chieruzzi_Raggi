export const API_URL = '/api'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const cache = new Map()
const inflight = new Map()

export function apiGet(path, params = {}) {
  const url = new URL(API_URL + path, window.location.origin)

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value))
    }
  })

  const key = url.toString()
  let promise

  if (cache.has(key)) {
    promise = Promise.resolve(cache.get(key))
  } else if (inflight.has(key)) {
    promise = inflight.get(key)
  } else {
    promise = fetch(key)
      .catch(() => {
        throw new ApiError(
          'Impossibile contattare il servizio delle opere. Controlla la connessione e riprova.',
          0,
        )
      })
      .then(async (response) => {
        if (!response.ok) {
          if (response.status === 404) {
            throw new ApiError('Opera non trovata.', 404)
          }
          if (response.status === 429) {
            throw new ApiError('Troppe richieste. Attendi qualche istante e riprova.', 429)
          }
          throw new ApiError(
            `Il servizio delle opere ha risposto con errore (${response.status}).`,
            response.status,
          )
        }
        return response.json()
      })
      .then((json) => {
        cache.set(key, json)
        return json
      })
      .finally(() => inflight.delete(key))

    inflight.set(key, promise)
  }

  return promise
}