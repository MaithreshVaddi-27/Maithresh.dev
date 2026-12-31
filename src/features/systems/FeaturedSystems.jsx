import { useState } from 'react'
import { useAutoAnimateReducedMotion } from '../../utils/useAutoAnimateReducedMotion'
import { Heading } from '@astryxdesign/core/Heading'
import { Button } from '@astryxdesign/core/Button'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { Token } from '@astryxdesign/core/Token'
import { BookOpen } from 'lucide-react'
import { PROJECTS, MORE_PROJECTS } from '../../data/projects'
import { ProjectMark } from '../../components/icons/ProjectMarks'
import SystemDetailDrawer from './SystemDetailDrawer'

const ARCHIVE_FILTERS = [
  ['all', 'All'],
  ['crewai', 'CrewAI'],
  ['voice', 'Voice & Speech'],
  ['mcp', 'MCP Agents'],
]

function matchesFilter(item, filter) {
  if (filter === 'all') return true
  const tag = item.tag.toLowerCase()
  if (filter === 'crewai') return tag.includes('crewai')
  if (filter === 'voice') return tag.includes('voice') || tag.includes('speech')
  return tag.includes('mcp')
}

export default function FeaturedSystems() {
  const [showArchive, setShowArchive] = useState(false)
  const [archiveFilter, setArchiveFilter] = useState('all')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [archiveParentRef] = useAutoAnimateReducedMotion({ duration: 220 })
  const [gridParentRef] = useAutoAnimateReducedMotion({ duration: 220 })

  const filteredArchive = MORE_PROJECTS.filter((item) => matchesFilter(item, archiveFilter))
  const selectedProject = PROJECTS[activeIndex] ?? PROJECTS[0]

  return (
    <section id="systems" className="mono-section" aria-labelledby="systems-title">
      <div className="monograph-container">
        <div className="section-header-row">
          <Heading level={2} id="systems-title" className="section-title">
            Featured AI &amp; Agentic Systems
          </Heading>
          <span className="section-index-meta">
            {PROJECTS.length} featured · {MORE_PROJECTS.length} archived
          </span>
        </div>
        <p className="section-subtitle">
          Lead-authored and solo repositories with test suites, documented failure modes, and
          explicit known limits. Open any system for full architecture notes.
        </p>

        <div className="systems-ledger">
          {PROJECTS.map((project, index) => (
            <article className="system-row" key={project.title}>
              <div className="system-row-inner">
                <div className="system-top">
                  <div className="system-id-row">
                    <ProjectMark id={project.id} size={40} className="system-icon-svg" />
                    <div>
                      <div className="stage-code">
                        SYS-0{index + 1} · {project.tag}
                      </div>
                      <Heading level={3} className="editorial-heading system-title">
                        {project.title}
                      </Heading>
                    </div>
                  </div>

                  <HStack gap={2} wrap="wrap">
                    <Button
                      label="Architecture Notes"
                      variant="secondary"
                      size="sm"
                      className="system-notes-btn"
                      icon={<Icon icon={BookOpen} size="sm" />}
                      onClick={() => {
                        setActiveIndex(index)
                        setDrawerOpen(true)
                      }}
                    />
                    <Button
                      label="Source Repo"
                      aria-label={`${project.title} source code on GitHub (opens in new tab)`}
                      variant="ghost"
                      size="sm"
                      endContent={<Icon icon="externalLink" size="sm" />}
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  </HStack>
                </div>

                <p className="system-summary">{project.summary}</p>

                <MetadataList
                  columns={3}
                  label={{ position: 'top' }}
                  className="system-metrics dl-reset"
                >
                  {project.metrics.map(([val, label]) => (
                    <MetadataListItem key={val + label} className="metric-box" label={val}>
                      {label}
                    </MetadataListItem>
                  ))}
                </MetadataList>

                <div className="chip-row">
                  {project.stack.map((item, i) => (
                    <Token key={item} label={item} size="sm" color={i < 2 ? 'blue' : 'default'} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="systems-archive-block" ref={archiveParentRef}>
          <HStack justify="between" align="center" wrap="wrap" gap={2}>
            <div>
              <Heading level={3} className="editorial-heading">
                Extended Systems Archive ({MORE_PROJECTS.length} additional builds)
              </Heading>
              <p className="section-subtitle archive-subtitle">
                MCP CLI agents, voice AI, speech synthesis, and CrewAI game builds.
              </p>
            </div>
            <Button
              label={showArchive ? 'Collapse Archive' : 'Expand Archive'}
              variant="secondary"
              size="sm"
              endContent={<Icon icon={showArchive ? 'chevronUp' : 'chevronDown'} size="sm" />}
              onClick={() => setShowArchive((prev) => !prev)}
              aria-expanded={showArchive}
              aria-controls="systems-archive-reveal"
            />
          </HStack>

          {showArchive && (
            <div className="archive-reveal" id="systems-archive-reveal">
              <HStack gap={1.5} wrap="wrap" role="group" aria-label="Filter archive by category">
                {ARCHIVE_FILTERS.map(([key, label]) => (
                  <Button
                    key={key}
                    label={label}
                    variant={archiveFilter === key ? 'primary' : 'ghost'}
                    size="sm"
                    aria-pressed={archiveFilter === key}
                    onClick={() => setArchiveFilter(key)}
                  />
                ))}
              </HStack>

              <div className="editorial-ledger-grid" ref={gridParentRef}>
                {filteredArchive.map((item) => (
                  <article className="ledger-entry" key={item.title}>
                    <div>
                      <HStack justify="between" align="center" gap={2} className="ledger-head">
                        <HStack align="center" gap={2}>
                          <ProjectMark id={item.id} size={26} className="archive-icon-svg" />
                          <span className="archive-meta-tag">{item.tag}</span>
                        </HStack>
                        <Button
                          label="Repo"
                          aria-label={`${item.title} repository on GitHub (opens in new tab)`}
                          variant="ghost"
                          size="sm"
                          endContent={<Icon icon="externalLink" size="sm" />}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      </HStack>
                      <Heading level={4} className="editorial-heading">
                        {item.title}
                      </Heading>
                      <p className="ledger-body-copy">{item.body}</p>
                    </div>

                    <div className="chip-row chip-row--flush">
                      {item.stack.map((tech) => (
                        <Token key={tech} label={tech} size="sm" />
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <SystemDetailDrawer
        isOpen={drawerOpen}
        project={selectedProject}
        index={activeIndex}
        onClose={() => setDrawerOpen(false)}
      />
    </section>
  )
}
