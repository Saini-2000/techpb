function SvgShell({ children, title }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className="service-icon"
    >
      {children}
    </svg>
  )
}

export function CodeIcon() {
  return (
    <SvgShell title="Code icon">
      <path
        d="M9 18l-6-6 6-6M15 6l6 6-6 6M14 4l-4 16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgShell>
  )
}

export function ShieldIcon() {
  return (
    <SvgShell title="Security icon">
      <path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 12l1.8 1.8L15.8 9.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgShell>
  )
}

export function CloudIcon() {
  return (
    <SvgShell title="Cloud icon">
      <path
        d="M7 18c-2.21 0-4-1.79-4-4 0-2.09 1.61-3.81 3.65-3.97C7.37 5.91 9.56 4 12.2 4c3.31 0 6 2.69 6 6 0 .33-.03.65-.08.97 1.53.53 2.63 2 2.63 3.73 0 2.21-1.79 4-4 4H7z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </SvgShell>
  )
}

export function ChartIcon() {
  return (
    <SvgShell title="Analytics icon">
      <path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M7 14l3-3 3 2 6-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgShell>
  )
}

export function LockIcon() {
  return (
    <SvgShell title="Lock icon">
      <path
        d="M17 11V7a5 5 0 10-10 0v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19 11H5v10h14V11z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 15v2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </SvgShell>
  )
}

export function RocketIcon() {
  return (
    <SvgShell title="Rocket icon">
      <path
        d="M4 20l4-1 9-9-3-3-9 9-1 4z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M14 6l4-4 1 5-5-1z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 15l-1 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </SvgShell>
  )
}

function strokeProps() {
  return { stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
}

export function MegaphoneIcon() {
  return (
    <SvgShell title="Megaphone icon">
      <path d="M3 10v4a1 1 0 001 1h2l7 4V5L6 9H4a1 1 0 00-1 1z" {...strokeProps()} />
      <path d="M17 9a4 4 0 010 6M19.5 6.5a7.5 7.5 0 010 11" {...strokeProps()} />
      <path d="M6 15l1 5h2.5l-1-4.4" {...strokeProps()} />
    </SvgShell>
  )
}

export function VideoIcon() {
  return (
    <SvgShell title="Video icon">
      <rect x="3" y="5" width="13" height="14" rx="3" {...strokeProps()} />
      <path d="M16 10l5-3v10l-5-3" {...strokeProps()} />
      <path d="M8.5 9.5v5l4-2.5-4-2.5z" {...strokeProps()} />
    </SvgShell>
  )
}

export function TargetIcon() {
  return (
    <SvgShell title="Target icon">
      <circle cx="12" cy="12" r="9" {...strokeProps()} />
      <circle cx="12" cy="12" r="5" {...strokeProps()} />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </SvgShell>
  )
}

export function SocialIcon() {
  return (
    <SvgShell title="Social media icon">
      <circle cx="6" cy="12" r="2.5" {...strokeProps()} />
      <circle cx="18" cy="6" r="2.5" {...strokeProps()} />
      <circle cx="18" cy="18" r="2.5" {...strokeProps()} />
      <path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" {...strokeProps()} />
    </SvgShell>
  )
}

export function SearchIcon() {
  return (
    <SvgShell title="Search icon">
      <circle cx="11" cy="11" r="6.5" {...strokeProps()} />
      <path d="M16 16l4.5 4.5" {...strokeProps()} />
      <path d="M8.5 12.5l1.8-1.8 1.4 1.4 2-2.3" {...strokeProps()} />
    </SvgShell>
  )
}

export function ClickIcon() {
  return (
    <SvgShell title="Pay-per-click icon">
      <path d="M9 9l11 4-5 1.5L13.5 20 9 9z" {...strokeProps()} />
      <path d="M5.5 5.5L4 4M9 3.5V2M3.5 9H2M13 5l1.5-1.5M5 13l-1.5 1.5" {...strokeProps()} />
    </SvgShell>
  )
}

export default function ServiceIcon({ name }) {
  const map = {
    code: CodeIcon,
    security: ShieldIcon,
    cloud: CloudIcon,
    analytics: ChartIcon,
    privacy: LockIcon,
    launch: RocketIcon,
    marketing: MegaphoneIcon,
    video: VideoIcon,
    ads: TargetIcon,
    social: SocialIcon,
    seo: SearchIcon,
    click: ClickIcon,
  }
  const Icon = map[name] || CodeIcon
  return (
    <span style={{ color: 'rgba(255,255,255,0.92)' }}>
      <Icon />
    </span>
  )
}
