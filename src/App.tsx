import { useState, useEffect, useRef } from 'react';

const TYPING_TITLES = [
  'AI Systems Engineer',
  'Automation Architect',
  'Agency Founder',
  'Builder of Autonomous Systems',
];

function useTypingEffect(
  words,
  typingSpeed = 80,
  pause = 1800,
  deleteSpeed = 40
) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [phase, setPhase] = useState('typing');
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const word = words[wordIdx];
    if (phase === 'typing') {
      if (charIdx < word.length) {
        const t = setTimeout(() => {
          setDisplay(word.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        }, typingSpeed);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase('deleting'), pause);
        return () => clearTimeout(t);
      }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => {
          setDisplay(word.slice(0, charIdx - 1));
          setCharIdx((c) => c - 1);
        }, deleteSpeed);
        return () => clearTimeout(t);
      } else {
        setWordIdx((i) => (i + 1) % words.length);
        setPhase('typing');
      }
    }
  }, [phase, charIdx, wordIdx]);

  return display;
}

const skills = [
  {
    cat: 'AI / LLM',
    items: [
      'Claude API (Sonnet/Opus)',
      'GPT-4o',
      'Prompt Engineering',
      'RAG Systems',
      'AI Agents',
      'Function Calling',
    ],
  },
  {
    cat: 'Dev Stack',
    items: ['Python', 'TypeScript', 'Node.js', 'FastAPI', 'React', 'Docker'],
  },
  {
    cat: 'Orchestration',
    items: [
      'n8n',
      'Airtable Scripting',
      'Make.com',
      'Slack API',
      'REST APIs',
      'Webhooks',
    ],
  },
  {
    cat: 'Dev Tools',
    items: ['Claude Code', 'Cursor', 'GitHub Actions', 'Codex', 'Git', 'SQL'],
  },
];

const projects = [
  {
    id: '01',
    title: 'Tejovah.dev',
    sub: 'AI Systems & Media Platform',
    tag: 'LLM · Agentic · Media',
    color: '#00D4FF',
    desc: 'Architected a platform for AI-powered media manipulation. Uses Claude to generate narratives for 15-second visual clips via complex function-calling and multi-step agentic workflows — turning raw footage into high-performance content at scale.',
    bullets: [
      'Multi-step agentic Claude workflows',
      'Function calling for content analysis',
      'Automated narrative generation pipeline',
    ],
  },
  {
    id: '02',
    title: 'DomesticDial.in',
    sub: 'Automated Service Ecosystem',
    tag: 'Full-Stack · API-First · CRM',
    color: '#A78BFA',
    desc: 'Built a full-stack headless service directory. API-first architecture enables seamless CRM integrations with automated lead capture, notification pipelines, and third-party tooling — eliminating manual ops entirely.',
    bullets: [
      'Automated lead capture & CRM sync',
      'API-first headless architecture',
      'Third-party integration layer',
    ],
  },
  {
    id: '03',
    title: 'Agency OS',
    sub: 'Multi-Agent Content Orchestration',
    tag: 'n8n · RAG · Automation',
    color: '#34D399',
    desc: 'Engineered an n8n-based system processing raw video to output SEO-optimized metadata and distribution schedules via Claude 3.5 Sonnet. RAG integration ensures brand-consistent output across 100+ tasks/month.',
    bullets: [
      'Claude 3.5 Sonnet SEO pipeline',
      'RAG for brand voice consistency',
      '100+ automated tasks/month',
    ],
  },
  {
    id: '04',
    title: '20+ Claude AI Agents',
    sub: 'Enterprise Automation Suite',
    tag: 'Claude API · Python · TypeScript',
    color: '#F59E0B',
    desc: 'Built and deployed 20+ custom Claude API agents for content analysis, data extraction, and automated decision-making. Reduced manual operational time for clients by up to 70% through end-to-end pipeline engineering.',
    bullets: [
      'Content analysis & data extraction',
      'Up to 70% reduction in manual ops',
      'Functional prototypes in < 48 hours',
    ],
  },
];

const achievements = [
  {
    icon: '🏆',
    title: 'Reliance Foundation Scholar',
    sub: '2024 · Academic Excellence Award',
  },
  {
    icon: '⚡',
    title: 'Flipkart Grid Finalist',
    sub: 'National · Robotics & Dev Track',
  },
  {
    icon: '🎯',
    title: 'Xiaomi Ode2Code',
    sub: 'National Finalist · Competitive Coding',
  },
  {
    icon: '🚀',
    title: 'Coca-Cola Disrupt',
    sub: 'National Finalist · Innovation Challenge',
  },
  { icon: '📊', title: 'ECBA Cert Prep', sub: 'Feb 2026 · SkillUp / Coursera' },
  { icon: '🎓', title: 'CGPA 8.11 / 10', sub: 'Chandigarh University · CSE' },
];

export default function Portfolio() {
  const typed = useTypingEffect(TYPING_TITLES);
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState({});
  const sectRefs = useRef({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setVisible((v) => ({ ...v, [e.target.id]: true }));
        }),
      { threshold: 0.15 }
    );
    Object.values(sectRefs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const reg = (id) => (el) => {
    sectRefs.current[id] = el;
  };

  const fadeIn = (id, delay = 0) => ({
    style: {
      opacity: visible[id] ? 1 : 0,
      transform: visible[id] ? 'translateY(0)' : 'translateY(32px)',
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    },
  });

  return (
    <div
      style={{
        fontFamily: "'Space Mono', monospace",
        background: '#040810',
        color: '#E2E8F0',
        minHeight: '100vh',
        overflowX: 'hidden',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@700;800&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #040810; }
        ::-webkit-scrollbar-thumb { background: #00D4FF44; border-radius: 2px; }

        .nav-link {
          color: #94A3B8;
          text-decoration: none;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          transition: color 0.2s;
          cursor: pointer;
        }
        .nav-link:hover { color: #00D4FF; }

        .grid-bg {
          background-image:
            linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .glow-text { text-shadow: 0 0 40px rgba(0,212,255,0.4); }

        .cursor-blink {
          display: inline-block;
          width: 3px;
          height: 1.1em;
          background: #00D4FF;
          margin-left: 4px;
          vertical-align: middle;
          animation: blink 1s step-end infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

        .skill-pill {
          background: rgba(0,212,255,0.06);
          border: 1px solid rgba(0,212,255,0.15);
          color: #94A3B8;
          padding: 5px 14px;
          border-radius: 2px;
          font-size: 11px;
          letter-spacing: 1px;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .skill-pill:hover {
          background: rgba(0,212,255,0.12);
          border-color: rgba(0,212,255,0.4);
          color: #00D4FF;
        }

        .proj-card {
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 4px;
          background: rgba(255,255,255,0.02);
          transition: all 0.35s;
          cursor: pointer;
          overflow: hidden;
          position: relative;
        }
        .proj-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: var(--accent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .proj-card:hover::before { opacity: 1; }
        .proj-card:hover {
          border-color: rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
          transform: translateY(-3px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px var(--glow);
        }

        .ach-card {
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 4px;
          background: rgba(255,255,255,0.02);
          padding: 20px;
          transition: all 0.25s;
        }
        .ach-card:hover {
          border-color: rgba(0,212,255,0.2);
          background: rgba(0,212,255,0.04);
          transform: translateY(-2px);
        }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 28px;
          border-radius: 2px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s;
          text-decoration: none;
        }
        .cta-primary {
          background: #00D4FF;
          color: #040810;
          border: 1px solid #00D4FF;
        }
        .cta-primary:hover {
          background: transparent;
          color: #00D4FF;
          box-shadow: 0 0 20px rgba(0,212,255,0.3);
        }
        .cta-secondary {
          background: transparent;
          color: #94A3B8;
          border: 1px solid rgba(255,255,255,0.12);
        }
        .cta-secondary:hover {
          border-color: rgba(255,255,255,0.3);
          color: #E2E8F0;
        }

        .section-label {
          font-size: 10px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #00D4FF;
          margin-bottom: 12px;
        }

        .stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 42px;
          font-weight: 800;
          color: #00D4FF;
          line-height: 1;
        }

        .noise-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 128px;
          z-index: 1000;
        }

        @media (max-width: 640px) {
          .hero-title { font-size: 40px !important; }
          .proj-grid { grid-template-columns: 1fr !important; }
          .skill-grid { grid-template-columns: 1fr 1fr !important; }
          .stat-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      <div className="noise-overlay" />

      {/* NAV */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '0 40px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(4,8,16,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
          transition: 'all 0.3s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 8,
              height: 8,
              background: '#00D4FF',
              borderRadius: '50%',
              boxShadow: '0 0 8px #00D4FF',
            }}
          />
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: 1,
            }}
          >
            AMAN JANGRA
          </span>
        </div>
        <div style={{ display: 'flex', gap: 32 }}>
          {['Work', 'Skills', 'About', 'Contact'].map((l) => (
            <a
              key={l}
              className="nav-link"
              onClick={() =>
                document
                  .getElementById(l.toLowerCase())
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              {l}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section
        className="grid-bg"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '80px 40px 60px',
          position: 'relative',
        }}
      >
        {/* Glow orb */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            right: '10%',
            width: 500,
            height: 500,
            background:
              'radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '5%',
            width: 300,
            height: 300,
            background:
              'radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: 900, width: '100%' }}>
          {/* Status */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                background: '#34D399',
                borderRadius: '50%',
                boxShadow: '0 0 6px #34D399',
                animation: 'blink 2s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontSize: 11,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: '#34D399',
              }}
            >
              Available for opportunities
            </span>
          </div>

          <h1
            className="hero-title glow-text"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              marginBottom: 20,
              letterSpacing: -1,
            }}
          >
            Engineering
            <br />
            <span style={{ color: '#00D4FF' }}>Autonomy.</span>
          </h1>

          <div
            style={{
              marginBottom: 24,
              height: 36,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 18, color: '#64748B', marginRight: 8 }}>
              $ role =
            </span>
            <span style={{ fontSize: 18, color: '#A78BFA' }}>"</span>
            <span style={{ fontSize: 18, color: '#E2E8F0' }}>{typed}</span>
            <span className="cursor-blink" />
            <span style={{ fontSize: 18, color: '#A78BFA' }}>"</span>
          </div>

          <p
            style={{
              fontSize: 16,
              color: '#64748B',
              lineHeight: 1.8,
              maxWidth: 580,
              marginBottom: 40,
              fontFamily: "'Space Mono', monospace",
            }}
          >
            I build production-ready AI systems that turn manual chaos into
            automated leverage. Claude API expert. Former agency founder.{' '}
            <span style={{ color: '#94A3B8' }}>
              Ideas → prototypes in &lt; 48 hours.
            </span>
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a
              className="cta-btn cta-primary"
              href="mailto:amanjangra855@gmail.com"
            >
              <span>→</span> Get in Touch
            </a>
            <a
              className="cta-btn cta-secondary"
              href="https://tejovah.dev"
              target="_blank"
            >
              <span>↗</span> Tejovah.dev
            </a>
            <a
              className="cta-btn cta-secondary"
              href="https://linkedin.com/in/amanjangra855"
              target="_blank"
            >
              <span>↗</span> LinkedIn
            </a>
          </div>

          {/* Stats */}
          <div
            className="stat-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 0,
              marginTop: 72,
              borderTop: '1px solid rgba(255,255,255,0.06)',
              paddingTop: 40,
            }}
          >
            {[
              { n: '20+', l: 'AI Agents Deployed' },
              { n: '70%', l: 'Ops Time Saved' },
              { n: '48h', l: 'Idea to Prototype' },
              { n: '10+', l: 'Clients Served' },
            ].map(({ n, l }) => (
              <div
                key={l}
                style={{
                  borderRight: '1px solid rgba(255,255,255,0.06)',
                  padding: '0 24px',
                }}
              >
                <div className="stat-num">{n}</div>
                <div
                  style={{
                    fontSize: 10,
                    color: '#475569',
                    letterSpacing: 1,
                    marginTop: 6,
                    textTransform: 'uppercase',
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section
        id="work"
        ref={reg('work')}
        style={{ padding: '100px 40px', maxWidth: 1100, margin: '0 auto' }}
      >
        <div {...fadeIn('work')}>
          <p className="section-label">// 01 — Selected Work</p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 40,
              fontWeight: 800,
              marginBottom: 8,
            }}
          >
            Live Systems
          </h2>
          <p style={{ color: '#475569', fontSize: 13, marginBottom: 48 }}>
            Each project ships business value, not just code.
          </p>
        </div>

        <div
          className="proj-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
        >
          {projects.map((p, i) => (
            <div
              key={p.id}
              className="proj-card"
              style={{
                '--accent': p.color,
                '--glow': p.color + '18',
                padding: 32,
                ...fadeIn('work', i * 0.1).style,
              }}
              onClick={() => setActive(active === p.id ? null : p.id)}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 20,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 44,
                    fontWeight: 800,
                    color: p.color,
                    opacity: 0.25,
                    lineHeight: 1,
                  }}
                >
                  {p.id}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    letterSpacing: 1,
                    color: p.color,
                    border: `1px solid ${p.color}33`,
                    padding: '4px 10px',
                    borderRadius: 2,
                  }}
                >
                  {p.tag}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: 22,
                  marginBottom: 4,
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  color: '#475569',
                  fontSize: 11,
                  letterSpacing: 1,
                  marginBottom: 16,
                  textTransform: 'uppercase',
                }}
              >
                {p.sub}
              </p>
              <p style={{ color: '#64748B', fontSize: 13, lineHeight: 1.7 }}>
                {p.desc}
              </p>

              {active === p.id && (
                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 20,
                    borderTop: `1px solid ${p.color}22`,
                  }}
                >
                  {p.bullets.map((b) => (
                    <div
                      key={b}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        marginBottom: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 4,
                          height: 4,
                          background: p.color,
                          borderRadius: '50%',
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: 12, color: '#94A3B8' }}>
                        {b}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div
                style={{
                  marginTop: 20,
                  fontSize: 11,
                  color: p.color,
                  cursor: 'pointer',
                  letterSpacing: 1,
                }}
              >
                {active === p.id ? '▲ collapse' : '▼ details'}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        ref={reg('skills')}
        style={{
          padding: '100px 40px',
          background: 'rgba(255,255,255,0.01)',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          borderBottom: '1px solid rgba(255,255,255,0.04)',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div {...fadeIn('skills')}>
            <p className="section-label">// 02 — Technical Mastery</p>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 40,
                fontWeight: 800,
                marginBottom: 48,
              }}
            >
              The Toolkit
            </h2>
          </div>
          <div
            className="skill-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 32,
            }}
          >
            {skills.map((s, i) => (
              <div key={s.cat} {...fadeIn('skills', i * 0.1)}>
                <p
                  style={{
                    fontSize: 10,
                    letterSpacing: 3,
                    color: '#00D4FF',
                    textTransform: 'uppercase',
                    marginBottom: 16,
                  }}
                >
                  {s.cat}
                </p>
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                >
                  {s.items.map((item) => (
                    <div key={item} className="skill-pill">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / ACHIEVEMENTS */}
      <section
        id="about"
        ref={reg('about')}
        style={{ padding: '100px 40px', maxWidth: 1100, margin: '0 auto' }}
      >
        <div {...fadeIn('about')}>
          <p className="section-label">// 03 — Background & Proof</p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 40,
              fontWeight: 800,
              marginBottom: 48,
            }}
          >
            Credentials
          </h2>
        </div>

        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
        >
          {achievements.map((a, i) => (
            <div
              key={a.title}
              className="ach-card"
              style={fadeIn('about', i * 0.08).style}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 28 }}>{a.icon}</span>
                <div>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: 14,
                      marginBottom: 3,
                    }}
                  >
                    {a.title}
                  </div>
                  <div
                    style={{ fontSize: 11, color: '#475569', letterSpacing: 1 }}
                  >
                    {a.sub}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 64,
            padding: 40,
            border: '1px solid rgba(0,212,255,0.1)',
            borderRadius: 4,
            background: 'rgba(0,212,255,0.03)',
            ...fadeIn('about', 0.5).style,
          }}
        >
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 240 }}>
              <p
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#00D4FF',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                Education
              </p>
              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 4,
                }}
              >
                B.E. Computer Science Engineering
              </p>
              <p style={{ color: '#475569', fontSize: 12 }}>
                Chandigarh University · 2022–2026 · CGPA 8.11
              </p>
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <p
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#00D4FF',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                Location
              </p>
              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 4,
                }}
              >
                Mohali, Punjab, India
              </p>
              <p style={{ color: '#475569', fontSize: 12 }}>
                Open to remote · Relocate-ready
              </p>
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <p
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#00D4FF',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                Focus
              </p>
              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 4,
                }}
              >
                AI Systems & Automation
              </p>
              <p style={{ color: '#475569', fontSize: 12 }}>
                Claude API · Agentic Workflows · Rapid Prototyping
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        ref={reg('contact')}
        style={{
          padding: '100px 40px',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          textAlign: 'center',
        }}
      >
        <div {...fadeIn('contact')}>
          <p className="section-label" style={{ textAlign: 'center' }}>
            // 04 — Let's Build
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 56,
              fontWeight: 800,
              marginBottom: 16,
            }}
          >
            Start a<br />
            <span style={{ color: '#00D4FF' }}>Conversation.</span>
          </h2>
          <p
            style={{
              color: '#475569',
              fontSize: 14,
              marginBottom: 40,
              maxWidth: 460,
              margin: '0 auto 40px',
            }}
          >
            Have an idea that needs a builder? I turn complex problems into
            <br />
            operational AI systems — fast.
          </p>
          <div
            style={{
              display: 'flex',
              gap: 12,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <a
              className="cta-btn cta-primary"
              href="mailto:amanjangra855@gmail.com"
            >
              → amanjangra855@gmail.com
            </a>
            <a
              className="cta-btn cta-secondary"
              href="https://linkedin.com/in/amanjangra855"
              target="_blank"
            >
              ↗ LinkedIn
            </a>
            {/* <a
              className="cta-btn cta-secondary"
              href="https://domesticdial.in"
              target="_blank"
            >
              ↗ DomesticDial.in
            </a> */}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          padding: '24px 40px',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span style={{ fontSize: 10, color: '#1E293B', letterSpacing: 2 }}>
          AMAN JANGRA · INTELLIGENCE ARCHITECT
        </span>
        <span style={{ fontSize: 10, color: '#1E293B', letterSpacing: 1 }}>
          +91 7015140851
        </span>
      </footer>
    </div>
  );
}
