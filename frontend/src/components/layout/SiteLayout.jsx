import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from '../common/Footer.jsx'

function SiteLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="site-layout">
      <Header />
      <main className={`site-main${isHome ? ' site-main--home' : ''}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default SiteLayout
