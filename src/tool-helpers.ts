/**
 * Tool-definition helpers over the official defineTool DSL: every wigolo_*
 * tool uses ValueSchemaSpec specs (compiled, validated) instead of raw JSON
 * Schema objects. Parameters stay trimmed to the model's high-frequency set.
 */

import type { ToolConfig } from './protocol.ts'

/** Shared property builders (concise descriptions for the model). */
export const P = {
  query: () => ({ type: 'string', description: 'Search query, or multiple "|" separated variants for parallel search and dedup (e.g. "rust async | tokio vs async-std").' } as const),
  url: () => ({ type: 'string', description: 'Target URL.' } as const),
  maxResults: (def: number) => ({ type: 'number', description: 'Max results (default ' + def + ', max 20).' } as const),
  timeRange: () => ({ type: 'string', description: 'Freshness filter: day | week | month | year.' } as const),
  fromDate: () => ({ type: 'string', description: 'ISO date YYYY-MM-DD — only results published after.' } as const),
  toDate: () => ({ type: 'string', description: 'ISO date YYYY-MM-DD — only results published before.' } as const),
  includeDomains: () => ({ type: 'array', items: { type: 'string' }, description: 'Only return results from these domains.' } as const),
  excludeDomains: () => ({ type: 'array', items: { type: 'string' }, description: 'Never return results from these domains.' } as const),
  searchDepth: () => ({ type: 'string', description: 'ultra-fast (cache-only) | fast (engines only) | balanced (default) | deep (full enrichment).' } as const),
  forceRefresh: () => ({ type: 'boolean', description: 'Bypass caches — use for news, prices, status pages.' } as const),
  exactMatch: () => ({ type: 'boolean', description: 'Treat the query as a quoted phrase.' } as const),
  category: () => ({ type: 'string', description: 'Result category: general | news | code | docs | papers | images.' } as const),
}

/** Merge config defaults under the model's explicit args (model wins). */
export function mergeDefaults(defaults: Record<string, unknown> | undefined, args: Record<string, unknown>): Record<string, unknown> {
  return { ...(defaults ?? {}), ...args }
}

/** Copy a string arg into out when non-empty. */
export function takeString(args: Record<string, unknown>, from: string, to: string, out: Record<string, unknown>): void {
  const v = args[from]
  if (typeof v === 'string' && v.trim() !== '') out[to] = v.trim()
}

/** Copy a clamped number arg. */
export function takeNumber(args: Record<string, unknown>, from: string, to: string, out: Record<string, unknown>, min: number, max: number): void {
  const v = args[from]
  if (typeof v === 'number' && Number.isFinite(v)) out[to] = Math.min(Math.max(Math.trunc(v), min), max)
}

/** Copy a boolean arg. */
export function takeBoolean(args: Record<string, unknown>, from: string, to: string, out: Record<string, unknown>): void {
  const v = args[from]
  if (typeof v === 'boolean') out[to] = v
}

/** Copy a non-empty string-array arg. */
export function takeStringArray(args: Record<string, unknown>, from: string, to: string, out: Record<string, unknown>): void {
  const v = args[from]
  if (Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string')) out[to] = v
}

/** Normalize a wigolo results array into the compact source shape (scored). */
export function toSources(payload: Record<string, unknown>, cap: number): Array<{ url: string; title?: string; snippet?: string; score?: number; publishedAt?: string }> {
  const raw = Array.isArray(payload.results) ? payload.results : []
  return raw
    .map((r) => {
      const item = (r ?? {}) as Record<string, unknown>
      return {
        url: typeof item.url === 'string' ? item.url : '',
        ...(typeof item.title === 'string' && item.title !== '' ? { title: item.title } : {}),
        ...(typeof item.snippet === 'string' && item.snippet !== '' ? { snippet: item.snippet } : {}),
        ...(typeof item.relevance_score === 'number' ? { score: Number(item.relevance_score.toFixed(3)) } : {}),
        ...(typeof item.published_date === 'string' && item.published_date !== '' ? { publishedAt: item.published_date } : {}),
      }
    })
    .filter((s) => s.url.length > 0)
    .slice(0, cap)
}

/** Render scored [score] title | url lines plus wigolo telemetry. */
export function renderSources(value: unknown): string {
  const v = (value ?? {}) as { sources?: Array<{ score?: number; title?: string; url: string; publishedAt?: string; snippet?: string }>; engines_used?: string[]; total_time_ms?: number }
  const srcs = v.sources ?? []
  if (srcs.length === 0) return 'wigolo returned no results.'
  const lines: string[] = []
  for (const s of srcs) {
    const score = typeof s.score === 'number' ? '[' + s.score + '] ' : ''
    const date = s.publishedAt !== undefined ? ' (' + String(s.publishedAt).slice(0, 10) + ')' : ''
    lines.push(score + (s.title ?? s.url) + date)
    lines.push('  ' + s.url)
    if (s.snippet !== undefined) lines.push('  ' + String(s.snippet).slice(0, 200))
  }
  if (Array.isArray(v.engines_used) && v.engines_used.length > 0) lines.push('engines: ' + v.engines_used.join(', '))
  if (typeof v.total_time_ms === 'number') lines.push('time: ' + v.total_time_ms + 'ms')
  return lines.join('\n')
}

/** Truncate a long text payload for the model view. */
export function clip(text: string, max: number): string {
  if (text.length <= max) return text
  return text.slice(0, max) + '\n...[truncated ' + (text.length - max) + ' chars]'
}

/** Resolve the effective timeout (config override or default). */
export function effectiveTimeout(config: ToolConfig, fallback: number): number {
  return config.timeoutMs !== undefined && config.timeoutMs > 0 ? config.timeoutMs : fallback
}
