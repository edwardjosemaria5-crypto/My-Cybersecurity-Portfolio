import { Link } from "react-router-dom";
import { DataTable, Callout, Figure } from "../components/ui";
import {
  profile,
  modules,
  verdictBands,
  securityControls,
  testResults,
  screenshots,
} from "../data/content";

function PageHero() {
  return (
    <header className="page-hero">
      <div className="container">
        <Link to="/#projects" className="back">
          &larr; back to projects
        </Link>
        <span className="eyebrow">case study &middot; flagship project</span>
        <h1>CyberShield</h1>
        <p className="lede">
          A full-stack website security assessment platform. Submit a domain or
          URL, and eleven detection modules collect evidence across URL
          structure, DNS, WHOIS, SSL/TLS, security headers, reputation,
          blacklists, phishing heuristics, typosquatting, brand impersonation
          and threat intelligence — aggregated into a deterministic, explainable
          Trust Score with severity-ranked findings and recommendations.
        </p>
        <div className="meta-strip">
          <div className="m">
            <strong>ROLE</strong> solo builder — design, backend, frontend, docs
          </div>
          <div className="m">
            <strong>STATUS</strong> v1 released, tested
          </div>
          <div className="m">
            <strong>BACKEND</strong> Python · FastAPI · SQLAlchemy
          </div>
          <div className="m">
            <strong>FRONTEND</strong> React 19 · Vite · React Router
          </div>
          <div className="m">
            <strong>TESTING</strong> 278 pytest cases, ESLint clean
          </div>
          <div className="m">
            <strong>DEPLOY</strong> Docker Compose
          </div>
        </div>
        <div className="project-links" style={{ marginTop: 24 }}>
          <a href={profile.cybershieldRepo} target="_blank" rel="noopener" className="btn btn-primary">
            &#8594; View on GitHub
          </a>
          <a href={profile.cybershieldMirror} target="_blank" rel="noopener" className="btn btn-ghost">
            Portfolio mirror
          </a>
        </div>
      </div>
    </header>
  );
}

export default function CyberShieldPage() {
  return (
    <>
      <PageHero />

      <section className="body-block">
        <div className="container">
          <h2>The problem</h2>
          <p>
            Most people cannot tell a legitimate website from a phishing clone,
            a typosquatting domain, or a recently-registered domain set up for
            abuse. Manually assessing a URL means checking WHOIS registries,
            DNS records, certificate details, blacklists and threat-intelligence
            feeds <strong>separately</strong> — then deciding how much any
            single signal should matter.
          </p>
          <p>
            CyberShield replaces that manual process with a single scan: it
            validates the target, runs all detection modules concurrently,
            correlates optional external threat-intelligence providers, and
            feeds every signal into a deterministic Risk Engine that produces
            the Trust Score, verdict and confidence.
          </p>
          <Callout>
            <strong>Design philosophy:</strong> CyberShield is a defensive
            assessment platform, not an attack tool. It performs passive
            lookups only — and a failure to obtain evidence is{" "}
            <strong>never</strong> treated as evidence of maliciousness.
          </Callout>
        </div>
      </section>

      <section className="body-block section-alt">
        <div className="container">
          <h2>Architecture</h2>
          <p>
            FastAPI backend, React SPA frontend, SQLite persistence through
            SQLAlchemy, deployed with Docker Compose. External providers
            (Google Safe Browsing, VirusTotal, an OpenAI-compatible endpoint)
            are strictly optional and additive.
          </p>
          <Figure
            src="/assets/cybershield-architecture.png"
            alt="CyberShield architecture diagram: React frontend, FastAPI backend, module pipeline, risk engine, SQLite database, external providers"
            caption="v1 architecture: frontend ↔ FastAPI → services → modules → risk engine → SQLite, with optional external providers"
          />
        </div>
      </section>

      <section className="body-block">
        <div className="container">
          <h2>How a scan works</h2>
          <p>A scan flows through a registry-driven pipeline, orchestrated by a <code>ScanManager</code>:</p>
          <ul>
            <li>
              <strong>Validate</strong> — invalid URLs are rejected up front and never scanned by domain modules.
            </li>
            <li>
              <strong>Scan concurrently</strong> — eleven registered modules collect evidence. URL-structure checks run first (sequentially); all domain modules run in parallel via <code>asyncio.gather</code> + <code>asyncio.to_thread</code>, which is why a full scan finishes in roughly 10–25 seconds.
            </li>
            <li>
              <strong>Correlate threat intelligence</strong> — provider adapters reconcile only among <em>available</em> providers; an unavailable provider never counts as a dissenting vote.
            </li>
            <li>
              <strong>Score deterministically</strong> — the Risk Engine produces the 0–100 Trust Score, confidence and verdict. It is a pure function of module results.
            </li>
            <li>
              <strong>Explain (optional)</strong> — a score-blind AI summary explains the result; its failure never breaks a scan.
            </li>
            <li>
              <strong>Persist and report</strong> — every scan is stored by ID and exportable as JSON, CSV or PDF, rendered from the stored snapshot — never by rescanning.
            </li>
          </ul>

          <h3>The module registry</h3>
          <p>
            Every scanner implements one canonical <code>BaseModule</code>{" "}
            contract and is registered centrally. Adding a module to the
            registry is the only change needed to include it in every scan —
            the ScanManager and Risk Engine stay untouched. Each module returns
            a standardized <code>ModuleResult</code>: status, 0–100 score,
            confidence, findings and evidence.
          </p>
          <DataTable
            headers={["#", "Module", "Target", "What it checks"]}
            rows={modules.map((m) => [m.n, m.name, m.target, m.desc])}
          />
        </div>
      </section>

      <section className="body-block section-alt">
        <div className="container">
          <h2>The Risk Engine — scoring you can audit</h2>
          <p>
            Every point in the Trust Score traces back to evidence. The engine
            is a <strong>weighted average of module scores scaled by their confidence</strong>:
          </p>
          <Callout>
            <strong>trust_score</strong> = Σ(weight×effective_score) ÷ Σ(weight)
            <br />
            <strong>effective_score</strong> = round(module_score × confidence ÷ 100)
          </Callout>
          <p>Key design decisions:</p>
          <ul>
            <li>
              A module that errors out contributes at <strong>half weight</strong> (<code>ERROR_CONFIDENCE_PENALTY = 0.5</code>) — a broken module can neither drag nor inflate a result.
            </li>
            <li>
              Weights are <strong>re-normalized over the modules that actually produced results</strong>, so a partially degraded scan still yields a meaningful score.
            </li>
            <li>
              Confidence is the same weighted aggregation over module confidences — if evidence degrades, confidence drops instead of the system pretending it knows.
            </li>
            <li>
              The <strong>AI layer is score-blind</strong>: it never reads or influences the score, confidence or verdict. Its output is validated against a strict schema and can only ever be a sidecar to an unchanged result.
            </li>
          </ul>
          <h3>Verdict bands</h3>
          <DataTable headers={["Trust Score", "Verdict"]} rows={verdictBands} />
        </div>
      </section>

      <section className="body-block">
        <div className="container">
          <h2>Threat intelligence &amp; multi-provider correlation</h2>
          <p>The <code>threatintel</code> module has two layers:</p>
          <ul>
            <li>
              <strong>Local heuristics — always run:</strong> phishing keyword rules, malware host-pattern rules and a static blacklist feed.
            </li>
            <li>
              <strong>External providers — additive and opt-in:</strong>{" "}
              <strong>Google Safe Browsing v4</strong> (<code>threatMatches:list</code>) and <strong>VirusTotal v3</strong> (URL analysis), each behind a normalized <code>ThreatIntelAdapter</code> contract that maps every failure mode (timeout, rate-limit, 401/403, 404, malformed response) onto an <code>unavailable</code> signal with a typed reason.
            </li>
          </ul>
          <p>A provider-independent correlation engine reconciles only the signals that are actually <em>available</em>:</p>
          <ul>
            <li>
              Agreement is <strong>consistent / partial / conflict / none</strong>. A 404 from VirusTotal means "no record exists" — mapped to <code>no_analysis</code>, never a clean verdict.
            </li>
            <li>
              Provider penalties are confidence-scaled and <strong>capped</strong> (<code>PROVIDER_PENALTY_CAP = 40</code>) so external data can never single-handedly zero out a domain.
            </li>
            <li>
              Aggregated confidence starts from the strongest flagging signal, adds a bonus per extra agreeing provider, and is dampened when providers conflict — disagreement is <strong>preserved as a first-class outcome</strong>, not averaged away.
            </li>
            <li>
              If providers carry zero confidence, the aggregate stays at zero. The engine never guesses.
            </li>
          </ul>
          <h3>Optional AI explanation layer</h3>
          <p>
            When enabled, an OpenAI-compatible endpoint receives a strict{" "}
            <strong>allowlist evidence package</strong> — module scores and
            findings only, explicitly <em>excluding</em> the Trust Score,
            verdict, confidence, raw evidence and credentials. The model
            explains the result; the Risk Engine owns the result. Output must
            satisfy a bounded schema (summary, risk factors, technical
            explanation, recommended actions); any violation discards the whole
            explanation, and the deterministic response stays byte-identical.
            Disabled by default.
          </p>
        </div>
      </section>

      <section className="body-block section-alt">
        <div className="container">
          <h2>Security engineering in the build itself</h2>
          <p>
            A security tool must be built securely. The strongest controls,
            each enforced by the test suite:
          </p>
          <DataTable headers={["Control", "Implementation"]} rows={securityControls} />
        </div>
      </section>

      <section className="body-block">
        <div className="container">
          <h2>Testing &amp; verification</h2>
          <DataTable headers={["Check", "Result"]} rows={testResults} />
        </div>
      </section>

      <section className="body-block section-alt">
        <div className="container">
          <h2>Live results</h2>
          <p>
            All screenshots below were captured from the live application
            running a real scan of <code>https://example.com</code> — no mock data.
          </p>
          <div className="gallery">
            {screenshots.map((s) => (
              <Figure key={s.src} src={s.src} alt={s.alt} caption={s.caption} />
            ))}
          </div>
        </div>
      </section>

      <section className="body-block">
        <div className="container">
          <h2>What this project demonstrates</h2>
          <ul>
            <li>
              <strong>End-to-end security engineering</strong> — from threat model to shipped, containerized product with documentation.
            </li>
            <li>
              <strong>Defensive depth</strong> — eleven independent detection domains, multi-provider threat-intel correlation, and a deterministic, auditable scoring model.
            </li>
            <li>
              <strong>Security-conscious development</strong> — SSRF guards, secrets hygiene, input validation, failure isolation and output hardening, all test-enforced.
            </li>
            <li>
              <strong>Communication</strong> — plain-language findings, executive-friendly reports, an architecture document, a demo walkthrough script, and this case study.
            </li>
          </ul>
          <div className="project-links">
            <a href={profile.cybershieldRepo} target="_blank" rel="noopener" className="btn btn-primary">
              &#8594; Source code on GitHub
            </a>
            <Link to="/" className="btn btn-ghost">
              &larr; Back to portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
