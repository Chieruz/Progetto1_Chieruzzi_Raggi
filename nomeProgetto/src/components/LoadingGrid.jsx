import '../styles/artworks.css'

// Stato di caricamento: segnaposto animati al posto delle card.
export default function LoadingGrid({ count = 6 }) {
  return (
    <div role="status" aria-live="polite">
      <p className="loading-text">Caricamento in corso…</p>
      <div className="artwork-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <div className="artwork-card artwork-card--skeleton" key={index}>
            <div className="artwork-image artwork-image--skeleton" />
            <div className="artwork-card__body">
              <div className="skeleton-line" />
              <div className="skeleton-line skeleton-line--short" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
