// Trasforma l'HTML delle descrizioni in testo semplice.
export function htmlToText(html) {
  const withBreaks = html
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')

  const doc = new DOMParser().parseFromString(withBreaks, 'text/html')
  return doc.body.textContent.trim()
}