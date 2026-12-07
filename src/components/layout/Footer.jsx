import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo-badge.png'

// TODO: replace the '#' placeholders with the real LinkedIn and Facebook page URLs
const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/techpanjab',
    icon: (
      <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-9.4a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z" />
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    ),
  },
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z" />
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/919816455684',
    icon: (
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.29A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z" />
    ),
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <img className="footer-logo" src={logo} alt="Tech Panjab logo" width="72" height="72" />
              <div className="footer-title" style={{ fontSize: 20 }}>Tech Panjab</div>
            </div>
            <div className="muted" style={{ marginTop: 10, lineHeight: 1.6 }}>
              Building modern web products with performance, security, and design craft.
            </div>
            <div className="footer-social">
              {SOCIAL_LINKS.map(({ name, href, icon }) => (
                <a
                  key={name}
                  className="footer-social-link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="footer-title">Company</div>
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <NavLink to="/about" className="footer-link">
                About
              </NavLink>
              <NavLink to="/services" className="footer-link">
                Services
              </NavLink>
              <NavLink to="/erp-services" className="footer-link">
                ERPNext Services
              </NavLink>
              <NavLink to="/contact" className="footer-link">
                Contact
              </NavLink>
            </div>
          </div>
          <div>
            <div className="footer-title">Services</div>
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['Digital Marketing', 'Meta Ads', 'Reel Editing', 'Web Development'].map((label) => (
                <NavLink key={label} to="/services" className="footer-link">
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
          <div>
            <div className="footer-title">Get in touch</div>
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <a className="footer-link" href="mailto:techpanjab6@gmail.com">
                techpanjab6@gmail.com
              </a>
              <a className="footer-link" href="tel:+919816455684">
                +919816455684
              </a>
              <div className="muted" style={{ marginTop: 4, lineHeight: 1.55 }}>
                Chandigarh, India
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} Tech Panjab. All rights reserved.</div>
          <div className="muted" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <NavLink to="/privacy-policy" className="footer-link" style={{ padding: 0 }}>
              Privacy
            </NavLink>
            <span>•</span>
            <NavLink to="/terms-conditions" className="footer-link" style={{ padding: 0 }}>
              Terms
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
