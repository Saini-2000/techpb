/**
 * Shared service definitions for the Services page and homepage highlight.
 * Order matches the Services page.
 */
export const SERVICES_CATALOG = [
  {
    icon: 'marketing',
    category: 'marketing',
    title: 'Digital Marketing',
    description: 'End-to-end online growth plans that bring the right customers to your business.',
  },
  {
    icon: 'ads',
    category: 'marketing',
    title: 'Meta Ads',
    description: 'Facebook & Instagram ad campaigns—targeting, creatives, and budget optimisation for leads and sales.',
  },
  {
    icon: 'click',
    category: 'marketing',
    title: 'PPC Advertising',
    description: 'Google Ads and pay-per-click campaigns—keyword research, ad copy, and bid management for measurable ROI.',
  },
  {
    icon: 'video',
    category: 'marketing',
    title: 'Reel Editing',
    description: 'Scroll-stopping Instagram Reels and short videos with trendy cuts, captions, and music.',
  },
  {
    icon: 'social',
    category: 'marketing',
    title: 'Social Media Management',
    description: 'Content calendars, post designs, and consistent posting that grows your brand page.',
  },
  {
    icon: 'seo',
    category: 'marketing',
    title: 'SEO',
    description: 'Rank higher on Google with on-page fixes, local SEO, and content that converts.',
  },
  {
    icon: 'code',
    category: 'tech',
    title: 'Web Development',
    description: 'React UI, component systems, and clean front-end engineering.',
  },
  {
    icon: 'cloud',
    category: 'tech',
    title: 'Deploy & Scale',
    description: 'Production deployments, CI/CD workflows, and environment stability.',
  },
  {
    icon: 'security',
    category: 'tech',
    title: 'Security Reviews',
    description: 'Secure patterns, vulnerability mitigation, and threat-informed fixes.',
  },
  {
    icon: 'analytics',
    category: 'tech',
    title: 'Performance Optimization',
    description: 'Speed audits, bundle tuning, and UX responsiveness improvements.',
  },
  {
    icon: 'privacy',
    category: 'tech',
    title: 'Privacy & Compliance',
    description: 'Data-safe UI flows and best practices for handling sensitive inputs.',
  },
  {
    icon: 'launch',
    category: 'tech',
    title: 'Product Launch Support',
    description: 'Polish, QA checks, and release readiness for smooth go-lives.',
  },
  {
    icon: 'code',
    category: 'tech',
    title: 'Design Systems',
    description: 'Reusable components, consistent styling, and maintainable UI rules.',
  },
  {
    icon: 'analytics',
    category: 'tech',
    title: 'UX Iteration',
    description: 'Feedback loops, usability improvements, and measured enhancements.',
  },
]

/** Homepage hero sidebar highlights */
const HOME_HIGHLIGHT_TITLES = ['Web Development', 'Digital Marketing', 'Reel Editing']
export const SERVICES_HOME_HIGHLIGHT = HOME_HIGHLIGHT_TITLES.map((t) =>
  SERVICES_CATALOG.find((s) => s.title === t),
)

export const SERVICE_GROUPS = [
  {
    id: 'marketing',
    kicker: 'Digital Marketing',
    title: 'Grow your brand online',
    lead: 'Ads, reels, and social content that turn followers into customers.',
  },
  {
    id: 'tech',
    kicker: 'Web & Technology',
    title: 'Build, launch, and scale',
    lead: 'Websites, apps, and the engineering that keeps them fast and secure.',
  },
]
