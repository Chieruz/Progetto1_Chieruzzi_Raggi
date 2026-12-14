import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="brand">
          ERFC Gallery
        </Link>
        <nav className="main-nav" aria-label="Navigazione principale">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/risultati" className={({ isActive }) => (isActive ? 'active' : '')}>
            Esplora
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
