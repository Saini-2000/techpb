import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import TestimonialSlider from '../components/ui/TestimonialSlider.jsx'
import { TESTIMONIALS } from '../constants/testimonials.js'
import ServiceIcon from '../components/icons/ServiceIcon.jsx'
import { WHATSAPP_URL, WhatsAppGlyph } from '../components/layout/WhatsAppFab.jsx'
import { ERP_HOME_FEATURES, ERP_SERVICES_FULL } from '../constants/erpServices.js'
import { SERVICES_CATALOG, SERVICES_HOME_HIGHLIGHT } from '../constants/servicesCatalog.js'

/** Stock video: abstract business / office (Pexels — free to use) */
const HERO_VIDEO_SRC =
  'https://videos.pexels.com/video-files/3255275/3255275-hd_1920_1080_25fps.mp4'

const process = [
  {
    title: 'Discover',
    text: 'A free discovery call to understand your goals, users, and the workflows that matter most.',
  },
  {
    title: 'Design',
    text: 'Clear flows and polished UI, reviewed with you before a single line of production code.',
  },
  {
    title: 'Build',
    text: 'Short sprints with regular demos, so you always see real progress and can steer early.',
  },
  {
    title: 'Launch & support',
    text: 'QA, smooth go-live, and ongoing help as your team and business grow.',
  },
]

const trustPoints = ['Free discovery call', 'Web, ERPNext & marketing under one roof', 'Based in Chandigarh, India']

const marqueeItems = [
  ...SERVICES_CATALOG.map((s) => s.title),
  ...ERP_SERVICES_FULL.map((s) => `${s.title} ERPNext`),
]

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Home() {
  return (
    <div>
      {/* ───────── Hero ───────── */}
      <section className="video-hero" aria-label="Intro">
        <video className="video-hero-media" autoPlay muted loop playsInline preload="metadata">
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="video-hero-overlay" aria-hidden="true" />
        <div className="video-hero-inner">
          <div className="pill reveal">
            <span className="pill-dot" aria-hidden="true" />
            ERPNext • Web development • Digital marketing
          </div>
          <h1 className="video-hero-title reveal" style={{ animationDelay: '80ms' }}>
            Streamline your business with <span className="text-gradient">smart ERPNext solutions</span>
          </h1>
          <p className="video-hero-lead reveal" style={{ animationDelay: '160ms' }}>
            Connect operations, finance, and customer workflows in one place—built for clarity, speed, and
            growth across teams.
          </p>
          <div className="video-hero-actions reveal" style={{ animationDelay: '240ms' }}>
            <Button to="/contact" variant="primary">
              Talk to us <span className="btn-arrow" aria-hidden="true">→</span>
            </Button>
            <Button href={WHATSAPP_URL} variant="secondary" target="_blank" rel="noopener noreferrer">
              <WhatsAppGlyph size={18} /> WhatsApp us
            </Button>
          </div>
          <ul className="trust-row reveal" style={{ animationDelay: '320ms' }}>
            {trustPoints.map((t) => (
              <li key={t}>
                <span className="trust-check">
                  <CheckIcon />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ───────── Marquee ───────── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-star">✦</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ───────── Intro + highlighted services ───────── */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-card glass reveal">
              <div className="hero-blob one" aria-hidden="true" />
              <div className="hero-blob two" aria-hidden="true" />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <span className="chip">Design • Engineering • Delivery</span>
                <span className="chip chip-accent">Built for modern teams</span>
              </div>

              <h2 className="hero-title">
                Ship <span className="text-gradient">stunning</span> web experiences
              </h2>
              <p className="hero-subtitle">
                A professional engineering partner for websites, dashboards, and production-ready product
                UI—crafted with performance and security.
              </p>

              <div className="hero-actions">
                <Button to="/services" variant="primary">
                  Explore services <span className="btn-arrow" aria-hidden="true">→</span>
                </Button>
                <Button to="/contact" variant="secondary">
                  Talk to us
                </Button>
              </div>

              <div className="hero-stats" aria-label="Quick highlights">
                <div className="stat">
                  <div className="stat-number text-gradient">Fast</div>
                  <div className="stat-label">Performance-focused builds</div>
                </div>
                <div className="stat">
                  <div className="stat-number text-gradient">Secure</div>
                  <div className="stat-label">Safe patterns &amp; reviews</div>
                </div>
              </div>
            </div>

            <div>
              <div className="glass hero-card reveal" style={{ padding: 22, animationDelay: '120ms' }}>
                <div className="panel-title">What we do best</div>
                <div className="muted" style={{ marginTop: 6, lineHeight: 1.6, fontSize: 14 }}>
                  Highlighted services—explore the full lineup on our Services page.
                </div>
                <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {SERVICES_HOME_HIGHLIGHT.map((s) => (
                    <Link key={s.title} to="/services" className="mini-service">
                      <span className="icon-tile icon-tile-sm">
                        <ServiceIcon name={s.icon} />
                      </span>
                      <span style={{ flex: 1 }}>
                        <span className="mini-service-title">{s.title}</span>
                        <span className="mini-service-text">{s.description}</span>
                      </span>
                      <span className="mini-service-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
                <div style={{ marginTop: 16 }}>
                  <Button to="/services" variant="secondary" size="sm">
                    View all services
                  </Button>
                </div>
              </div>
              <div style={{ height: 14 }} />
              <div className="card card-pad callout reveal" style={{ animationDelay: '220ms' }}>
                <div>
                  <div className="panel-title">Need a fast start?</div>
                  <div className="muted" style={{ marginTop: 6, lineHeight: 1.6 }}>
                    Get a free UI/UX discovery call—then we map your roadmap to a clean build plan.
                  </div>
                </div>
                <Button to="/contact" variant="primary">
                  Book a call
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── ERP ───────── */}
      <section className="section-tight">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <div className="section-kicker">ERPNext Services</div>
              <h2 className="section-title">
                Modular solutions for <span className="text-gradient">real-world operations</span>
              </h2>
            </div>
            <div className="section-lead">
              Manufacturing, CRM, inventory, and more—implemented with a consistent, scalable foundation.
            </div>
          </div>

          <div style={{ marginTop: 26 }} className="grid-3">
            {ERP_HOME_FEATURES.map((s, idx) => (
              <div key={s.slug} className="reveal" style={{ animationDelay: `${idx * 120 + 80}ms` }}>
                <Card className="erp-home-card card-fill">
                  <span className="icon-tile">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <div className="card-title">{s.title}</div>
                  <div className="muted" style={{ marginTop: 8, lineHeight: 1.65, fontSize: 14, flex: 1 }}>
                    {s.summary}
                  </div>
                  <div style={{ marginTop: 18 }}>
                    <Button to={`/erp-services/${s.slug}`} variant="secondary" size="sm">
                      View details <span className="btn-arrow" aria-hidden="true">→</span>
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 30, display: 'flex', justifyContent: 'center' }}>
            <Button to="/erp-services" variant="primary">
              View all ERPNext modules <span className="btn-arrow" aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </section>

      {/* ───────── Process ───────── */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head-center reveal">
            <div>
              <div className="section-kicker">How we work</div>
              <h2 className="section-title">
                From idea to launch, <span className="text-gradient">without the chaos</span>
              </h2>
            </div>
          </div>

          <div className="process-grid">
            {process.map((p, idx) => (
              <div key={p.title} className="process-step reveal" style={{ animationDelay: `${idx * 110}ms` }}>
                <div className="process-num">{String(idx + 1).padStart(2, '0')}</div>
                <div className="card-title" style={{ marginTop: 14 }}>
                  {p.title}
                </div>
                <div className="muted" style={{ marginTop: 8, lineHeight: 1.65, fontSize: 14 }}>
                  {p.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Testimonials ───────── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head reveal">
            <div>
              <div className="section-kicker">Testimonials</div>
              <h2 className="section-title">
                Loved by teams who <span className="text-gradient">ship</span>
              </h2>
            </div>
            <div className="section-lead">
              Short feedback from clients—focused on quality, communication, and outcomes.
            </div>
          </div>

          <div style={{ marginTop: 26 }} className="reveal">
            <TestimonialSlider items={TESTIMONIALS} />
          </div>
        </div>
      </section>

      {/* ───────── CTA band ───────── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-band-glow" aria-hidden="true" />
            <div className="cta-band-inner">
              <div>
                <h2 className="cta-band-title">Ready to build something great?</h2>
                <p className="cta-band-text">
                  Tell us about your project—we&apos;ll reply with a clear plan, timeline, and next steps.
                </p>
              </div>
              <div className="cta-band-actions">
                <Button to="/contact" variant="light">
                  Start a project <span className="btn-arrow" aria-hidden="true">→</span>
                </Button>
                <Button href={WHATSAPP_URL} variant="secondary" target="_blank" rel="noopener noreferrer">
                  <WhatsAppGlyph size={18} /> WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
