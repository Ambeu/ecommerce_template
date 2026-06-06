import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <div className="relative mb-6">
        <div className="text-[160px] font-black text-gray-200 leading-none select-none">404</div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-orange-50 border-2 border-orange-100 rounded-2xl flex items-center justify-center">
            <svg className="w-10 h-10 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
        </div>
      </div>

      <h1 className="text-2xl font-black text-gray-900 mb-2">Page introuvable</h1>
      <p className="text-gray-500 text-sm mb-6 max-w-sm">
        Cette page n'existe pas ou a été déplacée. Retournez à l'accueil pour continuer.
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link to="/" className="btn-orange px-7 py-3 text-sm gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          Accueil
        </Link>
        <Link to="/products" className="btn-orange-outline px-7 py-3 text-sm">
          Voir les produits
        </Link>
      </div>
    </div>
  )
}
