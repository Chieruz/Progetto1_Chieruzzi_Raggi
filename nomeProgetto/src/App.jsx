import { Routes, Route, Link } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Risultati from './pages/Risultati.jsx'
import Dettaglio from './pages/Dettaglio.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/risultati" element={<Risultati />} />
        <Route path="/opera/:id" element={<Dettaglio />} />
        <Route
          path="*"
          element={
            <div className="container not-found">
              <h1>Pagina non trovata</h1>
              <Link to="/">Torna alla home</Link>
            </div>
          }
        />
      </Route>
    </Routes>
  )
}
