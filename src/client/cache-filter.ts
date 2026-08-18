/**
 * Pure filtering helpers for the cache browse sub-page, extracted so the
 * keyword + this-session logic is unit-testable without a component renderer.
 */
import type { CacheEntryRow } from '../protocol.ts'

/** Parse a daemon fetched_at ("YYYY-MM-DD HH:mm:ss", daemon-local) to ms epoch; 0 when unparseable/empty. */
export function parseFetchedMs(s: string): number {
  if (s === '') return 0
  const t = Date.parse(s.replace(' ', 'T'))
  return Number.isNaN(t) ? 0 : t
}

export interface CacheFilterOpts {
  query: string
  /** ms epoch; 0 = no time floor. */
  sinceMs: number
}

/** Client-side filter over cached-metadata rows (design §3: front-end filtering). */
export function filterCacheEntries(entries: CacheEntryRow[], opts: CacheFilterOpts): CacheEntryRow[] {
  const q = opts.query.trim().toLowerCase()
  return entries.filter((e) => {
    if (q !== '' && !(e.url.toLowerCase().includes(q) || e.title.toLowerCase().includes(q))) return false
    if (opts.sinceMs > 0 && parseFetchedMs(e.fetched_at) < opts.sinceMs) return false
    return true
  })
}