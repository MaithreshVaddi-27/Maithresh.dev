import { createElement } from 'react'
import { defineSyntaxTheme, defineTheme } from '@astryxdesign/core/theme'
import {
  ArrowUp,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { themes, defaultThemeSlug } from '../astryx-themes'

const baseTheme = themes[defaultThemeSlug]
const lucideIcon = (Comp) => ({ size }) =>
  createElement(Comp, { strokeWidth: size === 'sm' || size === 'xsm' ? 1.75 : 1.6 })

const monographSyntax = defineSyntaxTheme({
  name: 'systems-monograph-syntax',
  tokens: {
    keyword: ['#1a44bf', '#93c5fd'],
    string: ['#166534', '#86efac'],
    comment: ['#635b50', '#848d9c'],
    number: ['#9a4a06', '#fbbf24'],
    function: ['#1d4ed8', '#60a5fa'],
    type: ['#1e3a8a', '#93c5fd'],
    variable: ['#181614', '#f4f2ed'],
    operator: ['#575046', '#a1a8b5'],
    constant: ['#9a4a06', '#fbbf24'],
    tag: ['#b42318', '#fca5a5'],
    attribute: ['#1a44bf', '#93c5fd'],
    property: ['#1e40af', '#7dd3fc'],
    punctuation: ['#635b50', '#848d9c'],
    background: ['#f3efe7', '#0d1016'],
  },
})

/**
 * Systems Monograph (Dual-Mode Warm Archival Paper Light / Obsidian Dark + Cobalt).
 * True [light, dark] token pairs drive Astryx's native light-dark() CSS engine,
 * eliminating neutralTheme's cold-gray bleed in Light mode while preserving Dark mode.
 * Primary CTA fills achieve 6.70:1 (Light) and 5.17:1 (Dark) WCAG AA contrast.
 */
export const monographTheme = defineTheme({
  name: 'systems-monograph-cobalt',
  extends: baseTheme,
  motion: {
    tempo: 0.85,
    character: 'crisp',
  },
  syntax: monographSyntax,
  icons: {
    externalLink: lucideIcon(ExternalLink),
    menu: lucideIcon(Menu),
    close: lucideIcon(X),
    copy: lucideIcon(Copy),
    checkDouble: lucideIcon(CheckCheck),
    chevronDown: lucideIcon(ChevronDown),
    chevronUp: lucideIcon(ChevronUp),
    arrowUp: lucideIcon(ArrowUp),
    search: lucideIcon(Search),
  },
  tokens: {
    // Surfaces & warm archival paper elevation
    '--color-background-body': ['#f7f4ee', '#0b0d11'],
    '--color-background-surface': ['#fffdf9', '#11141b'],
    '--color-background-card': ['#f0ebe1', '#141821'],
    '--color-background-popover': ['#fffdf9', '#11141b'],
    '--color-background-muted': ['#e6dfd2', '#181d28'],
    '--color-neutral': ['rgba(24, 22, 20, 0.06)', 'rgba(244, 242, 237, 0.08)'],
    '--color-overlay': ['rgba(24, 22, 20, 0.42)', 'rgba(3, 7, 18, 0.72)'],
    '--color-overlay-hover': ['rgba(24, 22, 20, 0.05)', 'rgba(244, 242, 237, 0.06)'],
    '--color-overlay-pressed': ['rgba(24, 22, 20, 0.10)', 'rgba(244, 242, 237, 0.11)'],
    '--color-tint-hover': ['#181614', '#f4f2ed'],
    '--color-skeleton': ['#e6dfd2', '#1e2534'],
    '--color-shadow': ['rgba(24, 22, 20, 0.08)', 'rgba(3, 7, 18, 0.50)'],

    // Warm espresso-charcoal inks (Light) / warm bone inks (Dark)
    '--color-text-primary': ['#181614', '#f4f2ed'],
    '--color-text-secondary': ['#575046', '#a1a8b5'],
    '--color-text-accent': ['#1a44bf', '#60a5fa'],
    '--color-accent': ['#1d4ed8', '#2563eb'],
    '--color-accent-muted': ['#dce7fc', '#172554'],
    '--color-on-accent': ['#ffffff', '#ffffff'],

    // Structural hairlines & strong UI boundaries (>=3:1 non-text)
    '--color-border': ['#d5ccbc', '#202634'],
    '--color-border-emphasized': ['#6f675b', '#64748b'],

    // Distinct status roles (WCAG AA checked)
    '--color-success': ['#166534', '#64af4c'],
    '--color-on-success': ['#ffffff', '#111318'],
    '--color-warning': ['#9a4a06', '#fbbf24'],
    '--color-on-warning': ['#ffffff', '#111318'],
    '--color-warning-muted': ['#fdf3e7', 'rgba(251, 191, 36, 0.16)'],
    '--color-on-warning-muted': ['#9a4a06', '#fbbf24'],
    '--color-error': ['#b42318', '#ef4444'],
    '--color-on-error': ['#ffffff', '#111318'],
    '--color-error-muted': ['#fdeeed', 'rgba(239, 68, 68, 0.16)'],
    '--color-on-error-muted': ['#b42318', '#fca5a5'],
    '--color-info': ['#1d4ed8', '#60a5fa'],
    '--color-on-info': ['#ffffff', '#111318'],
    '--color-info-muted': ['#e8effd', 'rgba(96, 165, 250, 0.16)'],
    '--color-on-info-muted': ['#1e3a8a', '#93c5fd'],

    // Cobalt & warm neutral badges (eliminates theme-neutral's cold gray/blue leak)
    '--color-background-blue': ['#e8effd', '#172554'],
    '--color-text-blue': ['#1e3a8a', '#93c5fd'],
    '--color-border-blue': ['#9ec0f5', '#2563eb'],
    '--color-background-gray': ['#ebe5d9', '#1c2230'],
    '--color-text-gray': ['#4a443c', '#cbd5e1'],
    '--color-border-gray': ['#d5ccbc', '#2a3244'],
    '--color-icon-gray': ['#575046', '#a1a8b5'],

    // Lift Text size="xsm" (--font-size-xs) from 10px to the 12px legibility floor.
    '--font-size-xs': '0.75rem',

    // Editorial heading scale (plain strings — light-dark() is color-only)
    '--text-heading-1-size': 'clamp(2rem, 4.8vw, 4.1rem)',
    '--text-heading-1-weight': '400',
    '--text-heading-1-leading': '1.05',
    '--text-heading-2-size': 'clamp(2rem, 3.4vw, 2.75rem)',
    '--text-heading-2-weight': '400',
    '--text-heading-2-leading': '1.12',
    '--text-heading-3-size': '1.375rem',
    '--text-heading-3-weight': '400',
    '--text-heading-3-leading': '1.25',
    '--text-heading-4-size': '1.0625rem',
    '--text-heading-4-weight': '400',
    '--text-heading-4-leading': '1.32',
    '--font-family-body': "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    '--font-family-heading': "'Newsreader Variable', Georgia, serif",
    '--font-family-code': "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
    '--radius-inner': '6px',
    '--radius-element': '8px',
    '--radius-container': '12px',

    // Subtle warm paper shadows in Light; crisp obsidian rim drops in Dark
    '--shadow-low':
      '0 1px 2px light-dark(rgba(24, 22, 20, 0.04), rgba(3, 7, 18, 0.32)), ' +
      '0 4px 10px -4px light-dark(rgba(24, 22, 20, 0.07), rgba(3, 7, 18, 0.44))',
    '--shadow-med':
      '0 2px 4px light-dark(rgba(24, 22, 20, 0.05), rgba(3, 7, 18, 0.38)), ' +
      '0 12px 28px -10px light-dark(rgba(24, 22, 20, 0.12), rgba(3, 7, 18, 0.56))',
  },
  components: {
    token: {
      base: {
        fontFamily: 'var(--font-family-code)',
        fontSize: '0.75rem',
        borderRadius: 'var(--radius-inner)',
        padding: '4px 10px',
        backgroundColor: 'var(--color-background-card)',
        color: 'var(--color-text-primary)',
        borderColor: 'var(--color-border)',
      },
      'color:blue': {
        backgroundColor: 'light-dark(#e8effd, rgba(37, 99, 235, 0.12))',
        color: 'var(--color-text-blue)',
        borderColor: 'light-dark(#a8bff5, rgba(96, 165, 250, 0.40))',
      },
    },
    button: {
      'variant:primary': {
        color: 'var(--color-on-accent)',
      },
      'variant:secondary': {
        backgroundColor: 'light-dark(#fffdf9, #141821)',
        color: 'var(--color-text-primary)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'light-dark(#d5ccbc, #252d3d)',
        boxShadow: 'light-dark(0 1px 2px rgba(24, 22, 20, 0.04), none)',
      },
    },
    'segmented-control-item': {
      base: {
        '--color-text-secondary': 'light-dark(#575046, #b8bfcc)',
      },
    },
  },
})
