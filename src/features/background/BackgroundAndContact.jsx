import { useEffect, useMemo, useRef, useState } from 'react'
import { Heading } from '@astryxdesign/core/Heading'
import { Button } from '@astryxdesign/core/Button'
import { Divider } from '@astryxdesign/core/Divider'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl'
import { Spinner } from '@astryxdesign/core/Spinner'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Mail } from 'lucide-react'
import { CONTACT_LINKS } from '../../data/sections'
import { EMAIL_ADDRESS } from '../../data/content.js'
import { BrandIconForUrl } from '../../components/icons/BrandIcons'
import EducationLedger from './EducationLedger'
import SiteFooter from './SiteFooter'
import contribSnapshot from '../../data/contributions.json'
import {
  buildHeatmapGrid,
  computeContributionStats,
  formatContributionDate,
} from '../../utils/contribStats'
import { runViewTransition } from '../../utils/viewTransition'

const CONTRIB_ENDPOINT = 'https://github-contributions-api.jogruber.de/v4/MaithreshVaddi-27?y=last'
const WEEKDAY_LABELS = [
  [1, 'Mon'],
  [3, 'Wed'],
  [5, 'Fri'],
]
const LEVEL_LABELS = ['No commits', 'Light', 'Moderate', 'High', 'Peak']

export default function BackgroundAndContact() {
  const [contribState, setContribState] = useState(() => ({
    total: contribSnapshot.total,
    fetchedAt: contribSnapshot.fetchedAt,
    contributions: contribSnapshot.contributions || [],
    isLive: false,
  }))
  const [isSyncingLive, setIsSyncingLive] = useState(
    () => typeof navigator === 'undefined' || !navigator.connection?.saveData
  )
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(max-width: 760px)').matches ||
      window.matchMedia('(pointer: coarse)').matches)
      ? '90d'
      : '12m'
  )
  const [hoveredDay, setHoveredDay] = useState(null)
  const [hoveredMonth, setHoveredMonth] = useState(null)
  const [selectedMonth, setSelectedMonth] = useState(null)
  const [hoverLevel, setHoverLevel] = useState(null)
  const [lockedLevel, setLockedLevel] = useState(null)
  const [isRevealed, setIsRevealed] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const copyTimerRef = useRef(null)
  const contribWrapRef = useRef(null)

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.connection?.saveData) {
      return undefined
    }

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 6000)

    fetch(CONTRIB_ENDPOINT, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.contributions)) {
          return
        }
        const valid = data.contributions.filter(
          (item) => typeof item?.date === 'string' && Number.isFinite(item?.count)
        )
        if (valid.length < 300) {
          return
        }
        const total =
          typeof data.total?.lastYear === 'number'
            ? data.total.lastYear
            : valid.reduce((sum, item) => sum + item.count, 0)
        const lastDate = valid.at(-1)?.date || contribSnapshot.fetchedAt
        setContribState({
          total,
          fetchedAt: lastDate,
          contributions: valid,
          isLive: true,
        })
      })
      .catch(() => {
        // Keep bundled snapshot silently when offline or timed out
      })
      .finally(() => {
        window.clearTimeout(timeoutId)
        setIsSyncingLive(false)
      })

    return () => {
      window.clearTimeout(timeoutId)
      controller.abort()
    }
  }, [])

  useEffect(() => {
    const node = contribWrapRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopiedEmail(true)
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`
    }
  }

  const handleViewChange = (nextMode) => {
    runViewTransition(() => {
      setViewMode(nextMode)
      setHoveredDay(null)
      setHoveredMonth(null)
      setSelectedMonth(null)
      if (nextMode === 'monthly') {
        setHoverLevel(null)
        setLockedLevel(null)
      }
    })
  }

  const { contributions, total, fetchedAt, isLive } = contribState
  const stats = useMemo(() => computeContributionStats(contributions), [contributions])
  const heatmapMode = viewMode === '90d' ? '90d' : '12m'
  const grid = useMemo(
    () => buildHeatmapGrid(contributions, heatmapMode),
    [contributions, heatmapMode]
  )

  const handleHeatmapKeyDown = (e) => {
    if (!grid.cells.length) return
    // Cells are column-major (col = week, row = weekday), so spatial arrows
    // step by ±7 horizontally and ±1 vertically.
    const byPos = new Map(grid.cells.map((c) => [`${c.col},${c.row}`, c]))
    const current = hoveredDay ? grid.cells.find((c) => c.date === hoveredDay.date) : null
    let next = null
    if (e.key === 'ArrowRight') next = current ? byPos.get(`${current.col + 1},${current.row}`) : grid.cells[0]
    else if (e.key === 'ArrowLeft') next = current ? byPos.get(`${current.col - 1},${current.row}`) : grid.cells.at(-1)
    else if (e.key === 'ArrowDown') next = current ? byPos.get(`${current.col},${current.row + 1}`) : grid.cells[0]
    else if (e.key === 'ArrowUp') next = current ? byPos.get(`${current.col},${current.row - 1}`) : grid.cells.at(-1)
    else if (e.key === 'Home') next = grid.cells[0]
    else if (e.key === 'End') next = grid.cells.at(-1)
    else if (e.key === 'Escape') {
      setHoveredDay(null)
      return
    } else {
      return
    }
    if (!next) return
    e.preventDefault()
    setHoveredDay(next)
    e.currentTarget
      .querySelector(`[data-date="${next.date}"]`)
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  const activeLevel = hoverLevel !== null ? hoverLevel : lockedLevel
  const is90d = viewMode === '90d'
  const windowTotal = is90d ? stats.recent90Total : total
  const windowDaysCount = is90d ? grid.days.length : contributions.length
  const windowActiveDays = is90d ? stats.recent90ActiveDays : stats.activeDays
  const activeRatio = windowDaysCount > 0 ? Math.round((windowActiveDays / windowDaysCount) * 100) : 0

  const step = is90d ? 16 : 13
  const cellSize = is90d ? 12 : 10
  const gutterX = 28
  const topAxisY = 16
  const svgWidth = gutterX + grid.totalCols * step - (step - cellSize)
  const svgHeight = topAxisY + 7 * step - (step - cellSize)

  const shownMonth = hoveredMonth || selectedMonth

  const inspectHint =
    viewMode === 'monthly'
      ? 'Hover or tap bars to inspect'
      : 'Hover cells or swatches to inspect'
  let readoutText = `Peak: ${stats.peakDay.count.toLocaleString('en-US')} commits on ${formatContributionDate(
    stats.peakDay.date
  )} · Last 30d: ${stats.recent30Total.toLocaleString('en-US')} · ${inspectHint}`
  let readoutLevel = 4

  if (hoveredDay) {
    const noun = hoveredDay.count === 1 ? 'contribution' : 'contributions'
    const lvlDesc = LEVEL_LABELS[hoveredDay.level] || LEVEL_LABELS[0]
    readoutText = `${formatContributionDate(hoveredDay.date)} · ${hoveredDay.count} ${noun} · ${lvlDesc}`
    readoutLevel = hoveredDay.level
  } else if (shownMonth) {
    const noun = shownMonth.count === 1 ? 'contribution' : 'contributions'
    readoutText = `${shownMonth.label} ${shownMonth.year} · ${shownMonth.count} ${noun} across ${shownMonth.activeDays} active days`
    let monthLvl = 3
    if (shownMonth.count === 0) monthLvl = 0
    else if (shownMonth.count >= 80) monthLvl = 4
    readoutLevel = monthLvl
  } else if (activeLevel !== null) {
    const matchingDays = grid.days.filter((d) => d.level === activeLevel).length
    readoutText = `Intensity ${activeLevel}/4 (${LEVEL_LABELS[activeLevel]}) · ${matchingDays} days highlighted`
    readoutLevel = activeLevel
  }

  return (
    <>
      <EducationLedger />

      <section id="contact" className="mono-section mono-section--last" aria-labelledby="contact-title">
        <div className="monograph-container">
          <div className="section-header-row">
            <Heading level={2} id="contact-title" className="section-title">
              Commit Activity &amp; Contact
            </Heading>
            <HStack gap={1.5} align="center">
              {isSyncingLive ? (
                <Spinner size="sm" aria-label="Syncing live GitHub contribution cadence" />
              ) : (
                <StatusDot
                  variant={isLive ? 'accent' : 'neutral'}
                  isPulsing={isLive}
                  label={isLive ? 'Live GitHub data' : 'Local contribution snapshot'}
                />
              )}
              <span className="section-index-meta tabular-metric">
                {total.toLocaleString('en-US')} contributions · {fetchedAt}
              </span>
            </HStack>
          </div>
          <p className="section-subtitle">
            {total.toLocaleString('en-US')} contributions {isLive ? 'loaded live from GitHub' : 'in the local snapshot'} (as
            of {fetchedAt}). Open to full-time and internship opportunities in AI, Generative AI, Agentic AI and Backend —
            Hyderabad first, then Visakhapatnam, Vijayawada, Bengaluru and the rest of South
            India, on-site, hybrid, or remote.
          </p>

          <div
            ref={contribWrapRef}
            className={`contrib-wrap${isRevealed ? ' is-revealed' : ''}`}
            aria-label={`GitHub contribution telemetry showing ${total} contributions`}
          >
            <div className="contrib-toolbar">
              <div className="contrib-inspector" aria-live="polite">
                <span className="contrib-inspector-dot" data-level={readoutLevel} aria-hidden="true" />
                <span className="contrib-inspector-text">{readoutText}</span>
              </div>

              <SegmentedControl
                value={viewMode}
                onChange={handleViewChange}
                label="Contribution telemetry view"
                size="md"
              >
                <SegmentedControlItem value="12m" label="12M Matrix" />
                <SegmentedControlItem value="90d" label="90D Zoom" />
                <SegmentedControlItem value="monthly" label="Monthly" />
              </SegmentedControl>
            </div>

            <dl className="contrib-metrics dl-reset" aria-label="GitHub contribution summary">
              <div className="contrib-metric-tile">
                <dt className="contrib-metric-label">{is90d ? '90D TOTAL' : '12M TOTAL'}</dt>
                <dd className="contrib-metric-value tabular-metric">{windowTotal.toLocaleString('en-US')}</dd>
                <dd className="contrib-metric-sub">
                  {is90d
                    ? 'Last 13 weeks'
                    : viewMode === 'monthly'
                      ? `${windowDaysCount}d rolling window`
                      : `${grid.firstDate.slice(0, 7)} → ${grid.lastDate.slice(0, 7)}`}
                </dd>
              </div>
              <div className="contrib-metric-tile">
                <dt className="contrib-metric-label">ACTIVE DAYS</dt>
                <dd className="contrib-metric-value tabular-metric">{windowActiveDays}d</dd>
                <dd className="contrib-metric-sub">{activeRatio}% active days</dd>
              </div>
              <div className="contrib-metric-tile">
                <dt className="contrib-metric-label">LONGEST STREAK</dt>
                <dd className="contrib-metric-value tabular-metric">{stats.longestStreak}d</dd>
                <dd className="contrib-metric-sub">{stats.recent30Total.toLocaleString('en-US')} commits in last 30d</dd>
              </div>
              <div className="contrib-metric-tile contrib-metric-tile--flush">
                <dt className="sr-only">Peak day</dt>
                <dd className="contrib-metric-dd-fill">
                  <button
                    type="button"
                    className="contrib-metric-tile contrib-metric-tile--button"
                    aria-label={`Peak day: ${stats.peakDay.count} commits on ${formatContributionDate(stats.peakDay.date)}`}
                    onMouseEnter={() => setHoveredDay(stats.peakDay)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onFocus={() => setHoveredDay(stats.peakDay)}
                    onBlur={() => setHoveredDay(null)}
                    onClick={() => setHoveredDay(stats.peakDay)}
                  >
                    <span className="contrib-metric-label" aria-hidden="true">PEAK DAY</span>
                    <span className="contrib-metric-value tabular-metric" aria-hidden="true">{stats.peakDay.count}</span>
                    <span className="contrib-metric-sub" aria-hidden="true">
                      {formatContributionDate(stats.peakDay.date)}
                    </span>
                  </button>
                </dd>
              </div>
            </dl>

            <Divider variant="subtle" />

            <div className="contrib-stage">
              {viewMode === 'monthly' ? (
                <div className="contrib-bars">
                  {stats.monthlyTotals.map((month, idx) => {
                    const heightPct =
                      month.count === 0
                        ? 4
                        : Math.max(10, Math.round((month.count / stats.peakMonthCount) * 100))
                    const isPeakMonth = month.count === stats.peakMonthCount && month.count > 0
                    const isActiveBar = shownMonth?.key === month.key
                    return (
                      <button
                        key={month.key}
                        type="button"
                        className={`contrib-bar-col${isPeakMonth ? ' is-peak' : ''}${
                          isActiveBar ? ' is-selected' : ''
                        }`}
                        style={{ '--bar': idx }}
                        onMouseEnter={() => setHoveredMonth(month)}
                        onMouseLeave={() => setHoveredMonth(null)}
                        onFocus={() => setHoveredMonth(month)}
                        onBlur={() => setHoveredMonth(null)}
                        onClick={() =>
                          setSelectedMonth((prev) => (prev?.key === month.key ? null : month))
                        }
                        aria-pressed={selectedMonth?.key === month.key}
                        aria-label={`${month.label} ${month.year}: ${month.count} contributions`}
                      >
                        <span className="contrib-bar-count tabular-metric">{month.count}</span>
                        <span className="contrib-bar-track">
                          <span
                            className="contrib-bar-fill"
                            style={{ height: `${heightPct}%` }}
                          />
                        </span>
                        <span className="contrib-bar-label">{month.label}</span>
                      </button>
                    )
                  })}
                </div>
              ) : (
                <div className="contrib-svg-scroll">
                  <svg
                    className={`contrib-svg${is90d ? ' is-zoom' : ''}`}
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    tabIndex={0}
                    role="group"
                    aria-label={`${is90d ? '13-week' : '52-week'} GitHub commit matrix with ${windowTotal} contributions between ${grid.firstDate} and ${grid.lastDate}. Use arrow keys to inspect individual days.`}
                    onKeyDown={handleHeatmapKeyDown}
                    onBlur={() => setHoveredDay(null)}
                  >
                    <title>
                      {hoveredDay
                        ? `${formatContributionDate(hoveredDay.date)}: ${hoveredDay.count} ${hoveredDay.count === 1 ? 'contribution' : 'contributions'}`
                        : `${windowTotal} GitHub contributions (${grid.firstDate} to ${grid.lastDate})`}
                    </title>
                    {grid.monthLabels.map((m) => (
                      <text
                        key={`${m.col}-${m.label}`}
                        x={gutterX + m.col * step}
                        y={11}
                        className="contrib-axis-label"
                      >
                        {m.label}
                      </text>
                    ))}

                    {WEEKDAY_LABELS.map(([rowIdx, dayLabel]) => (
                      <text
                        key={dayLabel}
                        x={0}
                        y={topAxisY + rowIdx * step + cellSize - 1}
                        className="contrib-axis-label"
                      >
                        {dayLabel}
                      </text>
                    ))}

                    {grid.cells.map((day) => {
                      const isDayActive = hoveredDay?.date === day.date
                      const isLevelMatch = activeLevel !== null && day.level === activeLevel
                      const isDimmed = activeLevel !== null && day.level !== activeLevel
                      return (
                        <rect
                          key={day.date}
                          x={gutterX + day.col * step}
                          y={topAxisY + day.row * step}
                          width={cellSize}
                          height={cellSize}
                          rx={2.5}
                          data-level={day.level}
                          data-date={day.date}
                          style={{ '--col': day.col }}
                          className={`contrib-cell${
                            isDayActive || isLevelMatch ? ' is-highlighted' : ''
                          }${isDimmed ? ' is-dimmed' : ''}`}
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          onClick={() =>
                            setHoveredDay((prev) => (prev?.date === day.date ? null : day))
                          }
                        />
                      )
                    })}
                  </svg>
                </div>
              )}
            </div>

            <div className="contrib-footer">
              <span>
                {viewMode === 'monthly'
                  ? `${stats.monthlyTotals[0]?.key || ''} → ${stats.monthlyTotals.at(-1)?.key || ''}`
                  : `${grid.firstDate} → ${grid.lastDate}`}{' '}
                · Last active: {formatContributionDate(stats.lastActiveDay.date)} (
                {stats.lastActiveDay.count})
              </span>
              {viewMode !== 'monthly' && (
                <span className="contrib-legend" role="group" aria-label="Filter by contribution intensity">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      className={`contrib-legend-swatch${
                        lockedLevel === lvl ? ' is-locked' : ''
                      }`}
                      data-level={lvl}
                      aria-label={`Highlight intensity ${lvl} (${LEVEL_LABELS[lvl]})`}
                      aria-pressed={lockedLevel === lvl}
                      onMouseEnter={() => setHoverLevel(lvl)}
                      onMouseLeave={() => setHoverLevel(null)}
                      onFocus={() => setHoverLevel(lvl)}
                      onBlur={() => setHoverLevel(null)}
                      onClick={() => setLockedLevel((prev) => (prev === lvl ? null : lvl))}
                    />
                  ))}
                  <span>More</span>
                </span>
              )}
            </div>
          </div>

          <HStack gap={2} wrap="wrap" className="contact-actions">
            {CONTACT_LINKS.slice(0, 1).map(([href, label]) => (
              <Button
                key={label}
                label={label}
                variant="primary"
                size="md"
                icon={<Icon icon={Mail} size="sm" />}
                href={href}
              />
            ))}
            <Button
              label={copiedEmail ? 'Email copied' : 'Copy email'}
              variant="ghost"
              size="md"
              icon={<Icon icon={copiedEmail ? 'checkDouble' : 'copy'} size="sm" />}
              onClick={handleCopyEmail}
              title={`Copy ${EMAIL_ADDRESS} to clipboard`}
            />
            {CONTACT_LINKS.slice(1).map(([href, label]) => (
              <Button
                key={label}
                label={label}
                aria-label={`${label} (opens in new tab)`}
                variant="secondary"
                size="md"
                icon={BrandIconForUrl(href, 15)}
                endContent={<Icon icon="externalLink" size="sm" />}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              />
            ))}
            <span aria-live="polite" role="status" className="sr-only">
              {copiedEmail ? 'Email address copied to clipboard' : ''}
            </span>
          </HStack>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
