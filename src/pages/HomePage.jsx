import { Link } from "react-router-dom";
import Terminal from "../components/Terminal";
import Reveal from "../components/Reveal";
import { SectionHead, Chips } from "../components/ui";
import { profile, stats, skills, journey } from "../data/content";

function Hero() {
  return (
    <header className="hero">
      <div className="container">
        <span className="hero-tag">
          <span className="pulse" /> {profile.tagline}
        </span>
        <h1>
          {profile.name}
          <br />
          <span className="accent">Cybersecurity Student</span>
          <br />
          &amp; Aspiring Penetration Tester
        </h1>
        <p className="subtitle">
          I build defensive security tooling, analyze infrastructure for
          weaknesses, and document everything I learn. Creator of{" "}
          <strong>CyberShield</strong> — a full-stack platform that scans any
          website and explains exactly why it trusts — or distrusts — it.
        </p>

        <Terminal />

        <div className="hero-actions">
          <Link to="/#projects" className="btn btn-primary">
            &#9654; View projects
          </Link>
          <Link to="/projects/cybershield" className="btn btn-ghost">
            Case study: CyberShield
          </Link>
          <Link to="/#contact" className="btn btn-ghost">
            Get in touch
          </Link>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead eyebrow="about" title="Defender by trade, student by choice">
          I study how attackers think so I can build systems that survive them.
        </SectionHead>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              I'm a cybersecurity student focused on{" "}
              <strong>penetration testing</strong> — learning black-box,
              white-box and gray-box methodologies, reconnaissance,
              vulnerability analysis, and how to turn findings into clear,
              prioritized remediation plans.
            </p>
            <p>
              To go beyond theory, I built <strong>CyberShield</strong>, an
              end-to-end website security assessment platform: eleven
              independent detection modules scan a domain's URL structure, DNS,
              WHOIS, SSL/TLS, security headers, reputation, blacklists,
              phishing heuristics, typosquatting, brand impersonation and
              threat intelligence — then aggregate everything into a
              deterministic, explainable Trust Score with severity-ranked
              findings and recommendations.
            </p>
            <p>
              I care about <strong>evidence over alarm</strong>: the platform
              never treats missing data as proof of malice, the scoring engine
              is fully auditable, and an optional AI layer explains results
              without ever influencing them. That philosophy —{" "}
              <strong>deterministic, explainable, honest</strong> — is how I
              approach security work.
            </p>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionHead eyebrow="skills" title="Toolbox & capabilities">
          Skills I apply in projects, labs and written analysis — each one
          backed by work you can review below.
        </SectionHead>
        <div className="skills-grid">
          {skills.map((s) => (
            <Reveal key={s.title}>
              <div className="skill-card">
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p className="desc">{s.desc}</p>
                <Chips items={s.chips} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const secondary = [
    {
      title: "CyberShield V2 → v1",
      status: ["live", "released"],
      body: "The full evolution: from an initial platform with homoglyph and keyboard typosquatting detection to the registry-driven pipeline, persistent scan history, feature-folder frontend restructure and the final v1 release with a 278-test suite.",
      chips: ["pipeline refactor", "SQLAlchemy history"],
      href: profile.cybershieldV2Repo,
      external: true,
    },
    {
      title: "First Pentest Analysis",
      status: ["docs", "documentation"],
      body: "My first penetration testing engagement written up end-to-end: executive summary, scope and methodology (black-box, white-box and gray-box testing), and detailed technical findings with risks and remediation.",
      chips: ["pentest report", "methodology"],
      href: "/projects/pentest",
      external: false,
    },
    {
      title: "Pentest Reporting Practice",
      status: ["docs", "documentation"],
      body: "The companion repository documenting report structure fundamentals: how executive summaries, scope definitions, methodology and technical findings fit together into a professional pentest deliverable.",
      chips: ["reporting", "documentation"],
      href: profile.pentestRepo,
      external: true,
    },
  ];

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead eyebrow="projects" title="Selected work">
          Everything here is real, built and tested — not tutorial output. The
          flagship is CyberShield; the documentation captures my first
          penetration testing engagement.
        </SectionHead>

        <Reveal>
          <article className="project-featured">
            <div className="project-media">
              <span className="project-flag">flagship</span>
              <img
                src="/assets/dashboard-view.png"
                alt="CyberShield dashboard showing a live scan result"
              />
            </div>
            <div className="project-body">
              <h3>CyberShield</h3>
              <div className="role">full-stack website security assessment platform</div>
              <p>
                Submit any domain or URL, and a pipeline of eleven detection
                modules collects evidence across URL structure, DNS, WHOIS,
                SSL/TLS, security headers, reputation, blacklists, phishing
                heuristics, typosquatting, brand impersonation and threat
                intelligence — then aggregates it into a deterministic{" "}
                <strong>Trust Score</strong>, verdict and confidence, with
                severity-ranked findings and actionable recommendations.
              </p>
              <p>
                Every result is explainable: the Risk Engine owns the score,
                each finding carries evidence, and an optional score-blind AI
                layer explains <em>why</em> — without ever influencing the
                result.
              </p>
              <div className="project-metrics">
                <span>
                  <strong>278</strong> backend tests
                </span>
                <span>
                  <strong>11</strong> detection modules
                </span>
                <span>
                  <strong>3</strong> report formats (JSON / CSV / PDF)
                </span>
                <span>
                  <strong>2</strong> threat-intel providers
                </span>
              </div>
              <Chips
                items={[
                  { label: "Python", hot: true },
                  { label: "FastAPI", hot: true },
                  { label: "React 19", hot: true },
                  "SQLAlchemy",
                  "Docker Compose",
                  "Google Safe Browsing",
                  "VirusTotal",
                ]}
              />
              <div className="project-links">
                <Link to="/projects/cybershield" className="btn btn-primary btn-sm">
                  &#8594; Full case study
                </Link>
                <a
                  href={profile.cybershieldRepo}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-ghost btn-sm"
                >
                  GitHub &uarr;
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="project-list">
          {secondary.map((p) => (
            <Reveal key={p.title}>
              <article className="project-card">
                <div className="top">
                  <h3>{p.title}</h3>
                  <span className={`status ${p.status[0]}`}>{p.status[1]}</span>
                </div>
                <p>{p.body}</p>
                <div className="foot">
                  <Chips items={p.chips} />
                  {p.external ? (
                    <a href={p.href} target="_blank" rel="noopener">
                      repo &uarr;
                    </a>
                  ) : (
                    <Link to={p.href}>read it &uarr;</Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section section-alt" id="journey">
      <div className="container">
        <SectionHead eyebrow="journey" title="How I got here">
          Every line of this timeline is verifiable in my git history.
        </SectionHead>
        <div className="timeline">
          {journey.map((item) => (
            <div className="timeline-item" key={item.title}>
              <div className="date">{item.date}</div>
              <h3>{item.title}</h3>
              <div className="sub">{item.sub}</div>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const cards = [
    { icon: "\u2709", lbl: "email", val: profile.email, href: `mailto:${profile.email}` },
    { icon: "\u{1F5C4}", lbl: "github (security)", val: "github.com/kcyberEd", href: profile.githubSecurity },
    { icon: "\u{1F5C4}", lbl: "github (main)", val: "github.com/edwardjosemaria5-crypto", href: profile.githubMain },
    { icon: "\u{1F512}", lbl: "portfolio repo", val: "My-Cybersecurity-Portfolio", href: `${profile.githubMain}/My-Cybersecurity-Portfolio` },
  ];

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead eyebrow="contact" title="Let's talk security">
          Whether it's an internship, an entry-level role, or a discussion
          about the work below — I'd love to hear from you.
        </SectionHead>
        <div className="contact-grid">
          {cards.map((c) => (
            <a className="contact-card" key={c.lbl} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel={c.href.startsWith("http") ? "noopener" : undefined}>
              <div className="ic">{c.icon}</div>
              <div>
                <div className="lbl">{c.lbl}</div>
                <div className="val">{c.val}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Contact />
    </>
  );
}
