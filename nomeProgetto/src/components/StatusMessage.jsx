import '../styles/artworks.css'

// Messaggio di stato (vuoto o errore) con un'azione opzionale (es. "Riprova").
export default function StatusMessage({ type, title, children, action = null }) {
  return (
    <div className={`status status--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <p className="status__title">{title}</p>
      {children ? <p className="status__text">{children}</p> : null}
      {action}
    </div>
  )
}
