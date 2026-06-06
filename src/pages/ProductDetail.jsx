import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import ImageCarousel from '../components/ImageCarousel'

function Stars({ rating, reviews }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[1,2,3,4,5].map(s => (
          <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'star-filled' : 'star-empty'}`}
            fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        ))}
      </div>
      <span className="text-orange-500 font-bold text-sm">{rating}</span>
      <span className="text-gray-400 text-xs">({reviews} avis)</span>
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const { add, cart } = useCart()
  const [added, setAdded] = useState(false)
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center px-4 text-center pb-20">
        <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </div>
        <p className="text-xl font-black text-gray-800 mb-2">Produit introuvable</p>
        <p className="text-gray-500 mb-6 text-sm">Ce produit n'existe pas ou a été retiré.</p>
        <Link to="/products" className="btn-orange px-6 py-3 text-sm">Retour aux produits</Link>
      </div>
    )
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) add(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const inCart = cart.find(i => i.id === product.id)
  const discPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100) : null
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="bg-gray-100">
      {/* Extra padding at bottom on mobile: sticky CTA + bottom nav */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-2 sm:py-5 pb-36 sm:pb-5">

        {/* Breadcrumb — desktop only */}
        <nav className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 mb-4 flex-wrap">
          <Link to="/" className="hover:text-orange-500">Accueil</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-orange-500">Produits</Link>
          <span>/</span>
          <Link to={`/products?cat=${product.category}`} className="hover:text-orange-500">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-700 truncate max-w-48">{product.name}</span>
        </nav>

        {/* Mobile back button */}
        <div className="sm:hidden flex items-center gap-2 mb-3 px-1">
          <Link to="/products"
            className="flex items-center gap-1.5 text-gray-600 active:text-orange-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7"/>
            </svg>
            <span className="text-sm font-bold">Retour</span>
          </Link>
        </div>

        {/* Main card */}
        <div className="section-card mb-3">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Image Carousel */}
            <div style={{ position: 'relative' }}>
              <ImageCarousel
                images={product.images?.length ? product.images : [product.image]}
                alt={product.name}
              />
              {discPct && (
                <div style={{
                  position: 'absolute', top: 12, left: 12, zIndex: 11,
                  background: '#DC2626', color: '#fff',
                  fontSize: 12, fontWeight: 800, padding: '4px 10px', borderRadius: 8,
                }}>
                  -{discPct}%
                </div>
              )}
              {product.badge && !discPct && (
                <div style={{
                  position: 'absolute', top: 12, left: 12, zIndex: 11,
                  background: product.badge === 'Nouveau' ? '#10B981'
                    : product.badge === 'Bestseller' ? '#FF6A00' : '#3B82F6',
                  color: '#fff', fontSize: 12, fontWeight: 800,
                  padding: '4px 10px', borderRadius: 8,
                }}>
                  {product.badge.toUpperCase()}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-4 sm:p-6 md:p-8">
              <Link to={`/products?cat=${product.category}`}
                className="text-xs text-orange-500 font-bold uppercase tracking-wider">
                {product.category}
              </Link>
              <h1 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 mt-1.5 mb-3 leading-snug">
                {product.name}
              </h1>

              <Stars rating={product.rating} reviews={product.reviews} />

              {/* Price */}
              <div className="flex items-baseline gap-3 mt-4 pb-4 border-b border-gray-100">
                <span className="text-2xl sm:text-3xl font-black text-orange-500">
                  {product.price.toLocaleString('fr-FR')} FCFA
                </span>
                {product.originalPrice && (
                  <span className="text-gray-400 line-through text-sm">
                    {product.originalPrice.toLocaleString('fr-FR')}
                  </span>
                )}
              </div>

              {discPct && (
                <p className="text-xs text-red-600 font-bold mt-2">
                  Économisez {(product.originalPrice - product.price).toLocaleString('fr-FR')} FCFA
                </p>
              )}

              <p className="text-gray-600 text-sm leading-relaxed mt-4 pb-4 border-b border-gray-100">
                {product.description}
              </p>

              {/* Stock indicator */}
              <div className="flex items-center gap-2 mt-4 pb-4 border-b border-gray-100">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"/>
                <p className="text-xs font-semibold text-emerald-600">En stock · Livraison sous 48h</p>
                {inCart && (
                  <span className="ml-auto bg-orange-50 text-orange-600 text-xs font-bold px-2 py-0.5 rounded">
                    {inCart.qty} dans le panier
                  </span>
                )}
              </div>

              {/* Quantity + CTA — desktop only */}
              <div className="hidden sm:block mt-4">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">Quantité</p>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 font-bold text-xl">
                      −
                    </button>
                    <span className="w-10 text-center font-bold text-gray-800">{qty}</span>
                    <button onClick={() => setQty(q => q + 1)}
                      className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 font-bold text-xl">
                      +
                    </button>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={handleAdd}
                    className={`btn-orange flex-1 py-3.5 text-sm gap-2 ${added ? 'bg-emerald-500!' : ''}`}>
                    {added ? (
                      <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                      </svg>Ajouté !</>
                    ) : (
                      <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                      </svg>Ajouter au panier</>
                    )}
                  </button>
                  <Link to="/checkout" className="btn-orange-outline py-3.5 px-5 text-sm">Commander</Link>
                </div>
              </div>

              {/* Trust */}
              <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-gray-100 text-xs">
                {[
                  { text: 'Livraison 48h', color: 'text-orange-500' },
                  { text: 'Retour 30 jours', color: 'text-blue-500' },
                  { text: 'Paiement sécurisé', color: 'text-emerald-500' },
                ].map(t => (
                  <span key={t.text} className={`flex items-center gap-1 font-semibold ${t.color}`}>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
                    </svg>
                    {t.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="section-card">
            <div className="section-card-header">
              <span className="section-card-title">Articles similaires</span>
              <Link to={`/products?cat=${product.category}`}
                className="text-orange-500 text-xs font-bold">Voir tout →</Link>
            </div>
            {/* Horizontal rail on mobile, grid on desktop */}
            <div className="product-rail sm:hidden">
              {related.map(p => {
                const disc = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null
                return (
                  <Link key={p.id} to={`/products/${p.id}`} className="flash-card" style={{ width: 130 }}>
                    <div style={{ aspectRatio: '1', overflow: 'hidden', background: '#F9FAFB', position: 'relative' }}>
                      <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
                      {disc && (
                        <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: '#DC2626',
                          color: '#fff', fontSize: 10, fontWeight: 800, textAlign: 'center', padding: '2px 0' }}>
                          -{disc}%
                        </span>
                      )}
                    </div>
                    <div style={{ padding: '8px' }}>
                      <p style={{ fontSize: 12, fontWeight: 800, color: '#FF6A00' }}>
                        {p.price.toLocaleString('fr-FR')} F
                      </p>
                      <p style={{ fontSize: 11, color: '#374151', lineHeight: 1.3,
                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {p.name}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
            <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-3 p-3">
              {related.map(p => {
                const disc = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null
                return (
                  <Link key={p.id} to={`/products/${p.id}`} className="ali-card">
                    <div className="ali-card-img">
                      <img src={p.image} alt={p.name} loading="lazy"/>
                      {disc && (
                        <span style={{ position: 'absolute', top: 6, left: 6, background: '#DC2626',
                          color: '#fff', fontSize: 10, fontWeight: 800, padding: '2px 6px', borderRadius: 4 }}>
                          -{disc}%
                        </span>
                      )}
                    </div>
                    <div style={{ padding: '8px 10px 10px' }}>
                      <p style={{ fontSize: 13, fontWeight: 800, color: '#FF6A00' }}>
                        {p.price.toLocaleString('fr-FR')} FCFA
                      </p>
                      <p style={{ fontSize: 12, color: '#374151', lineHeight: 1.35, marginTop: 2,
                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {p.name}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── Sticky CTA — mobile only ── */}
      <div className="sticky-cta sm:hidden">
        {/* Qty mini */}
        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden shrink-0">
          <button onClick={() => setQty(q => Math.max(1, q - 1))}
            className="w-9 h-10 flex items-center justify-center text-gray-500 font-bold text-lg active:bg-gray-100">
            −
          </button>
          <span className="w-8 text-center text-sm font-bold text-gray-800">{qty}</span>
          <button onClick={() => setQty(q => q + 1)}
            className="w-9 h-10 flex items-center justify-center text-gray-500 font-bold text-lg active:bg-gray-100">
            +
          </button>
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAdd}
          className="btn-orange flex-1 gap-2 text-sm"
          style={{
            padding: '12px 16px',
            background: added ? '#059669' : '#FF6A00',
            transition: 'background 0.2s'
          }}
        >
          {added ? (
            <><svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
            </svg>Ajouté !</>
          ) : (
            <><svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>Ajouter au panier</>
          )}
        </button>

        {/* Direct order */}
        <Link to="/checkout" className="btn-orange-outline shrink-0 text-xs font-bold"
          style={{ padding: '12px 14px', whiteSpace: 'nowrap' }}>
          Commander
        </Link>
      </div>
    </div>
  )
}
