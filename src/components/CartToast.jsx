import { useCart } from '../context/CartContext'

export default function CartToast() {
  const { toast } = useCart()

  return (
    <div
      className={`cart-toast ${toast ? 'cart-toast-show' : ''}`}
      aria-live="polite"
    >
      {toast && (
        <>
          <img
            src={toast.image}
            alt=""
            className="w-10 h-10 rounded-lg object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white leading-tight">Ajouté au panier</p>
            <p className="text-xs text-gray-400 truncate mt-0.5">{toast.name}</p>
          </div>
          <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/>
            </svg>
          </div>
        </>
      )}
    </div>
  )
}
