import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { cpSync, mkdirSync, existsSync } from 'node:fs'

const BASE = process.env.VITE_BASE || '/'
const skipOsFiles = (src) => !src.endsWith('/.DS_Store') && !src.endsWith('.DS_Store')

// Fixed-path static assets required outside Vite's hashed import graph:
// - og-image.jpg (referenced by absolute OG/Twitter meta tags)
// - brand PWA PNGs (referenced relatively by site.webmanifest)
const STATIC_FILES = [
  '_headers',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'assets/og-image.jpg',
  'assets/brand/icon-192.png',
  'assets/brand/icon-512.png',
  'assets/brand/maskable-512.png',
]
const STATIC_DIRS = ['.well-known']

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    {
      // Neutral theme ships an unused Figtree webfont (~69 KB WOFF2 + CSS).
      // Intercept only fonts.css so src/astryx-themes.js remains intact for astryx doctor.
      name: 'drop-unused-neutral-fonts',
      enforce: 'pre',
      resolveId(id) {
        if (id === '@astryxdesign/theme-neutral/fonts.css') {
          return '\0virtual:empty-neutral-fonts.css'
        }
        return null
      },
      load(id) {
        if (id === '\0virtual:empty-neutral-fonts.css') {
          return ''
        }
        return null
      },
    },
    {
      // Rebase root-absolute /fonts/ references inside emitted CSS when building
      // under a subpath (GitHub Pages: VITE_BASE=/Maithresh.dev/).
      name: 'rebase-css-public-fonts',
      apply: 'build',
      generateBundle(_, bundle) {
        if (BASE === '/') return
        for (const chunk of Object.values(bundle)) {
          if (chunk.type === 'asset' && chunk.fileName.endsWith('.css') && typeof chunk.source === 'string') {
            chunk.source = chunk.source.replaceAll('url(/fonts/', `url(${BASE}fonts/`)
          }
        }
      },
    },
    {
      // CSP meta fallback for hosts without _headers support (GitHub Pages mirror).
      name: 'build-csp-meta',
      apply: 'build',
      transformIndexHtml(html) {
        const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self' https://github-contributions-api.jogruber.de; object-src 'none'; base-uri 'self'; form-action 'self' mailto:">`
        return html.replace('</head>', `${csp}\n</head>`)
      },
    },
    {
      name: 'copy-static-and-head-links',
      transformIndexHtml: {
        order: 'post',
        handler(html, ctx) {
          const newsreaderPreloads = []
          if (ctx?.bundle) {
            for (const fileName of Object.keys(ctx.bundle)) {
              if (/newsreader-latin-opsz-(normal|italic)-.*\.woff2$/.test(fileName)) {
                newsreaderPreloads.push(
                  `<link rel="preload" href="${BASE}${fileName}" as="font" type="font/woff2" crossorigin>`
                )
              }
            }
          }
          const links = [
            `<link rel="preload" href="${BASE}fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>`,
            `<link rel="preload" href="${BASE}fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>`,
            ...newsreaderPreloads,
            `<link rel="ard" href="${BASE}.well-known/ard.json" type="application/json">`,
            `<link rel="author" href="${BASE}llms.txt" type="text/markdown">`,
            `<link rel="sitemap" type="application/xml" title="Sitemap" href="${BASE}sitemap.xml">`,
          ].join('\n')
          return html
            .replace('<!-- THEME_INIT_SLOT -->', `<script src="${BASE}theme-init.js"></script>`)
            .replace('</head>', `${links}\n</head>`)
        },
      },
      closeBundle() {
        for (const dir of STATIC_DIRS) {
          mkdirSync(`dist/${dir}`, { recursive: true })
          cpSync(dir, `dist/${dir}`, { recursive: true, filter: skipOsFiles })
        }
        for (const file of STATIC_FILES) {
          if (!existsSync(file)) continue
          const dest = `dist/${file}`
          mkdirSync(dest.slice(0, dest.lastIndexOf('/')), { recursive: true })
          cpSync(file, dest, { filter: skipOsFiles })
        }
      },
    },
  ],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: 'stylex-runtime',
              test: /node_modules[\\/]@stylexjs[\\/]/,
              priority: 20,
            },
            {
              name: 'icons',
              test: /node_modules[\\/]lucide-react[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
})
