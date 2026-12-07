import { useCallback, useEffect, useRef, useState } from 'react'

function initials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function perViewFor(width) {
  if (width < 700) return 1
  if (width < 1024) return 2
  return 3
}

function Stars({ rating }) {
  return (
    <div className="t-stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" className={i <= rating ? 'on' : ''}>
          <path
            d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  )
}

function Arrow({ dir }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function TestimonialSlider({ items, interval = 5000 }) {
  const [perView, setPerView] = useState(() =>
    typeof window === 'undefined' ? 3 : perViewFor(window.innerWidth),
  )
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)

  const pages = Math.max(1, items.length - perView + 1)
  const canSlide = items.length > perView

  useEffect(() => {
    const onResize = () => setPerView(perViewFor(window.innerWidth))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    setIndex((i) => Math.min(i, pages - 1))
  }, [pages])

  const go = useCallback(
    (next) => {
      setIndex(((next % pages) + pages) % pages)
    },
    [pages],
  )

  useEffect(() => {
    if (!canSlide || paused) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % pages), interval)
    return () => clearInterval(id)
  }, [canSlide, paused, pages, interval])

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
    setPaused(true)
  }

  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
    touchX.current = null
    setPaused(false)
  }

  return (
    <div
      className="t-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className="t-viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div
          className="t-track"
          style={{
            '--per-view': perView,
            transform: `translateX(calc(${-index} * (100% + var(--t-gap)) / var(--per-view)))`,
          }}
        >
          {items.map((t, i) => {
            const visible = i >= index && i < index + perView
            return (
              <article
                key={`${t.name}-${i}`}
                className="t-slide"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${items.length}`}
                aria-hidden={!visible}
              >
                <div className="card card-pad card-fill testimonial">
                  <div className="t-top">
                    <div className="testimonial-quote-mark" aria-hidden="true">
                      “
                    </div>
                    {t.rating ? <Stars rating={t.rating} /> : null}
                  </div>
                  {t.service ? <div className="t-service">{t.service}</div> : null}
                  <p className="testimonial-text">{t.quote}</p>
                  <div className="testimonial-person">
                    {t.photo ? (
                      <img className="avatar avatar-img" src={t.photo} alt="" />
                    ) : (
                      <div className="avatar" aria-hidden="true">
                        {initials(t.name)}
                      </div>
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 800 }}>{t.name}</div>
                      <div className="muted" style={{ fontSize: 13 }}>
                        {[t.role, t.company].filter(Boolean).join(', ')}
                      </div>
                    </div>
                    {t.source ? <span className="t-source">{t.source}</span> : null}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {canSlide ? (
        <div className="t-controls">
          <button type="button" className="t-arrow" onClick={() => go(index - 1)} aria-label="Previous reviews">
            <Arrow dir="prev" />
          </button>
          <div className="t-dots">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                className={`t-dot ${i === index ? 'active' : ''}`}
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
          <button type="button" className="t-arrow" onClick={() => go(index + 1)} aria-label="Next reviews">
            <Arrow dir="next" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
