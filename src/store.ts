/**
 * Config store: one JSON file (~/.dsh/wigolo.json, version 2) written
 * atomically (tmp + rename). Pure file I/O — no cordis dependency,
 * unit-testable (same pattern as dsh-ssh's HostStore).
 */

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { applyLegacyImport, defaultConfig, detectLegacySetup, resolveTokenFilePath } from './config.ts'
import { CONFIG_FILE_NAME } from './invariant.ts'
import type { WigoloConfig, WigoloConfigSummary } from './protocol.ts'

/** File format version this store reads/writes. */
const CURRENT_VERSION = 2

/** Store file location: <home>/.dsh/wigolo.json. */
export function storePath(): string {
  return join(homedir(), '.dsh', CONFIG_FILE_NAME)
}

/** Read the raw token from the token file (empty string when absent). */
export function readTokenFrom(path: string): string {
  try {
    return readFileSync(path, 'utf8').split('\n')[0].trim()
  } catch {
    return ''
  }
}

/** Whether the token file exists and holds a non-empty token. */
export function hasTokenAt(path: string): boolean {
  return readTokenFrom(path) !== ''
}

interface StoreFile {
  version: number
  config: WigoloConfig
}

/**
 * The config store. All mutations go through update() which re-reads,
 * merges, validates, and persists atomically.
 */
export class ConfigStore {
  /** The JSON file path. */
  readonly path: string
  /** Whether a legacy import was applied when the file was first created (memoized for the summary). */
  private migratedFromLegacy = false

  constructor(path?: string) {
    this.path = resolve(path ?? storePath())
  }

  /** Load the config, creating it (with legacy import) on first run. */
  load(): WigoloConfig {
    if (!existsSync(this.path)) {
      const fresh = defaultConfig()
      const legacy = detectLegacySetup()
      const imported = applyLegacyImport(fresh, legacy)
      this.migratedFromLegacy = legacy !== undefined
      this.persist(imported)
      return imported
    }
    this.migratedFromLegacy = false
    return this.normalize(this.readRaw())
  }

  /** Secret-free summary for the browser surface. */
  summarize(): WigoloConfigSummary {
    const config = this.load()
    return {
      connection: config.connection,
      takeover: config.takeover,
      tools: config.tools,
      announceToAgent: config.announceToAgent,
      hasToken: hasTokenAt(resolveTokenFilePath(config)),
      migratedFromLegacy: this.migratedFromLegacy,
    }
  }

  /** Merge a partial config and persist atomically. Returns the new config. */
  update(mutator: (current: WigoloConfig) => WigoloConfig): WigoloConfig {
    const current = this.load()
    const next = mutator(current)
    this.persist(this.normalize(next))
    return next
  }

  /** Write the token to the token file (0600). Creates parent dirs. */
  writeToken(token: string): void {
    const config = this.load()
    const target = resolveTokenFilePath(config)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, token.trim() + '\n', { mode: 0o600 })
  }

  /** Read the token (env override first — same precedence the legacy plugin used). */
  readToken(): string {
    if (process.env.WIGOLO_TOKEN !== undefined && process.env.WIGOLO_TOKEN !== '') return process.env.WIGOLO_TOKEN
    return readTokenFrom(resolveTokenFilePath(this.load()))
  }

  // -- internals ------------------------------------------------------------

  private readRaw(): WigoloConfig {
    const text = readFileSync(this.path, 'utf8')
    let parsed: unknown
    try {
      parsed = JSON.parse(text)
    } catch {
      // Corrupt file: fall back to defaults rather than crash the host.
      return defaultConfig()
    }
    if (typeof parsed === 'object' && parsed !== null && 'version' in parsed && 'config' in parsed) {
      const file = parsed as StoreFile
      return typeof file.config === 'object' && file.config !== null ? file.config : defaultConfig()
    }
    // A bare config object (no envelope) — accept it too.
    return parsed as WigoloConfig
  }

  private normalize(config: unknown): WigoloConfig {
    const base = defaultConfig()
    if (typeof config !== 'object' || config === null) return base
    const c = config as Partial<WigoloConfig>
    const conn = (c.connection ?? {}) as Record<string, unknown>
    return {
      version: 2,
      connection: {
        host: str(conn.host, base.connection.host),
        port: num(conn.port, base.connection.port, 1, 65535),
        hostHeader: str(conn.hostHeader, base.connection.hostHeader),
        tokenFile: typeof conn.tokenFile === 'string' ? conn.tokenFile : base.connection.tokenFile,
      },
      takeover: c.takeover === 'both' || c.takeover === 'search' || c.takeover === 'none'
        ? c.takeover
        : base.takeover,
      tools: mergeTools(base.tools, c.tools),
      announceToAgent: typeof c.announceToAgent === 'boolean' ? c.announceToAgent : base.announceToAgent,
    }
  }

  private persist(config: WigoloConfig): void {
    const file: StoreFile = { version: CURRENT_VERSION, config }
    const dir = dirname(this.path)
    mkdirSync(dir, { recursive: true })
    const tmp = join(dir, `.wigolo.json.${process.pid}.${Date.now()}.tmp`)
    writeFileSync(tmp, JSON.stringify(file, null, 2) + '\n', { mode: 0o600 })
    renameSync(tmp, this.path)
  }
}

// -- small merge helpers ----------------------------------------------------

function str(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() !== '' ? value : fallback
}

function num(value: unknown, fallback: number, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) return fallback
  return value
}

interface ToolSettings { enabled: boolean; defaults?: Record<string, unknown>; timeoutMs?: number }

function mergeTools(base: Record<string, ToolSettings>, patch: unknown): Record<string, ToolSettings> {
  if (typeof patch !== 'object' || patch === null) return base
  const out: Record<string, ToolSettings> = {}
  for (const key of Object.keys(base)) {
    out[key] = { ...base[key] }
  }
  for (const [key, value] of Object.entries(patch as Record<string, unknown>)) {
    if (typeof value !== 'object' || value === null) continue
    const v = value as { enabled?: unknown; defaults?: unknown; timeoutMs?: unknown }
    out[key] = {
      enabled: typeof v.enabled === 'boolean' ? v.enabled : (out[key]?.enabled ?? true),
      ...(isPlainObject(v.defaults) ? { defaults: v.defaults } : {}),
      ...(typeof v.timeoutMs === 'number' && v.timeoutMs >= 0 ? { timeoutMs: v.timeoutMs } : {}),
    }
  }
  return out
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

