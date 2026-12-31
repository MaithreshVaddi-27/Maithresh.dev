import { lazy } from 'react'

const importers = {
  systems: () => import('../features/systems/FeaturedSystems'),
  workbench: () => import('../features/architecture/ArchitectureWorkbench'),
  automations: () => import('../features/workflows/AutomationsAndTeam'),
  stack: () => import('../features/stack/StackMatrix'),
  background: () => import('../features/background/BackgroundAndContact'),
}

const commandPaletteImporter = () => import('../components/common/PortfolioCommandPalette')

export const FeaturedSystems = lazy(importers.systems)
export const ArchitectureWorkbench = lazy(importers.workbench)
export const AutomationsAndTeam = lazy(importers.automations)
export const StackMatrix = lazy(importers.stack)
export const BackgroundAndContact = lazy(importers.background)
export const PortfolioCommandPalette = lazy(commandPaletteImporter)

const warmed = new Set()

function canPrefetch() {
  if (typeof navigator === 'undefined') return true
  const conn = navigator.connection
  return !(conn?.saveData || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g')
}

/** Prefetch a lazy section chunk once, skipping on Save-Data or slow (2G) connections. */
export function prefetchSection(key) {
  if (!canPrefetch()) return
  const load = importers[key]
  if (!load || warmed.has(key)) {
    return
  }
  warmed.add(key)
  load().catch(() => {
    warmed.delete(key)
  })
}

/** Prefetch the lazy CommandPalette chunk once, respecting Save-Data/2G guards. */
export function prefetchCommandPalette() {
  if (!canPrefetch() || warmed.has('palette')) return
  warmed.add('palette')
  commandPaletteImporter().catch(() => {
    warmed.delete('palette')
  })
}

/** Prefetch all below-the-fold route sections and command palette in reading order. */
export function prefetchBelowFold() {
  for (const key of Object.keys(importers)) {
    prefetchSection(key)
  }
  prefetchCommandPalette()
}
