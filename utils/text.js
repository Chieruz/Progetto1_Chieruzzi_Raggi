// Trasforma l'HTML delle descrizioni dell'API in testo semplice (senza eseguire script).
export function htmlToText(html) {
  const withBreaks = html.replace(/<\/p>/gi, '\n\n').replace(/<br\s*\/?>/gi, '\n')
  const doc = new DOMParser().parseFromString(withBreaks, 'text/html')

  return doc.body.textContent.trim()
}
