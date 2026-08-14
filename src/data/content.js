export const profile = {
  name: "Edward Josemaria",
  brand: "edward.josemaria",
  role: "Cybersecurity Student & Aspiring Penetration Tester",
  tagline: "status: open to security roles",
  email: "kcyber695@gmail.com",
  githubSecurity: "https://github.com/kcyberEd",
  githubMain: "https://github.com/edwardjosemaria5-crypto",
  cybershieldRepo: "https://github.com/edwardjosemaria5-crypto/CyberShield",
  cybershieldMirror: "https://github.com/kcyberEd/cybershield",
  cybershieldV2Repo: "https://github.com/edwardjosemaria5-crypto/CyberShield-",
  pentestRepo: "https://github.com/edwardjosemaria5-crypto/Cybersecurity-pratical",
};

export const terminalLines = [
  { text: "$ whoami" },
  { text: "edward — cybersecurity student / aspiring pentester", cls: "k" },
  { text: "$ cat skills.txt" },
  { text: "defensive engineering:  python · fastapi · react · docker", cls: "v" },
  { text: "offensive practice:    methodology · scoping · reporting", cls: "v" },
  { text: "principles:            evidence over alarm · deterministic & explainable", cls: "v" },
  { text: "$ ./cybershield --scan https://example.com" },
  { text: "trust_score=85 verdict=low_risk confidence=89% [ok]", cls: "k" },
  { text: "$ echo 'ready to defend'" },
];

export const stats = [
  { num: "11", label: "detection modules in CyberShield" },
  { num: "278", label: "passing backend tests" },
  { num: "3", label: "threat-intel layers (local + 2 providers)" },
  { num: "100%", label: "deterministic, evidence-based scoring" },
];

export const skills = [
  {
    icon: "\u{1F3C6}",
    title: "Offensive Security",
    desc: "Penetration testing methodology, scoping, and reporting.",
    chips: [
      { label: "pentest methodology", hot: true },
      { label: "black-box / white-box / gray-box", hot: true },
      { label: "reconnaissance" },
      { label: "vulnerability analysis" },
      { label: "ethical hacking" },
      { label: "remediation planning" },
    ],
  },
  {
    icon: "\u{1F6E1}",
    title: "Defensive Engineering",
    desc: "Building scanners, risk engines and hardened services.",
    chips: [
      { label: "threat intelligence", hot: true },
      { label: "phishing & typosquatting detection", hot: true },
      { label: "SSL/TLS analysis" },
      { label: "security headers" },
      { label: "DNS & WHOIS forensics" },
      { label: "blacklist & reputation checks" },
    ],
  },
  {
    icon: "\u{1F527}",
    title: "Backend Development",
    desc: "Python services designed with security boundaries from day one.",
    chips: [
      { label: "Python", hot: true },
      { label: "FastAPI", hot: true },
      { label: "SQLAlchemy / SQLite" },
      { label: "Pydantic" },
      { label: "asyncio concurrency" },
      { label: "pytest (278 tests)" },
    ],
  },
  {
    icon: "\u{1F4BB}",
    title: "Frontend & Tooling",
    desc: "Interactive dashboards that make security findings readable.",
    chips: [
      { label: "React 19", hot: true },
      { label: "Vite", hot: true },
      { label: "React Router" },
      { label: "CSS Modules" },
      { label: "axios" },
      { label: "Docker Compose" },
      { label: "Git / GitHub" },
    ],
  },
  {
    icon: "\u{1F512}",
    title: "Security Engineering Practices",
    desc: "Principles I apply to every system I build or test.",
    chips: [
      { label: "SSRF protection", hot: true },
      { label: "secrets via environment only", hot: true },
      { label: "input validation" },
      { label: "CORS hardening" },
      { label: "failure isolation" },
      { label: "output sanitization" },
      { label: "defense in depth" },
    ],
  },
  {
    icon: "\u{1F4D6}",
    title: "Documentation & Reporting",
    desc: "Turning technical findings into clear, prioritized action.",
    chips: [
      { label: "pentest report writing", hot: true },
      { label: "executive summaries" },
      { label: "technical documentation" },
      { label: "architecture diagrams" },
      { label: "demo walkthroughs" },
    ],
  },
];

export const journey = [
  {
    date: "feb 2026",
    title: "First commit — CyberShield V2",
    sub: "initial full-stack security assessment platform",
    body: "The first version of the platform: URL analysis, WHOIS, DNS, SSL/TLS, security headers, reputation, typosquatting (including homoglyphs and keyboard-adjacent variants), threat intel and reporting. The foundation of everything that followed.",
  },
  {
    date: "aug 2026",
    title: "Registry-driven pipeline & persistent history",
    sub: "canonical schemas, concurrent scans, SQLAlchemy persistence",
    body: "Re-architected the backend so every module returns one canonical ModuleResult contract, registered centrally, scanned concurrently, and scored by a deterministic Risk Engine. Added persistent scan history backed by SQLAlchemy with full report reconstruction.",
  },
  {
    date: "aug 2026",
    title: "Merged pentesting documentation",
    sub: "first penetration testing analysis written up",
    body: "Documented my first pentest engagement — executive summary, scope and methodology, and technical findings — and merged it into the CyberShield project as the reporting foundation.",
  },
  {
    date: "aug 2026",
    title: "v1 release — CyberShield",
    sub: "278 tests passing, Docker Compose deployment, full documentation",
    body: "Released v1 with eleven modules, threat-intelligence correlation (Google Safe Browsing v4 + VirusTotal v3), a score-blind AI explanation layer, JSON/CSV/PDF reporting, a React dashboard, and a complete architecture document. Every scan is deterministic; every point in the score traces back to evidence.",
  },
  {
    date: "aug 2026",
    title: "Portfolio focused GitHub — kcyberEd",
    sub: "cybersecurity-focused account",
    body: "Created a dedicated GitHub account for security work and pushed the project under kcyberEd/cybershield, alongside the documentation repos under my main account.",
  },
];

export const modules = [
  { n: 0, name: "url_analysis", target: "URL", desc: "URL structure, protocol, suspicious patterns" },
  { n: 1, name: "reputation", target: "domain", desc: "Domain age, popularity, blacklist posture" },
  { n: 2, name: "whois", target: "domain", desc: "Registrar, registration age, expiry" },
  { n: 3, name: "dns", target: "domain", desc: "DNS records and posture" },
  { n: 4, name: "ssl", target: "domain", desc: "Certificate validity, issuer, TLS version" },
  { n: 5, name: "headers", target: "domain", desc: "HTTP security headers (CSP, HSTS, X-Frame-Options…)" },
  { n: 6, name: "typosquatting", target: "domain", desc: "Homoglyphs, character-swap and keyboard variants" },
  { n: 7, name: "brand_detection", target: "domain", desc: "Impersonation of known brands" },
  { n: 8, name: "threatintel", target: "domain", desc: "Local heuristics + optional provider correlation" },
  { n: 9, name: "blacklist", target: "domain", desc: "Static/local blacklist feeds" },
  { n: 10, name: "phishing", target: "domain", desc: "Phishing keyword heuristics" },
];

export const verdictBands = [
  ["90–100", "Trusted"],
  ["75–89", "Low Risk"],
  ["60–74", "Moderate Risk"],
  ["45–59", "Suspicious"],
  ["25–44", "High Risk"],
  ["0–24", "Critical"],
];

export const securityControls = [
  ["SSRF protection", "Target hosts are resolved and refused if private, loopback, link-local, reserved, multicast, CGNAT or well-known private hostnames before any connection is made."],
  ["Environment-only secrets", "API keys come from the environment, are never hard-coded, persisted or logged; failures log exception classes, not payloads."],
  ["Outbound request controls", "External calls never retry, provider penalties are capped, timeouts are bounded."],
  ["Failure isolation", "A failing module or storage write degrades to an error/unavailable signal and cannot change the scan result the user receives."],
  ["Unavailable ≠ malicious", "Provider and WHOIS failures become informational signals with zero penalty — missing evidence is never treated as bad evidence."],
  ["Output hardening", "Report filenames built only from validated scan IDs, nosniff + no-store headers on exports, CSV formula-injection guards, AI output schema-validated."],
  ["Deterministic scoring", "The Risk Engine is a pure deterministic function of module results — the AI layer never influences it."],
];

export const testResults = [
  ["Backend pytest suite", "278 passed — modules, pipeline, risk engine, threat-intel adapters and correlation, all with injected mocks, no network or real keys"],
  ["Determinism", "The result is asserted byte-identical with the AI layer on, off, or failing"],
  ["Frontend", "ESLint clean, production build succeeds"],
  ["Dependency health", "pip check — no broken requirements"],
  ["Real-user walkthrough", "4/4 cases passed against the live API and built frontend during release preparation"],
];

export const screenshots = [
  {
    src: "/assets/scan-result-view.png",
    alt: "CyberShield scan result view with trust score, verdict and module posture scores",
    caption: "Assessment result: Trust Score gauge, per-severity signal counts and module posture scores",
  },
  {
    src: "/assets/findings-view.png",
    alt: "CyberShield detailed findings with severity rankings and recommendations",
    caption: "Severity-ranked findings with plain-language descriptions, evidence and recommendations",
  },
  {
    src: "/assets/report-view.png",
    alt: "CyberShield persisted report with JSON, CSV and PDF export controls",
    caption: "Persisted report with JSON / CSV / PDF export controls",
  },
  {
    src: "/assets/dashboard-view.png",
    alt: "CyberShield dashboard showing a real scan of example.com",
    caption: "Dashboard — real scan of example.com: Trust Score 85/100, Low Risk, 89% confidence",
  },
];

export const pentestMethods = [
  ["Black-box", "Tester approaches with no prior knowledge — simulates an external attacker discovering the attack surface from scratch."],
  ["White-box", "Tester has full knowledge: source code, architecture, credentials. Focuses on deep, thorough coverage of internal weaknesses."],
  ["Gray-box", "Partial knowledge — a hybrid that balances attacker realism with testing efficiency. The most common real-world choice."],
];

export const pentestFindings = [
  ["Title & severity", "Immediate triage — what is affected and how bad is it?"],
  ["Description", "Plain-language explanation of the vulnerability and how it can be exploited."],
  ["Evidence", "Concrete proof — reproduced steps, requests, responses, observed behavior."],
  ["Risk assessment", "Impact and likelihood, so stakeholders can prioritize."],
  ["Remediation", "Specific fixes, prioritized — and verification steps to confirm the fix worked."],
];
