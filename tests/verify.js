import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(root, p), 'utf8')
const errors = []
const need = (cond, msg) => {
  if (!cond) errors.push(msg)
}

console.log('🧪 Verifying Systems Monograph Portfolio (Cobalt Blue + Editorial Serif)…')

const required = [
  'index.html',
  'package.json',
  'vite.config.js',
  'wrangler.toml',
  '.node-version',
  '_headers',
  'src/app/main.jsx',
  'src/app/App.jsx',
  'src/theme/monographTheme.js',
  'src/styles/tokens.css',
  'src/styles/monograph.css',
  'scripts/refresh-contributions.mjs',
  'assets/illustrations/halftone-portrait.svg',
  'src/components/layout/Navbar.jsx',
  'src/components/common/ErrorBoundary.jsx',
  'src/components/common/PortfolioCommandPalette.jsx',
  'src/components/common/SectionSkeleton.jsx',
  'src/components/icons/BrandIcons.jsx',
  'src/utils/sectionLoaders.js',
  'src/utils/scrollToSection.js',
  'src/utils/platform.js',
  'src/utils/useThemeMode.js',
  'src/utils/viewTransition.js',
  'src/utils/contribStats.js',
  'src/utils/pointerEffects.js',
  'public/theme-init.js',
  'src/features/hero/HeroSection.jsx',
  'src/features/architecture/ArchitectureWorkbench.jsx',
  'src/features/systems/FeaturedSystems.jsx',
  'src/features/systems/SystemDetailDrawer.jsx',
  'src/features/stack/StackMatrix.jsx',
  'src/features/workflows/AutomationsAndTeam.jsx',
  'src/features/background/BackgroundAndContact.jsx',
  'src/data/content.js',
]
required.forEach((f) => need(existsSync(join(root, f)), `Missing ${f}`))

const pkg = JSON.parse(read('package.json'))
need(Boolean(pkg.engines?.node), 'Missing engines.node constraint in package.json')
for (const dep of [
  'react',
  'react-dom',
  '@astryxdesign/core',
  '@astryxdesign/theme-neutral',
  '@formkit/auto-animate',
  'lucide-react',
]) {
  need(Boolean(pkg.dependencies?.[dep]), `Missing dependency: ${dep}`)
}
need(!pkg.dependencies?.['@astryxdesign/theme-gothic'], 'Remove unused @astryxdesign/theme-gothic dependency')
need(!pkg.dependencies?.gsap && !pkg.dependencies?.lenis, 'Remove unused gsap/lenis dependencies')

const html = read('index.html')
need(html.includes('application/ld+json'), 'Missing JSON-LD structured data in index.html')
need(html.includes('rel="canonical"'), 'Missing canonical link in index.html')
need(html.includes('rel="stylesheet" href="/src/styles/tokens.css"'), 'Missing external tokens.css link in index.html')
need(html.includes('src="/src/app/main.jsx"'), 'Missing external main.jsx module script in index.html')
need(html.includes('property="og:title"'), 'Missing og:title in index.html')
need(html.includes('property="og:description"'), 'Missing og:description in index.html')
need(html.includes('name="twitter:description"'), 'Missing twitter:description in index.html')

const headers = read('_headers')
need(
  headers.includes("script-src 'self';") && headers.includes("object-src 'none';"),
  "_headers CSP must enforce script-src 'self' and object-src 'none'"
)
need(
  headers.includes('Cross-Origin-Opener-Policy: same-origin'),
  'Missing Cross-Origin-Opener-Policy header in _headers'
)

const css = read('src/styles/monograph.css')
need(css.includes('prefers-reduced-motion'), 'Missing prefers-reduced-motion support in monograph.css')
need(css.includes('theme-switching'), 'Missing static theme-switching class rule in monograph.css')
const tokensCss = read('src/styles/tokens.css')
need(
  !(tokensCss.includes('scroll-padding-block-start') && css.includes('scroll-margin-top')),
  'Do not stack scroll-padding-block-start (tokens.css) with scroll-margin-top (monograph.css)'
)
const themeHook = read('src/utils/useThemeMode.js')
need(
  !themeHook.includes("createElement('style')"),
  'useThemeMode.js should toggle .theme-switching class instead of injecting a runtime <style> tag'
)

const orderedFiles = [
  ['src/data/projects.jsx', 'resume-crew', 'careeros-pro'],
  ['src/data/workbench.jsx', "tab: 'Resume Crew'", "tab: 'CareerOS-Pro'"],
  ['index.html', 'Resume Crew', 'CareerOS-Pro'],
  ['llms.txt', '[Resume Crew]', '[CareerOS-Pro]'],
  ['.well-known/ard.json', 'Resume Crew', 'CareerOS-Pro'],
]
for (const [file, first, second] of orderedFiles) {
  const text = read(file)
  const i1 = text.indexOf(first)
  const i2 = text.indexOf(second)
  need(i1 !== -1 && i2 !== -1 && i2 > i1, `${file}: ${second} must appear after ${first}`)
}

const srcFiles = []
;(function walk(dir) {
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    const rel = join(dir, entry.name)
    if (entry.isDirectory()) walk(rel)
    else if (/\.(jsx?|css)$/.test(entry.name)) srcFiles.push(rel)
  }
})('src')

const stripComments = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')
const anchorIds = new Set()
const anchorHrefs = new Set()
for (const rel of srcFiles) {
  const body = stripComments(read(rel))
  need(!/["'`]\/assets\//.test(body), `${rel} hardcodes "/assets/..." — import assets via Vite`)
  for (const m of body.matchAll(/\bid="([^"]+)"/g)) anchorIds.add(m[1])
  for (const m of body.matchAll(/["']#([a-z][a-z-]*)["']/g)) {
    if (/^[0-9a-f]{3,8}$/i.test(m[1])) continue // hex colour, not an anchor
    anchorHrefs.add(m[1])
  }
}
for (const target of anchorHrefs) {
  need(anchorIds.has(target), `Anchor "#${target}" has no matching id="..." in src`)
}

need(existsSync(join(root, 'dist/index.html')), 'Missing dist/index.html — run vite build first')
const distHtml = read('dist/index.html')
need(distHtml.includes('rel="ard"'), 'Missing ARD discovery link in dist/index.html')
need(distHtml.includes('rel="author"'), 'Missing author llms.txt link in dist/index.html')
need(distHtml.includes('rel="sitemap"'), 'Missing sitemap link in dist/index.html')
need(!/data:(image|application|text|font)\//.test(distHtml), 'Unexpected inlined data URI in dist/index.html')
need(existsSync(join(root, 'dist/robots.txt')), 'Missing dist/robots.txt')
need(existsSync(join(root, 'dist/sitemap.xml')), 'Missing dist/sitemap.xml')
need(existsSync(join(root, 'dist/llms.txt')), 'Missing dist/llms.txt')
need(existsSync(join(root, 'dist/.well-known/ard.json')), 'Missing dist/.well-known/ard.json')
need(existsSync(join(root, 'dist/theme-init.js')), 'Missing dist/theme-init.js')
need(existsSync(join(root, 'dist/fonts/inter-latin.woff2')), 'Missing dist/fonts/inter-latin.woff2')
need(existsSync(join(root, 'dist/fonts/jetbrains-mono-latin.woff2')), 'Missing dist/fonts/jetbrains-mono-latin.woff2')
need(existsSync(join(root, 'dist/assets/og-image.jpg')), 'Missing dist/assets/og-image.jpg')
need(existsSync(join(root, 'dist/assets/brand/icon-192.png')), 'Missing dist/assets/brand/icon-192.png')
need(existsSync(join(root, 'dist/assets/brand/icon-512.png')), 'Missing dist/assets/brand/icon-512.png')
need(existsSync(join(root, 'dist/assets/brand/maskable-512.png')), 'Missing dist/assets/brand/maskable-512.png')
need(!existsSync(join(root, 'dist/resume/Resume.pdf')), 'Private docs/Resume.pdf must not be emitted into dist/resume/Resume.pdf')
need(!existsSync(join(root, 'dist/resume/.gitkeep')), 'Unnecessary dist/resume/.gitkeep emitted')
need(!existsSync(join(root, 'dist/resume/README.md')), 'Unnecessary dist/resume/README.md emitted')

const iconHrefMatch = distHtml.match(/<link rel="icon" href="([^"]+)"/)
need(Boolean(iconHrefMatch), 'Missing <link rel="icon"> in dist/index.html')
if (iconHrefMatch) {
  const relIcon = iconHrefMatch[1].replace(/^\/(?:Maithresh\.dev\/)?/, '')
  need(existsSync(join(root, 'dist', relIcon)), `Missing emitted favicon target dist/${relIcon}`)
}

const distAssets = existsSync(join(root, 'dist/assets')) ? readdirSync(join(root, 'dist/assets')) : []
need(!distAssets.some((f) => /figtree/i.test(f)), 'Unused Figtree font leaked into dist/assets/')
need(!distAssets.includes('site.webmanifest'), 'Duplicate unhashed dist/assets/site.webmanifest emitted')
const manifestFile = distAssets.find((f) => /^site-.*\.webmanifest$/.test(f))
need(Boolean(manifestFile), 'Missing emitted site-*.webmanifest in dist/assets/')
if (manifestFile) {
  const manifest = JSON.parse(read(join('dist/assets', manifestFile)))
  for (const icon of manifest.icons || []) {
    const target = join('dist/assets', icon.src.replace(/^\.\//, ''))
    need(existsSync(join(root, target)), `Webmanifest icon target missing: ${target}`)
  }
}
need(distAssets.some((f) => /^paper-grain-.*\.svg$/.test(f)), 'Missing externalized paper-grain SVG asset in dist/assets/')
need(
  /rel="preload" href="[^"]*newsreader-latin-opsz-normal-.*\.woff2"/.test(distHtml) &&
    /rel="preload" href="[^"]*newsreader-latin-opsz-italic-.*\.woff2"/.test(distHtml),
  'Missing Newsreader Variable preload links in dist/index.html'
)
const iconsChunk = distAssets.find((f) => /^icons-.*\.js$/.test(f))
if (iconsChunk) {
  const iconsBody = read(join('dist/assets', iconsChunk))
  need(
    !iconsBody.includes('react.transitional.element'),
    `React runtime leaked into dist/assets/${iconsChunk} — check rolldownOptions.output.codeSplitting.groups`
  )
}
for (const cssFile of distAssets.filter((f) => f.endsWith('.css'))) {
  const builtCss = read(join('dist/assets', cssFile))
  need(!/data:(image|application|text|font)\//.test(builtCss), `Unexpected inlined data URI in dist/assets/${cssFile}`)
}

if (errors.length) {
  console.error('❌ Verification failed:')
  errors.forEach((e) => console.error('  - ' + e))
  process.exit(1)
}

console.log('✅ All verification checks passed.')
