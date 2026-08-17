/**
 * Wire types shared by the host half (routes/tools) and the browser half
 * (panel). Mirrors the dsh-ssh protocol.ts pattern: plain JSON shapes, no
 * host-only imports, so the client bundle can type-check against it.
 */

// ---------------------------------------------------------------------------
// Connection
// ---------------------------------------------------------------------------

/** Result of a connection probe against the configured wigolo daemon. */
export interface ConnectionTestResult {
  ok: boolean
  /** Round-trip latency of the probe (initialize round), in ms. */
  latencyMs?: number
  /** wigolo daemon version, when the handshake succeeds. */
  serverVersion?: string
  /** Human-readable failure reason, when !ok. */
  error?: string
}

// ---------------------------------------------------------------------------
// Config (public projection — secrets never leave the host)
// ---------------------------------------------------------------------------

/** Provider takeover mode: true = use wigolo for both search and fetch, false = use official providers. */
export type TakeoverMode = boolean

/** hostHeader resolution: auto (default) | none | a literal custom value. */
export type HostHeaderMode = 'auto' | 'none' | (string & {})

/** Connection settings (as stored; tokenFile is a path, the token itself never lives here). */
export interface ConnectionConfig {
  host: string
  port: number
  hostHeader: HostHeaderMode
  tokenFile: string
}

/** Per-tool exposure settings. */
export interface ToolConfig {
  enabled: boolean
  /** Default argument values merged under the model's explicit args. */
  defaults?: Record<string, unknown>
  /** Tool execution timeout override (ms). */
  timeoutMs?: number
}

/** The full stored config, version 2. */
export interface WigoloConfig {
  version: 2
  connection: ConnectionConfig
  takeover: TakeoverMode
  tools: Record<string, ToolConfig>
  announceToAgent: boolean
}

/** Secret-free projection served to the browser. */
export interface WigoloConfigSummary {
  connection: ConnectionConfig
  takeover: TakeoverMode
  tools: Record<string, ToolConfig>
  announceToAgent: boolean
  /** Whether the token file exists and is non-empty. */
  hasToken: boolean
  /** Whether a legacy dsh-web-search-wigolo setup was detected and imported. */
  migratedFromLegacy: boolean
}

// ---------------------------------------------------------------------------
// API routes (paths only — the host builds WebRoutes from these)
// ---------------------------------------------------------------------------

export const WIGOLO_API = {
  config: '/api/dsh-wigolo/config',
  token: '/api/dsh-wigolo/token',
  test: '/api/dsh-wigolo/test',
  tools: '/api/dsh-wigolo/tools',
  takeover: '/api/dsh-wigolo/takeover',
} as const
