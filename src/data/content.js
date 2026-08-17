export const profile = {
  name: "Edward Josemaria",
  brand: "edward.josemaria",
  role: "Cybersecurity Student & Aspiring Penetration Tester",
  tagline: "status: open to security roles",
  email: "kcyber695@gmail.com",
  emailCompose: "https://mail.google.com/mail/?view=cm&fs=1&to=kcyber695@gmail.com",
  linkedin: "https://www.linkedin.com/in/edward-jose-maria-3b47293a9",
  whatsapp: "https://wa.me/2347052023051",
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
  { text: "defensive engineering:    threat intel · phishing · dns · ssl/tls", cls: "v" },
  { text: "offensive practice:       methodology · scoping · reporting", cls: "v" },
  { text: "principles:            evidence over alarm · deterministic & explainable", cls: "v" },
  { text: "$ ./cybershield --scan https://example.com" },
  { text: "trust_score=85 verdict=low_risk confidence=89% [ok]", cls: "k" },
  { text: "$ echo 'ready to defend'" },
];

export const stats = [
  { num: "11", label: "detection modules in CyberShield" },
  { num: "278", label: "passing tests" },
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
    sub: "initial security assessment platform",
    body: "The first version of the platform: URL analysis, WHOIS, DNS, SSL/TLS, security headers, reputation, typosquatting (including homoglyphs and keyboard-adjacent variants), threat intel and reporting. The foundation of everything that followed.",
  },
  {
    date: "aug 2026",
    title: "Registry-driven pipeline & persistent history",
    sub: "canonical schemas, concurrent scans, persistent history",
    body: "Re-architected the platform so every module returns one canonical ModuleResult contract, registered centrally, scanned concurrently, and scored by a deterministic Risk Engine. Added persistent scan history with full report reconstruction.",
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
    sub: "278 tests passing, full documentation",
    body: "Released v1 with eleven modules, threat-intelligence correlation (Google Safe Browsing v4 + VirusTotal v3), a score-blind AI explanation layer, JSON/CSV/PDF reporting, and a complete architecture document. Every scan is deterministic; every point in the score traces back to evidence.",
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
  ["Automated test suite", "278 passed — modules, pipeline, risk engine, threat-intel adapters and correlation, all with injected mocks, no network or real keys"],
  ["Determinism", "The result is asserted byte-identical with the AI layer on, off, or failing"],
  ["Dependency health", "pip check — no broken requirements"],
  ["Real-user walkthrough", "4/4 cases passed against the live application during release preparation"],
];

export const screenshots = [
  {
    src: "./assets/scan-result-view.png",
    alt: "CyberShield scan result view with trust score, verdict and module posture scores",
    caption: "Assessment result: Trust Score gauge, per-severity signal counts and module posture scores",
  },
  {
    src: "./assets/findings-view.png",
    alt: "CyberShield detailed findings with severity rankings and recommendations",
    caption: "Severity-ranked findings with plain-language descriptions, evidence and recommendations",
  },
  {
    src: "./assets/report-view.png",
    alt: "CyberShield persisted report with JSON, CSV and PDF export controls",
    caption: "Persisted report with JSON / CSV / PDF export controls",
  },
  {
    src: "./assets/dashboard-view.png",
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

export const heroStats = [
  { value: 11, suffix: "", label: "detection modules" },
  { value: 278, suffix: "", label: "passing tests" },
  { value: 5, suffix: "", label: "public repos" },
  { value: 3, suffix: "", label: "security disciplines" },
];

export const featuredWork = [
  {
    id: "cybershield",
    name: "CyberShield",
    sub: "Defensive Engineering · Platform",
    accent: "#fbbf24",
    url: "github.com/edwardjosemaria5-crypto/CyberShield",
    platform: "PYP",
    img: "./assets/dashboard-view.png",
    body: "Website security assessment platform that scores any URL with deterministic, evidence-based risk analysis — 11 detection modules, 278 tests, multi-provider threat intel.",
    tags: ["Threat Intel", "11 modules", "278 tests", "Risk Engine"],
  },
  {
    id: "cybershield-v2",
    name: "CyberShield V2",
    sub: "Defensive Engineering · Registry Pipeline",
    accent: "#2dd4bf",
    url: "github.com/edwardjosemaria5-crypto/CyberShield-",
    platform: "PYP",
    img: "./assets/cybershield-architecture.png",
    body: "Re-architected platform with a canonical ModuleResult contract, central module registry, concurrent scanning and a pure deterministic Risk Engine.",
    tags: ["Module Registry", "Concurrency", "ModuleResult", "Risk Engine"],
  },
  {
    id: "pentest-analysis",
    name: "Pentest Analysis",
    sub: "Offensive Security · Case Study",
    accent: "#60a5fa",
    url: "github.com/edwardjosemaria5-crypto/Cybersecurity-pratical",
    platform: "DOC",
    img: "./assets/scan-result-view.png",
    body: "My first written penetration-testing engagement — executive summary, black-box/white-box/gray-box methodology, and severity-ranked technical findings.",
    tags: ["Recon", "OWASP-style", "Reporting", "Evidence"],
  },
];

export const aboutStats = [
  { value: 278, suffix: "", label: "tests passing" },
  { value: 11, suffix: "", label: "detection modules" },
  { value: 100, suffix: "%", label: "deterministic scoring" },
  { value: 2, suffix: "", label: "provider intel layers" },
];

export const services = {
  feature: {
    icon: "shield",
    title: "Security Engineering",
    subtitle: "— build & defend",
    badge: "flagship discipline",
    desc: "I build security products — from threat-intel correlation and deterministic risk engines with strict input validation and SSRF protection, to findings and reports that make security readable. Every system is designed so scoring stays deterministic and every point traces back to evidence.",
    bullets: [
      "Design & ship detection pipelines with clean module boundaries",
      "Harden services: SSRF guards, environment-only secrets, CORS + output hardening",
      "Produce findings and reports that non-experts can act on",
    ],
    stats: [
      { value: "278", label: "tests passing" },
      { value: "11", label: "modules in registry" },
      { value: "2", label: "threat-intel providers" },
    ],
  },
  disciplines: [
    {
      n: "02",
      accent: "#60a5fa",
      icon: "search",
      title: "Offensive Security",
      desc: "Black-box to white-box testing — recon, scoping and severity-ranked findings.",
      tags: ["Recon", "Scope & ROE", "Vuln analysis"],
    },
    {
      n: "03",
      accent: "#34d399",
      icon: "shield-check",
      title: "Defensive Engineering",
      desc: "Threat-intel correlation, phishing & typosquatting detection, SSL/header posture.",
      tags: ["Threat intel", "Phishing", "SSL/TLS"],
    },
    {
      n: "04",
      accent: "#fbbf24",
      icon: "file-text",
      title: "Documentation & Reporting",
      desc: "Pentest reports and technical documentation that turn raw findings into clear, prioritized action.",
      tags: ["Report writing", "Executive summaries", "Evidence"],
    },
  ],
};

export const projects = [
  {
    id: "cybershield",
    logo: "CS",
    logoBg: "rgba(251, 191, 36, 0.12)",
    logoColor: "#fbbf24",
    title: "CyberShield",
    sub: "URL risk assessment platform",
    cats: ["Cybersecurity"],
    featured: true,
    tagline: "Detect malicious URLs before they reach the user",
    desc: "Platform scoring any URL with deterministic, evidence-based risk analysis: 11 modules, Google Safe Browsing v4 + VirusTotal v3 correlation, score-blind AI explanations and JSON/CSV/PDF reporting.",
    href: "/#/projects/cybershield",
    repo: "https://github.com/edwardjosemaria5-crypto/CyberShield",
  },
  {
    id: "cybershield-v2",
    logo: "V2",
    logoBg: "rgba(45, 212, 191, 0.12)",
    logoColor: "#2dd4bf",
    title: "CyberShield V2",
    sub: "Registry-driven pipeline",
    cats: ["Cybersecurity"],
    featured: false,
    tagline: "One canonical contract, zero surprises",
    desc: "Re-architected the platform around a canonical ModuleResult contract with a central registry, concurrent async scanning and a pure deterministic Risk Engine — plus persistent history.",
    href: "/#/projects/cybershield",
    repo: "https://github.com/edwardjosemaria5-crypto/CyberShield-",
  },
  {
    id: "pentest-analysis",
    logo: "PT",
    logoBg: "rgba(96, 165, 250, 0.12)",
    logoColor: "#60a5fa",
    title: "Pentest Analysis",
    sub: "First engagement write-up",
    cats: ["Cybersecurity", "Documentation"],
    featured: false,
    tagline: "Methodology, evidence and severity-ranked findings",
    desc: "A written penetration-testing engagement: executive summary, scope & rules of engagement, black-box/white-box/gray-box methodology, and findings structured for immediate triage.",
    href: "/#/projects/pentest",
    repo: "https://github.com/edwardjosemaria5-crypto/Cybersecurity-pratical",
  },
  {
    id: "pentest-reporting",
    logo: "PR",
    logoBg: "rgba(167, 139, 250, 0.12)",
    logoColor: "#a78bfa",
    title: "Pentest Reporting",
    sub: "Report structure & standards",
    cats: ["Documentation"],
    featured: false,
    tagline: "Findings stakeholders can act on",
    desc: "The reporting foundation merged into CyberShield — findings structured as title & severity, description, evidence, risk assessment and remediation, so nothing gets lost in translation.",
    href: "/#/projects/pentest",
    repo: "https://github.com/edwardjosemaria5-crypto/Cybersecurity-pratical",
  },
];

export const skillCategories = [
  {
    title: "Offensive Security",
    color: "#60a5fa",
    bars: [
      { label: "Pentest methodology", pct: 88 },
      { label: "Reconnaissance", pct: 82 },
      { label: "Scoping & ROE", pct: 90 },
      { label: "Reporting", pct: 85 },
    ],
  },
  {
    title: "Defensive Engineering",
    color: "#34d399",
    bars: [
      { label: "Threat intelligence", pct: 90 },
      { label: "Phishing detection", pct: 88 },
      { label: "SSL/TLS analysis", pct: 84 },
      { label: "Security headers", pct: 92 },
    ],
  },
  {
    title: "Documentation & Reporting",
    color: "#a78bfa",
    bars: [
      { label: "Pentest report writing", pct: 85 },
      { label: "Executive summaries", pct: 88 },
      { label: "Technical documentation", pct: 90 },
      { label: "Findings triage", pct: 87 },
    ],
  },
];

export const tools = [
  "Python",
  "Git",
  "GitHub",
  "Google Safe Browsing v4",
  "VirusTotal v3",
  "OpenAI-compatible API",
  "DNS / WHOIS",
  "OpenSSL",
];

/* ------------------------------------------------------------
   CMS-editable sections (managed from /#/admin).
   Plain text fields may contain basic HTML (e.g. <strong>).
   ------------------------------------------------------------ */

export const DEFAULT_ADMIN_PASSWORD = "admin123";

export const heroDefaults = {
  eyebrow: "Cybersecurity Student — Defensive Engineering · Offensive Security · Reporting · Incident Response · Ethical Hacking",
  name: "Edward",
  surname: "Josemaria",
  welcomeMessages: [
    "Welcome to my portfolio",
    "I'm Edward Josemaria",
    "Cybersecurity Analyst",
    "Aspiring Penetration Tester",
    "Defensive Engineering · Offensive Security · Reporting",
  ],
  lede: "I build defensive security tooling, analyze infrastructure for weaknesses, and document everything I learn. Creator of <strong>CyberShield</strong> — a platform that scans any website and explains exactly why it trusts — or distrusts — it.",
  latestShip: "Latest ship — CyberShield v1, 278 tests passing",
  availability: "Available for security roles",
  photo: "./assets/profile.jpg",
};

export const aboutDefaults = {
  label: "about me",
  heading: "I study how attackers think, so I can build systems that survive them",
  paragraphs: [
    "I'm a cybersecurity student focused on <strong>penetration testing</strong> — learning black-box, white-box and gray-box methodologies, reconnaissance, vulnerability analysis, and how to turn findings into clear, prioritized remediation plans.",
    "To go beyond theory, I built <strong>CyberShield</strong> — a website security assessment platform with eleven detection modules, multi-provider threat-intel correlation, and a deterministic, auditable Trust Score.",
    "My philosophy: <strong>deterministic, explainable, honest</strong> — the platform never treats missing data as proof of malice, and the AI explanation layer can never influence the score.",
  ],
  identityName: "Edward Josemaria",
  identityRole: "Cybersecurity student · Builder",
  status: "Available",
  photo: "./assets/profile.jpg",
  stats: aboutStats,
};

export const contactDefaults = {
  label: "get in touch",
  heading: "Let's secure something worth protecting",
  body: "Whether it's an internship, an entry-level security role, or a conversation about the work below — my inbox is open.",
  cards: [
    { label: "Email", handle: "kcyber695@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=kcyber695@gmail.com" },
    { label: "LinkedIn", handle: "edward-jose-maria", href: "https://www.linkedin.com/in/edward-jose-maria-3b47293a9" },
    { label: "WhatsApp", handle: "+234 705 202 3051", href: "https://wa.me/2347052023051" },
    { label: "GitHub · Security", handle: "kcyberEd", href: "https://github.com/kcyberEd" },
    { label: "GitHub · Main", handle: "edwardjosemaria5-crypto", href: "https://github.com/edwardjosemaria5-crypto" },
  ],
};

export const footerDefaults = {
  credit: "Designed &amp; built by <strong>Edward Josemaria</strong> — Cybersecurity Student",
  copy: "© 2026 Edward Josemaria · \"A failure to obtain evidence is never evidence of maliciousness.\"",
};
