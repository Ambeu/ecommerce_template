import { createContext, useContext, useReducer, useEffect } from 'react'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

const DEFAULT_NOTIF = {
  orders: true, delivery: true, flash: true, promo: true, newsletter: false,
  analytics: true, personalization: true, marketing: false,
}

const SAMPLE_ORDERS = [
  {
    id: 'ORD-2847',
    date: '28 mai 2026',
    items: [
      { name: 'Sac à main élégant', price: 25000, qty: 1,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=80&h=80&fit=crop' },
      { name: 'Écouteurs sans fil', price: 45000, qty: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop' },
    ],
    total: 70000,
    status: 'En livraison',
  },
  {
    id: 'ORD-2391',
    date: '12 mai 2026',
    items: [
      { name: 'Smartphone Android', price: 180000, qty: 1,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=80&h=80&fit=crop' },
    ],
    total: 180000,
    status: 'Livrée',
  },
  {
    id: 'ORD-1876',
    date: '30 avr. 2026',
    items: [
      { name: 'Montre moderne', price: 75000, qty: 1,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop' },
      { name: 'Chaussures de sport', price: 35000, qty: 2,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop' },
    ],
    total: 145000,
    status: 'Livrée',
  },
]

function load() {
  try {
    return {
      user:       JSON.parse(localStorage.getItem('novo_user')      || 'null'),
      orders:     JSON.parse(localStorage.getItem('novo_orders')    || '[]'),
      favorites:  JSON.parse(localStorage.getItem('novo_favorites') || '[]'),
      addresses:  JSON.parse(localStorage.getItem('novo_addresses') || '[]'),
      notifPrefs: JSON.parse(localStorage.getItem('novo_notifs')    || JSON.stringify(DEFAULT_NOTIF)),
    }
  } catch {
    return { user: null, orders: [], favorites: [], addresses: [], notifPrefs: DEFAULT_NOTIF }
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.user, orders: action.orders }
    case 'LOGOUT':
      return { ...state, user: null, orders: [], favorites: [], addresses: [] }
    case 'UPDATE':
      return { ...state, user: { ...state.user, ...action.data } }
    case 'TOGGLE_FAV': {
      const has = state.favorites.includes(action.id)
      return { ...state, favorites: has ? state.favorites.filter(i => i !== action.id) : [...state.favorites, action.id] }
    }
    case 'ADD_ADDR': {
      const addr = { ...action.data, id: Date.now() }
      const addresses = action.data.isDefault
        ? [addr, ...state.addresses.map(a => ({ ...a, isDefault: false }))]
        : [...state.addresses, addr]
      return { ...state, addresses }
    }
    case 'UPD_ADDR': {
      const addresses = state.addresses.map(a => {
        if (a.id === action.id) return { ...a, ...action.data }
        if (action.data.isDefault) return { ...a, isDefault: false }
        return a
      })
      return { ...state, addresses }
    }
    case 'DEL_ADDR':
      return { ...state, addresses: state.addresses.filter(a => a.id !== action.id) }
    case 'DEF_ADDR':
      return { ...state, addresses: state.addresses.map(a => ({ ...a, isDefault: a.id === action.id })) }
    case 'UPD_NOTIF':
      return { ...state, notifPrefs: { ...state.notifPrefs, [action.key]: action.val } }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, load)

  useEffect(() => {
    if (state.user) {
      localStorage.setItem('novo_user',      JSON.stringify(state.user))
      localStorage.setItem('novo_orders',    JSON.stringify(state.orders))
      localStorage.setItem('novo_favorites', JSON.stringify(state.favorites))
      localStorage.setItem('novo_addresses', JSON.stringify(state.addresses))
    } else {
      localStorage.removeItem('novo_user')
      localStorage.removeItem('novo_orders')
      localStorage.removeItem('novo_favorites')
      localStorage.removeItem('novo_addresses')
    }
    localStorage.setItem('novo_notifs', JSON.stringify(state.notifPrefs))
  }, [state])

  const login = (email, password) => {
    if (!email.trim())         return 'Entrez votre email'
    if (!email.includes('@'))  return 'Email invalide'
    if (!password)             return 'Entrez votre mot de passe'
    if (password.length < 4)   return 'Mot de passe trop court'
    const raw = email.split('@')[0]
    const name = raw.charAt(0).toUpperCase() + raw.slice(1)
    dispatch({
      type: 'LOGIN',
      user: { name, email: email.toLowerCase(), phone: '', city: '', joinedAt: 'juin 2026' },
      orders: SAMPLE_ORDERS,
    })
    return null
  }

  const register = (name, email, password) => {
    if (!name.trim())                         return 'Entrez votre nom'
    if (!email.trim() || !email.includes('@')) return 'Email invalide'
    if (password.length < 6)                  return '6 caractères minimum'
    dispatch({
      type: 'LOGIN',
      user: { name: name.trim(), email: email.toLowerCase(), phone: '', city: '', joinedAt: 'juin 2026' },
      orders: [],
    })
    return null
  }

  const logout           = ()          => dispatch({ type: 'LOGOUT' })
  const updateProfile    = data        => dispatch({ type: 'UPDATE', data })
  const toggleFavorite   = id          => dispatch({ type: 'TOGGLE_FAV', id })
  const addAddress       = data        => dispatch({ type: 'ADD_ADDR', data })
  const updateAddress    = (id, data)  => dispatch({ type: 'UPD_ADDR', id, data })
  const removeAddress    = id          => dispatch({ type: 'DEL_ADDR', id })
  const setDefaultAddress = id         => dispatch({ type: 'DEF_ADDR', id })
  const updateNotif      = (key, val)  => dispatch({ type: 'UPD_NOTIF', key, val })

  return (
    <Ctx.Provider value={{
      user: state.user,
      orders: state.orders,
      favorites: state.favorites,
      addresses: state.addresses,
      notifPrefs: state.notifPrefs,
      login, register, logout, updateProfile,
      toggleFavorite, addAddress, updateAddress, removeAddress, setDefaultAddress, updateNotif,
    }}>
      {children}
    </Ctx.Provider>
  )
}
