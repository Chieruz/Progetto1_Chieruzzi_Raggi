import { useEffect, useRef, useState } from 'react'

// Esegue una funzione asincrona quando cambia "key" e restituisce stato, dati ed errore.
// Le risposte di richieste superate (key cambiata o componente smontato) vengono ignorate.
export default function useAsync(loader, key) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [attempt, setAttempt] = useState(0)
  const loaderRef = useRef(loader)
  loaderRef.current = loader

  useEffect(() => {
    let ignore = false
    setState({ status: 'loading', data: null, error: null })

    loaderRef.current()
      .then((data) => {
        if (!ignore) {
          setState({ status: 'success', data, error: null })
        }
      })
      .catch((error) => {
        if (!ignore) {
          setState({ status: 'error', data: null, error })
        }
      })

    return () => {
      ignore = true
    }
  }, [key, attempt])

  return { ...state, retry: () => setAttempt((n) => n + 1) }
}
