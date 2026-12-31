import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildHeatmapGrid,
  computeContributionStats,
  formatContributionDate,
} from '../src/utils/contribStats.js'

const day = (date, count, level = 0) => ({ date, count, level })

describe('formatContributionDate', () => {
  it('formats ISO dates', () => {
    assert.equal(formatContributionDate('2026-11-26'), 'Nov 26, 2026')
    assert.equal(formatContributionDate('2026-01-05'), 'Jan 5, 2026')
  })

  it('returns empty string for falsy input and the input for malformed dates', () => {
    assert.equal(formatContributionDate(''), '')
    assert.equal(formatContributionDate(undefined), '')
    assert.equal(formatContributionDate('not-a-date'), 'not-a-date')
  })
})

describe('computeContributionStats', () => {
  const contributions = [
    day('2026-12-01', 2, 1),
    day('2026-12-02', 0),
    day('2026-12-03', 5, 3),
    day('2026-12-04', 5, 3),
    day('2026-12-05', 1, 1),
    day('2026-12-06', 0),
  ]

  it('counts active days and the longest streak across gaps', () => {
    const stats = computeContributionStats(contributions)
    assert.equal(stats.activeDays, 4)
    assert.equal(stats.longestStreak, 3)
    assert.equal(stats.lastActiveDay.date, '2026-12-05')
  })

  it('picks the latest day tied for peak count', () => {
    const stats = computeContributionStats(contributions)
    assert.equal(stats.peakDay.date, '2026-12-04')
    assert.equal(stats.peakDay.count, 5)
  })

  it('buckets monthly totals and recent windows', () => {
    const stats = computeContributionStats(contributions)
    assert.deepEqual(stats.monthlyTotals, [
      { key: '2026-12', label: 'Dec', year: '2026', count: 13, activeDays: 4 },
    ])
    assert.equal(stats.recent30Total, 13)
    assert.equal(stats.recent90Total, 13)
    assert.equal(stats.recent90ActiveDays, 4)
    assert.equal(stats.peakMonthCount, 13)
  })

  it('handles empty input without throwing', () => {
    const stats = computeContributionStats([])
    assert.equal(stats.activeDays, 0)
    assert.equal(stats.peakDay.count, 0)
    assert.equal(stats.lastActiveDay.count, 0)
    assert.equal(stats.peakMonthCount, 1)
  })

  it('zero-count days never become the peak day', () => {
    const stats = computeContributionStats([day('2026-12-01', 0), day('2026-12-02', 0)])
    assert.equal(stats.peakDay.count, 0)
  })
})

describe('buildHeatmapGrid', () => {
  it('places a Sunday-starting week at col 0 / row 0 and Monday at row 1', () => {
    const grid = buildHeatmapGrid([day('2024-01-07', 1)], '12m')
    assert.equal(grid.cells[0].col, 0)
    assert.equal(grid.cells[0].row, 0)
    const monday = buildHeatmapGrid([day('2024-01-08', 1)], '12m')
    assert.equal(monday.cells[0].row, 1)
  })

  it('90d range keeps only the last 91 entries', () => {
    const many = Array.from({ length: 120 }, (_, i) =>
      day(`2026-01-${String((i % 28) + 1).padStart(2, '0')}`, 1)
    )
    const grid = buildHeatmapGrid(many, '90d')
    assert.equal(grid.days.length, 91)
    assert.equal(grid.cells.length, 91)
  })

  it('handles empty input', () => {
    const grid = buildHeatmapGrid([], '12m')
    assert.deepEqual(grid.days, [])
    assert.equal(grid.totalCols, 1)
    assert.equal(grid.firstDate, '')
  })

  it('skips a short leading December sliver so January is labeled', () => {
    const days = []
    for (let d = new Date('2025-12-28T00:00:00Z'); d <= new Date('2026-03-15T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) {
      days.push(day(d.toISOString().slice(0, 10), 1, 1))
    }
    const grid = buildHeatmapGrid(days, '12m')
    assert.equal(grid.monthLabels[0]?.label, 'Jan')
    assert.ok(grid.monthLabels.some((m) => m.label === 'Feb'))
  })
})
