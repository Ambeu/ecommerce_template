import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const ALL = 'Tous'
const categories = [ALL, ...new Set(products.map(p => p.category))]

const sortOptions = [
  { value: 'default', label: 'Pertinence' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'rating', label: 'Mieux notés' },
]

export default function Products() {
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState(ALL)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    const cat = searchParams.get('cat')
    const q = searchParams.get('q')
    if (cat && categories.includes(cat)) setActiveCategory(cat)
    else if (cat) setActiveCategory(ALL)
    if (q) setSearch(q)
  }, [searchParams])

  let filtered = products.filter(p => {
    const matchCat = activeCategory === ALL || p.category === activeCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  else if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price)
  else if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating)

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <span className="hover:text-orange-500 cursor-pointer">Accueil</span>
          <span>/</span>
          <span className="text-gray-700 font-semibold">Produits</span>
          {activeCategory !== ALL && (
            <>
              <span>/</span>
              <span className="text-orange-500 font-semibold">{activeCategory}</span>
            </>
          )}
        </nav>

        <div className="flex flex-col lg:flex-row gap-4">

          {/* ── Sidebar (desktop) ── */}
          <aside className="hidden lg:block w-52 shrink-0">
            <div className="section-card">
              <div className="section-card-header">
                <span className="section-card-title text-sm">Catégories</span>
              </div>
              <div className="p-3 flex flex-col">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between group ${
                      activeCategory === cat
                        ? 'bg-orange-50 text-orange-600 font-bold'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-orange-500'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="text-xs text-gray-400">
                      {cat === ALL ? products.length : products.filter(p => p.category === cat).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Promo banner sidebar */}
            <div className="mt-3 rounded-xl overflow-hidden bg-linear-to-b from-orange-500 to-orange-600 p-4 text-white text-center">
              <p className="text-xs font-bold text-orange-100 mb-1">OFFRE EXCLUSIVE</p>
              <p className="text-2xl font-black mb-1">-40%</p>
              <p className="text-xs text-orange-100 mb-3">Sur votre première commande</p>
              <span className="bg-white text-orange-600 text-xs font-black px-3 py-1.5 rounded-lg">
                CODE: NOVO40
              </span>
            </div>
          </aside>

          {/* ── Main content ── */}
          <div className="flex-1 min-w-0">

            {/* Top toolbar */}
            <div className="section-card mb-3">
              <div className="px-4 py-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                {/* Search */}
                <div className="relative flex-1 max-w-sm w-full">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                  <input
                    type="text"
                    placeholder="Rechercher dans les produits..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="input-field pl-9 py-2 text-sm"
                  />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <p className="text-xs text-gray-500 whitespace-nowrap">
                    <span className="font-bold text-gray-800">{filtered.length}</span> résultat{filtered.length !== 1 ? 's' : ''}
                  </p>
                  <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white outline-none cursor-pointer hover:border-orange-300 focus:border-orange-400 transition-colors"
                  >
                    {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              </div>

              {/* Mobile category pills */}
              <div className="lg:hidden px-4 pb-3 flex gap-2 overflow-x-auto scrollbar-hide">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                      activeCategory === cat
                        ? 'bg-orange-500 text-white border-orange-500'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-orange-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product grid */}
            {filtered.length === 0 ? (
              <div className="section-card py-20 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-gray-700">Aucun produit trouvé</p>
                  <p className="text-gray-400 text-sm mt-1">Essayez une autre recherche ou catégorie</p>
                </div>
                <button
                  onClick={() => { setSearch(''); setActiveCategory(ALL) }}
                  className="btn-orange px-5 py-2 text-sm gap-2"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="section-card">
                <div className="p-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {filtered.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
