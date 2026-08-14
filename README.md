# Edward Josemaria — Cybersecurity Portfolio (React)

A professional, dark-themed cybersecurity portfolio built with **React 19 + Vite + React Router** — no external CDNs, fully self-contained.

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 19 · React DOM |
| Routing | React Router 7 (hash-based — works on any static host, incl. GitHub Pages and file://) |
| Build | Vite 6 |
| Styling | Plain CSS (single stylesheet, CSS custom properties) |
| Assets | Live screenshots from the CyberShield app (`public/assets/`) |

## Structure

```
portfolio/
├── index.html                # Vite entry
├── vite.config.js            # React plugin, relative base
├── package.json
├── public/
│   └── assets/               # Live screenshots from the CyberShield app
└── src/
    ├── main.jsx              # React root
    ├── App.jsx               # HashRouter, routes, scroll-to-top
    ├── data/
    │   └── content.js        # All portfolio content in one place
    ├── components/
    │   ├── Navbar.jsx        # Fixed nav, mobile toggle, active route state
    │   ├── Footer.jsx
    │   ├── Terminal.jsx      # Animated hero terminal
    │   ├── Reveal.jsx        # IntersectionObserver scroll reveal
    │   └── ui.jsx            # DataTable, Callout, Figure, Chips, SectionHead
    ├── pages/
    │   ├── HomePage.jsx      # Hero, about, skills, projects, journey, contact
    │   ├── CyberShieldPage.jsx  # Flagship case study deep-dive
    │   └── PentestPage.jsx      # Pentest documentation page
    └── styles/
        └── main.css          # Dark security-ops theme
```

## Development

```sh
npm install
npm run dev        # http://localhost:5173
```

## Production build

```sh
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Deploy (GitHub Pages)

1. Create a repo (e.g. `My-Cybersecurity-Portfolio` — already reserved on GitHub).
2. Push the repository.
3. Either:
   - **Publish from branch:** build locally (`npm run build`) and push `dist/` to `gh-pages` (or a `docs/` folder on `main`), or
   - **GitHub Actions:** use a standard Vite deploy workflow (`actions/setup-node` + `npm ci` + `npm run build` + `actions/upload-pages-artifact`).

Hash-based routing means no server rewrite config is needed — deep links like `/#/projects/cybershield` work out of the box.

## Content provenance

Everything is sourced from real work:

- **CyberShield** — full-stack website security assessment platform
  - Repo: `github.com/edwardjosemaria5-crypto/CyberShield`
  - Mirror: `github.com/kcyberEd/cybershield`
  - Screenshots in `public/assets/` were captured from the live application scanning `https://example.com` — no mock data.
- **Pentest documentation** — first penetration testing analysis
  - Repo: `github.com/edwardjosemaria5-crypto/CyberShield-` and `github.com/edwardjosemaria5-crypto/Cybersecurity-pratical`

## Contact

- Email: kcyber695@gmail.com
- GitHub: [kcyberEd](https://github.com/kcyberEd) · [edwardjosemaria5-crypto](https://github.com/edwardjosemaria5-crypto)