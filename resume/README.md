# Resume

The working resume PDF is currently held privately in gitignored `docs/Resume.pdf` while being updated and scrubbed before public republishing.

To re-publish publicly:
1. Place the scrubbed PDF at `resume/Resume.pdf` (permissions `0644`).
2. Restore `'resume/Resume.pdf'` in `vite.config.js` `STATIC_FILES`, `RESUME_URL` in `src/data/content.js`, the `Resume PDF` links (`HeroSection.jsx`, `PortfolioCommandPalette.jsx`, `BackgroundAndContact.jsx`, `SiteFooter.jsx`), and the `tests/verify.js` assertion.
