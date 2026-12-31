import { useMemo } from 'react'
import { CommandPalette, CommandPaletteInput } from '@astryxdesign/core/CommandPalette'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { Text } from '@astryxdesign/core/Text'
import {
  Activity,
  Cpu,
  ExternalLink,
  FolderGit2,
  GitBranch,
  GraduationCap,
  Layers,
  Mail,
  Moon,
  Sun,
  Workflow,
} from 'lucide-react'
import { PROJECTS, MORE_PROJECTS } from '../../data/projects'
import { EMAIL_ADDRESS, GITHUB } from '../../data/content'
import { scrollToSection } from '../../utils/scrollToSection'
import { getShortcutLabel } from '../../utils/platform'
import { GitHubMark } from '../icons/BrandIcons'

const ICON_MAP = {
  systems: Layers,
  workbench: GitBranch,
  automations: Workflow,
  stack: Cpu,
  background: GraduationCap,
  contact: Activity,
  repo: FolderGit2,
  mail: Mail,
}

export default function PortfolioCommandPalette({
  isOpen,
  onOpenChange,
  themeMode,
  onToggleTheme,
}) {
  const shortcutLabel = getShortcutLabel('K')

  const items = useMemo(() => {
    const navItems = [
      { id: 'nav-systems', label: 'Featured AI & Agentic Systems', description: 'SYS-01 through SYS-05', group: 'Navigate', kind: 'systems', sync: false, run: () => scrollToSection('#systems', 'systems') },
      { id: 'nav-workbench', label: 'Architecture Workbench', description: 'Interactive pipeline traces & JSON', group: 'Navigate', kind: 'workbench', sync: false, run: () => scrollToSection('#workbench', 'workbench') },
      { id: 'nav-automations', label: 'Automations & Team ML', description: '13 workflows + scoped team builds', group: 'Navigate', kind: 'automations', sync: false, run: () => scrollToSection('#automations', 'automations') },
      { id: 'nav-stack', label: 'Engineering Stack', description: '4 domains · local + cloud', group: 'Navigate', kind: 'stack', sync: false, run: () => scrollToSection('#stack', 'stack') },
      { id: 'nav-background', label: 'Education & Training', description: 'KMIT CSE · training · workshops', group: 'Navigate', kind: 'background', sync: false, run: () => scrollToSection('#background', 'background') },
      { id: 'nav-contact', label: 'Commit Activity & Contact', description: 'GitHub telemetry & links', group: 'Navigate', kind: 'contact', sync: false, run: () => scrollToSection('#contact', 'background') },
    ]

    const repoItems = [...PROJECTS, ...MORE_PROJECTS].map((item, idx) => ({
      id: `repo-${item.id || item.title}`,
      label: item.title.split(' — ')[0],
      description: idx < PROJECTS.length ? `SYS-0${idx + 1} · ${item.tag}` : item.tag,
      group: 'Repositories',
      kind: 'repo',
      sync: true,
      external: true,
      run: () => window.open(item.href, '_blank', 'noopener,noreferrer'),
    }))

    const actionItems = [
      {
        id: 'action-theme',
        label: themeMode === 'light' ? 'Switch to dark theme' : 'Switch to light theme',
        description: `Currently ${themeMode} mode`,
        group: 'Actions',
        kind: 'theme',
        sync: true,
        run: onToggleTheme,
      },
      {
        id: 'action-copy-email',
        label: 'Copy email address',
        description: EMAIL_ADDRESS,
        group: 'Actions',
        kind: 'mail',
        sync: true,
        run: () => {
          navigator.clipboard?.writeText(EMAIL_ADDRESS).catch(() => {
            window.location.href = `mailto:${EMAIL_ADDRESS}`
          })
        },
      },
      {
        id: 'action-github',
        label: 'Open GitHub Profile',
        description: 'github.com/MaithreshVaddi-27',
        group: 'Actions',
        kind: 'github',
        sync: true,
        external: true,
        run: () => window.open(GITHUB, '_blank', 'noopener,noreferrer'),
      },
    ]

    return [...navItems, ...actionItems, ...repoItems]
  }, [themeMode, onToggleTheme])

  const searchSource = useMemo(() => {
    const toSearchable = (it) => ({
      id: it.id,
      label: it.label,
      description: it.description,
      auxiliaryData: { group: it.group, kind: it.kind, external: Boolean(it.external) },
    })
    return {
      bootstrap: () => items.map(toSearchable),
      search: (query) => {
        const q = query.trim().toLowerCase()
        if (!q) return items.map(toSearchable)
        return items
          .filter(
            (it) =>
              it.label.toLowerCase().includes(q) ||
              it.description.toLowerCase().includes(q) ||
              it.group.toLowerCase().includes(q)
          )
          .map(toSearchable)
      },
    }
  }, [items])

  const handleSelect = (id) => {
    const target = items.find((it) => it.id === id)
    if (!target) return
    // Run window.open / clipboard / theme synchronously to preserve the user gesture token
    // (prevents popup blockers in Safari/Firefox/Chrome); defer only DOM scroll/focus.
    if (target.sync) {
      target.run()
      onOpenChange(false)
      return
    }
    onOpenChange(false)
    window.requestAnimationFrame(() => target.run())
  }

  const renderGlyph = (kind) => {
    if (kind === 'github') return <GitHubMark size={14} />
    if (kind === 'theme') return <Icon icon={themeMode === 'light' ? Moon : Sun} size="sm" color="secondary" />
    return <Icon icon={ICON_MAP[kind] || ExternalLink} size="sm" color="secondary" />
  }

  return (
    <CommandPalette
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      searchSource={searchSource}
      label={`Quick jump command palette (${shortcutLabel})`}
      input={
        <CommandPaletteInput
          placeholder={`Search sections, repos, or actions… (${shortcutLabel})`}
          label="Search portfolio commands"
        />
      }
      onValueChange={handleSelect}
      emptySearchText="No matching sections, repos, or actions."
      renderItem={(item) => (
        <HStack justify="between" align="center" gap={3} className="cmd-palette-row">
          <HStack gap={2} align="center">
            {renderGlyph(item.auxiliaryData?.kind)}
            <Text size="sm" color="primary" weight="medium">
              {item.label}
            </Text>
          </HStack>
          <HStack gap={1.5} align="center">
            <Text size="xsm" color="secondary">
              {item.description}
            </Text>
            {item.auxiliaryData?.external && (
              <Icon icon={ExternalLink} size="xsm" color="secondary" />
            )}
          </HStack>
        </HStack>
      )}
    />
  )
}
