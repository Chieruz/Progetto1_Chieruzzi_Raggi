import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import Filters from '../components/Filters.jsx'
import Pagination from '../components/Pagination.jsx'
import ArtworkCard from '../components/ArtworkCard.jsx'
import LoadingGrid from '../components/LoadingGrid.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import useAsync from '../hooks/useAsync.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { searchArtworks, getDepartments, PAGE_SIZE, MAX_PAGES } from '../services/artworksApi.js'
import '../styles/results.css'

// Lo stato della ricerca vive nell'URL: /risultati?q=...&dip=...&epoca=...&pd=0&pagina=2
export default function Risultati() {
  const [searchParams, setSearchParams] = useSearchParams()

  const q = searchParams.get('q') || ''
  const department = searchParams.get('dip') || ''
  const period = searchParams.get('epoca') || ''
  const publicDomain = searchParams.get('pd') !== '0'
  const page = Math.min(Math.max(parseInt(searchParams.get('pagina'), 10) || 1, 1), MAX_PAGES)

  useDocumentTitle(q ? `Risultati per “${q}”` : 'Risultati')

  const params = { q, department, period, publicDomain, page }
  const results = useAsync(() => searchArtworks(params), JSON.stringify(params))
  const departments = useAsync(getDepartments, 'departments')

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([key, value]) => {
      if (value === '') {
        next.delete(key)
      } else {
        next.set(key, value)
      }
    })
    setSearchParams(next)
  }

  const handleApply = (values) =>
    updateParams({
      dip: values.department,
      epoca: values.period,
      pd: values.publicDomain ? '' : '0',
      pagina: '',
    })

  // "Azzera" toglie ogni restrizione, compreso il pubblico dominio.
  const handleReset = () => updateParams({ dip: '', epoca: '', pd: '0', pagina: '' })

  const hasFilters = department !== '' || period !== '' || publicDomain

  const total = results.status === 'success' ? results.data.total : 0
  const maxConsultable = MAX_PAGES * PAGE_SIZE
  const countText =
    results.status === 'success'
      ? `${total.toLocaleString('it-IT')} ${total === 1 ? 'opera trovata' : 'opere trovate'}${q ? ` per “${q}”` : ''}${total > maxConsultable ? ` (se ne possono consultare solo ${maxConsultable.toLocaleString('it-IT')})` : ''}`
      : ''
  const pageOutOfRange = results.status === 'success' && results.data.items.length === 0 && total > 0

  return (
    <>
      <div className="container results-search">
        <SearchBar key={q} initialValue={q} onSearch={(text) => updateParams({ q: text, pagina: '' })} />
      </div>

      <div className="container results-layout">
        <aside aria-label="Filtri di ricerca">
          <Filters
            key={`${department}|${period}|${publicDomain}`}
            values={{ department, period, publicDomain }}
            departments={departments.data || []}
            onApply={handleApply}
            onReset={handleReset}
          />
        </aside>

        <section aria-labelledby="titolo-risultati">
          <h1 id="titolo-risultati" className="visually-hidden">
            Risultati della ricerca
          </h1>

          <p className="results-count" aria-live="polite">
            {countText}
          </p>

          {results.status === 'loading' ? <LoadingGrid count={PAGE_SIZE} /> : null}

          {results.status === 'error' ? (
            <StatusMessage
              type="error"
              title="Non è stato possibile caricare le opere"
              action={
                <button type="button" className="btn" onClick={results.retry}>
                  Riprova
                </button>
              }
            >
              {results.error.message}
            </StatusMessage>
          ) : null}

          {pageOutOfRange ? (
            <StatusMessage
              type="empty"
              title="Questa pagina non esiste"
              action={
                <button type="button" className="btn" onClick={() => updateParams({ pagina: '' })}>
                  Vai alla prima pagina
                </button>
              }
            >
              La ricerca ha meno pagine di risultati.
            </StatusMessage>
          ) : null}

          {results.status === 'success' && results.data.items.length === 0 && !pageOutOfRange ? (
            <StatusMessage
              type="empty"
              title="Nessuna opera trovata"
              action={
                hasFilters ? (
                  <button type="button" className="btn" onClick={handleReset}>
                    Azzera i filtri
                  </button>
                ) : null
              }
            >
              Prova a cambiare la ricerca o ad allargare i filtri.
            </StatusMessage>
          ) : null}

          {results.status === 'success' && results.data.items.length > 0 ? (
            <>
              <div className="artwork-grid">
                {results.data.items.map((artwork) => (
                  <ArtworkCard key={artwork.id} artwork={artwork} />
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={results.data.totalPages}
                onChange={(newPage) => {
                  updateParams({ pagina: newPage > 1 ? String(newPage) : '' })
                  window.scrollTo(0, 0)
                }}
              />
            </>
          ) : null}
        </section>
      </div>
    </>
  )
}
