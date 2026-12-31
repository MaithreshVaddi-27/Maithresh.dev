import { useState } from 'react'
import { Heading } from '@astryxdesign/core/Heading'
import { TabList, Tab } from '@astryxdesign/core/TabList'
import { Button } from '@astryxdesign/core/Button'
import { CodeBlock } from '@astryxdesign/core/CodeBlock'
import { HStack } from '@astryxdesign/core/HStack'
import { Divider } from '@astryxdesign/core/Divider'
import { Icon } from '@astryxdesign/core/Icon'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Braces, Play, RotateCcw } from 'lucide-react'
import { PANES } from '../../data/workbench'
import { runViewTransition } from '../../utils/viewTransition'

const STOP_INDEXES = [0, 1, 2, 3]

export default function ArchitectureWorkbench() {
  const [activeId, setActiveId] = useState(PANES[0].id)
  const [simMode, setSimMode] = useState(null)
  const [showTrace, setShowTrace] = useState(false)

  const pane = PANES.find((p) => p.id === activeId) || PANES[0]
  const activeOutcome = simMode ? pane.outcomes[simMode] : null
  const isDanger = activeOutcome?.tone === 'danger'
  const isWarn = activeOutcome?.tone === 'warn'
  const statusVariant = !activeOutcome
    ? 'neutral'
    : isDanger
      ? 'error'
      : isWarn
        ? 'warning'
        : 'accent'

  const handleTabChange = (nextId) => {
    runViewTransition(() => {
      setActiveId(nextId)
      setSimMode(null)
    })
  }

  return (
    <section id="workbench" className="mono-section" aria-labelledby="workbench-title">
      <div className="monograph-container">
        <div className="section-header-row">
          <Heading level={2} id="workbench-title" className="section-title">
            Pipeline Paths &amp; Design Trade-offs
          </Heading>
          <span className="section-index-meta">Interactive pipeline trace</span>
        </div>
        <p className="section-subtitle">
          Pick a system to trace its pipeline stages, compare nominal vs. recovery paths, and
          inspect the architectural trade-offs and sample response payloads.
        </p>

        <div className="workbench-frame">
          <TabList
            value={activeId}
            onChange={handleTabChange}
            role="tablist"
            aria-label="Architecture pipeline traces"
            hasDivider
            overflow="auto"
          >
            {PANES.map((p) => (
              <Tab
                key={p.id}
                value={p.id}
                label={`${p.index} · ${p.tab}`}
                panelId={`workbench-panel-${p.id}`}
              />
            ))}
          </TabList>

          <div
            className="workbench-body"
            key={pane.id}
            id={`workbench-panel-${pane.id}`}
            role="tabpanel"
            aria-label={pane.name}
          >
            <div className="workbench-head-row">
              <div>
                <div className="stage-code">{pane.sub}</div>
                <div className="workbench-heading">
                  <Heading level={3} className="editorial-heading">
                    {pane.name}
                  </Heading>
                </div>
              </div>

              <HStack gap={2} wrap="wrap" className="workbench-actions">
                {pane.sims.map(([modeKey, label]) => {
                  const isActive = simMode === modeKey
                  const btnTone = pane.outcomes[modeKey]?.tone
                  const toneClass = isActive
                    ? btnTone === 'danger'
                      ? ' sim-btn--active-danger'
                      : btnTone === 'warn'
                        ? ' sim-btn--active-warn'
                        : ' sim-btn--active-ok'
                    : ''
                  return (
                    <Button
                      key={modeKey}
                      label={label}
                      variant={isActive && btnTone !== 'warn' && btnTone !== 'danger' ? 'primary' : 'secondary'}
                      size="sm"
                      className={`sim-btn${toneClass}`}
                      icon={<Icon icon={Play} size="sm" />}
                      aria-pressed={isActive}
                      onClick={() => setSimMode((prev) => (prev === modeKey ? null : modeKey))}
                    />
                  )
                })}
                {pane.sampleTrace && (
                  <Button
                    label={showTrace ? 'Hide Trace JSON' : 'Sample Trace JSON'}
                    variant="ghost"
                    size="sm"
                    icon={<Icon icon={Braces} size="sm" />}
                    aria-pressed={showTrace}
                    onClick={() => setShowTrace((prev) => !prev)}
                  />
                )}
                {simMode && (
                  <Button
                    label="Reset"
                    variant="ghost"
                    size="sm"
                    icon={<Icon icon={RotateCcw} size="sm" />}
                    onClick={(e) => {
                      const wrap = e.currentTarget.parentElement
                      setSimMode(null)
                      requestAnimationFrame(() => wrap?.querySelector('button')?.focus())
                    }}
                  />
                )}
              </HStack>
            </div>

            <div className="signal-conduit" aria-hidden="true">
              <svg className="signal-svg" viewBox="0 0 1000 18" preserveAspectRatio="none">
                <defs>
                  <linearGradient
                    id={`conduit-grad-${pane.id}`}
                    gradientUnits="userSpaceOnUse"
                    x1="12"
                    y1="9"
                    x2="988"
                    y2="9"
                  >
                    <stop offset="0%" stopColor="var(--cobalt-400)" />
                    <stop
                      offset={pane.step2Tone(simMode) === 'warn' ? '56%' : '76%'}
                      stopColor="var(--cobalt-400)"
                    />
                    <stop
                      offset={pane.step2Tone(simMode) === 'warn' ? '64%' : '86%'}
                      stopColor={
                        isDanger
                          ? 'var(--semantic-error)'
                          : isWarn
                            ? 'var(--semantic-warning)'
                            : 'var(--cobalt-400)'
                      }
                    />
                    <stop
                      offset="100%"
                      stopColor={
                        isDanger
                          ? 'var(--semantic-error)'
                          : isWarn
                            ? 'var(--semantic-warning)'
                            : 'var(--cobalt-400)'
                      }
                    />
                  </linearGradient>
                </defs>
                <path className="signal-track" d="M 12 9 L 988 9" />
                <path
                  key={`${pane.id}-${simMode || 'idle'}`}
                  className={`signal-pulse${simMode ? ' is-tracing' : ''}`}
                  style={simMode ? { stroke: `url(#conduit-grad-${pane.id})` } : undefined}
                  d="M 12 9 L 988 9"
                />
              </svg>
              <div className="signal-stops">
                {STOP_INDEXES.map((idx) => {
                  const toneClass = !simMode
                    ? ''
                    : idx === 3 && isDanger
                      ? ' is-danger'
                      : (idx === 3 && isWarn) || (idx === 2 && pane.step2Tone(simMode) === 'warn')
                        ? ' is-warn'
                        : ' is-active'
                  return (
                    <span
                      key={idx}
                      style={{ '--stage-delay': simMode ? `${idx * 110}ms` : '0ms' }}
                      className={`signal-stop${toneClass}`}
                    />
                  )
                })}
              </div>
            </div>

            <div className="pipeline-rail" role="region" aria-label={pane.ariaLabel}>
              {pane.nodes.map((n, idx) => {
                const isLit = Boolean(simMode)
                const isStep3Warn = idx === 2 && pane.step2Tone(simMode) === 'warn'
                return (
                  <div
                    key={n.stage}
                    style={{ '--stage-delay': isLit ? `${idx * 110}ms` : '0ms' }}
                    className={`stage-node${isLit ? (isStep3Warn ? ' is-warn' : ' is-active') : ''}`}
                  >
                    <div className="stage-code">{n.stage}</div>
                    <div className="stage-title">{n.title}</div>
                    <div className="stage-sub">{n.sub}</div>
                    <div className="stage-tiny">{n.tiny}</div>
                  </div>
                )
              })}

              <div
                aria-live="polite"
                style={{ '--stage-delay': simMode ? '330ms' : '0ms' }}
                className={`stage-node${
                  activeOutcome
                    ? isWarn
                      ? ' is-warn'
                      : isDanger
                        ? ' is-danger'
                        : ' is-active'
                    : ''
                }`}
              >
                <div className="stage-code">
                  {activeOutcome ? activeOutcome.label : 'OUTCOME // VERDICT'}
                </div>
                <div
                  className={`stage-title${
                    !activeOutcome
                      ? ''
                      : isDanger
                        ? ' stage-title--danger'
                        : isWarn
                          ? ' stage-title--warn'
                          : ' stage-title--ok'
                  }`}
                >
                  {activeOutcome ? activeOutcome.title : 'Run a simulation'}
                </div>
                <div className="stage-sub">
                  {activeOutcome
                    ? activeOutcome.sub
                    : 'Choose an execution path above to trace verification.'}
                </div>
                <div className="workbench-verdict-badge">
                  <HStack gap={1.5} align="center">
                    <StatusDot
                      variant={statusVariant}
                      isPulsing={Boolean(simMode)}
                      label={activeOutcome ? activeOutcome.title : 'Idle'}
                    />
                    <span
                      className={`workbench-verdict-label${
                        !activeOutcome
                          ? ''
                          : isWarn
                            ? ' workbench-verdict-label--warn'
                            : isDanger
                              ? ' workbench-verdict-label--danger'
                              : ' workbench-verdict-label--ok'
                      }`}
                    >
                      {activeOutcome ? 'TRACED' : 'IDLE'}
                    </span>
                  </HStack>
                </div>
              </div>
            </div>

            {showTrace && pane.sampleTrace && (
              <div className="workbench-trace-panel">
                <CodeBlock
                  code={pane.sampleTrace}
                  language="json"
                  title={`${pane.id}.response.json (illustrative contract)`}
                  size="sm"
                  width="100%"
                  hasCopyButton
                />
              </div>
            )}

            <Divider variant="subtle" />

            <div className="defense-panel">
              <Heading level={4} className="editorial-heading">
                {pane.defense.title}
              </Heading>
              {pane.defense.paras.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
