import { useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import TextArea from '../components/ui/TextArea.jsx'
import Alert from '../components/ui/Alert.jsx'
import { WHATSAPP_URL, WhatsAppGlyph } from '../components/layout/WhatsAppFab.jsx'

/** Shown to visitors as a fallback if sending fails. */
const CONTACT_EMAIL = 'techpanjab6@gmail.com'

// EmailJS keys come from .env.local (see .env.example). These are public, browser-safe keys.
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  autoReplyTemplateId: import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

/** Until EmailJS keys are added, enquiries are handed over on WhatsApp instead of email. */
const EMAIL_ENABLED = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey)

function openWhatsAppEnquiry({ name, email, message }) {
  const text = `Hi Tech Panjab, I have an enquiry.\n\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
}

async function sendEnquiry({ name, email, message }) {
  const params = {
    from_name: name.trim(),
    from_email: email.trim(),
    reply_to: email.trim(),
    message: message.trim(),
  }
  const options = { publicKey: EMAILJS.publicKey }

  // 1) Enquiry to the Tech Panjab inbox (recipient is set in the EmailJS template).
  await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, params, options)

  // 2) Optional confirmation to the visitor. A failure here must not hide a delivered enquiry.
  if (EMAILJS.autoReplyTemplateId) {
    try {
      await emailjs.send(EMAILJS.serviceId, EMAILJS.autoReplyTemplateId, params, options)
    } catch (err) {
      console.warn('[contact form] auto-reply failed:', err)
    }
  }
}

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M4 7l8 6 8-6" />
  </svg>
)

const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
  </svg>
)

const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s-7-6.1-7-11.5a7 7 0 0114 0C19 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

function validate({ name, email, message }) {
  const errors = {}

  if (!name || name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).'

  if (!email || email.trim().length < 5) {
    errors.email = 'Please enter a valid email address.'
  } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = 'Email format looks incorrect.'
  }

  if (!message || message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const canSubmit = useMemo(() => {
    return Object.keys(validate(form)).length === 0
  }, [form])

  const onSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setStatus(null)

    if (Object.keys(nextErrors).length > 0) return

    if (!EMAIL_ENABLED) {
      openWhatsAppEnquiry(form)
      setStatus({
        variant: 'success',
        message: 'WhatsApp is opening with your message ready—just tap Send and our team will reply soon.',
      })
      setForm({ name: '', email: '', message: '' })
      return
    }

    setLoading(true)
    try {
      await sendEnquiry(form)
      setStatus({
        variant: 'success',
        message: 'Thanks! Your message has been sent. We have emailed you a confirmation and will get back to you soon.',
      })
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      const reason = err instanceof Error ? err.message : err?.text || ''
      console.error('[contact form] send failed:', err)
      setStatus({
        variant: 'error',
        message: `Sorry, your message could not be sent${reason ? ` (${reason})` : ''}. Please try again, or email us directly at ${CONTACT_EMAIL}.`,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="section-head contact-shell contact-header">
            <div>
              <div className="section-kicker">Contact</div>
              <h1 className="page-hero-title" style={{ fontSize: 'clamp(30px, 4.5vw, 46px)' }}>
                Let&apos;s <span className="text-gradient">talk</span>
              </h1>
            </div>
            <div className="section-lead">
              Share your project details with us. Our team will get back to you with clear next steps.
            </div>
          </div>

          <div className="contact-shell">
            <div className="contact-page-grid">
              <div className="reveal" style={{ animationDelay: '70ms' }}>
                <div style={{ display: 'grid', gap: '10px' }}>
                  <Card className="glass contact-info-card" padded={false}>
                    <div className="contact-info-icon"><MailIcon /></div>
                    <div>
                      <div className="contact-info-title">Email Address</div>
                      <a className="contact-info-text contact-link" href="mailto:techpanjab6@gmail.com">techpanjab6@gmail.com</a>
                    </div>
                  </Card>

                  <Card className="glass contact-info-card" padded={false}>
                    <div className="contact-info-icon"><PhoneIcon /></div>
                    <div>
                      <div className="contact-info-title">Phone No</div>
                      <a className="contact-info-text contact-link" href="tel:+919816455684">+91 9816455684</a>
                    </div>
                  </Card>

                  <Card className="glass contact-info-card" padded={false}>
                    <div className="contact-info-icon"><PinIcon /></div>
                    <div>
                      <div className="contact-info-title">Address</div>
                      <div className="contact-info-text">Chandigarh, India</div>
                    </div>
                  </Card>

                  <a className="wa-card" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <WhatsAppGlyph size={22} />
                    <span>
                      <strong>Chat on WhatsApp</strong>
                      <span className="wa-card-sub">Quickest way to reach us</span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="reveal" style={{ animationDelay: '140ms' }}>
                <Card padded={false} className="glass contact-form-panel" style={{ height: '100%' }}>
                  <div style={{ padding: 24 }}>
                    <form onSubmit={onSubmit}>
                      {status ? (
                        <Alert variant={status.variant === 'success' ? 'success' : 'error'}>
                          {status.message}
                        </Alert>
                      ) : null}

                      <div className="field">
                        <Input
                          label="Full Name"
                          name="name"
                          value={form.name}
                          placeholder="Your full name"
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          error={errors.name}
                          autoComplete="name"
                        />

                        <Input
                          label="Your Email"
                          name="email"
                          type="email"
                          value={form.email}
                          placeholder="you@example.com"
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          error={errors.email}
                          autoComplete="email"
                        />

                        <TextArea
                          label="Your Request / Inquiry"
                          name="message"
                          value={form.message}
                          placeholder="Type your message"
                          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                          error={errors.message}
                          rows={7}
                        />
                      </div>

                      <div className="contact-actions" style={{ marginTop: 14 }}>
                        <Button variant="primary" disabled={!canSubmit || loading} type="submit">
                          {loading ? 'Sending...' : EMAIL_ENABLED ? 'Send message' : 'Send via WhatsApp'}
                        </Button>
                        <div className="muted" style={{ fontSize: 13 }}>
                          By submitting, you agree to our basic privacy expectations.
                        </div>
                      </div>
                    </form>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
