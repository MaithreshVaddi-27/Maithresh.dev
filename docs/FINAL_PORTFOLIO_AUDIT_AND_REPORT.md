# Final Portfolio Audit & Delivery Report — `Maithresh.dev`

**Date:** 2026-12-31
**Version:** `1.0.0` (clean initial baseline prepared for `Maithresh.dev`; old history backed up locally outside the repo)
**Live Target:** `https://maithresh.pages.dev/` · **Mirror:** GitHub Pages `/Maithresh.dev/`
**Browser Verification:** Attempted **Brave DevTools MCP** first (`list_pages` → macOS `EPERM` on `DevToolsActivePort`); used **Playwright MCP** against freshly built `dist/` served locally via `npx vite preview`.

---

## 1. Executive Summary

The `Systems Monograph` portfolio was already structurally strong (`Astryx v0.7.17`, `Newsreader Variable + Inter + JetBrains Mono`, dual-mode Warm Archival Paper / Obsidian + Cobalt, zero-FOUC `public/theme-init.js`, `0` console errors, `0` contrast failures). Real rendered-pixel inspection across dark and light modes, desktop/tablet/mobile viewports, and direct `My-Work/` verification uncovered **7 concrete UX, visual, factual, security-hygiene, and repository-cleanup defects** that are now fixed and browser-verified:

1. **P0 — `MobileNav` auto-focus outline bug:** Global `:focus-visible` drew a full-height cobalt line 3 px outside the open mobile drawer edge; `MobileNav`'s header also rendered `~/ maithresh` with a stray `10px` flex gap. **Fixed.**
2. **P0 — Stacked `168px` scroll offset:** `html { scroll-padding-block-start: 84px }` stacked with `.mono-section { scroll-margin-top: 84px }`, landing anchor clicks 168 px low (showing the previous section below the header) and leaving the navbar scroll-spy one section behind. **Fixed** (`scroll-padding-block-start: 72px` only; `headerOffset: 96`).
3. **P1 — Missing `Jan` month label on contribution heatmap:** A 4-day leading December sliver (`2025-12-28`–`2025-12-31`) suppressed `Jan` in `buildHeatmapGrid`. **Fixed + unit-tested** (`tests/contribStats.test.js`); formatted totals (`1,572`) to match `1,206` elsewhere.
4. **P1 — Visual hierarchy, Astryx purity & balance refinements:** Stepped `Source Repo` down to `ghost` beside `Architecture Notes` (`secondary`), replaced verbose `Badge` pills with calm mono labels (respecting `Badge = counts only`), lifted dark-mode idle `--signal-track`, refined `CommandPaletteInput` inset focus ring, balanced `Certifications` (`1.35fr / 1fr`) and `Workshops` (3-column horizontal shelf eliminating the orphan card), made `390px` mobile hero CTAs full-width equal targets, tightened CiteLatch metric 2 (`84.51% cov · 134 Vitest`), and strengthened the footer serif wordmark (`size="lg"`).
5. **P1 — Content honesty & count clarity (`My-Work` verified):** Softened `§03` subtitle from *"ML training or inference layer"* to *"evidence-analysis integration or frontend UI"* (matching `CrimeSleuth` and `SignatureSense`); clarified `PodEase Pro` is 1 of the 10 n8n workflows (`13` total, not `14`).
6. **P1 — CSP/runtime hygiene & lockfile parity:** Replaced runtime `document.createElement('style')` injection in `useThemeMode.js` with static `.theme-switching` class toggling; moved `@astryxdesign/cli` from `dependencies` to `devDependencies` (synced cleanly in `package-lock.json`); updated `brand/maithresh-mark-kit/USAGE.md` adaptive favicon hexes and `sitemap.xml` `lastmod`.
7. **P1 — Deep documentation & asset cleanup:** Removed retired per-cycle audit reports, redundant PNGs, and `CHANGELOG.md` for the clean `v1.0.0` `Maithresh.dev` baseline; archived the **9** unreferenced standalone `assets/project-icons/*.svg` masters under `brand/project-icons/`.

---

## 2. Phase-by-Phase Details

### Phase 1 & 2 — Rendered UI, Dark/Light Themes & Icon Evaluation
- **Dark mode (audited first):** Obsidian `#0b0d11`, Bone `#f4f2ed`, calm prose `#b8bfcc`, Cobalt `#2563eb` / `#60a5fa`, `0` WCAG AA contrast failures (`lowContrastCount: 0`), `0` targets `< 24px`, `header` `backdropFilter: blur(16px)`.
- **Light mode (Warm Archival Paper `#f7f4ee`):** Elevated `#fffdf9` cards, warm recessed `#ede7dc` wells, espresso-charcoal `#181614` / `#38342e` / `#575046` inks, archival Cobalt `#1d4ed8` / `#1a44bf`, pure Cobalt heatmap ramp (`#e6dfd2 → #193680`), `0` contrast failures.
- **Fonts:** `Newsreader Variable` (normal + italic, preloaded), self-hosted `Inter`, `JetBrains Mono` (`tabular-nums slashed-zero`). `0` HTML text nodes `< 12px`; `16px` mobile `CommandPalette` input floor preserved.
- **Icon evaluation (all 7 requested libraries):**
  - **Lucide (`lucide-react@1.81.0`, ISC) — Selected primary:** Unified via `monographTheme.js` `defineTheme({ icons })`, zero extra deps, `1.6`–`1.75` stroke matches Newsreader/Inter weight `400`.
  - **Simple Icons (CC0 inline SVG fills) — Selected for social marks** (`GitHub`, `LinkedIn`, `LeetCode`, `HackerRank`).
  - **Custom `ProjectMarks.jsx` (9 dual-mode inline SVGs) — Selected** for project tiles (masters archived in `brand/project-icons/`).
  - **Excluded:** Bootstrap Icons (heavier style, redundant), Kubai Icons (source-available non-OSI core license nuance + tone clash), Phosphor (unnecessary swap), Tabler (6,000+ overkill), Heroicons (lacks AI/workflow glyphs), Iconoir (no gain over Lucide).
- **Astryx adoption & trade-off:** `npx astryx doctor --built dist` passes (`25 pass, 0 warn, 0 fail`). Running `doctor --built src` flags `480` purity advisories (raw semantic layout wrappers, `monograph.css` custom properties, `@fontsource-variable/newsreader` CSS imports). Keeping semantic layout containers & external CSS counters/scroll-driven animations is an intentional trade-off rather than a blind rewrite.

### Phase 3 — Project Order & `My-Work` Source-of-Truth Verification
**Locked order verified everywhere** (`projects.jsx`, `workbench.jsx`, `PortfolioCommandPalette.jsx`, `index.html`, `llms.txt`, `.well-known/ard.json`, `README.md`) and regression-guarded in `tests/verify.js`:
- **Featured Systems:** `SYS-01 CiteLatch` → `SYS-02 Open Skillbook` → `SYS-03 Agentic DocuChat` → `SYS-04 Resume Crew` → **`SYS-05 CareerOS-Pro`**
- **Architecture Workbench:** `01 · CiteLatch` → `02 · DocuChat` → `03 · Resume Crew` → **`04 · CareerOS-Pro`**

Verified directly against `My-Work/Github-repo's/` and `My-Work/*.ipynb`:
- **CiteLatch (`cb29013`):** `CITATION.cff` lists 6 authors (`lead author`), `971` raw `def test_` (`1,206` collected / `84.51%` cov + `134` Vitest documented), `v1.39` `22/27` Ollama `granite4.2:3b` (`0.7632` on `19/19`, `15.1 s` p50) & MLX `Llama-3.2-3B-Instruct-4bit` (`1.0000` on `16/19`, `10.1 s` p50), `SmolLM3-3B` `20/27` (`1.0000` on `2/19`), Q7 pending honesty note preserved.
- **Open Skillbook (`c991cf5`, `v1.9.0`):** `68` `SKILL.md` skills, `62` standalone Python 3.10+ stdlib helpers, `219` playbooks, `85` rubrics, `177` trigger queries, `21` fixtures, **`177` AST-verified `test_*` functions**, `skills.sh` stale `v1.7` caveat preserved.
- **Agentic DocuChat (`df21685`):** `102` tests across 5 suites, `BAAI/bge-large-en-v1.5`, MMR, ChromaDB, Composio MCP isolation, citation repair pass.
- **Resume Crew (`b1998a8`):** `52` tests across 8 suites, `9` artifacts, MLX-LM/Ollama/Gemini, `GRADIO_SHARE=true` authenticated tunnel (`ngrok` removed).
- **CareerOS-Pro (`ff65524`):** `218` `def test_` across 17 suites (`261` collected suite per `requirements.txt:6`), 5 job APIs + company scraper, `url_hash` + `content_hash`, `human_review` HTTP API caveat preserved.
- **Ai-Workflow-Automations (`f080ce9`):** `10` n8n + `2` Make.com + `1` Automation Anywhere = **`13`** total (PodEase Pro explicitly clarified as 1 of the 10 n8n workflows).
- **Archive & Team:** MCP Suite (SkillMap `Tavily + JSearch`, SalaryInsights `Firecrawl`, CourseFinder `Tavily + YouTube`, draft-only Gmail), Home Credit LAP (`₹75 lakh`, 7-item checklist, 4 hard stops), AI Game Dev Crew (`pygbag --ume_block 0` + `ngrok`), F5-TTS (6-step Kaggle T4 notebook), CrimeSleuth (`openai/clip-vit-base-patch16` + `yolov8n.pt` + Gemini + uncommitted Colab `.pth` caveat), SignatureSense (scoped React/Vite/Axios frontend), StudyComrade (`23` code cells).

### Phase 4 — Security Review & Repository Cleanup
- **Secret scanning (`gitleaks` redacted):**
  - Clean `v1.0.0` baseline commit and `src`, `public`, `scripts`, `tests`, `.github`, `docs`, `assets`, `brand`, `design-system`, `.well-known`, `dist`: **`no leaks found`**.
  - Note: `gitleaks dir .` on the unignored root scanned `My-Work/` + `node_modules/` and flagged `838` matches outside the tracked portfolio; never share or deploy `My-Work/`.
- **SAST (`semgrep`):** Ran `semgrep --config p/javascript --config p/react --config p/secrets --quiet src scripts public tests` online — **0 findings (exit 0)**. Also manually verified `0` `dangerouslySetInnerHTML`/`innerHTML`/`eval`/`Function`, `0` unsafe external links (`rel="noopener noreferrer"` on all `target="_blank"`), strict CSP (`script-src 'self'`, `object-src 'none'`), COOP/CORP, HSTS preload, and single third-party fetch origin (`github-contributions-api.jogruber.de`, schema-validated per item).
- **Dependencies (`npm audit`):** Moving `@astryxdesign/cli` to `devDependencies` (synced in `package-lock.json`) isolates all advisories out of production runtime dependencies (`@stylexjs/stylex` retained as required peer dep of `@astryxdesign/core`). Live `npm audit` flagged **7 high dev-only transitive advisories** (`domutils <=4.0.2` via `htmlparser2 → linkedom → @astryxdesign/cli`; `ws 8.0.0–8.23.3` via `miniflare → wrangler`). `npm audit fix --force` would downgrade `@astryxdesign/cli` to `0.7.11` and `wrangler` to `3.107.3` (breaking changes) — **not applied**; wait for upstream patch releases. None ship in `dist/`.
- **Files moved:** `assets/project-icons/*.svg` (9 files) → `brand/project-icons/`.
- **Portrait upgrade (`assets/illustrations/halftone-portrait.svg`):** Replaced the generic ASCII silhouette with a pure-vector, transparent-ground dual-bone (`#f1ede4` / `#cbc6bc`) + 3-tone Cobalt (`#1e3a8a` / `#2563eb` / `#5b9bf8`) halftone portrait generated from the owner's halftone portrait JPG (`docs/Halftone Portrait*.jpg`, gitignored). Uses a calm staggered top-to-bottom band reveal (`55ms` steps) and subtle `6s` cobalt rim-light breathe (no sci-fi scanline), fully reduced-motion-safe. Print CSS preserves the dark framed plate (`print-color-adjust: exact`) instead of inverting into a negative.
- **Repository rename parity (`Maithresh.dev`):** Updated `package.json`, `package-lock.json`, `README.md`, `design-system/*`, `docs/free-deploy-options.md`, `.github/workflows/deploy-pages.yml`, `vite.config.js`, `tests/verify.js`, `assets/brand/favicon.svg`, `brand/maithresh-mark-kit/USAGE.md`, and all 11 `brand/maithresh-mark-kit/*.svg` titles to `Maithresh.dev` (`v1.0.0`).
- **Files consolidated & removed:** Removed retired audit folders, `CHANGELOG.md`, `AUDIT_HISTORY.md`, `terminal-portrait.svg`, and redundant `resume/.gitkeep` for a clean `v1.0.0` baseline. Untracked and gitignored `AGENTS.md` and `GEMINI.md` (retained locally only for Astryx CLI checks). Private gitignored files (`docs/Resume.pdf`, `docs/portrait-concepts/`, `docs/proffesional-passport-size-pic.png`, `docs/Halftone Portrait*.jpg`) were left untouched.
- **GitHub Pages config fix:** Switched `MaithreshVaddi-27/Maithresh.dev` Pages `build_type` from `legacy` (`main /`, which served raw JSX) to `workflow` so `.github/workflows/deploy-pages.yml` builds and publishes `dist/`.

---

## 3. Build, Test & Browser Verification Results

| Gate | Result | Notes |
| :--- | :--- | :--- |
| `npm run lint` (`oxlint src`) | **PASS** | `0 warnings, 0 errors` (32 files, 128 rules) |
| `npm test` (`tests/contribStats.test.js`) | **PASS** | `11/11` pass (incl. new December-sliver `Jan` label test) |
| `VITE_BASE=/Maithresh.dev/ npm run build` | **PASS** | Subpath assets & `/Maithresh.dev/fonts/*.woff2` verified |
| `npm run deploy:check` | **PASS** | `oxlint` + `vite build` + `tests/verify.js` + `npx astryx doctor --built dist` (`25 pass, 0 warn, 0 fail, 13 info`) |
| Console errors / warnings (Playwright) | **0 / 0** | Clean in both Dark and Light modes |
| Network check (Playwright) | **PASS** | All local assets `200 OK`; live GitHub API `200 OK` (`1,572` contributions) |
| Scroll & scroll-spy verification | **PASS** | `#systems` landed at `72px` (`is-current: true`), `#workbench` at `85px` (`is-current: true`) |
| Theme toggle DOM hygiene | **PASS** | `hadThemeSwitchingClass: true`, `injectedStyleTag: false`, `removedAfterFrames: true` |
| Responsive overflow (`scrollWidth - innerWidth`) | **0 px** | `1440×900`, `768×1024`, `390×844`, `320×700` |
| Reduced motion (`prefers-reduced-motion: reduce`) | **PASS** | `scrollBehavior: auto`, `heroAnim`/`barAnim`/`dotAnim`: `none` |

### Visual Section Verification
- **Hero (`#top`):** Verified Dark & Light desktop, `768×1024`, and `390×844` (full-width stacked mobile CTAs crisp); `MobileNav` verified clean (no cobalt vertical outline, `~/maithresh` flush).
- **Featured Systems (`#systems`):** Verified `SYS-01` → `SYS-05` order, `ghost` `Source Repo` hierarchy, `84.51% cov · 134 Vitest` single-line metric, clean Drawer & Extended Archive mono tags.
- **Architecture Workbench (`#workbench`):** Verified tab order `01` → `04`, idle `--signal-track` visibility, progressive cobalt→amber/red simulation conduit, and clean `• IDLE` / `TRACED` mono indicator.
- **Automations & Team ML (`#automations`):** Verified honest subtitle, `Live` / `10 workflows` / `2 workflows` / `RPA` casing, PodEase Pro clarification, and calm mono team tags.
- **Education, Training & Workshops (`#background`):** Verified `1.35fr / 1fr` Certifications balance and 3-column horizontal Workshops shelf.
- **Activity, Contact & Footer (`#contact`):** Verified all 12 month labels (`Jan`–`Dec`), `1,572` comma-formatted total, and `size="lg"` serif footer wordmark.
- **CommandPalette (`⌘K`):** Verified crisp single inset focus ring and zero double border.

---

## 4. Remaining Issues & Recommendations

1. **Private `docs/Resume.pdf` (owner-manual):** No `.tex` source exists in this repo. Before re-publishing publicly via `resume/README.md`, scrub the personal phone number, align summary wording to *full-time roles & internships + Backend Engineer*, and fix PDF hyphenation (`localfirst`).
2. **Dev-only upstream advisories (`npm audit`):** Track patch releases of `@astryxdesign/cli` (`domutils` via `linkedom`) and `wrangler` (`ws` via `miniflare`). Do **not** run `npm audit fix --force` (would downgrade both). Production runtime dependencies have **0** vulnerabilities (`npm audit --omit=dev`).
3. **New repo remote pending:** Waiting for the empty `Maithresh.dev` GitHub repository URL before pointing `origin` and pushing `main`. (Old history is backed up locally outside the repo.)
4. **Brave DevTools MCP & physical devices:** Grant macOS *Files & Folders* permission for Brave if you want Brave DevTools MCP attached; perform final manual checks on physical iOS Safari, Android Chrome, Windows Chrome, VoiceOver, and NVDA.
5. **`CrimeSleuth` Colab `.pth`:** Confirmed no `.pth` or `.ipynb` exists anywhere in `My-Work/`; commit the notebook/weights or drop the `.pth` line from the resume for complete parity.
6. **Astryx purity advisories (non-blocking):** Only refactor custom layout `<div>` wrappers if you later decide to rewrite `monograph.css` onto Astryx StyleX primitives; current behavior is verified and healthy.
