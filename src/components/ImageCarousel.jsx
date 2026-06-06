import { useState, useRef, useCallback } from 'react'

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
    strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
    <path d="M15 18l-6-6 6-6"/>
  </svg>
)
const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
    strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
    <path d="M9 18l6-6-6-6"/>
  </svg>
)

export default function ImageCarousel({ images = [], alt = '' }) {
  const [current, setCurrent] = useState(0)
  const trackRef = useRef(null)
  const scrolling = useRef(false)

  const goTo = useCallback(i => {
    if (!trackRef.current) return
    const width = trackRef.current.clientWidth
    trackRef.current.scrollTo({ left: i * width, behavior: 'smooth' })
    setCurrent(i)
  }, [])

  const onScroll = useCallback(() => {
    if (!trackRef.current || scrolling.current) return
    scrolling.current = true
    requestAnimationFrame(() => {
      if (trackRef.current) {
        const width = trackRef.current.clientWidth || 1
        const idx = Math.round(trackRef.current.scrollLeft / width)
        setCurrent(Math.min(Math.max(idx, 0), images.length - 1))
      }
      scrolling.current = false
    })
  }, [images.length])

  if (!images.length) return null

  if (images.length === 1) {
    return (
      <div className="carousel-single">
        <img src={images[0]} alt={alt} />
      </div>
    )
  }

  return (
    <div className="carousel-root">

      {/* ── Main scrollable track ── */}
      <div
        className="carousel-track"
        ref={trackRef}
        onScroll={onScroll}
      >
        {images.map((src, i) => (
          <div key={i} className="carousel-slide">
            <img
              src={src}
              alt={`${alt} — vue ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* ── Photo counter (top-right badge) ── */}
      <div className="carousel-counter">
        {current + 1} / {images.length}
      </div>

      {/* ── Desktop arrows (appear on hover of .carousel-root) ── */}
      {current > 0 && (
        <button
          className="carousel-arrow carousel-arrow-prev"
          onClick={() => goTo(current - 1)}
          aria-label="Image précédente"
        >
          <ChevronLeft />
        </button>
      )}
      {current < images.length - 1 && (
        <button
          className="carousel-arrow carousel-arrow-next"
          onClick={() => goTo(current + 1)}
          aria-label="Image suivante"
        >
          <ChevronRight />
        </button>
      )}

      {/* ── Dots — mobile only ── */}
      <div className="carousel-dots" role="tablist" aria-label="Images">
        {images.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            onClick={() => goTo(i)}
            className={`carousel-dot${i === current ? ' active' : ''}`}
            aria-label={`Voir image ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Thumbnail strip — desktop only ── */}
      <div className="carousel-thumbs">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`carousel-thumb${i === current ? ' active' : ''}`}
            aria-label={`Miniature ${i + 1}`}
          >
            <img src={src} alt={`Miniature ${i + 1}`} />
          </button>
        ))}
      </div>

    </div>
  )
}
