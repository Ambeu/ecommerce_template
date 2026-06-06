import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

/* ── Shared helpers ──────────────────────────────────────────────────────────── */

function SubLayout({ title, subtitle, children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/account" replace />

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', paddingBottom: 96 }}>
      <div style={{
        background: 'linear-gradient(135deg, #FF6A00 0%, #B84500 100%)',
        padding: '14px 16px 18px',
        position: 'sticky', top: 0, zIndex: 40,
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
      }}>
        <div style={{ maxWidth: 640, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/account" style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'rgba(255,255,255,0.2)',
            border: '1px solid rgba(255,255,255,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', textDecoration: 'none', flexShrink: 0,
          }}>
            <svg style={{ width: 20, height: 20 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7"/>
            </svg>
          </Link>
          <div>
            <h1 style={{ margin: 0, color: '#fff', fontWeight: 900, fontSize: 17, lineHeight: 1.2 }}>{title}</h1>
            {subtitle && (
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2 }}>{subtitle}</p>
            )}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '16px' }}>
        {children}
      </div>
    </div>
  )
}

function Toggle({ on, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      style={{
        width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
        background: on ? '#FF6A00' : '#E5E7EB',
        position: 'relative', transition: 'background 0.2s ease',
        flexShrink: 0, padding: 0,
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: '50%', background: '#fff',
        position: 'absolute', top: 3, left: on ? 23 : 3,
        transition: 'left 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
      }} />
    </button>
  )
}

function EmptyState({ icon, text, sub, linkTo, linkLabel }) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 24px' }}>
      <div style={{ fontSize: 56, marginBottom: 12 }}>{icon}</div>
      <p style={{ color: '#1F2937', fontSize: 15, fontWeight: 700, margin: '0 0 6px' }}>{text}</p>
      <p style={{ color: '#9CA3AF', fontSize: 13, margin: '0 0 20px' }}>{sub}</p>
      {linkTo && (
        <Link to={linkTo} style={{
          display: 'inline-block', background: '#FF6A00', color: '#fff',
          padding: '10px 24px', borderRadius: 12, fontWeight: 700, fontSize: 13,
          textDecoration: 'none',
        }}>
          {linkLabel}
        </Link>
      )}
    </div>
  )
}

function Card({ children, style }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 18, overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      ...style,
    }}>
      {children}
    </div>
  )
}

function CardHeader({ title }) {
  return (
    <div style={{
      padding: '13px 16px', borderBottom: '1px solid #F3F4F6',
      fontWeight: 800, fontSize: 13, color: '#374151',
    }}>
      {title}
    </div>
  )
}

/* ── Addresses ───────────────────────────────────────────────────────────────── */

const COUNTRIES = [
  "Côte d'Ivoire", 'Burkina Faso', 'Sénégal', 'Mali', 'Guinée', 'Togo', 'Bénin', 'Niger', 'Cameroun',
]

const EMPTY_FORM = { name: '', phone: '', country: "Côte d'Ivoire", city: '', district: '', isDefault: false }

export function AddressesPage() {
  const { addresses, addAddress, updateAddress, removeAddress, setDefaultAddress } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const openAdd = () => {
    setForm(EMPTY_FORM)
    setEditId(null)
    setError('')
    setShowForm(true)
  }

  const openEdit = addr => {
    setForm({ name: addr.name, phone: addr.phone, country: addr.country, city: addr.city, district: addr.district, isDefault: addr.isDefault })
    setEditId(addr.id)
    setError('')
    setShowForm(true)
  }

  const handleSave = () => {
    if (!form.name.trim()) { setError('Entrez un nom'); return }
    if (!form.phone.trim()) { setError('Entrez un numéro de téléphone'); return }
    if (!form.city.trim()) { setError('Entrez une ville'); return }
    setError('')
    if (editId) {
      updateAddress(editId, form)
    } else {
      addAddress(form)
    }
    setForm(EMPTY_FORM)
    setEditId(null)
    setShowForm(false)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditId(null)
    setForm(EMPTY_FORM)
    setError('')
  }

  const inputStyle = {
    width: '100%', boxSizing: 'border-box', border: '1.5px solid #E5E7EB',
    borderRadius: 10, padding: '11px 13px', fontSize: 14, fontFamily: 'inherit',
    outline: 'none', color: '#1F2937', background: '#FAFAFA',
  }

  const labelStyle = {
    display: 'block', fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 5,
  }

  return (
    <SubLayout title="Mes adresses" subtitle="Adresses de livraison enregistrées">

      {/* Add button */}
      {!showForm && (
        <button onClick={openAdd} style={{
          width: '100%', padding: '13px', marginBottom: 14,
          border: '2px dashed #FDBA74', borderRadius: 14, background: '#FFF7ED',
          color: '#EA580C', fontWeight: 700, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4"/>
          </svg>
          Ajouter une adresse
        </button>
      )}

      {/* Form */}
      {showForm && (
        <Card style={{ marginBottom: 14 }}>
          <CardHeader title={editId ? 'Modifier l\'adresse' : 'Nouvelle adresse'} />
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 13 }}>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label style={labelStyle}>Prénom et Nom *</label>
                <input style={inputStyle} placeholder="Ex: Kofi Mensah" value={form.name} onChange={set('name')} />
              </div>
              <div>
                <label style={labelStyle}>Téléphone *</label>
                <input style={inputStyle} placeholder="+225 07 00 00 00" value={form.phone} onChange={set('phone')} type="tel" />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Pays</label>
              <select style={{ ...inputStyle, appearance: 'none' }} value={form.country}
                onChange={e => setForm(f => ({ ...f, country: e.target.value }))}>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label style={labelStyle}>Ville / Commune *</label>
                <input style={inputStyle} placeholder="Ex: Abidjan" value={form.city} onChange={set('city')} />
              </div>
              <div>
                <label style={labelStyle}>Quartier / Rue</label>
                <input style={inputStyle} placeholder="Ex: Cocody, Rue 12" value={form.district} onChange={set('district')} />
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.isDefault}
                onChange={e => setForm(f => ({ ...f, isDefault: e.target.checked }))}
                style={{ width: 16, height: 16, accentColor: '#FF6A00' }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>Définir comme adresse par défaut</span>
            </label>

            {error && (
              <div style={{
                background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 8,
                padding: '9px 13px', fontSize: 12, color: '#B91C1C', fontWeight: 600,
              }}>
                {error}
              </div>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={handleCancel} style={{
                flex: 1, padding: '12px', border: '1.5px solid #E5E7EB', borderRadius: 10,
                background: '#fff', fontSize: 13, fontWeight: 700, color: '#6B7280', cursor: 'pointer',
              }}>
                Annuler
              </button>
              <button onClick={handleSave} style={{
                flex: 2, padding: '12px', border: 'none', borderRadius: 10,
                background: '#FF6A00', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer',
              }}>
                {editId ? 'Modifier' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Empty state */}
      {addresses.length === 0 && !showForm && (
        <Card>
          <EmptyState icon="📍" text="Aucune adresse enregistrée" sub="Ajoutez votre première adresse de livraison" />
        </Card>
      )}

      {/* Address list */}
      {addresses.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {addresses.map(addr => (
            <Card key={addr.id}>
              <div style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                      <span style={{ fontWeight: 800, fontSize: 14, color: '#1F2937' }}>{addr.name}</span>
                      {addr.isDefault && (
                        <span style={{
                          background: '#FFF7ED', color: '#EA580C', border: '1px solid #FED7AA',
                          fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 999,
                        }}>
                          Par défaut
                        </span>
                      )}
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>
                      {[addr.district, addr.city, addr.country].filter(Boolean).join(', ')}
                    </p>
                    <p style={{ margin: '3px 0 0', fontSize: 12, color: '#9CA3AF' }}>{addr.phone}</p>
                  </div>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, background: '#FFF7ED',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <svg style={{ width: 18, height: 18, color: '#FF6A00' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, paddingTop: 10, borderTop: '1px solid #F9FAFB' }}>
                  {!addr.isDefault && (
                    <button onClick={() => setDefaultAddress(addr.id)} style={{
                      flex: 1, padding: '7px 0', border: '1.5px solid #FED7AA', borderRadius: 8,
                      background: '#FFF7ED', color: '#EA580C', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                    }}>
                      Par défaut
                    </button>
                  )}
                  <button onClick={() => openEdit(addr)} style={{
                    flex: 1, padding: '7px 0', border: '1.5px solid #E5E7EB', borderRadius: 8,
                    background: '#F9FAFB', color: '#374151', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                  }}>
                    Modifier
                  </button>
                  <button onClick={() => removeAddress(addr.id)} style={{
                    flex: 1, padding: '7px 0', border: '1.5px solid #FEE2E2', borderRadius: 8,
                    background: '#FEF2F2', color: '#DC2626', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                  }}>
                    Supprimer
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </SubLayout>
  )
}

/* ── Favorites ───────────────────────────────────────────────────────────────── */

export function FavoritesPage() {
  const { favorites, toggleFavorite } = useAuth()
  const { add } = useCart()
  const [added, setAdded] = useState(null)

  const favProducts = products.filter(p => favorites.includes(p.id))

  const handleAddToCart = (e, p) => {
    e.preventDefault()
    e.stopPropagation()
    add(p)
    setAdded(p.id)
    setTimeout(() => setAdded(null), 1400)
  }

  const handleRemoveFav = (e, id) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(id)
  }

  return (
    <SubLayout
      title="Mes favoris"
      subtitle={favProducts.length ? `${favProducts.length} produit${favProducts.length > 1 ? 's' : ''} sauvegardé${favProducts.length > 1 ? 's' : ''}` : 'Produits sauvegardés'}
    >
      {favProducts.length === 0 ? (
        <Card>
          <EmptyState
            icon="❤️"
            text="Aucun favori pour l'instant"
            sub="Appuyez sur le cœur sur un produit pour le sauvegarder ici"
            linkTo="/products"
            linkLabel="Découvrir les produits"
          />
        </Card>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {favProducts.map(p => {
            const isAdded = added === p.id
            const discountPct = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null

            return (
              <Link key={p.id} to={`/products/${p.id}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: '#fff', borderRadius: 16, overflow: 'hidden',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
                }}>
                  {/* Image */}
                  <div style={{ position: 'relative', paddingTop: '100%', background: '#F9FAFB' }}>
                    <img
                      src={p.image} alt={p.name} loading="lazy"
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {discountPct && (
                      <div style={{
                        position: 'absolute', top: 6, left: 6,
                        background: '#DC2626', color: '#fff',
                        fontSize: 10, fontWeight: 800, padding: '2px 6px', borderRadius: 4,
                      }}>
                        -{discountPct}%
                      </div>
                    )}
                    {/* Remove heart */}
                    <button onClick={e => handleRemoveFav(e, p.id)} style={{
                      position: 'absolute', top: 6, right: 6,
                      width: 30, height: 30, borderRadius: '50%',
                      background: 'rgba(255,255,255,0.95)',
                      border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 1px 6px rgba(0,0,0,0.15)',
                    }}>
                      <svg style={{ width: 15, height: 15, color: '#EF4444' }} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                      </svg>
                    </button>
                  </div>

                  {/* Body */}
                  <div style={{ padding: '10px 10px 12px' }}>
                    <p style={{
                      margin: '0 0 6px', fontSize: 12, fontWeight: 600, color: '#1F2937',
                      lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical', overflow: 'hidden',
                    }}>
                      {p.name}
                    </p>
                    <div style={{ fontSize: 13, fontWeight: 900, color: '#FF6A00', marginBottom: 8 }}>
                      {p.price.toLocaleString('fr-FR')} <span style={{ fontSize: 10, fontWeight: 700 }}>FCFA</span>
                    </div>
                    <button onClick={e => handleAddToCart(e, p)} style={{
                      width: '100%', padding: '8px 0', border: 'none', borderRadius: 8,
                      background: isAdded ? '#059669' : '#FF6A00',
                      color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                      transition: 'background 0.2s ease',
                    }}>
                      {isAdded ? '✓ Ajouté !' : '+ Panier'}
                    </button>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </SubLayout>
  )
}

/* ── Notifications ───────────────────────────────────────────────────────────── */

const NOTIF_SECTIONS = [
  {
    title: 'Commandes & Livraisons',
    icon: '📦',
    items: [
      { key: 'orders',   label: 'Statut de commande',       sub: 'Confirmation, expédition, livraison' },
      { key: 'delivery', label: 'Mises à jour de livraison', sub: 'Suivi en temps réel de vos colis' },
    ],
  },
  {
    title: 'Promotions & Offres',
    icon: '🏷️',
    items: [
      { key: 'flash', label: 'Ventes Flash',  sub: 'Offres limitées et deals exclusifs' },
      { key: 'promo', label: 'Codes promo',   sub: 'Réductions personnalisées pour vous' },
    ],
  },
  {
    title: 'Newsletter',
    icon: '✉️',
    items: [
      { key: 'newsletter', label: 'Email hebdomadaire', sub: 'Nouveautés et tendances de la semaine' },
    ],
  },
]

export function NotificationsPage() {
  const { notifPrefs, updateNotif } = useAuth()

  return (
    <SubLayout title="Notifications" subtitle="Gérez vos préférences de notification">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {NOTIF_SECTIONS.map(section => (
          <Card key={section.title}>
            <div style={{
              padding: '12px 16px', borderBottom: '1px solid #F3F4F6',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ fontSize: 16 }}>{section.icon}</span>
              <span style={{ fontWeight: 800, fontSize: 13, color: '#374151' }}>{section.title}</span>
            </div>
            {section.items.map((item, i) => (
              <div key={item.key} style={{
                padding: '14px 16px',
                display: 'flex', alignItems: 'center', gap: 12,
                borderBottom: i < section.items.length - 1 ? '1px solid #F9FAFB' : 'none',
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#1F2937' }}>{item.label}</div>
                  <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{item.sub}</div>
                </div>
                <Toggle
                  on={notifPrefs[item.key] ?? false}
                  onChange={val => updateNotif(item.key, val)}
                />
              </div>
            ))}
          </Card>
        ))}

        <p style={{ textAlign: 'center', fontSize: 11, color: '#9CA3AF', lineHeight: 1.6, margin: '4px 0 0' }}>
          Les notifications importantes liées à votre sécurité sont toujours activées.
        </p>
      </div>
    </SubLayout>
  )
}

/* ── Support ─────────────────────────────────────────────────────────────────── */

const FAQ = [
  {
    q: 'Comment suivre ma commande ?',
    a: 'Rendez-vous dans "Mes commandes" depuis votre espace compte. Cliquez sur "Suivre la livraison" pour voir le statut en temps réel de votre colis.',
  },
  {
    q: 'Quels sont les modes de paiement acceptés ?',
    a: 'Nous acceptons Orange Money, MTN Mobile Money, Wave, Moov Money, les cartes bancaires (Visa/Mastercard) et le paiement en espèces à la livraison.',
  },
  {
    q: 'Quel est le délai de livraison ?',
    a: '24 à 48h en zones urbaines, 3 à 5 jours en zones rurales. Les délais peuvent varier selon votre localité et la disponibilité du produit.',
  },
  {
    q: 'Comment retourner un article ?',
    a: 'Vous disposez de 30 jours après réception pour retourner un article non conforme ou défectueux. Contactez notre support en indiquant votre numéro de commande.',
  },
  {
    q: 'La livraison est-elle gratuite ?',
    a: 'La livraison est offerte pour toute commande supérieure à 50 000 FCFA. En dessous de ce montant, des frais de 2 000 à 5 000 FCFA s\'appliquent selon votre zone.',
  },
  {
    q: 'Comment modifier ou annuler une commande ?',
    a: 'Vous pouvez annuler une commande dans les 2 heures suivant la validation. Passé ce délai, contactez notre service client dès que possible.',
  },
]

export function SupportPage() {
  const [openFaq, setOpenFaq] = useState(null)

  const contacts = [
    {
      label: 'WhatsApp',
      sub: 'Réponse rapide',
      href: 'https://wa.me/22507000000',
      bg: '#25D366',
      icon: (
        <svg style={{ width: 22, height: 22 }} fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
    },
    {
      label: 'Email',
      sub: 'support@novo.ci',
      href: 'mailto:support@novo.ci',
      bg: '#FF6A00',
      icon: (
        <svg style={{ width: 22, height: 22 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      ),
    },
    {
      label: 'Appeler',
      sub: '+225 07 000 000',
      href: 'tel:+22507000000',
      bg: '#3B82F6',
      icon: (
        <svg style={{ width: 22, height: 22 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
        </svg>
      ),
    },
  ]

  return (
    <SubLayout title="Aide & Support" subtitle="Comment pouvons-nous vous aider ?">

      {/* Contact cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
        {contacts.map(c => (
          <a key={c.label} href={c.href} style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#fff', borderRadius: 16, padding: '14px 8px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              transition: 'transform 0.15s',
            }}
              onPointerDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
              onPointerUp={e => e.currentTarget.style.transform = 'scale(1)'}
              onPointerLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, background: c.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
              }}>
                {c.icon}
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 800, fontSize: 12, color: '#1F2937' }}>{c.label}</div>
                <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 1 }}>{c.sub}</div>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* FAQ */}
      <Card style={{ marginBottom: 14 }}>
        <CardHeader title="Questions fréquentes" />
        {FAQ.map((item, i) => (
          <div key={i} style={{ borderBottom: i < FAQ.length - 1 ? '1px solid #F9FAFB' : 'none' }}>
            <button
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              style={{
                width: '100%', padding: '13px 16px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1F2937', flex: 1 }}>{item.q}</span>
              <svg
                style={{
                  width: 16, height: 16, color: '#FF6A00', flexShrink: 0,
                  transform: openFaq === i ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease',
                }}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            {openFaq === i && (
              <div style={{
                padding: '0 16px 14px',
                fontSize: 13, color: '#4B5563', lineHeight: 1.65,
              }}>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </Card>

      {/* Signaler un problème */}
      <Card>
        <CardHeader title="Signaler un problème" />
        <div style={{ padding: 16 }}>
          <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 14px', lineHeight: 1.5 }}>
            Vous n'avez pas trouvé de réponse ? Décrivez votre problème et notre équipe vous répondra dans les 24h.
          </p>
          <textarea
            placeholder="Décrivez votre problème ici..."
            rows={4}
            style={{
              width: '100%', boxSizing: 'border-box', border: '1.5px solid #E5E7EB',
              borderRadius: 10, padding: '11px 13px', fontSize: 13, fontFamily: 'inherit',
              resize: 'none', outline: 'none', color: '#1F2937',
            }}
          />
          <button style={{
            width: '100%', marginTop: 10, padding: '12px', border: 'none', borderRadius: 10,
            background: '#FF6A00', color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer',
          }}>
            Envoyer le message
          </button>
        </div>
      </Card>
    </SubLayout>
  )
}

/* ── Privacy ─────────────────────────────────────────────────────────────────── */

const PRIVACY_TOGGLES = [
  {
    key: 'analytics',
    label: 'Données analytiques',
    sub: "Nous aider à améliorer l'application via des statistiques anonymisées",
    icon: '📊',
  },
  {
    key: 'personalization',
    label: 'Personnalisation',
    sub: 'Recommandations de produits basées sur vos achats et préférences',
    icon: '✨',
  },
  {
    key: 'marketing',
    label: 'Marketing tiers',
    sub: 'Publicités personnalisées diffusées par nos partenaires',
    icon: '📢',
  },
]

export function PrivacyPage() {
  const { notifPrefs, updateNotif, logout } = useAuth()
  const navigate = useNavigate()
  const [showDelete, setShowDelete] = useState(false)
  const [exported, setExported] = useState(false)

  const handleExport = () => {
    setExported(true)
    setTimeout(() => setExported(false), 3000)
  }

  const handleDelete = () => {
    logout()
    navigate('/')
  }

  return (
    <SubLayout title="Confidentialité" subtitle="Contrôlez vos données personnelles">

      {/* Privacy toggles */}
      <Card style={{ marginBottom: 14 }}>
        <CardHeader title="Utilisation de vos données" />
        {PRIVACY_TOGGLES.map((item, i) => (
          <div key={item.key} style={{
            padding: '14px 16px',
            display: 'flex', alignItems: 'center', gap: 12,
            borderBottom: i < PRIVACY_TOGGLES.length - 1 ? '1px solid #F9FAFB' : 'none',
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10, background: '#F3F4F6',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, flexShrink: 0,
            }}>
              {item.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: '#1F2937' }}>{item.label}</div>
              <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2, lineHeight: 1.4 }}>{item.sub}</div>
            </div>
            <Toggle
              on={notifPrefs[item.key] ?? false}
              onChange={val => updateNotif(item.key, val)}
            />
          </div>
        ))}
      </Card>

      {/* Legal links */}
      <Card style={{ marginBottom: 14 }}>
        <CardHeader title="Documents légaux" />
        {[
          { label: "Politique de confidentialité", icon: '🔒' },
          { label: "Conditions d'utilisation", icon: '📋' },
          { label: 'Politique des cookies', icon: '🍪' },
        ].map((item, i, arr) => (
          <button key={item.label} style={{
            width: '100%', padding: '13px 16px',
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
            borderBottom: i < arr.length - 1 ? '1px solid #F9FAFB' : 'none',
          }}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: '#1F2937' }}>{item.label}</span>
            <svg style={{ width: 16, height: 16, color: '#D1D5DB' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        ))}
      </Card>

      {/* Export data */}
      <Card style={{ marginBottom: 14 }}>
        <div style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ fontSize: 20 }}>💾</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#1F2937' }}>Exporter mes données</div>
              <div style={{ fontSize: 12, color: '#9CA3AF' }}>Obtenez une copie de toutes vos données</div>
            </div>
          </div>
          <button onClick={handleExport} style={{
            width: '100%', padding: '11px', border: '1.5px solid #E5E7EB', borderRadius: 10,
            background: exported ? '#F0FDF4' : '#F9FAFB',
            color: exported ? '#16A34A' : '#374151',
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}>
            {exported ? '✓ Demande envoyée ! Vous recevrez un email.' : 'Télécharger mes données'}
          </button>
        </div>
      </Card>

      {/* Delete account */}
      {!showDelete ? (
        <button onClick={() => setShowDelete(true)} style={{
          width: '100%', padding: '14px 20px', borderRadius: 14,
          border: '1.5px solid #FEE2E2', background: '#FEF2F2',
          color: '#DC2626', fontWeight: 800, fontSize: 14,
          cursor: 'pointer', display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: 9,
        }}>
          <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
          </svg>
          Supprimer mon compte
        </button>
      ) : (
        <div style={{
          background: '#FEF2F2', border: '1.5px solid #FCA5A5',
          borderRadius: 18, padding: '20px 16px',
          boxShadow: '0 2px 12px rgba(220,38,38,0.10)',
        }}>
          <div style={{ textAlign: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>⚠️</div>
            <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 900, color: '#991B1B' }}>
              Confirmer la suppression
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: '#B91C1C', lineHeight: 1.6 }}>
              Toutes vos données, commandes et favoris seront <strong>définitivement supprimés</strong>. Cette action est irréversible.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => setShowDelete(false)} style={{
              flex: 1, padding: '12px', border: '1.5px solid #E5E7EB', borderRadius: 10,
              background: '#fff', fontSize: 13, fontWeight: 700, color: '#374151', cursor: 'pointer',
            }}>
              Annuler
            </button>
            <button onClick={handleDelete} style={{
              flex: 1, padding: '12px', border: 'none', borderRadius: 10,
              background: '#DC2626', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer',
            }}>
              Supprimer
            </button>
          </div>
        </div>
      )}
    </SubLayout>
  )
}
