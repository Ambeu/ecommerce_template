import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

const CAT_LINKS = ['Mode', 'Électronique', 'Accessoires', 'Maison']

export default function Navbar() {
  const [query, setQuery] = useState('')
  const { count } = useCart()
  const navigate = useNavigate()

  const handleSearch = e => {
    e.preventDefault()
    navigate(query.trim() ? `/products?q=${encodeURIComponent(query.trim())}` : '/products')
  }

  return (
    <header className="sticky top-0 z-50 shadow-sm">

      {/* ── Top bar — Orange ── */}
      <div className="navbar-top">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-4 h-12 sm:h-14">

            {/* Logo */}
            <Link to="/" className="shrink-0 flex items-center gap-1.5 sm:gap-2">
              {/* <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div> */}
              <span className="text-white font-black text-lg sm:text-xl">
                ANDYSHOP<span className="text-orange-200"></span>
              </span>
            </Link>

            {/* Search — full width on mobile */}
            <form onSubmit={handleSearch} className="flex-1 min-w-0">
              <div className="search-wrap">
                {/* Category selector — hidden on mobile */}
                <select className="search-select hidden sm:block">
                  <option value="">Tous</option>
                  {CAT_LINKS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Rechercher..."
                  className="search-input"
                />

                <button type="submit" className="search-btn">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                  <span className="hidden sm:inline text-sm">Chercher</span>
                </button>
              </div>
            </form>

            {/* Cart + Account — desktop only */}
            <div className="hidden md:flex items-center gap-1 shrink-0">
              <Link to="/cart" className="nav-icon-btn">
                <div className="relative">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                  </svg>
                  {count > 0 && (
                    <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-[10px] font-black rounded-full w-4 h-4 flex items-center justify-center">
                      {count > 9 ? '9+' : count}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-semibold mt-0.5">Panier</span>
              </Link>
              <Link to="/account" className="nav-icon-btn">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
                <span className="text-[10px] font-semibold mt-0.5">Compte</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Category strip — desktop only ── */}
      <div className="navbar-cats hidden md:block">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-stretch overflow-x-auto scrollbar-hide">
            <Link to="/products" className="cat-nav-link shrink-0 gap-1.5 text-orange-600">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
              </svg>
              Tout
            </Link>
            {CAT_LINKS.map(cat => (
              <NavLink
                key={cat}
                to={`/products?cat=${cat}`}
                className={({ isActive }) => `cat-nav-link shrink-0 ${isActive ? 'active' : ''}`}
              >
                {cat}
              </NavLink>
            ))}
            <NavLink to="/products" className="cat-nav-link shrink-0 text-red-500 font-bold">
              Promotions
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  )
}
