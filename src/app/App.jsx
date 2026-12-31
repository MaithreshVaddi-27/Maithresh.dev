import { Suspense, useEffect, useState } from 'react'
import { Theme } from '@astryxdesign/core/theme'
import { useHotkeys } from '@astryxdesign/core/hooks'
import { monographTheme } from '../theme/monographTheme'
import { useThemeMode } from '../utils/useThemeMode'
import ErrorBoundary from '../components/common/ErrorBoundary'
import SectionSkeleton from '../components/common/SectionSkeleton'
import Navbar from '../components/layout/Navbar'
import HeroSection from '../features/hero/HeroSection'
import {
  ArchitectureWorkbench,
  AutomationsAndTeam,
  BackgroundAndContact,
  FeaturedSystems,
  PortfolioCommandPalette,
  StackMatrix,
  prefetchBelowFold,
  prefetchCommandPalette,
  prefetchSection,
} from '../utils/sectionLoaders'
import { initPointerEffects } from '../utils/pointerEffects'

export default function App() {
  const { mode, toggleMode } = useThemeMode()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteMounted, setPaletteMounted] = useState(false)

  const openPalette = () => {
    setPaletteMounted(true)
    setPaletteOpen(true)
  }

  useEffect(() => initPointerEffects(), [])

  useHotkeys([
    {
      keys: 'mod+k',
      onPress: () => {
        setPaletteMounted(true)
        setPaletteOpen((prev) => !prev)
      },
    },
  ])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(prefetchBelowFold, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const timerId = window.setTimeout(prefetchBelowFold, 900)
    return () => window.clearTimeout(timerId)
  }, [])

  // Proximity prefetch: warm a section chunk when its skeleton nears the viewport.
  useEffect(() => {
    const targets = document.querySelectorAll('[data-prefetch]')
    if (!targets.length || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            prefetchSection(entry.target.getAttribute('data-prefetch'))
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '600px 0px' }
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return (
    <Theme theme={monographTheme} mode={mode}>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar
        themeMode={mode}
        onToggleTheme={toggleMode}
        onOpenPalette={openPalette}
        onPrefetchPalette={prefetchCommandPalette}
      />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary>
          <HeroSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={5} height={220} prefetchKey="systems" />}>
            <FeaturedSystems />
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={1} height={620} prefetchKey="workbench" />}>
            <ArchitectureWorkbench />
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={6} height={180} prefetchKey="automations" />}>
            <AutomationsAndTeam />
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={4} height={200} prefetchKey="stack" />}>
            <StackMatrix />
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={6} height={240} prefetchKey="background" />}>
            <BackgroundAndContact />
          </Suspense>
        </ErrorBoundary>
      </main>
      {paletteMounted && (
        <Suspense fallback={null}>
          <PortfolioCommandPalette
            isOpen={paletteOpen}
            onOpenChange={setPaletteOpen}
            themeMode={mode}
            onToggleTheme={toggleMode}
          />
        </Suspense>
      )}
    </Theme>
  )
}
