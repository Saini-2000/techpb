import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import WhatsAppFab from './WhatsAppFab.jsx'
import useScrollReveal from '../../lib/useScrollReveal.js'

export default function SiteLayout() {
  const { pathname } = useLocation()
  useScrollReveal()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="app-shell">
      <div className="bg-aurora" aria-hidden="true">
        <span className="aurora-orb a" />
        <span className="aurora-orb b" />
        <span className="aurora-orb c" />
        <span className="bg-grid" />
      </div>
      <Navbar />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
