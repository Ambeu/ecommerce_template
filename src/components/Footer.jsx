import { Link } from 'react-router-dom'

const cols = [
  {
    title: 'Boutique',
    links: [['/', 'Accueil'], ['/products', 'Tous les produits'], ['/products?cat=Mode', 'Mode'], ['/products?cat=Électronique', 'Électronique'], ['/products?cat=Maison', 'Maison']],
  },
  {
    title: 'Mon compte',
    links: [['/cart', 'Mon panier'], ['/checkout', 'Commander'], ['#', 'Mes commandes'], ['#', 'Mes favoris']],
  },
  {
    title: 'Aide',
    links: [['#', 'FAQ'], ['#', 'Livraison & retours'], ['#', 'Politique de remboursement'], ['#', 'Contactez-nous']],
  },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-sm">

      {/* Newsletter strip */}
      <div className="bg-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white text-center sm:text-left">
            <p className="font-black text-lg leading-tight">Offres exclusives dans votre boîte mail</p>
            <p className="text-orange-100 text-sm">Inscrivez-vous et recevez -10% sur votre première commande</p>
          </div>
          <form onSubmit={e => e.preventDefault()} className="flex w-full sm:w-auto max-w-sm">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 px-4 py-2.5 rounded-l-lg text-sm text-gray-800 placeholder:text-gray-400 border-0 outline-none"
            />
            <button
              type="submit"
              className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-5 py-2.5 rounded-r-lg text-sm transition-colors whitespace-nowrap"
            >
              S'abonner
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <span className="text-white font-black text-xl">NOVO<span className="text-orange-400">.</span></span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-5">
              Votre boutique en ligne de confiance. Des milliers de produits de qualité livrés rapidement partout en Côte d'Ivoire.
            </p>
            <div className="flex items-center gap-3 mb-5">
              {[
                { label: 'Facebook', d: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                { label: 'Instagram', d: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 19.5h11a3 3 0 003-3v-11a3 3 0 00-3-3h-11a3 3 0 00-3 3v11a3 3 0 003 3z' },
                { label: 'WhatsApp', d: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z' },
              ].map(s => (
                <button key={s.label} aria-label={s.label}
                  className="w-8 h-8 bg-gray-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors group">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d={s.d}/>
                  </svg>
                </button>
              ))}
            </div>

            {/* Contact */}
            <div className="space-y-2 text-xs text-gray-500">
              <p className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-orange-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                +225 07 00 00 00 00
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-orange-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                contact@novo.ci
              </p>
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(([to, label]) => (
                  <li key={label}>
                    <Link to={to} className="text-gray-500 hover:text-orange-400 transition-colors text-xs">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment icons */}
        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} NOVO. Tous droits réservés. | Abidjan, Côte d'Ivoire
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600 mr-1">Paiement :</span>
            {['Visa', 'MasterCard', 'Orange Money', 'MTN', 'Wave'].map(pm => (
              <span key={pm} className="bg-gray-800 text-gray-400 text-[9px] font-bold px-2 py-1 rounded border border-gray-700 whitespace-nowrap">
                {pm}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
