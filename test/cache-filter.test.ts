import { describe, expect, it } from 'vitest'
import { filterCacheEntries, parseFetchedMs } from '../src/client/cache-filter.ts'
import type { CacheEntryRow } from '../src/protocol.ts'

const rows: CacheEntryRow[] = [
  { url: 'https://github.com/trending', title: 'GitHub Trending', fetched_at: '2026-08-18 05:00:00' },
  { url: 'https://blog.example/doc', title: 'DuckDB Deep Dive', fetched_at: '2026-08-17 12:00:00' },
  { url: 'https://news.site/page', title: '', fetched_at: '' },
]

describe('filterCacheEntries (docs/CACHE-TAB.md §3 front-end filtering)', () => {
  it('keeps everything for an empty query and no time floor', () => {
    expect(filterCacheEntries(rows, { query: '', sinceMs: 0 })).toHaveLength(3)
  })

  it('matches keyword against URL or title (case-insensitive)', () => {
    const byTitle = filterCacheEntries(rows, { query: 'duckdb', sinceMs: 0 })
    expect(byTitle).toHaveLength(1)
    expect(byTitle[0].url).toBe('https://blog.example/doc')
    const byUrl = filterCacheEntries(rows, { query: 'GITHUB', sinceMs: 0 })
    expect(byUrl).toHaveLength(1)
    expect(byUrl[0].url).toBe('https://github.com/trending')
  })

  it('applies a time floor (this-session filter)', () => {
    const since = parseFetchedMs('2026-08-18 00:00:00')
    const out = filterCacheEntries(rows, { query: '', sinceMs: since })
    expect(out.map((r) => r.url)).toEqual(['https://github.com/trending'])
  })

  it('rows without a parseable fetched_at survive an empty sinceMs check', () => {
    const out = filterCacheEntries(rows, { query: '', sinceMs: 0 })
    expect(out.some((r) => r.fetched_at === '')).toBe(true)
  })

  it('a time floor drops unparseable/empty fetched_at entries', () => {
    const since = parseFetchedMs('2026-08-17 00:00:00')
    const out = filterCacheEntries(rows, { query: '', sinceMs: since })
    expect(out.every((r) => r.fetched_at !== '')).toBe(true)
  })
})

describe('parseFetchedMs', () => {
  it('handles empty and the daemon "YYYY-MM-DD HH:mm:ss" format', () => {
    expect(parseFetchedMs('')).toBe(0)
    expect(parseFetchedMs('2026-08-18 05:00:00')).toBeGreaterThan(0)
  })
})
