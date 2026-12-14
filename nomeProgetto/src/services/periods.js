// Intervalli di date selezionabili nel filtro "Periodo".
// Un'opera rientra in un intervallo se date_start >= from e date_end <= to.

export const PERIODS = [
  { id: 'antichita', label: 'Antichità (fino al 500)', from: null, to: 500 },
  { id: 'medioevo', label: 'Medioevo (500–1400)', from: 500, to: 1400 },
  { id: 'rinascimento', label: 'Rinascimento e Barocco (1400–1700)', from: 1400, to: 1700 },
  { id: 'settecento', label: 'Settecento (1700–1800)', from: 1700, to: 1800 },
  { id: 'ottocento', label: 'Ottocento (1800–1900)', from: 1800, to: 1900 },
  { id: 'novecento', label: 'Novecento (1900–2000)', from: 1900, to: 2000 },
  { id: 'contemporaneo', label: 'Contemporaneo (dal 2000)', from: 2000, to: null },
]
