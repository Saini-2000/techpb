import Card from '../components/ui/Card.jsx'
import ServiceIcon from '../components/icons/ServiceIcon.jsx'
import Button from '../components/ui/Button.jsx'
import { WHATSAPP_URL, WhatsAppGlyph } from '../components/layout/WhatsAppFab.jsx'
import { SERVICES_CATALOG, SERVICE_GROUPS } from '../constants/servicesCatalog.js'

export default function Services() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker reveal">Services</div>
          <h1 className="page-hero-title reveal" style={{ animationDelay: '80ms' }}>
            Everything you need to <span className="text-gradient">launch &amp; grow</span>
          </h1>
          <p className="page-hero-lead reveal" style={{ animationDelay: '160ms' }}>
            From websites and ERPNext to Meta ads and reels—choose a starting point, and we tailor the scope to your
            team, timeline, and goals.
          </p>
        </div>
      </section>

      {SERVICE_GROUPS.map((group) => {
        const items = SERVICES_CATALOG.filter((s) => s.category === group.id)
        return (
          <section key={group.id} className="section-tight">
            <div className="container">
              <div className="section-head reveal">
                <div>
                  <div className="section-kicker">{group.kicker}</div>
                  <h2 className="section-title">{group.title}</h2>
                </div>
                <div className="section-lead">{group.lead}</div>
              </div>

              <div style={{ marginTop: 24 }} className={group.id === 'marketing' ? 'grid-3' : 'grid-4'}>
                {items.map((s, idx) => (
                  <div
                    key={s.title}
                    className={`reveal ${group.id === 'marketing' && idx === 0 && items.length % 3 === 2 ? 'span-2' : ''}`}
                    style={{ animationDelay: `${idx * 90 + 60}ms` }}
                  >
                    <Card className="card-fill service-card">
                      <span className="icon-tile">
                        <ServiceIcon name={s.icon} />
                      </span>
                      <div className="card-title">{s.title}</div>
                      <div className="muted" style={{ marginTop: 8, lineHeight: 1.65, fontSize: 14 }}>
                        {s.description}
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-band-glow" aria-hidden="true" />
            <div className="cta-band-inner">
              <div>
                <h2 className="cta-band-title">Have a project in mind?</h2>
                <p className="cta-band-text">Tell us what you’re building and we’ll propose a clear plan.</p>
              </div>
              <div className="cta-band-actions">
                <Button to="/contact" variant="light">
                  Contact us <span className="btn-arrow" aria-hidden="true">→</span>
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
