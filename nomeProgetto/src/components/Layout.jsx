import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const lastPath = useRef(pathname)

  // Quando cambia pagina: si torna in cima e il focus passa al contenuto.
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname
      window.scrollTo(0, 0)
      mainRef.current.focus({ preventScroll: true })
    }
  }, [pathname])

  return (
    <>
      <a href="#contenuto" className="skip-link">
        Vai al contenuto
      </a>
      <Header />
      <main id="contenuto" className="site-main" tabIndex={-1} ref={mainRef}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
