import { Heading } from '@astryxdesign/core/Heading'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { HStack } from '@astryxdesign/core/HStack'
import { Divider } from '@astryxdesign/core/Divider'
import { Icon } from '@astryxdesign/core/Icon'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Token } from '@astryxdesign/core/Token'
import { AUTOMATIONS, GROUP_PROJECTS } from '../../data/sections'

export default function AutomationsAndTeam() {
  return (
    <section id="automations" className="mono-section" aria-labelledby="automations-title">
      <div className="monograph-container">
        <div className="section-header-row">
          <Heading level={2} id="automations-title" className="section-title">
            Workflow Automations &amp; Scoped Team ML
          </Heading>
          <span className="section-index-meta">13 workflows · 2 team systems</span>
        </div>
        <p className="section-subtitle">
          Webhook automations across n8n, Make.com, and RPA, alongside team projects where my
          scope covered evidence-analysis integration or frontend UI.
        </p>

        <div className="editorial-ledger-grid">
          {AUTOMATIONS.map((item) => (
            <article className="ledger-entry" key={item.title}>
              <div>
                <HStack justify="between" align="center" className="ledger-head">
                  <HStack gap={1.5} align="center">
                    {item.live && (
                      <StatusDot variant="accent" isPulsing label="Live" />
                    )}
                    <Badge
                      variant={item.live ? 'blue' : 'neutral'}
                      label={item.status}
                    />
                  </HStack>
                  <Button
                    label="Inspect"
                    aria-label={`${item.title} (opens in new tab)`}
                    variant="ghost"
                    size="sm"
                    endContent={<Icon icon="externalLink" size="sm" />}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </HStack>
                <Heading level={3} className="editorial-heading">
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

        <div className="workflows-divider">
          <Divider variant="subtle" />
        </div>

        <Heading level={3} className="editorial-heading">
          Team Platforms (Scoped ML Ownership)
        </Heading>
        <div className="editorial-ledger-grid editorial-ledger-grid--tight">
          {GROUP_PROJECTS.map((proj) => (
            <article
              className={`ledger-entry${proj.secondary ? ' ledger-entry--secondary' : ''}`}
              key={proj.title}
            >
              <div>
                <HStack justify="between" align="center" className="ledger-head">
                  <span className="archive-meta-tag">{proj.tag}</span>
                  <Button
                    label="Repo"
                    aria-label={`${proj.title} repository on GitHub (opens in new tab)`}
                    variant="ghost"
                    size="sm"
                    endContent={<Icon icon="externalLink" size="sm" />}
                    href={proj.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </HStack>
                <Heading level={4} className="editorial-heading">
                  {proj.title}
                </Heading>
                <p className="ledger-body-copy">{proj.body}</p>
                <p className="workflow-scope">{proj.scope}</p>
              </div>

              <div className="chip-row chip-row--flush">
                {proj.stack.map((tech) => (
                  <Token key={tech} label={tech} size="sm" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
