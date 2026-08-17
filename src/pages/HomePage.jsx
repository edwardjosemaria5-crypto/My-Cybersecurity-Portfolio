import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Mail,
  Rocket,
  Search,
  ShieldCheck,
} from "lucide-react";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import { SectionHead } from "../components/ui";
import {
  profile,
  heroStats,
  featuredWork,
  aboutStats,
  services,
  projects,
  skillCategories,
  tools,
  journey,
} from "../data/content";

const iconMap = {
  shield: ShieldCheck,
  search: Search,
  "shield-check": ShieldCheck,
  "file-text": FileText,
};

function PhotoFrame({ src, alt, className }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {src && (
        <img
          src={src}
          alt={alt}
          className={loaded ? `photo-duotone ${className || ""}` : "hidden"}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
        />
      )}
      {!loaded && (
        <div className="photo-placeholder">
          <span className="initials">EJ</span>
          <span className="hint">ADD PHOTO</span>
        </div>
      )}
    </>
  );
}

function Hero() {
  return (
    <header className="hero bg-grid">
      <div className="container">
        <div className="hero-grid">
          <div>
            <motion.span
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Cybersecurity Student — Defensive Engineering · Offensive Security · Reporting
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              Edward <span className="text-gradient">Josemaria</span>
            </motion.h1>
            <motion.p
              className="hero-lede"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              I build defensive security tooling, analyze infrastructure for weaknesses, and
              document everything I learn. Creator of <strong>CyberShield</strong> — a
              platform that scans any website and explains exactly why it trusts — or distrusts — it.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
            >
              <Link to="/#projects" className="latest-ship">
                <span className="ship-icon">
                  <Rocket size={13} />
                </span>
                Latest ship — CyberShield v1, 278 tests passing
                <ArrowRight size={13} />
              </Link>
            </motion.div>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link to="/#work" className="btn-primary">
                View my work <ArrowRight size={15} />
              </Link>
              <a href={profile.emailCompose} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Get in touch
              </a>
            </motion.div>
            <motion.div
              className="stat-row"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
            >
              {heroStats.map((s, i) => (
                <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "1.75rem" }}>
                  {i > 0 && <span className="stat-divider" />}
                  <div>
                    <div className="stat-value">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
            <motion.div
              className="hero-badges"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <a className="badge" href={profile.emailCompose} target="_blank" rel="noopener noreferrer">
                <Mail size={13} /> {profile.email}
              </a>
              <span className="sep" />
              <a className="badge" href={profile.githubSecurity} target="_blank" rel="noopener noreferrer">
                <GithubIcon /> github.com/kcyberEd
              </a>
              <span className="sep" />
              <a className="badge" href={profile.githubMain} target="_blank" rel="noopener noreferrer">
                <GithubIcon /> github.com/edwardjosemaria5-crypto
              </a>
            </motion.div>
          </div>
          <motion.div
            className="hero-photo-wrap"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="hero-photo-offset" />
            <div className="hero-photo-glow" />
            <div className="hero-photo">
              <PhotoFrame src="./assets/profile.jpg" alt="Edward Josemaria" />
              <div className="hero-photo-fade" />
            </div>
            <div className="available-badge">
              <span className="dot" /> Available for security roles
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

function GithubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function Work() {
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead eyebrow="featured work" title="What I've shipped">
          Selected work — the flagship project and the documentation that anchors my offensive practice.
        </SectionHead>
        <div className="work-grid">
          {featuredWork.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <article className="work-card">
                <div className="work-chrome">
                  <span className="dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="url">{p.url}</span>
                  <span className="platform-badge">{p.platform}</span>
                </div>
                <div className="work-visual">
                  <img src={p.img} alt={`${p.name} preview`} loading="lazy" />
                  <div className="work-visual-fade" />
                  <div className="work-visual-title">
                    <div className="name">{p.name}</div>
                    <div className="sub" style={{ color: p.accent }}>
                      {p.sub}
                    </div>
                  </div>
                </div>
                <div className="work-body">
                  <p>{p.body}</p>
                  <div className="work-tags">
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="work-foot">
                    <Link to={p.id === "pentest-analysis" ? "/#/projects/pentest" : `/#/projects/${p.id}`}>
                      Case study <ArrowRight size={13} />
                    </Link>
                    <a
                      href={
                        p.id === "cybershield"
                          ? profile.cybershieldRepo
                          : p.id === "cybershield-v2"
                            ? profile.cybershieldV2Repo
                            : profile.pentestRepo
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Repo <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section section-border" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <span className="label">about me</span>
            <h2>I study how attackers think, so I can build systems that survive them</h2>
            <div className="bio">
              <p>
                I'm a cybersecurity student focused on <strong>penetration testing</strong> —
                learning black-box, white-box and gray-box methodologies, reconnaissance,
                vulnerability analysis, and how to turn findings into clear, prioritized
                remediation plans.
              </p>
              <p>
                To go beyond theory, I built <strong>CyberShield</strong> — a website
                security assessment platform with eleven detection modules, multi-provider
                threat-intel correlation, and a deterministic, auditable Trust Score.
              </p>
              <p>
                My philosophy: <strong>deterministic, explainable, honest</strong> — the platform
                never treats missing data as proof of malice, and the AI explanation layer can
                never influence the score.
              </p>
            </div>
            <div className="about-stats">
              {aboutStats.map((s) => (
                <div className="card stat-card" key={s.label}>
                  <div className="stat-value">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-photo-col">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="about-photo">
                <PhotoFrame src="./assets/profile.jpg" alt="Edward Josemaria" />
                <div className="about-photo-fade" />
                <div className="identity-card">
                  <div>
                    <div className="name">Edward Josemaria</div>
                    <div className="role">Cybersecurity student · Builder</div>
                  </div>
                  <div className="status">
                    <span className="dot" /> Available
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const f = services.feature;
  const FeatureIcon = iconMap[f.icon];
  return (
    <section className="section section-border" id="services">
      <div className="container">
        <SectionHead eyebrow="what I do" title="Services & disciplines">
          Where my defensive practice, offensive study and engineering intersect.
        </SectionHead>
        <div className="services-grid">
          <Reveal>
            <article className="service-feature card">
              <div className="glow-tl" />
              <div className="glow-bl" />
              <div className="feature-grid">
                <div>
                  <div className="icon-tile">
                    <FeatureIcon size={19} />
                  </div>
                  <div className="service-badge" style={{ color: "#fbbf24" }}>
                    {f.badge}
                  </div>
                  <h3>
                    {f.title} <span>{f.subtitle}</span>
                  </h3>
                  <p className="desc">{f.desc}</p>
                </div>
                <div>
                  <ul className="service-bullets">
                    {f.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="feature-stats">
                    {f.stats.map((s) => (
                      <div key={s.label}>
                        <div className="v">{s.value}</div>
                        <div className="l">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
          <div className="discipline-divider">
            <span>core disciplines</span>
          </div>
          {services.disciplines.map((d, i) => {
            const Icon = iconMap[d.icon] || ShieldCheck;
            return (
              <Reveal key={d.n} delay={i * 0.06}>
                <article className="service-card card" style={{ borderTop: `2px solid ${d.accent}` }}>
                  <span className="num">{d.n}</span>
                  <div className="icon-tile" style={{ color: d.accent, background: `${d.accent}14`, border: `1px solid ${d.accent}33` }}>
                    <Icon size={18} />
                  </div>
                  <h3>{d.title}</h3>
                  <p className="desc">{d.desc}</p>
                  <div className="work-tags">
                    {d.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "documentation", label: "Documentation" },
];

function Projects() {
  const [cat, setCat] = useState("all");

  const counts = useMemo(() => {
    const c = { all: projects.length, cybersecurity: 0, documentation: 0 };
    projects.forEach((p) =>
      p.cats.forEach((x) => {
        c[x.toLowerCase()] = (c[x.toLowerCase()] || 0) + 1;
      })
    );
    return c;
  }, []);

  const visible = cat === "all" ? projects : projects.filter((p) => p.cats.includes(cat[0].toUpperCase() + cat.slice(1)));

  return (
    <section className="section section-border" id="projects">
      <div className="container">
        <SectionHead eyebrow="projects" title="Selected work">
          Everything here is real, built and tested — not tutorial output.
        </SectionHead>
        <div className="project-tabs">
          {CATEGORIES.map((c) => (
            <button key={c.id} className={`tab${cat === c.id ? " active" : ""}`} onClick={() => setCat(c.id)}>
              {c.label} <span className="count">{counts[c.id] ?? 0}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="project-grid">
          {visible.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className={`project-card${p.featured ? " featured" : ""}`}
            >
              <div className="project-meta">
                <span className="feat">{p.featured ? "featured" : "project"}</span>
                <span>
                  {p.cats.join(" · ")}
                </span>
              </div>
              <div className="project-head">
                <span className="p-logo" style={{ background: p.logoBg, color: p.logoColor }}>
                  {p.logo}
                </span>
                <div>
                  <div className="p-title">{p.title}</div>
                  <div className="p-sub">{p.sub}</div>
                </div>
              </div>
              <p className="project-desc">{p.desc}</p>
              <div className="work-tags">
                <span className="tag">{p.tagline}</span>
              </div>
              <div className="work-foot">
                <Link to={p.href}>
                  Case study <ArrowRight size={13} />
                </Link>
                <a href={p.repo} target="_blank" rel="noopener noreferrer">
                  Repo <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <p className="project-count-note">
          Showing {visible.length} of {projects.length} projects
          <a href={profile.githubMain} target="_blank" rel="noopener noreferrer">
            View all on GitHub <ArrowUpRight size={12} />
          </a>
        </p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-border" id="skills">
      <div className="container">
        <SectionHead eyebrow="skills" title="Tools & capabilities">
          Skills I apply in projects, labs and written analysis — each backed by work you can review.
        </SectionHead>
        <div className="skills-grid">
          {skillCategories.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <article className="skill-card card">
                <div className="head">
                  <span className="dot-c" style={{ background: c.color }} />
                  {c.title}
                </div>
                {c.bars.map((b) => (
                  <div className="skill-row" key={b.label}>
                    <div className="top">
                      <span>{b.label}</span>
                      <span className="pct">{b.pct}%</span>
                    </div>
                    <div className="skill-track">
                      <motion.div
                        className="skill-fill"
                        style={{ background: c.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${b.pct}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.15 + i * 0.05 }}
                      />
                    </div>
                  </div>
                ))}
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="tools-wrap">
            {tools.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section section-border" id="journey">
      <div className="container">
        <SectionHead eyebrow="journey" title="How I got here">
          Every line of this timeline is verifiable in my git history.
        </SectionHead>
        <div className="timeline">
          {journey.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="timeline-item">
                <div className="date">{item.date}</div>
                <h3>{item.title}</h3>
                <div className="sub">{item.sub}</div>
                <p>{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const cards = [
    { icon: Mail, color: "#fbbf24", label: "Email", handle: profile.email, href: profile.emailCompose },
    { icon: LinkedInIcon, color: "#60a5fa", label: "LinkedIn", handle: "edward-jose-maria", href: profile.linkedin },
    { icon: WhatsAppIcon, color: "#34d399", label: "WhatsApp", handle: "+234 705 202 3051", href: profile.whatsapp },
    { icon: GithubIcon, color: "#60a5fa", label: "GitHub · Security", handle: "kcyberEd", href: profile.githubSecurity },
    { icon: GithubIcon, color: "#a78bfa", label: "GitHub · Main", handle: "edwardjosemaria5-crypto", href: profile.githubMain },
  ];

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="glow-top" />
            <div className="glow-bot" />
            <span className="label">get in touch</span>
            <h2>Let's secure something worth protecting</h2>
            <p>
              Whether it's an internship, an entry-level security role, or a conversation about
              the work below — my inbox is open.
            </p>
            <a href={profile.emailCompose} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Send a message <ArrowRight size={15} />
            </a>
            <div className="contact-cards">
              {cards.map((c) => (
                <a
                  key={c.label}
                  className="contact-card"
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <div className="c-icon" style={{ background: `${c.color}14`, border: `1px solid ${c.color}33`, color: c.color }}>
                    <c.icon size={16} />
                  </div>
                  <div>
                    <div className="c-label">{c.label}</div>
                    <div className="c-handle">{c.handle}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Services />
      <Projects />
      <Skills />
      <Journey />
      <Contact />
    </>
  );
}
