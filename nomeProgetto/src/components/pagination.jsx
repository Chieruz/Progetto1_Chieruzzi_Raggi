import '../styles/results.css'

export default function Pagination({ page, totalPages, onChange }) {
  return totalPages > 1 ? (
    <nav className="pagination" aria-label="Paginazione dei risultati">
      <button
        type="button"
        className="pagination__btn"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Pagina precedente"
      >
        ‹
      </button>
      <span className="pagination__info" aria-live="polite">
        Pagina {page} di {totalPages}
      </span>
      <button
        type="button"
        className="pagination__btn"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Pagina successiva"
      >
        ›
      </button>
    </nav>
  ) : null
}
