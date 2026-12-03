import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  LazyMotion,
  m,
  useReducedMotion,
} from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../utils/cn.js'
import './Header.css'

const loadMotionFeatures = () =>
  import('./motionFeatures.js').then(({ default: features }) => features)

const navigationLinks = [
  ['About', '/about'],
  ['Stay', '/accommodation'],
  ['Dining', '/dining'],
  ['Wellness', '/wellness'],
  ['Experiences', '/experiences'],
  ['Events', '/events'],
  ['Gallery', '/gallery'],
  ['Offers', '/offers'],
  ['Contact', '/contact'],
]

function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 24)
  const [isCompact, setIsCompact] = useState(() =>
    window.matchMedia('(max-width: 1160px)').matches,
  )
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const compactViewport = window.matchMedia('(max-width: 1160px)')
    const updateCompactState = () => setIsCompact(compactViewport.matches)

    compactViewport.addEventListener('change', updateCompactState)
    return () => compactViewport.removeEventListener('change', updateCompactState)
  }, [])

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24)

    window.addEventListener('scroll', updateScrollState, { passive: true })
    updateScrollState()
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isMenuOpen])

  const isSolid = !isHome || isScrolled || isCompact
  const linkClassName = ({ isActive }) =>
    cn('site-nav__link', isActive && 'site-nav__link--active')

  const renderLinks = () =>
    navigationLinks.map(([label, to]) => (
      <NavLink
        key={to}
        to={to}
        className={linkClassName}
        onClick={() => setIsMenuOpen(false)}
      >
        {label}
      </NavLink>
    ))

  return (
    <LazyMotion features={loadMotionFeatures}>
      <m.header
        className={cn(
          'site-header',
          isSolid && 'site-header--solid',
          isMenuOpen && 'site-header--menu-open',
        )}
        initial={false}
        animate={{
          backgroundColor: isSolid
            ? 'rgba(245, 241, 232, 0.97)'
            : 'rgba(23, 23, 20, 0)',
        }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: 'easeOut' }}
      >
        <div className="site-header__inner">
          <Link
            className="brand-lockup"
            to="/"
            aria-label="CHIVORA Luxury Hospitality home"
            onClick={() => setIsMenuOpen(false)}
          >
            <img
              className="brand-lockup__image"
              src="/images/brand/chivora-logo.svg"
              alt="CHIVORA Luxury Hospitality"
            />
          </Link>

          <nav className="site-nav" aria-label="Main navigation">
            {renderLinks()}
          </nav>

          <NavLink
            className={({ isActive }) =>
              cn('header-booking', isActive && 'header-booking--active')
            }
            to="/booking"
          >
            Book Your Stay
          </NavLink>

          <button
            className="site-menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X aria-hidden="true" size={22} strokeWidth={1.5} />
            ) : (
              <Menu aria-hidden="true" size={22} strokeWidth={1.5} />
            )}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <m.nav
              id="mobile-navigation"
              className="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
                ease: 'easeOut',
              }}
            >
              <div className="mobile-navigation__links">{renderLinks()}</div>
              <NavLink
                className={({ isActive }) =>
                  cn(
                    'header-booking',
                    'header-booking--mobile',
                    isActive && 'header-booking--active',
                  )
                }
                to="/booking"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Your Stay
              </NavLink>
            </m.nav>
          )}
        </AnimatePresence>
      </m.header>
    </LazyMotion>
  )
}

export default Header
