import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Field = ({ label, required, ...props }) => (
  <div>
    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
      {label}{required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    <input className="input-field text-sm" required={required} {...props} />
  </div>
)

export default function Checkout() {
  const { cart, total, clear } = useCart()
  const [submitted, setSubmitted] = useState(false)
  const [payment, setPayment] = useState('mobile')
  const shipping = total >= 50000 ? 0 : 2500

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
    clear()
  }

  if (submitted) {
    return (
      <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="w-24 h-24 bg-emerald-50 rounded-3xl flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <h1 className="text-2xl font-black text-gray-900 mb-2">Commande confirmée !</h1>
        <p className="text-gray-500 text-sm mb-6 max-w-sm">
          Merci pour votre commande. Vous recevrez un SMS de confirmation et votre colis arrivera sous 48h.
        </p>
        <Link to="/" className="btn-orange px-8 py-3 text-sm">Retour à l'accueil</Link>
      </div>
    )
  }

  const paymentMethods = [
    { id: 'mobile', label: 'Mobile Money', sub: 'Orange Money · MTN · Wave', icon: '📱' },
    { id: 'card', label: 'Carte bancaire', sub: 'Visa · Mastercard', icon: '💳' },
    { id: 'cash', label: 'Cash à la livraison', sub: 'Paiement à réception', icon: '💵' },
  ]

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-5">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link to="/" className="hover:text-orange-500">Accueil</Link>
          <span>/</span>
          <Link to="/cart" className="hover:text-orange-500">Panier</Link>
          <span>/</span>
          <span className="text-gray-700 font-semibold">Commande</span>
        </nav>

        {/* Steps */}
        <div className="flex items-center gap-0 mb-6 section-card p-4">
          {[
            { n: 1, label: 'Panier', done: true },
            { n: 2, label: 'Livraison', done: false, active: true },
            { n: 3, label: 'Confirmation', done: false },
          ].map((step, i) => (
            <div key={step.n} className="flex items-center flex-1">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                  step.done ? 'bg-emerald-500 text-white' :
                  step.active ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  {step.done ? '✓' : step.n}
                </div>
                <span className={`text-xs font-bold hidden sm:block ${step.active ? 'text-orange-500' : step.done ? 'text-emerald-600' : 'text-gray-400'}`}>
                  {step.label}
                </span>
              </div>
              {i < 2 && <div className="flex-1 h-0.5 bg-gray-200 mx-2"/>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 flex flex-col gap-4">

            {/* Delivery */}
            <div className="section-card p-5">
              <h2 className="font-black text-gray-900 text-base mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-orange-500 text-white text-xs font-black rounded-full flex items-center justify-center shrink-0">1</span>
                Informations de livraison
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Prénom" type="text" placeholder="Jean" required />
                <Field label="Nom" type="text" placeholder="Dupont" required />
                <div className="sm:col-span-2">
                  <Field label="Email" type="email" placeholder="jean@exemple.com" />
                </div>
                <div className="sm:col-span-2">
                  <Field label="Adresse complète" type="text" placeholder="Rue, Quartier, N°..." required />
                </div>
                <Field label="Ville" type="text" placeholder="Abidjan" required />
                <Field label="Téléphone" type="tel" placeholder="+225 07 00 00 00 00" required />
              </div>
            </div>

            {/* Payment */}
            <div className="section-card p-5">
              <h2 className="font-black text-gray-900 text-base mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-orange-500 text-white text-xs font-black rounded-full flex items-center justify-center shrink-0">2</span>
                Mode de paiement
              </h2>
              <div className="flex flex-col gap-2">
                {paymentMethods.map(m => (
                  <label key={m.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      payment === m.id ? 'border-orange-500 bg-orange-50' : 'border-gray-200 bg-white hover:border-orange-200'
                    }`}>
                    <input
                      type="radio"
                      name="payment"
                      value={m.id}
                      checked={payment === m.id}
                      onChange={() => setPayment(m.id)}
                      className="accent-orange-500 w-4 h-4"
                    />
                    <span className="text-lg">{m.icon}</span>
                    <div>
                      <p className={`text-sm font-bold ${payment === m.id ? 'text-orange-700' : 'text-gray-800'}`}>{m.label}</p>
                      <p className="text-xs text-gray-400">{m.sub}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit"
              className="btn-orange w-full py-4 text-base gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Confirmer la commande · {(total + shipping).toLocaleString('fr-FR')} FCFA
            </button>
          </form>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="section-card p-5 sticky top-4">
              <h2 className="font-black text-gray-900 text-base mb-4 pb-3 border-b border-gray-100">
                Votre commande ({cart.length} article{cart.length !== 1 ? 's' : ''})
              </h2>

              {cart.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-4">Panier vide</p>
              ) : (
                <>
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-1">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-3">
                        <img src={item.image} alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover border border-gray-100 shrink-0"/>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug">{item.name}</p>
                          <p className="text-[11px] text-gray-400 mt-0.5">Qté : {item.qty}</p>
                        </div>
                        <p className="price-main text-sm font-black shrink-0">
                          {(item.price * item.qty).toLocaleString('fr-FR')}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Sous-total</span>
                      <span className="font-semibold">{total.toLocaleString('fr-FR')} FCFA</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Livraison</span>
                      <span className={`font-semibold ${shipping === 0 ? 'text-emerald-600' : ''}`}>
                        {shipping === 0 ? 'Gratuite' : `${shipping.toLocaleString('fr-FR')} FCFA`}
                      </span>
                    </div>
                    <div className="flex justify-between font-black text-gray-900 text-base pt-2 border-t border-gray-100">
                      <span>Total</span>
                      <span className="price-main">{(total + shipping).toLocaleString('fr-FR')} FCFA</span>
                    </div>
                  </div>
                </>
              )}

              {/* Promo input */}
              <div className="mt-4 flex gap-2">
                <input type="text" placeholder="Code promo" className="input-field text-xs py-2 flex-1"/>
                <button type="button" className="btn-orange-outline px-3 py-2 text-xs font-bold">
                  Appliquer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
