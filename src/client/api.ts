/**
 * Browser-side API client for the /api/dsh-wigolo route family. The only
 * data access path the panel components use — plain fetch, same origin.
 */

import type { CacheStats, ConnectionTestResult, WigoloConfigSummary } from '../protocol.ts'

const API = {
  config: '/api/dsh-wigolo/config',
  token: '/api/dsh-wigolo/token',
  tools: '/api/dsh-wigolo/tools',
  test: '/api/dsh-wigolo/test',
  cacheStats: '/api/dsh-wigolo/cache/stats',
  cacheClear: '/api/dsh-wigolo/cache/clear',
  watchList: '/api/dsh-wigolo/watch',
  watchDelete: '/api/dsh-wigolo/watch/delete',
  takeover: '/api/dsh-wigolo/takeover',
} as const

/** Error carrying the route's JSON error message. */
export class WigoloApiError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'WigoloApiError'
  }
}

async function readJson<T>(response: Response): Promise<T> {
  let body: unknown
  try {
    body = await response.json()
  } catch {
    throw new WigoloApiError('HTTP ' + response.status + ': invalid JSON response')
  }
  if (!response.ok) {
    const message = typeof body === 'object' && body !== null && typeof (body as { error?: unknown }).error === 'string'
      ? (body as { error: string }).error
      : 'HTTP ' + response.status
    throw new WigoloApiError(message)
  }
  return body as T
}

export interface ConfigUpdateResult extends WigoloConfigSummary {
  restartHint?: string
}

export interface TakeoverResult {
  ok: boolean
  takeover: string
  restartNeeded: boolean
  message: string
}

export interface WatchListResult {
  ok: boolean
  jobs: Record<string, unknown>
}

/** The panel's API surface. */
export interface WigoloApi {
  getConfig(): Promise<WigoloConfigSummary>
  updateConnection(payload: Record<string, unknown>): Promise<ConfigUpdateResult>
  writeToken(token: string): Promise<{ ok: boolean; hasToken?: boolean; error?: string }>
  updateTools(tools: Record<string, { enabled: boolean; defaults?: Record<string, unknown>; timeoutMs?: number }>): Promise<ConfigUpdateResult>
  testConnection(): Promise<ConnectionTestResult>
  cacheStats(): Promise<CacheStats>
  cacheClear(): Promise<{ ok: boolean; error?: string }>
  watchList(): Promise<WatchListResult>
  watchDelete(jobId: string): Promise<{ ok: boolean; error?: string }>
  setTakeover(takeover: 'both' | 'search' | 'none'): Promise<TakeoverResult>
}

export function makeApi(): WigoloApi {
  return {
    async getConfig() {
      return readJson(await fetch(API.config, { method: 'GET' }))
    },
    async writeToken(token) {
      return readJson(await fetch(API.token, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token }),
      }))
    },
    async updateConnection(payload) {
      return readJson(await fetch(API.config, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      }))
    },
    async updateTools(tools) {
      return readJson(await fetch(API.tools, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ tools }),
      }))
    },
    async testConnection() {
      return readJson(await fetch(API.test, { method: 'POST' }))
    },
    async cacheStats() {
      return readJson(await fetch(API.cacheStats, { method: 'POST' }))
    },
    async cacheClear() {
      return readJson(await fetch(API.cacheClear, { method: 'POST' }))
    },
    async watchList() {
      return readJson(await fetch(API.watchList, { method: 'POST' }))
    },
    async watchDelete(jobId) {
      return readJson(await fetch(API.watchDelete, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ job_id: jobId }),
      }))
    },
    async setTakeover(takeover) {
      return readJson(await fetch(API.takeover, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ takeover }),
      }))
    },
  }
}
