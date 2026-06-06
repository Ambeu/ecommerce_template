import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, total, remove, updateQty, clear } = useCart()

  if (cart.length === 0) {
    return (
      <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="w-24 h-24 bg-orange-50 rounded-2xl flex items-center justify-center mb-5">
          <svg className="w-12 h-12 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>
        </div>
        <h1 className="text-2xl font-black text-gray-800 mb-2">Panier vide</h1>
        <p className="text-gray-500 text-sm mb-6">Ajoutez des articles pour commencer vos achats.</p>
        <Link to="/products" className="btn-orange px-8 py-3 text-sm gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18"/>
          </svg>
          Continuer vos achats
        </Link>
      </div>
    )
  }

  const shipping = total >= 50000 ? 0 : 2500

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5">

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900">Mon Panier</h1>
            <p className="text-sm text-gray-500 mt-0.5">{cart.reduce((s, i) => s + i.qty, 0)} article{cart.reduce((s, i) => s + i.qty, 0) > 1 ? 's' : ''}</p>
          </div>
          <button onClick={clear}
            className="text-xs text-gray-400 hover:text-red-500 transition-colors font-semibold flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
            Vider
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Items */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {cart.map(item => {
              const disc = item.originalPrice
                ? Math.round((1 - item.price / item.originalPrice) * 100)
                : null
              return (
                <div key={item.id} className="section-card flex gap-4 p-4">
                  {/* Image */}
                  <Link to={`/products/${item.id}`} className="shrink-0">
                    <img src={item.image} alt={item.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover border border-gray-100"/>
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs text-orange-500 font-bold mb-0.5">{item.category}</p>
                        <Link to={`/products/${item.id}`}
                          className="font-bold text-gray-800 text-sm leading-snug hover:text-orange-500 transition-colors line-clamp-2">
                          {item.name}
                        </Link>
                        {disc && (
                          <span className="inline-block mt-1 bg-red-50 text-red-600 text-[10px] font-black px-1.5 py-0.5 rounded">
                            -{disc}%
                          </span>
                        )}
                      </div>
                      <button onClick={() => remove(item.id)}
                        className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Qty */}
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => item.qty === 1 ? remove(item.id) : updateQty(item.id, item.qty - 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 font-bold transition-colors">
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-gray-800">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 font-bold transition-colors">
                          +
                        </button>
                      </div>
                      {/* Price */}
                      <div className="text-right">
                        <p className="price-main font-black text-base">
                          {(item.price * item.qty).toLocaleString('fr-FR')} FCFA
                        </p>
                        {item.qty > 1 && (
                          <p className="text-[11px] text-gray-400">{item.price.toLocaleString('fr-FR')} / unité</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="section-card p-5 sticky top-4">
              <h2 className="font-black text-gray-900 text-base mb-4 pb-3 border-b border-gray-100">
                Récapitulatif
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Sous-total</span>
                  <span className="font-semibold text-gray-800">{total.toLocaleString('fr-FR')} FCFA</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Livraison</span>
                  <span className={`font-semibold ${shipping === 0 ? 'text-emerald-600' : 'text-gray-800'}`}>
                    {shipping === 0 ? 'GRATUITE' : `${shipping.toLocaleString('fr-FR')} FCFA`}
                  </span>
                </div>
              </div>

              {total < 50000 && (
                <div className="bg-orange-50 border border-orange-100 rounded-lg p-3 mt-3 text-xs text-orange-700">
                  <span className="font-bold">Encore {(50000 - total).toLocaleString('fr-FR')} FCFA</span> pour la livraison gratuite !
                </div>
              )}

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                <span className="font-black text-gray-900">Total TTC</span>
                <span className="price-main font-black text-xl">
                  {(total + shipping).toLocaleString('fr-FR')} FCFA
                </span>
              </div>

              <Link to="/checkout"
                className="btn-orange w-full py-3.5 mt-5 text-sm gap-2">
                Commander maintenant
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>

              <Link to="/products"
                className="block text-center text-gray-400 hover:text-gray-600 text-xs font-medium mt-3 transition-colors">
                ← Continuer vos achats
              </Link>

              {/* Accepted payments */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-[10px] text-gray-400 text-center mb-2">Moyens de paiement acceptés</p>
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {['Orange Money', 'MTN', 'Wave', 'Visa'].map(p => (
                    <span key={p} className="text-[9px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-bold">{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
