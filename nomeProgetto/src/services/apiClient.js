// Client HTTP centralizzato per l'API pubblica dell'Art Institute of Chicago.
// Gestisce URL, errori in italiano, cache in memoria e richieste identiche in corso.

export const API_URL = 'https://api.artic.edu/api/v1'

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
  const url = new URL(API_URL + path)
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, typeof value === 'string' ? value : JSON.stringify(value))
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
        throw new ApiError('Impossibile contattare il server. Controlla la connessione e riprova.', 0)
      })
      .then((response) => {
        let result
        if (response.ok) {
          result = response.json()
        } else if (response.status === 404) {
          throw new ApiError('Opera non trovata.', 404)
        } else if (response.status === 429) {
          throw new ApiError('Troppe richieste in poco tempo. Attendi qualche istante e riprova.', 429)
        } else {
          throw new ApiError('Il server ha risposto con un errore. Riprova tra poco.', response.status)
        }
        return result
      })
      .then((json) => {
        cache.set(key, json)
        return json
      })
      .finally(() => {
        inflight.delete(key)
      })
    inflight.set(key, promise)
  }

  return promise
}
