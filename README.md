# ~/maithresh — Systems Monograph Portfolio

Engineering portfolio for **Maithresh Vaddi** (AI Engineer, Generative AI Engineer, Agentic AI Engineer, Backend Engineer) — live at **[`https://maithresh.pages.dev/`](https://maithresh.pages.dev/)**. Open to full-time and internship opportunities in AI, Generative AI, Agentic AI and Backend — Hyderabad first, then Visakhapatnam, Vijayawada, Bengaluru and the rest of South India, on-site, hybrid, or remote.

Built with **React 19**, **Vite 8**, and the **Astryx Design System** (`@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@formkit/auto-animate`, `lucide-react`) in the **Systems Monograph** visual system: Newsreader Variable optical serif headings, self-hosted Inter & JetBrains Mono (`tabular-nums slashed-zero`, `0.75rem` / `12px` UI floor), blueprint hairline + paper-grain hero backdrop, and **adaptive Light/Dark Cobalt themes** (Warm Archival Paper `#f7f4ee` / Obsidian `#0b0d11` with `#1d4ed8`–`#1a44bf` / `#2563eb`–`#60a5fa`).

## Highlights

- **Adaptive Theme & Quick Jump (`useThemeMode.js`, `PortfolioCommandPalette.jsx`, `platform.js`):** Defaults to OS `prefers-color-scheme` with a zero-FOUC CSP-safe external `public/theme-init.js`, top-navbar `Sun`/`Moon` toggle, adaptive `favicon.svg`, Astryx `MobileNav` drawer, and OS-aware **`⌘K` (macOS) / `Ctrl+K` (Windows/Linux) `CommandPalette`** with icons across sections, repos, and actions.
- **Hero & Specimen (`HeroSection.jsx`):** Asymmetric editorial hero (`5` core systems, `13` workflows, `8.0` CGPA) with Newsreader Variable italic Cobalt accent headline, `SPEC // MV-2027` hardware-spec card, reduced-motion-safe animated pure-vector halftone portrait in an obsidian bezel, and the animated Verified Monolith mark.
- **Pointer Reveal Glow (`pointerEffects.js`):** Subtle `rAF`-throttled Cobalt reveal glow across system/ledger cards while preserving the native OS cursor everywhere.
- **Featured AI & Agentic Systems (`FeaturedSystems.jsx`, `SystemDetailDrawer.jsx`):** Scannable ledger of 5 systems (`CiteLatch` — lead author, 1,206 backend tests / 84.51% coverage + 134 Vitest, frozen 27-query `v1.39` baseline with `max_recovery_attempts: 1`; `Open Skillbook` v1.9.0 — 68 skills, 62 stdlib Python helpers, 177 unit tests; `Agentic DocuChat`; `Resume Crew`; `CareerOS-Pro`) backed by dual-mode inline `ProjectMarks.jsx` SVGs, quiet secondary row actions, an Astryx **`Drawer`** deep-dive inspector, and a 4-item Extended Systems Archive with `@formkit/auto-animate` filtering.
- **Interactive Architecture Workbench (`ArchitectureWorkbench.jsx`):** 4-tab execution simulator (`CiteLatch`, `DocuChat`, `Resume Crew`, `CareerOS-Pro`) with WAI-ARIA `tablist` semantics, progressive `document.startViewTransition`, semantic tone-matched simulation controls, progressive cobalt→amber/red SVG gradient conduit, circular stage stops, and toggleable Astryx **`CodeBlock`** sample payload JSON.
- **Workflow Automations & Scoped Team ML (`AutomationsAndTeam.jsx`):** Direct-linked automations across n8n (`10` workflows, including PodEase Pro with a live web frontend), Make.com (`2` workflows), and Automation Anywhere (`1` RPA bot — `13` total) alongside team systems (`CrimeSleuth` evidence-analysis wiring, plus understated frontend contribution `SignatureSense`).
- **Engineering Stack (`StackMatrix.jsx`):** Four-domain tooling breakdown with Lucide domain icons and balanced Cobalt highlights.
- **Education, Certifications & Training, Workshops, Telemetry & Footer (`EducationLedger.jsx`, `BackgroundAndContact.jsx`, `SiteFooter.jsx`):** Track-grouped KMIT B.Tech CSE coursework (`CGPA 8.0/10`), `NxtWave` + `Outskill (Cohort C144)` training, 3 Workshops verified against `My-Work/`, keyboard-accessible GitHub telemetry (`12M Matrix`, `90D Zoom`, `Monthly`), CC0 monochrome social brand marks (`GitHub`, `LinkedIn`, `LeetCode`, `HackerRank`), and a dual-mode WCAG-compliant Astryx footer.
- **Discovery & Security:** Machine-readable `/llms.txt` and `/.well-known/ard.json` (ARD manifest), JSON-LD `Person` schema, `robots.txt` + `sitemap.xml`, and Cloudflare `_headers` (`script-src 'self'`, `object-src 'none'`, COOP/CORP, immutable `/assets/*` caching).

## Branches

- `main` — Active React + Astryx Systems Monograph edition (`v1.0.0`).

## Quick Start

```bash
npm install
npm run dev                   # Local development server
npm run lint                  # Static analysis (oxlint src)
npm run build                 # Production build (dist/) + verification suite
npm run deploy:check          # Lint + production build + Astryx doctor gate
npm run deploy                # Preflight check + deploy dist/ to Cloudflare main branch
npm run deploy:preview        # Preflight check + deploy dist/ to Cloudflare preview branch
npm run preview               # Preview built production output locally
npx astryx doctor --built dist
npm run refresh:contributions # Refresh bundled GitHub contribution snapshot
```

## Project Structure

```text
├── index.html                        # HTML shell with external CSS/JS, icons, ARD, SEO & JSON-LD
├── llms.txt                          # Agent-readable portfolio summary
├── robots.txt & sitemap.xml          # Crawler directives and canonical sitemap
├── _headers                          # Cloudflare Pages CSP (script-src 'self', object-src 'none'), COOP/CORP & caching
├── .node-version                     # Pins Node >= 22.13.0 for Cloudflare/Vercel/Netlify CI
├── wrangler.toml                     # Cloudflare Pages config (name = "maithresh", dist/)
├── vite.config.js                    # Vite 8 chunking & static asset copy into dist/
├── .well-known/
│   └── ard.json                      # Agentic Resource Discovery (ARD) manifest
├── brand/
│   ├── linkedin-banner.jpg           # LinkedIn upload source (not shipped in dist/)
│   ├── maithresh-mark-kit/           # Logo masters, lockups & USAGE.md
│   └── project-icons/                # 9 archived standalone project SVG masters
├── assets/
│   ├── brand/                        # Adaptive light/dark favicon.svg, ICO & PWA PNGs
│   ├── illustrations/                # Animated pure-vector halftone portrait SVG & external paper-grain.svg
│   ├── og-image.jpg                  # OpenGraph & Twitter share card (1200x630, CiteLatch)
│   └── site.webmanifest              # PWA manifest
├── design-system/
│   ├── README.md                     # Systems Monograph v1.0.0 design specification
│   └── tokens.json                   # Design tokens (Warm Archival Light + Obsidian Dark, typography, radii, motion)
├── docs/
│   ├── README.md                     # Documentation index
│   ├── FINAL_PORTFOLIO_AUDIT_AND_REPORT.md # Baseline audit, verification & security report
│   └── free-deploy-options.md        # Cloudflare Pages & static deployment notes
├── resume/
│   └── README.md                     # Re-publish instructions (draft held privately in gitignored docs/Resume.pdf)
├── scripts/
│   └── refresh-contributions.mjs     # CLI job to update src/data/contributions.json
├── src/
│   ├── app/                          # App.jsx (idle-prefetched per-section Suspense + CommandPalette) & main.jsx
│   ├── components/
│   │   ├── common/                   # ErrorBoundary, SectionSkeleton & PortfolioCommandPalette (⌘K)
│   │   ├── icons/                    # BrandIcons.jsx (CC0 social marks) & ProjectMarks.jsx (9 dual-mode SVG marks)
│   │   └── layout/                   # Navbar.jsx (scroll spy, theme toggle, MobileNav, ~/maithresh brand)
│   ├── data/                         # Verified projects, architecture simulation, stack, contributions
│   ├── features/
│   │   ├── architecture/             # ArchitectureWorkbench.jsx (View Transitions, StatusDot & CodeBlock trace)
│   │   ├── background/               # EducationLedger, BackgroundAndContact (telemetry heatmap), SiteFooter
│   │   ├── hero/                     # HeroSection.jsx + SPEC // MV-2027 card
│   │   ├── stack/                    # StackMatrix.jsx (Lucide domain icons + Cobalt highlights)
│   │   ├── systems/                  # FeaturedSystems.jsx + SystemDetailDrawer.jsx (Astryx Drawer)
│   │   └── workflows/                # AutomationsAndTeam.jsx (SignatureSense scoped frontend entry)
│   ├── styles/
│   │   ├── tokens.css                # Zero-FOUC palette + universal [data-astryx-theme] token bridge
│   │   └── monograph.css             # External component, telemetry, high-contrast & print rules
│   ├── theme/
│   │   └── monographTheme.js         # Astryx defineTheme overrides (dual-mode Cobalt, Lucide icon map)
│   └── utils/                        # sectionLoaders, scrollToSection, platform, viewTransition, contribStats, pointerEffects, useThemeMode
├── public/
│   ├── fonts/                        # Self-hosted Inter & JetBrains Mono WOFF2
│   └── theme-init.js                 # CSP-safe external theme initializer (zero FOUC)
└── tests/
    └── verify.js                     # Automated structure, CSP, SEO, and dist/ verification gate
```

## Content & Inventory Policy

Public inventory counts match verified repositories (`5` core AI/agentic systems, `13` automation workflows across n8n, Make.com, and Automation Anywhere), while architectural specifications (`8-stage pipeline`, `url_hash + content_hash dedup`, `3-agent crews`) reflect exact repository implementations.

## Deployment

- **Cloudflare Pages (Recommended):** Project name `maithresh` (`https://maithresh.pages.dev/`), production branch `main`, build command `npm run deploy:check`, output directory `dist` (or CLI via `npm run deploy`). Security and immutable `/assets/*` headers are configured in [`_headers`](./_headers).
- **GitHub Pages:** Automated via [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) with `VITE_BASE=/Maithresh.dev/`.

## License

Personal portfolio — code and content copyright Maithresh Vaddi.
