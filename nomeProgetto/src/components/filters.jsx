import { useState } from 'react'
import { PERIODS } from '../services/periods.js'
import '../styles/results.css'

// Pannello filtri: le scelte vengono applicate solo con "Applica filtri".
// Su smartphone i campi sono chiusi e si aprono con il pulsante "Mostra filtri".
export default function Filters({ values, departments, onApply, onReset }) {
  const [department, setDepartment] = useState(values.department)
  const [period, setPeriod] = useState(values.period)
  const [publicDomain, setPublicDomain] = useState(values.publicDomain)
  const [open, setOpen] = useState(false)

  // Se il dipartimento scelto non è ancora nell'elenco (caricamento o errore) lo mostro comunque.
  const options = department && !departments.includes(department) ? [department, ...departments] : departments

  const handleSubmit = (event) => {
    event.preventDefault()
    onApply({ department, period, publicDomain })
  }

  return (
    <form className="filters" onSubmit={handleSubmit}>
      <h2 className="filters__title">Filtri</h2>
      <button
        type="button"
        className="filters__toggle"
        aria-expanded={open}
        aria-controls="filtri-campi"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Nascondi filtri' : 'Mostra filtri'}
      </button>

      <div id="filtri-campi" className={open ? 'filters__fields is-open' : 'filters__fields'}>
        <label htmlFor="filtro-dipartimento">Dipartimento</label>
        <select id="filtro-dipartimento" value={department} onChange={(event) => setDepartment(event.target.value)}>
          <option value="">Tutti</option>
          {options.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <label htmlFor="filtro-periodo">Periodo</label>
        <select id="filtro-periodo" value={period} onChange={(event) => setPeriod(event.target.value)}>
          <option value="">Tutti</option>
          {PERIODS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>

        <label className="filters__check">
          <input type="checkbox" checked={publicDomain} onChange={(event) => setPublicDomain(event.target.checked)} />
          Solo pubblico dominio
        </label>

        <button type="submit" className="btn filters__apply">
          Applica filtri
        </button>
        <button type="button" className="btn-link" onClick={onReset}>
          Reset filtri
        </button>
      </div>
    </form>
  )
}
