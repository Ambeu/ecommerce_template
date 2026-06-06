import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const tabs = [
  {
    to: '/',
    label: 'Accueil',
    exact: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
  },
  {
    to: '/products',
    label: 'Explorer',
    exact: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
      </svg>
    ),
  },
  {
    to: '/cart',
    label: 'Panier',
    exact: true,
    badge: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
      </svg>
    ),
  },
  {
    to: '/account',
    label: 'Compte',
    exact: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
      </svg>
    ),
  },
]

export default function BottomNav() {
  const { count } = useCart()
  const { pathname } = useLocation()

  const isActive = tab =>
    tab.exact ? pathname === tab.to : pathname.startsWith(tab.to)

  return (
    <nav className="bottom-nav md:hidden">
      {tabs.map(tab => {
        const active = isActive(tab)
        return (
          <Link key={tab.to} to={tab.to} className={`bottom-nav-tab ${active ? 'active' : ''}`}>
            {/* Top active bar */}
            {active && <span className="bottom-nav-bar" />}

            {/* Icon */}
            <div className={`bottom-nav-icon ${active ? 'active' : ''}`}>
              <div className="w-5 h-5" style={{ strokeWidth: active ? 2.5 : 1.75 }}>
                {tab.icon}
              </div>
              {tab.badge && count > 0 && (
                <span className="bottom-nav-badge">
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </div>

            {/* Label */}
            <span className="bottom-nav-label">{tab.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
