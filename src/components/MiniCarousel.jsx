import { useState, useRef } from 'react'

export default function MiniCarousel({ images = [], alt = '' }) {
  const [idx, setIdx] = useState(0)
  const startX = useRef(0)
  const delta  = useRef(0)

  if (!images.length) return null

  // ── Single image — no carousel overhead ──────────────────────────────────
  if (images.length === 1) {
    return (
      <img
        src={images[0]}
        alt={alt}
        loading="lazy"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
    )
  }

  const prev = () => setIdx(i => Math.max(0, i - 1))
  const next = () => setIdx(i => Math.min(images.length - 1, i + 1))

  return (
    <div
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', touchAction: 'pan-y' }}
      onTouchStart={e => { startX.current = e.touches[0].clientX; delta.current = 0 }}
      onTouchMove={e  => { delta.current = e.touches[0].clientX - startX.current }}
      onTouchEnd={() => {
        if (delta.current < -36) next()
        else if (delta.current > 36) prev()
        delta.current = 0
      }}
    >
      {/* ── Sliding track ── */}
      <div
        style={{
          display: 'flex',
          height: '100%',
          transform: `translateX(-${idx * 100}%)`,
          transition: 'transform 0.38s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          willChange: 'transform',
        }}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${alt} — vue ${i + 1}`}
            loading={i === 0 ? 'eager' : 'lazy'}
            draggable={false}
            style={{
              flex: '0 0 100%',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              userSelect: 'none',
            }}
          />
        ))}
      </div>

      {/* ── Pill dots — sit above the quick-add bar ── */}
      <div style={{
        position: 'absolute',
        bottom: 43,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        zIndex: 15,
        pointerEvents: 'none',
        background: 'rgba(0,0,0,0.30)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        borderRadius: 999,
        padding: '3px 7px',
      }}>
        {images.map((_, i) => (
          <div key={i} style={{
            height: 4,
            width: i === idx ? 14 : 4,
            borderRadius: 999,
            background: i === idx ? '#FF6A00' : 'rgba(255,255,255,0.75)',
            transition: 'width 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s ease',
          }} />
        ))}
      </div>

      {/* ── Desktop arrow — prev ── */}
      {idx > 0 && (
        <button
          className="mini-arrow mini-arrow-prev"
          onClick={e => { e.preventDefault(); e.stopPropagation(); prev() }}
          aria-label="Image précédente"
        >
          ‹
        </button>
      )}

      {/* ── Desktop arrow — next ── */}
      {idx < images.length - 1 && (
        <button
          className="mini-arrow mini-arrow-next"
          onClick={e => { e.preventDefault(); e.stopPropagation(); next() }}
          aria-label="Image suivante"
        >
          ›
        </button>
      )}
    </div>
  )
}
