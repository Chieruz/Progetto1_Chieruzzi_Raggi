import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar({ initialValue = '', onSearch = null }) {
  const [text, setText] = useState(initialValue)
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    const q = text.trim()

    if (onSearch) {
      onSearch(q)
    } else {
      navigate(q ? `/risultati?q=${encodeURIComponent(q)}` : '/risultati')
    }
  }

  return (
    <form className="search-form" role="search" onSubmit={handleSubmit}>
      <label htmlFor="ricerca" className="visually-hidden">
        Cerca per titolo o artista
      </label>
      <input
        id="ricerca"
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Cerca un'opera, un artista..."
        autoComplete="off"
      />
      <button type="submit" className="btn">
        Cerca
      </button>
    </form>
  )
}