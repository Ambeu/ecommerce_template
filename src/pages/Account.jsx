import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/* ── helpers ──────────────────────────────────────────────────────────────── */

function StatusBadge({ status }) {
  const styles = {
    'En attente':   { bg: '#FEF3C7', color: '#B45309' },
    'Confirmée':    { bg: '#DBEAFE', color: '#1D4ED8' },
    'En livraison': { bg: '#FFF7ED', color: '#C2410C' },
    'Livrée':       { bg: '#D1FAE5', color: '#065F46' },
    'Annulée':      { bg: '#FEE2E2', color: '#991B1B' },
  }
  const s = styles[status] ?? { bg: '#F3F4F6', color: '#6B7280' }
  return (
    <span style={{
      background: s.bg, color: s.color,
      fontSize: 10, fontWeight: 800, padding: '3px 9px', borderRadius: 999,
    }}>
      {status}
    </span>
  )
}

const EyeIcon = ({ open }) => open ? (
  <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
  </svg>
) : (
  <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
  </svg>
)

/* ── Login / Register form ────────────────────────────────────────────────── */

function AuthForm() {
  const { login, register } = useAuth()
  const [tab, setTab] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPwd, setShowPwd] = useState(false)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')

    if (tab === 'register' && form.password !== form.confirm) {
      setError('Les mots de passe ne correspondent pas')
      return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 650))

    const err = tab === 'login'
      ? login(form.email, form.password)
      : register(form.name, form.email, form.password)

    if (err) setError(err)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#F5F5F5', paddingBottom: 96 }}>

      {/* Orange header */}
      <div style={{ background: 'linear-gradient(135deg, #FF6A00 0%, #B84500 100%)', paddingBottom: 56 }}
        className="flex flex-col items-center px-6 pt-14 sm:pt-20">
        <div style={{
          width: 64, height: 64, background: 'rgba(255,255,255,0.2)',
          borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
        }}>
          <svg style={{ width: 30, height: 30, color: '#fff' }} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
        </div>
        <h1 style={{ color: '#fff', fontWeight: 900, fontSize: 22, margin: 0 }}>Mon compte</h1>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 }}>
          Connectez-vous pour profiter de toutes les offres
        </p>
      </div>

      {/* Card */}
      <div className="flex-1 px-4 -mt-8">
        <div style={{
          background: '#fff', borderRadius: 20, overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.10)', maxWidth: 440, margin: '0 auto',
        }}>
          {/* Tab bar */}
          <div style={{ display: 'flex', borderBottom: '1px solid #F3F4F6' }}>
            {[['login', 'Connexion'], ['register', "S'inscrire"]].map(([v, l]) => (
              <button key={v} onClick={() => { setTab(v); setError('') }}
                style={{
                  flex: 1, padding: '14px 0', fontSize: 14, fontWeight: 700, border: 'none',
                  background: 'none', cursor: 'pointer', transition: 'color 0.2s',
                  color: tab === v ? '#FF6A00' : '#9CA3AF',
                  borderBottom: `2.5px solid ${tab === v ? '#FF6A00' : 'transparent'}`,
                }}>
                {l}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Name — register only */}
            {tab === 'register' && (
              <div>
                <label className="account-label">Nom complet</label>
                <input type="text" placeholder="Ex: Moussa Koné"
                  value={form.name} onChange={set('name')}
                  className="input-field" autoComplete="name" />
              </div>
            )}

            {/* Email */}
            <div>
              <label className="account-label">Adresse email</label>
              <input type="email" placeholder="vous@exemple.com"
                value={form.email} onChange={set('email')}
                className="input-field" autoComplete="email" />
            </div>

            {/* Password */}
            <div>
              <label className="account-label">Mot de passe</label>
              <div style={{ position: 'relative' }}>
                <input type={showPwd ? 'text' : 'password'}
                  placeholder={tab === 'register' ? 'Au moins 6 caractères' : '••••••••'}
                  value={form.password} onChange={set('password')}
                  className="input-field" style={{ paddingRight: 46 }}
                  autoComplete={tab === 'login' ? 'current-password' : 'new-password'} />
                <button type="button" onClick={() => setShowPwd(s => !s)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF',
                    display: 'flex', alignItems: 'center', padding: 0 }}>
                  <EyeIcon open={showPwd} />
                </button>
              </div>
            </div>

            {/* Confirm password — register only */}
            {tab === 'register' && (
              <div>
                <label className="account-label">Confirmer le mot de passe</label>
                <input type={showPwd ? 'text' : 'password'} placeholder="••••••••"
                  value={form.confirm} onChange={set('confirm')}
                  className="input-field"
                  autoComplete="new-password" />
              </div>
            )}

            {/* Forgot password link */}
            {tab === 'login' && (
              <div style={{ textAlign: 'right', marginTop: -8 }}>
                <button type="button" style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#FF6A00', fontSize: 12, fontWeight: 600,
                }}>
                  Mot de passe oublié ?
                </button>
              </div>
            )}

            {/* Error */}
            {error && (
              <div style={{
                background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 10,
                padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <svg style={{ width: 15, height: 15, color: '#DC2626', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span style={{ fontSize: 12, color: '#B91C1C', fontWeight: 500 }}>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="btn-orange" style={{ padding: '14px', fontSize: 15, opacity: loading ? 0.75 : 1, marginTop: 4 }}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <svg style={{ width: 16, height: 16, animation: 'spin 0.8s linear infinite' }} fill="none" viewBox="0 0 24 24">
                    <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Chargement...
                </span>
              ) : tab === 'login' ? 'Se connecter' : 'Créer mon compte'}
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0' }}>
              <div style={{ flex: 1, height: 1, background: '#F3F4F6' }}/>
              <span style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>ou continuer avec</span>
              <div style={{ flex: 1, height: 1, background: '#F3F4F6' }}/>
            </div>

            {/* Social buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { label: 'Google',   letter: 'G', color: '#4285F4' },
                { label: 'Facebook', letter: 'f', color: '#1877F2' },
              ].map(s => (
                <button key={s.label} type="button"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    padding: '10px 0', border: '1.5px solid #E5E7EB', borderRadius: 10,
                    background: '#fff', fontSize: 13, fontWeight: 600, color: '#374151', cursor: 'pointer',
                    transition: 'background 0.15s',
                  }}
                  onPointerEnter={e => e.currentTarget.style.background = '#F9FAFB'}
                  onPointerLeave={e => e.currentTarget.style.background = '#fff'}>
                  <span style={{ color: s.color, fontWeight: 900, fontSize: 16 }}>{s.letter}</span>
                  {s.label}
                </button>
              ))}
            </div>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11, color: '#9CA3AF', marginTop: 20, lineHeight: 1.6 }}>
          En continuant, vous acceptez nos{' '}
          <span style={{ color: '#FF6A00', fontWeight: 600 }}>Conditions d'utilisation</span>
          {' '}et notre{' '}
          <span style={{ color: '#FF6A00', fontWeight: 600 }}>Politique de confidentialité</span>.
        </p>
      </div>
    </div>
  )
}

/* ── Account dashboard ────────────────────────────────────────────────────── */

function Dashboard() {
  const { user, orders, logout, updateProfile } = useAuth()
  const [editOpen, setEditOpen] = useState(false)
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', city: user.city || '' })
  const [savedMsg, setSavedMsg] = useState(false)

  const initials = user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSave = () => {
    updateProfile(form)
    setSavedMsg(true)
    setTimeout(() => { setSavedMsg(false); setEditOpen(false) }, 1400)
  }

  const menuItems = [
    {
      label: 'Mes adresses',
      sub: user.city || 'Aucune adresse enregistrée',
      to: '/account/addresses',
      icon: <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>,
    },
    {
      label: 'Mes favoris',
      sub: 'Produits sauvegardés',
      to: '/account/favorites',
      icon: <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>,
    },
    {
      label: 'Notifications',
      sub: 'Commandes, promos, actualités',
      to: '/account/notifications',
      icon: <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
      </svg>,
    },
    {
      label: 'Aide & Support',
      sub: 'FAQ, contact, remboursements',
      to: '/account/support',
      icon: <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>,
    },
    {
      label: 'Confidentialité',
      sub: 'Données personnelles',
      to: '/account/privacy',
      icon: <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>,
    },
  ]

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', paddingBottom: 96 }}>

      {/* ── Hero header ── */}
      <div style={{ background: 'linear-gradient(135deg, #FF6A00 0%, #B84500 100%)', paddingBottom: 44 }}
        className="px-4 pt-5 sm:pt-8">
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>

            {/* Avatar */}
            <div style={{
              width: 70, height: 70, borderRadius: '50%', flexShrink: 0,
              background: 'rgba(255,255,255,0.22)',
              border: '3px solid rgba(255,255,255,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, fontWeight: 900, color: '#fff',
            }}>
              {initials}
            </div>

            {/* Name + email */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: '#fff', fontWeight: 900, fontSize: 18, overflow: 'hidden',
                textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.name}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.email}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 5 }}>
                <svg style={{ width: 11, height: 11, color: '#FFD4A8' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>
                  Membre depuis {user.joinedAt}
                </span>
              </div>
            </div>

            {/* Edit button */}
            <button onClick={() => setEditOpen(o => !o)}
              style={{
                background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 10, padding: '7px 12px', color: '#fff', fontSize: 12, fontWeight: 700,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0,
              }}>
              <svg style={{ width: 13, height: 13 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
              Modifier
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 20 }}>
            {[
              { label: 'Commandes', value: orders.length },
              { label: 'Livrées',   value: orders.filter(o => o.status === 'Livrée').length },
              { label: 'Points',    value: '480' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'rgba(255,255,255,0.15)', borderRadius: 12,
                padding: '11px 8px', textAlign: 'center',
              }}>
                <div style={{ color: '#fff', fontSize: 24, fontWeight: 900, lineHeight: 1 }}>{s.value}</div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: 600, marginTop: 3 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '0 16px' }}>
        <div style={{ marginTop: -22, display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Edit profile card */}
          {editOpen && (
            <div style={{ background: '#fff', borderRadius: 18, overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
              className="animate-fade-up">
              <div style={{
                padding: '14px 16px', borderBottom: '1px solid #F3F4F6',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontWeight: 800, fontSize: 14, color: '#1F2937' }}>Modifier le profil</span>
                <button onClick={() => setEditOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 4 }}>
                  <svg style={{ width: 20, height: 20 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { key: 'name',  label: 'Nom complet',       type: 'text', placeholder: 'Votre nom' },
                  { key: 'phone', label: 'Téléphone',          type: 'tel',  placeholder: '+226 XX XX XX XX' },
                  { key: 'city',  label: 'Ville / Quartier',   type: 'text', placeholder: 'Ex: Ouagadougou, Sect. 15' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="account-label">{f.label}</label>
                    <input type={f.type} value={form[f.key]} onChange={set(f.key)}
                      placeholder={f.placeholder} className="input-field" />
                  </div>
                ))}
                <button onClick={handleSave}
                  className="btn-orange" style={{
                    padding: '13px', fontSize: 14, marginTop: 4,
                    background: savedMsg ? '#059669' : '#FF6A00',
                    transition: 'background 0.3s',
                  }}>
                  {savedMsg ? '✓ Modifications enregistrées !' : 'Enregistrer'}
                </button>
              </div>
            </div>
          )}

          {/* ── Orders ── */}
          <div style={{ background: '#fff', borderRadius: 18, overflow: 'hidden',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{
              padding: '14px 16px', borderBottom: '1px solid #F3F4F6',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: '#1F2937' }}>Mes commandes</span>
              <span style={{ fontSize: 11, color: '#FF6A00', fontWeight: 700 }}>
                {orders.length} au total
              </span>
            </div>

            {orders.length === 0 ? (
              <div style={{ padding: 36, textAlign: 'center' }}>
                <div style={{ fontSize: 44, marginBottom: 10 }}>🛍️</div>
                <p style={{ color: '#6B7280', fontSize: 14, fontWeight: 600, margin: '0 0 8px' }}>
                  Aucune commande pour l'instant
                </p>
                <Link to="/products" style={{
                  color: '#FF6A00', fontWeight: 700, fontSize: 13, textDecoration: 'none',
                }}>
                  Découvrir les produits →
                </Link>
              </div>
            ) : orders.map((order, idx) => (
              <div key={order.id} style={{
                padding: '14px 16px',
                borderBottom: idx < orders.length - 1 ? '1px solid #F9FAFB' : 'none',
              }}>
                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div>
                    <span style={{ fontWeight: 800, fontSize: 13, color: '#1F2937' }}>{order.id}</span>
                    <span style={{ color: '#9CA3AF', fontSize: 11, marginLeft: 8 }}>{order.date}</span>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                {/* Item thumbnails */}
                <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                  {order.items.slice(0, 3).map((item, i) => (
                    <div key={i} style={{
                      width: 54, height: 54, borderRadius: 8, overflow: 'hidden',
                      border: '1px solid #F3F4F6', background: '#F9FAFB', flexShrink: 0, position: 'relative',
                    }}>
                      <img src={item.image} alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      {item.qty > 1 && (
                        <span style={{
                          position: 'absolute', bottom: 2, right: 2, background: 'rgba(0,0,0,0.6)',
                          color: '#fff', fontSize: 9, fontWeight: 800, padding: '1px 4px', borderRadius: 4,
                        }}>
                          ×{item.qty}
                        </span>
                      )}
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <div style={{
                      width: 54, height: 54, borderRadius: 8, background: '#F3F4F6',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 800, color: '#6B7280', flexShrink: 0,
                    }}>
                      +{order.items.length - 3}
                    </div>
                  )}
                </div>

                {/* Total + CTA */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 900, fontSize: 15, color: '#FF6A00' }}>
                    {order.total.toLocaleString('fr-FR')} FCFA
                  </span>
                  {order.status === 'En livraison' && (
                    <button style={{
                      background: '#FFF7ED', color: '#EA580C', border: '1px solid #FED7AA',
                      borderRadius: 8, padding: '5px 12px', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                    }}>
                      Suivre la livraison
                    </button>
                  )}
                  {order.status === 'Livrée' && (
                    <button style={{
                      background: '#F0FDF4', color: '#16A34A', border: '1px solid #86EFAC',
                      borderRadius: 8, padding: '5px 12px', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                    }}>
                      Laisser un avis
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ── Settings menu ── */}
          <div style={{ background: '#fff', borderRadius: 18, overflow: 'hidden',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid #F3F4F6' }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: '#1F2937' }}>Paramètres</span>
            </div>
            {menuItems.map((item, i) => (
              <Link key={i} to={item.to}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '13px 16px', textDecoration: 'none',
                  borderBottom: i < menuItems.length - 1 ? '1px solid #F9FAFB' : 'none',
                  background: 'none', transition: 'background 0.15s',
                }}
                onPointerDown={e => e.currentTarget.style.background = '#FFF7ED'}
                onPointerUp={e => e.currentTarget.style.background = 'none'}
                onPointerLeave={e => e.currentTarget.style.background = 'none'}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10, background: '#FFF7ED',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#FF6A00', flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#1F2937' }}>{item.label}</div>
                  <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 1,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.sub}
                  </div>
                </div>
                <svg style={{ width: 16, height: 16, color: '#D1D5DB', flexShrink: 0 }}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
            ))}
          </div>

          {/* ── Logout ── */}
          <button onClick={logout} style={{
            width: '100%', padding: '14px 20px', borderRadius: 14,
            border: '1.5px solid #FEE2E2', background: '#FEF2F2',
            color: '#DC2626', fontWeight: 800, fontSize: 14,
            cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 9, transition: 'background 0.15s',
          }}
            onPointerDown={e => e.currentTarget.style.background = '#FEE2E2'}
            onPointerUp={e => e.currentTarget.style.background = '#FEF2F2'}
            onPointerLeave={e => e.currentTarget.style.background = '#FEF2F2'}>
            <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            Se déconnecter
          </button>

          <p style={{ textAlign: 'center', fontSize: 11, color: '#D1D5DB', paddingBottom: 8 }}>
            NOVO. v1.0.0 · Fait avec ♥ en Afrique
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── Export ───────────────────────────────────────────────────────────────── */

export default function Account() {
  const { user } = useAuth()
  return user ? <Dashboard /> : <AuthForm />
}
