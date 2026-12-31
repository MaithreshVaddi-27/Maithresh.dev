import { useEffect, useRef, useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { IconButton } from '@astryxdesign/core/IconButton'
import { MobileNav } from '@astryxdesign/core/MobileNav'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { VStack } from '@astryxdesign/core/VStack'
import { Moon, Sun } from 'lucide-react'
import { GITHUB } from '../../data/content'
import { prefetchSection } from '../../utils/sectionLoaders'
import { scrollToSection } from '../../utils/scrollToSection'
import { getShortcutLabel } from '../../utils/platform'
import { GitHubMark } from '../icons/BrandIcons'

const LINKS = [
  ['#systems', 'Systems', 'systems'],
  ['#workbench', 'Architecture', 'workbench'],
  ['#automations', 'Automations', 'automations'],
  ['#stack', 'Stack', 'stack'],
  ['#background', 'Background', 'background'],
  ['#contact', 'Contact', 'background'],
]

export default function Navbar({
  themeMode = 'dark',
  onToggleTheme,
  onOpenPalette,
  onPrefetchPalette,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeHash, setActiveHash] = useState('#top')
  const headerRef = useRef(null)

  useEffect(() => {
    let rafId = 0
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()')
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateActive = () => {
      rafId = 0
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 16)

      if (!supportsScrollTimeline && !motionMq.matches) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const ratio = Math.min(1, Math.max(0, scrollY / maxScroll))
        headerRef.current?.style.setProperty('--scroll-progress', ratio.toFixed(4))
      }

      const headerOffset = 96
      let current = '#top'
      for (const [href] of LINKS) {
        const el = document.querySelector(href)
        if (el && el.getBoundingClientRect().top <= headerOffset) {
          current = href
        }
      }
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48) {
        current = '#contact'
      }
      setActiveHash((prev) => (prev === current ? prev : current))
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive)
      }
    }

    const onResize = () => {
      if (window.innerWidth > 860) {
        setMenuOpen(false)
      }
      onScroll()
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    const mainEl = document.getElementById('main')
    const observer = mainEl ? new MutationObserver(onScroll) : null
    if (observer && mainEl) {
      observer.observe(mainEl, { childList: true })
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      observer?.disconnect()
    }
  }, [])

  const isLight = themeMode === 'light'
  const themeToggleLabel = isLight ? 'Switch to dark theme' : 'Switch to light theme'
  const shortcutLabel = getShortcutLabel('K')

  return (
    <header ref={headerRef} className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="monograph-container">
        <nav className="nav-row" aria-label="Primary navigation">
          <a href="#top" className="brand-mark">
            <svg
              viewBox="0 0 256 256"
              aria-hidden="true"
              className="brand-glyph"
              width="22"
              height="22"
            >
              <path
                className="brand-m"
                d="M28 40 H68 L128 109.3 L168 40 V102 L128 171.3 L68 102 V216 H28 Z"
              />
              <path className="brand-bar" d="M188 40 H228 V216 H188 Z" />
            </svg>
            <span>
              <span className="brand-tld">~/</span>maithresh
            </span>
          </a>

          <ul className="nav-links">
            {LINKS.map(([href, label, loaderKey]) => (
              <li key={href}>
                <a
                  href={href}
                  className={`nav-link${activeHash === href ? ' is-current' : ''}`}
                  aria-current={activeHash === href ? 'location' : undefined}
                  onMouseEnter={() => prefetchSection(loaderKey)}
                  onFocus={() => prefetchSection(loaderKey)}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(href, loaderKey)
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <span className="nav-availability">
              <HStack gap={1.5} align="center">
                <StatusDot variant="accent" label="Availability" />
                <span className="nav-status-label">Open to Full-time &amp; Internships</span>
              </HStack>
            </span>
            <span className="cmd-trigger-desktop">
              <Button
                label={shortcutLabel}
                aria-label={`Open quick jump command palette (${shortcutLabel})`}
                variant="ghost"
                size="sm"
                icon={<Icon icon="search" size="sm" />}
                onMouseEnter={onPrefetchPalette}
                onFocus={onPrefetchPalette}
                onClick={onOpenPalette}
              />
            </span>
            <span className="theme-toggle">
              <IconButton
                label={themeToggleLabel}
                variant="ghost"
                size="sm"
                icon={<Icon icon={isLight ? Moon : Sun} size="sm" />}
                onClick={onToggleTheme}
              />
            </span>
            <span className="nav-github-desktop">
              <Button
                label="GitHub"
                aria-label="GitHub profile (opens in new tab)"
                variant="secondary"
                size="sm"
                icon={<GitHubMark size={14} />}
                endContent={<Icon icon="externalLink" size="sm" />}
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
              />
            </span>
            <span className="mobile-toggle">
              <Button
                label="Menu"
                variant="ghost"
                size="sm"
                icon={<Icon icon="menu" size="sm" />}
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
              />
            </span>
          </div>
        </nav>
      </div>

      <MobileNav
        isOpen={menuOpen}
        onOpenChange={setMenuOpen}
        side="end"
        width={300}
        label="Mobile navigation"
        header={
          <span className="brand-mark">
            <span>
              <span className="brand-tld">~/</span>maithresh
            </span>
          </span>
        }
      >
        <VStack gap={2} padding={4}>
          {LINKS.map(([href, label, loaderKey]) => (
            <a
              key={href}
              href={href}
              className={`mobile-nav-link mobile-nav-item${activeHash === href ? ' is-current' : ''}`}
              aria-current={activeHash === href ? 'location' : undefined}
              onClick={(e) => {
                e.preventDefault()
                setMenuOpen(false)
                scrollToSection(href, loaderKey)
              }}
            >
              <span>{label}</span>
            </a>
          ))}
          <div className="mobile-nav-actions">
            <Button
              label={themeToggleLabel}
              variant="secondary"
              size="sm"
              icon={<Icon icon={isLight ? Moon : Sun} size="sm" />}
              onClick={onToggleTheme}
            />
            <Button
              label={`Quick Jump (${shortcutLabel})`}
              variant="ghost"
              size="sm"
              icon={<Icon icon="search" size="sm" />}
              onClick={() => {
                setMenuOpen(false)
                onOpenPalette()
              }}
            />
            <Button
              label="GitHub"
              aria-label="GitHub profile (opens in new tab)"
              variant="secondary"
              size="sm"
              icon={<GitHubMark size={14} />}
              endContent={<Icon icon="externalLink" size="sm" />}
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            />
          </div>
        </VStack>
      </MobileNav>

      <div className="header-progress" aria-hidden="true" />
    </header>
  )
}
