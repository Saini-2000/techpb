import Card from '../components/ui/Card.jsx'

const values = [
  {
    title: 'Mission',
    description:
      'Help teams build modern products that look beautiful, feel effortless, and stay reliable at scale.',
  },
  {
    title: 'Vision',
    description:
      'Become the go-to partner for design-forward engineering—where craft, safety, and speed come together.',
  },
  {
    title: 'Values',
    description:
      'Clarity in communication, integrity in delivery, and continuous improvement in every sprint.',
  },
]

// To use a real photo, import it and add `photo: importedImage` to that member.
const team = [
  {
    name: 'Jaskaran Singh',
    role: 'AI Engineer',
    bio: 'AI-powered features, automation, and smart workflows that save your team time.',
  },
  {
    name: 'Madhu Bala',
    role: 'Full Stack Developer',
    bio: 'Fast, secure web apps—from polished front-end UI to reliable back-end systems.',
  },
  {
    name: 'Arshdeep Singh',
    role: 'Digital Marketing Manager',
    bio: 'Meta ads, reels, and social strategy that turn followers into customers.',
  },
  {
    name: 'Pardeep Singh',
    role: 'ERPNext Developer & Business Consultant',
    bio: 'ERPNext setup and customisation, mapped to how your business actually runs.',
  },
]

function initials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function About() {
  return (
    <div>
      <section className="page-hero" style={{ paddingBottom: 'clamp(56px, 7vw, 88px)' }}>
        <div className="container">
          <div className="section-kicker reveal">About</div>
          <h1 className="page-hero-title reveal" style={{ animationDelay: '80ms' }}>
            We build products teams <span className="text-gradient">love to ship</span>
          </h1>
          <div className="page-hero-lead reveal" style={{ animationDelay: '160ms' }}>
            Tech Panjab is a modern web engineering studio focused on high-quality interfaces and production-ready
            delivery. We combine design clarity with engineering discipline—so every release is dependable and
            delightful.
          </div>

          <div style={{ marginTop: 34 }} className="grid-3">
            {values.map((v, idx) => (
              <div key={v.title} className="reveal" style={{ animationDelay: `${idx * 120 + 40}ms` }}>
                <Card className="card-fill">
                  <div className="process-num">{String(idx + 1).padStart(2, '0')}</div>
                  <div className="card-title">{v.title}</div>
                  <div className="muted" style={{ marginTop: 8, lineHeight: 1.7, fontSize: 14 }}>
                    {v.description}
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 64 }}>
            <div className="section-head reveal">
              <div>
                <div className="section-kicker">Team</div>
                <h2 className="section-title">
                  Small team, <span className="text-gradient">big craft</span>
                </h2>
              </div>
              <div className="section-lead">
                AI, full stack development, digital marketing, and ERPNext expertise under one roof—so your project stays coherent.
              </div>
            </div>

            <div style={{ marginTop: 18 }} className="grid-4">
              {team.map((m, idx) => (
                <div key={m.name} className="reveal" style={{ animationDelay: `${idx * 120 + 90}ms` }}>
                  <Card className="card-fill team-card">
                    <div
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                        marginBottom: 12,
                      }}
                    >
                      {m.photo ? (
                        <img src={m.photo} alt={m.name} className="team-photo" />
                      ) : (
                        <div className="team-photo team-initials" aria-hidden="true">
                          <span>{initials(m.name)}</span>
                        </div>
                      )}
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div className="card-title" style={{ marginTop: 0 }}>{m.name}</div>
                      <div className="team-role">{m.role}</div>
                      <div className="muted" style={{ marginTop: 8, lineHeight: 1.7, fontSize: 14 }}>
                        {m.bio}
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
