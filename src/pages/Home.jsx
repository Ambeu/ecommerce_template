import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

/* ── Category config ── */
const categories = [
  { name: 'Mode',        bg: 'bg-rose-50',    iconBg: 'bg-rose-100',    iconColor: 'text-rose-500' },
  { name: 'Électronique',bg: 'bg-blue-50',    iconBg: 'bg-blue-100',    iconColor: 'text-blue-500' },
  { name: 'Accessoires', bg: 'bg-amber-50',   iconBg: 'bg-amber-100',   iconColor: 'text-amber-500' },
  { name: 'Maison',      bg: 'bg-emerald-50', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-500' },
]

const catIcons = {
  Mode: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 11l-4-7-4 7m8 0H8m8 0l1 9H7l1-9"/></svg>,
  Électronique: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
  Accessoires: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  Maison: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
}

/* ── Countdown ── */
function Countdown() {
  const [t, setT] = useState({ h: 5, m: 42, s: 17 })
  useEffect(() => {
    const id = setInterval(() => setT(p => {
      let { h, m, s } = p
      if (s > 0) return { h, m, s: s - 1 }
      if (m > 0) return { h, m: m - 1, s: 59 }
      if (h > 0) return { h: h - 1, m: 59, s: 59 }
      return p
    }), 1000)
    return () => clearInterval(id)
  }, [])
  const pad = n => String(n).padStart(2, '0')
  return (
    <div className="flex items-center gap-1">
      <span className="text-white text-xs hidden sm:inline">Fin dans :</span>
      {[t.h, t.m, t.s].map((v, i) => (
        <span key={i}>
          <span className="countdown-digit">{pad(v)}</span>
          {i < 2 && <span className="text-white font-bold text-xs mx-0.5">:</span>}
        </span>
      ))}
    </div>
  )
}

/* ── 3D card wrapper — mouse tracking tilt + scroll entrance ── */
function Card3D({ children, index }) {
  const ref = useRef(null)
  const raf = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('c3d-in'); obs.disconnect() } },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const onMove = e => {
    if (raf.current) cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const rx = -((y / r.height) - 0.5) * 22
      const ry = ((x / r.width) - 0.5) * 22
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(18px) scale(1.03)`
      el.style.boxShadow = `${-ry * 2}px ${Math.abs(rx) * 1.2 + 20}px 50px rgba(0,0,0,0.24), inset 0 0 0 1px rgba(255,106,0,0.2)`
      const glare = el.querySelector('.c3d-glare')
      if (glare) {
        glare.style.opacity = '1'
        glare.style.background = `radial-gradient(ellipse at ${(x / r.width) * 100}% ${(y / r.height) * 100}%, rgba(255,255,255,0.38) 0%, rgba(255,200,100,0.08) 42%, transparent 66%)`
      }
    })
  }

  const onLeave = () => {
    if (raf.current) cancelAnimationFrame(raf.current)
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 0.5s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease'
    el.style.transform = ''
    el.style.boxShadow = ''
    setTimeout(() => { if (el) el.style.transition = '' }, 500)
    const glare = el.querySelector('.c3d-glare')
    if (glare) glare.style.opacity = '0'
  }

  return (
    <div
      ref={ref}
      className="c3d"
      style={{ transitionDelay: `${index * 80}ms` }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="c3d-glare" />
      {children}
    </div>
  )
}

const flashProducts = products.filter(p => p.originalPrice || p.badge === 'Promo')
const recommended   = products.slice(0, 8)

export default function Home() {

  return (
    <div className="bg-gray-100">

      {/* ── HERO ── */}
      <section className="px-2 sm:px-4 lg:px-8 pt-2 pb-2 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 sm:gap-3">

          {/* Main banner */}
          <div className="lg:col-span-3 relative rounded-xl overflow-hidden"
            style={{ minHeight: 200, background: 'linear-gradient(135deg, #FF6A00 0%, #FF8C00 60%, #FFA500 100%)' }}>
            <div style={{ position: 'absolute', right: -40, top: -40, width: 200, height: 200,
              borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
            <div style={{ position: 'absolute', right: 60, bottom: -60, width: 160, height: 160,
              borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
            <div style={{
              position: 'absolute', right: 0, top: 0, bottom: 0, width: '35%',
              opacity: 0.35, overflow: 'hidden'
            }} className="sm:opacity-50 lg:opacity-70">
              <img src={products[1].image} alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to right, #FF6A00 0%, transparent 100%)'
              }}/>
            </div>
            <div style={{ position: 'relative', padding: '24px 20px', maxWidth: 280 }}
              className="sm:p-8 lg:p-10">
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 11,
                fontWeight: 700, padding: '4px 10px', borderRadius: 999, marginBottom: 12
              }}>
                <svg style={{ width: 12, height: 12 }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                Offres du jour
              </span>
              <h1 style={{ color: '#fff', fontWeight: 900, lineHeight: 1.1, marginBottom: 8 }}
                className="text-3xl sm:text-4xl lg:text-5xl">
                Jusqu'à<br />
                <span style={{ color: '#FEF08A', fontSize: '1.4em' }}>-40%</span>
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, marginBottom: 16 }}>
                Des milliers de produits à prix réduits
              </p>
              <Link to="/products" className="btn-orange"
                style={{ background: '#fff', color: '#FF6A00', padding: '10px 20px', fontSize: 13, borderRadius: 10, gap: 6 }}>
                Voir les offres
                <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Side category tiles — desktop only */}
          <div className="hidden lg:grid grid-rows-2 grid-cols-2 gap-2">
            {categories.map(cat => (
              <Link key={cat.name} to={`/products?cat=${cat.name}`}
                className={`${cat.bg} rounded-xl p-3 flex flex-col items-center justify-center hover:shadow-md transition-all hover:scale-105 text-center`}>
                <div className={`${cat.iconBg} ${cat.iconColor} w-10 h-10 rounded-xl flex items-center justify-center mb-2`}>
                  {catIcons[cat.name]}
                </div>
                <p className="text-xs font-black text-gray-700">{cat.name}</p>
                <p className="text-gray-400 text-[10px]">{products.filter(p => p.category === cat.name).length} articles</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category icon strip ── */}
      <section className="bg-white shadow-sm mb-2">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide py-2.5">
            {[{ name: 'Tous', to: '/products', icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
              </svg>
            ), bg: 'bg-orange-100', color: 'text-orange-500' }, ...categories.map(c => ({
              name: c.name, to: `/products?cat=${c.name}`,
              icon: catIcons[c.name], bg: c.iconBg, color: c.iconColor
            })), { name: 'Promos', to: '/products?cat=Promo', bg: 'bg-red-100', color: 'text-red-500', icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z"/>
              </svg>
            ) }].map(cat => (
              <Link key={cat.name} to={cat.to}
                className="flex flex-col items-center gap-1 min-w-fit px-3 group">
                <div className={`${cat.bg} ${cat.color} w-11 h-11 rounded-full flex items-center justify-center transition-transform group-active:scale-90`}>
                  {cat.icon}
                </div>
                <span className="text-[10px] font-bold text-gray-600 whitespace-nowrap">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Flash deals ── */}
      <section className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 mb-2">
        <div className="section-card">
          <div style={{ background: '#FF6A00', padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', rowGap: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg style={{ width: 18, height: 18, color: '#FEF08A' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"/>
                </svg>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: 15 }}>Ventes Flash</span>
              </div>
              <Countdown />
            </div>
            <Link to="/products" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: 700, textDecoration: 'none', whiteSpace: 'nowrap' }}>
              Tout voir →
            </Link>
          </div>

          {/* Flash rail — subtle floating + perspective hover */}
          <div className="product-rail" style={{ perspective: '1200px' }}>
            {flashProducts.map((p, idx) => {
              const disc = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null
              return (
                <Link
                  key={p.id}
                  to={`/products/${p.id}`}
                  className="flash-card flash-3d"
                  style={{ animationDelay: `${idx * 0.35}s` }}
                >
                  <div style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden', background: '#F9FAFB' }}>
                    <img
                      src={p.image} alt={p.name}
                      className="flash-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', animationDelay: `${idx * 0.35}s` }}
                      loading="lazy"
                    />
                    {disc && (
                      <div style={{
                        position: 'absolute', bottom: 0, left: 0, right: 0,
                        background: '#DC2626', color: '#fff', fontSize: 10,
                        fontWeight: 800, textAlign: 'center', padding: '3px 0'
                      }}>-{disc}% CE SOIR</div>
                    )}
                  </div>
                  <div style={{ padding: '8px 8px 10px' }}>
                    <p className="price-main" style={{ fontSize: 12, marginBottom: 2 }}>
                      {p.price.toLocaleString('fr-FR')} F
                    </p>
                    {p.originalPrice && (
                      <p className="price-old" style={{ fontSize: 10, marginBottom: 2 }}>
                        {p.originalPrice.toLocaleString('fr-FR')}
                      </p>
                    )}
                    <p style={{ fontSize: 11, color: '#374151', lineHeight: 1.3,
                      display: '-webkit-box', WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {p.name}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Promo double banner ── */}
      <section className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 mb-2">
        <div className="grid grid-cols-2 gap-2">
          <Link to="/products?cat=Électronique"
            className="relative rounded-xl overflow-hidden flex items-center px-3 sm:px-5 active:scale-95 transition-transform"
            style={{ minHeight: 88, background: 'linear-gradient(to right, #2563EB, #4F46E5)' }}>
            <div>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Tech</p>
              <p style={{ fontSize: 14, color: '#fff', fontWeight: 900, lineHeight: 1.2 }}>Électronique</p>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Dès 8 000 FCFA →</p>
            </div>
          </Link>
          <Link to="/products?cat=Mode"
            className="relative rounded-xl overflow-hidden flex items-center px-3 sm:px-5 active:scale-95 transition-transform"
            style={{ minHeight: 88, background: 'linear-gradient(to right, #E11D48, #F43F5E)' }}>
            <div>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Fashion</p>
              <p style={{ fontSize: 14, color: '#fff', fontWeight: 900, lineHeight: 1.2 }}>Mode & Style</p>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Dès 8 000 FCFA →</p>
            </div>
          </Link>
        </div>
      </section>

      {/* ── Recommended — 3D cards ── */}
      <section className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 mb-2">
        <div className="section-card">
          <div className="section-card-header">
            <span className="section-card-title">Recommandés pour vous</span>
            <Link to="/products" className="text-orange-500 text-xs font-bold">Voir tout →</Link>
          </div>
          <div className="p-2 sm:p-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {recommended.map((p, idx) => (
              <Card3D key={p.id} index={idx}>
                <ProductCard product={p} />
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust badges ── */}
      <section className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 mb-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { title: 'Livraison 48h', desc: 'Partout en CI', bg: 'bg-orange-50', color: 'text-orange-500',
              icon: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4' },
            { title: 'Paiement sécurisé', desc: 'Orange/MTN/Wave', bg: 'bg-emerald-50', color: 'text-emerald-500',
              icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
            { title: 'Retours faciles', desc: 'Sous 30 jours', bg: 'bg-blue-50', color: 'text-blue-500',
              icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
            { title: 'Support 7j/7', desc: 'On répond vite', bg: 'bg-violet-50', color: 'text-violet-500',
              icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
          ].map(b => (
            <div key={b.title} className="trust-item">
              <div className={`w-9 h-9 ${b.bg} ${b.color} rounded-xl flex items-center justify-center`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={b.icon}/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">{b.title}</p>
                <p className="text-gray-400 text-[10px] mt-0.5">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
