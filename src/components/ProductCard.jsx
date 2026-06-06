import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import MiniCarousel from './MiniCarousel'

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <svg key={s} className={`w-3 h-3 ${s <= Math.round(rating) ? 'star-filled' : 'star-empty'}`}
          fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

export default function ProductCard({ product, compact = false }) {
  const { add } = useCart()
  const { user, favorites, toggleFavorite } = useAuth()
  const navigate = useNavigate()
  const [added, setAdded] = useState(false)

  const isFav = favorites.includes(product.id)

  const handleHeart = e => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) { navigate('/account'); return }
    toggleFavorite(product.id)
  }

  const images = product.images?.length ? product.images : [product.image]
  const hasMultiple = images.length > 1

  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  const handleAdd = e => {
    e.preventDefault()
    e.stopPropagation()
    add(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <Link to={`/products/${product.id}`} className="ali-card group block relative">

      {/* ── Image zone ── */}
      <div className="ali-card-img">

        {/* Carousel or plain image */}
        {hasMultiple
          ? <MiniCarousel images={images} alt={product.name} />
          : <img src={product.image} alt={product.name} loading="lazy" />
        }

        {/* Discount badge — always left */}
        {discountPct && (
          <div style={{
            position: 'absolute', top: 6, left: 6, zIndex: 20,
            background: '#DC2626', color: '#fff',
            fontSize: 10, fontWeight: 800, padding: '2px 6px', borderRadius: 4,
          }}>
            -{discountPct}%
          </div>
        )}

        {/* Product badge — always left */}
        {product.badge === 'Nouveau' && !discountPct && (
          <div style={{
            position: 'absolute', top: 6, left: 6, zIndex: 20,
            background: '#10B981', color: '#fff',
            fontSize: 10, fontWeight: 800, padding: '2px 6px', borderRadius: 4,
          }}>
            NOUVEAU
          </div>
        )}
        {product.badge === 'Bestseller' && !discountPct && (
          <div style={{
            position: 'absolute', top: 6, left: 6, zIndex: 20,
            background: '#FF6A00', color: '#fff',
            fontSize: 10, fontWeight: 800, padding: '2px 6px', borderRadius: 4,
          }}>
            TOP
          </div>
        )}

        {/* Heart / favorite button — always top-right */}
        <button
          onClick={handleHeart}
          aria-label={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          style={{
            position: 'absolute', top: 6, right: 6, zIndex: 30,
            width: 26, height: 26, borderRadius: '50%',
            background: isFav ? 'rgba(239,68,68,0.12)' : 'rgba(255,255,255,0.88)',
            border: isFav ? '1.5px solid rgba(239,68,68,0.4)' : '1px solid rgba(0,0,0,0.08)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 1px 5px rgba(0,0,0,0.12)',
            transition: 'transform 0.15s, background 0.2s',
          }}
          onPointerDown={e => e.currentTarget.style.transform = 'scale(0.85)'}
          onPointerUp={e => e.currentTarget.style.transform = 'scale(1)'}
          onPointerLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <svg
            style={{ width: 13, height: 13, color: isFav ? '#EF4444' : '#9CA3AF', transition: 'color 0.2s' }}
            fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>

        {/* Quick-add button */}
        <div className="quick-add-bar absolute bottom-0 left-0 right-0 p-2" style={{ zIndex: 25 }}>
          <button
            onClick={handleAdd}
            style={{
              width: '100%', border: 'none', padding: '7px 0',
              fontSize: 11, fontWeight: 700, borderRadius: 6,
              fontFamily: 'inherit', cursor: 'pointer',
              color: '#fff',
              background: added ? '#059669' : '#FF6A00',
              transition: 'background 0.2s ease',
            }}
          >
            {added ? '✓ Ajouté !' : '+ Panier'}
          </button>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className={`p-3 ${compact ? 'pb-2' : ''}`}>
        <p className="text-gray-800 text-sm font-medium leading-snug line-clamp-2 mb-2">
          {product.name}
        </p>

        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="price-main text-base">
            {product.price.toLocaleString('fr-FR')} FCFA
          </span>
          {product.originalPrice && (
            <span className="price-old">
              {product.originalPrice.toLocaleString('fr-FR')}
            </span>
          )}
        </div>

        {!compact && (
          <div className="flex items-center justify-between mt-1.5">
            <div className="flex items-center gap-1">
              <Stars rating={product.rating} />
              <span className="text-[10px] text-gray-400">({product.reviews})</span>
            </div>
            <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
              </svg>
              Liv. offerte
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
