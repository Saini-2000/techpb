import { Link } from 'react-router-dom'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import ServiceIcon from '../components/icons/ServiceIcon.jsx'
import { ERP_SERVICES_FULL } from '../constants/erpServices.js'

export default function ErpServices() {
  return (
    <div>
      <section className="page-hero" style={{ paddingBottom: 'clamp(56px, 7vw, 88px)' }}>
        <div className="container">
          <div className="section-kicker reveal">ERPNext Services</div>
          <h1 className="page-hero-title reveal" style={{ animationDelay: '80ms' }}>
            Business modules that <span className="text-gradient">work together</span>
          </h1>
          <p className="page-hero-lead reveal" style={{ animationDelay: '160ms' }}>
            Explore our ERPNext lineup—each module is designed for clarity, control, and scale. Select a card to read
            how it can support your operations.
          </p>

          <div className="erp-grid">
            {ERP_SERVICES_FULL.map((s, idx) => (
              <Link
                key={s.slug}
                to={`/erp-services/${s.slug}`}
                className="erp-module-card-link reveal"
                style={{ animationDelay: `${idx * 70 + 40}ms` }}
                aria-label={`${s.title}: open module details`}
              >
                <Card className="erp-module-card card-fill">
                  <div className="icon-tile" aria-hidden="true">
                    <ServiceIcon name={s.icon} />
                  </div>
                  <div className="erp-module-card-title">{s.title}</div>
                  <p className="erp-module-card-summary">{s.summary}</p>
                  <span className="erp-module-card-cta">View module details →</span>
                </Card>
              </Link>
            ))}
          </div>

          <div className="erp-page-cta reveal" style={{ animationDelay: '200ms' }}>
            <div className="cta-band">
              <div className="cta-band-glow" aria-hidden="true" />
              <div className="cta-band-inner">
                <div>
                  <h2 className="cta-band-title">Need a tailored rollout?</h2>
                  <p className="cta-band-text">
                    Tell us about your industry, team size, and priorities—we will suggest a practical sequence and
                    integration plan.
                  </p>
                </div>
                <div className="cta-band-actions">
                  <Button to="/contact" variant="light">
                    Contact us <span className="btn-arrow" aria-hidden="true">→</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
