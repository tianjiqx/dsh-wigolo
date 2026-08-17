/**
 * The /api/dsh-wigolo route family: config CRUD (secret-free), connection
 * test, cache stats/clear, watch list/delete, and takeover switching (which
 * also syncs the cordis managed block). Every route carries the same
 * loopback-only trust fence as dsh-ssh's — these endpoints read/write
 * user-private config and must not be served to LAN-exposed deployments.
 *
 * WebRoute has no method field: each path is one handler that branches on
 * req.method internally (dsh-ssh precedent); duplicate (kind, path)
 * registrations throw, so GET/PUT share the config path.
 */

import type { IncomingMessage, ServerResponse } from 'node:http'
import type { WebRoute } from '@deepseek-ai/dsh-host-webserver'
import type { ConfigStore } from './store.ts'
import type { WigoloMcpClient } from './mcp-client.ts'
import { clientFromConfig } from './mcp-client.ts'
import { syncManagedBlock } from './cordis-managed.ts'
import { validateConnectionPayload, validateTakeover } from './config.ts'
import { WIGOLO_API, type ConnectionTestResult } from './protocol.ts'

/** Cap on JSON request bodies (config payloads are small). */
const MAX_JSON_BODY_BYTES = 64 * 1024

/** Loopback literal check plus browser same-origin markers (mirrors dsh-ssh's fence). */
function isLoopbackRequest(request: IncomingMessage): boolean {
  const address = request.socket.remoteAddress
  if (address !== '127.0.0.1' && address !== '::1' && address !== '::ffff:127.0.0.1') return false
  const host = request.headers.host
  if (typeof host !== 'string') return false
  let hostUrl: URL
  try {
    hostUrl = new URL('http://' + host)
  } catch {
    return false
  }
  if (hostUrl.hostname !== '127.0.0.1' && hostUrl.hostname !== 'localhost' && hostUrl.hostname !== '[::1]') return false
  if (request.headers['sec-fetch-site'] === 'cross-site') return false
  const origin = request.headers.origin
  if (origin === undefined) return true
  try {
    return new URL(origin).host === hostUrl.host
  } catch {
    return false
  }
}

/** One JSON response. */
function writeJson(res: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'referrer-policy': 'no-referrer' })
  res.end(payload)
}

/** Read a JSON request body (undefined when too large or unparseable). */
async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown> | undefined> {
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req) {
    const buffer = chunk as Buffer
    size += buffer.length
    if (size > MAX_JSON_BODY_BYTES) return undefined
    chunks.push(buffer)
  }
  try {
    const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    return typeof parsed === 'object' && parsed !== null ? parsed as Record<string, unknown> : undefined
  } catch {
    return undefined
  }
}

/** Route family dependencies. */
export interface WigoloRoutesDeps {
  /** The config store. */
  store: ConfigStore
}

/** Build every /api/dsh-wigolo route (one handler per path, method-branched). */
export function makeRoutes(deps: WigoloRoutesDeps): WebRoute[] {
  const { store } = deps

  /** Fresh client bound to the CURRENT config (config edits take effect on next call). */
  const liveClient = (): WigoloMcpClient | undefined => {
    const token = store.readToken()
    if (token === '') return undefined
    return clientFromConfig(store.load().connection, token)
  }

  const guard = (req: IncomingMessage, res: ServerResponse): boolean => {
    if (!isLoopbackRequest(req)) {
      writeJson(res, 403, { error: 'forbidden: loopback-only' })
      return false
    }
    return true
  }

  /** Proxy a daemon call into {ok,...} / 502 shapes. */
  const daemonCall = async (res: ServerResponse, run: (client: WigoloMcpClient) => Promise<unknown>): Promise<void> => {
    const client = liveClient()
    if (client === undefined) { writeJson(res, 400, { ok: false, error: 'no token configured' }); return }
    try {
      const payload = await run(client)
      writeJson(res, 200, { ok: true, ...(payload !== undefined ? { result: payload } : {}) })
    } catch (err) {
      writeJson(res, 502, { ok: false, error: err instanceof Error ? err.message : String(err) })
    }
  }

  const routes: WebRoute[] = [
    // config: GET summary | PUT connection update
    {
      kind: 'exact',
      path: WIGOLO_API.config,
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method === 'GET') {
          writeJson(res, 200, store.summarize())
          return
        }
        if (req.method !== 'PUT') { writeJson(res, 405, { error: 'method not allowed' }); return }
        const body = await readJsonBody(req)
        if (body === undefined) { writeJson(res, 400, { error: 'invalid JSON body' }); return }
        const err = validateConnectionPayload(body)
        if (err !== undefined) { writeJson(res, 400, { error: err }); return }
        store.update((current) => ({
          ...current,
          connection: {
            host: typeof body.host === 'string' ? body.host : current.connection.host,
            port: typeof body.port === 'number' ? body.port : current.connection.port,
            hostHeader: typeof body.hostHeader === 'string' ? body.hostHeader : current.connection.hostHeader,
            tokenFile: typeof body.tokenFile === 'string' ? body.tokenFile : current.connection.tokenFile,
          },
        }))
        writeJson(res, 200, { ...store.summarize(), restartHint: 'restart dsh to apply connection changes' })
      },
    },
    // tools: PUT exposure update
    {
      kind: 'exact',
      path: WIGOLO_API.tools,
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method !== 'PUT') { writeJson(res, 405, { error: 'method not allowed (PUT)' }); return }
        const body = await readJsonBody(req)
        if (body === undefined) { writeJson(res, 400, { error: 'invalid JSON body' }); return }
        if (typeof body.tools !== 'object' || body.tools === null) { writeJson(res, 400, { error: 'tools must be an object' }); return }
        store.update((current) => ({ ...current, tools: body.tools as Record<string, { enabled: boolean }> }))
        writeJson(res, 200, { ...store.summarize(), restartHint: 'restart dsh to apply tool exposure changes' })
      },
    },
    // token: PUT writes the 0600 token file (the secret is never read back)
    {
      kind: 'exact',
      path: WIGOLO_API.token,
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method !== 'PUT') { writeJson(res, 405, { error: 'method not allowed (PUT)' }); return }
        const body = await readJsonBody(req)
        const token = body?.token
        if (typeof token !== 'string' || token.trim() === '') { writeJson(res, 400, { error: 'token must be a non-empty string' }); return }
        try {
          store.writeToken(token)
          writeJson(res, 200, { ok: true, hasToken: true })
        } catch (err) {
          writeJson(res, 500, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
      },
    },
    // connection test
    {
      kind: 'exact',
      path: WIGOLO_API.test,
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method !== 'POST') { writeJson(res, 405, { error: 'method not allowed (POST)' }); return }
        const client = liveClient()
        if (client === undefined) { writeJson(res, 400, { ok: false, error: 'no token configured' }); return }
        const result: ConnectionTestResult = await client.probe()
        writeJson(res, result.ok ? 200 : 502, result)
      },
    },
    // cache stats
    {
      kind: 'exact',
      path: WIGOLO_API.cacheStats,
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method !== 'POST') { writeJson(res, 405, { error: 'method not allowed (POST)' }); return }
        await daemonCall(res, (client) => client.callTool('cache', { stats: true }))
      },
    },
    // cache clear
    {
      kind: 'exact',
      path: WIGOLO_API.cacheClear,
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method !== 'POST') { writeJson(res, 405, { error: 'method not allowed (POST)' }); return }
        await daemonCall(res, (client) => client.callTool('cache', { clear: true }))
      },
    },
    // watch list
    {
      kind: 'exact',
      path: WIGOLO_API.watchList,
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method !== 'POST') { writeJson(res, 405, { error: 'method not allowed (POST)' }); return }
        await daemonCall(res, (client) => client.callTool('watch', { action: 'list' }))
      },
    },
    // watch delete
    {
      kind: 'exact',
      path: WIGOLO_API.watchDelete,
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method !== 'POST') { writeJson(res, 405, { error: 'method not allowed (POST)' }); return }
        const body = await readJsonBody(req)
        const jobId = body?.job_id
        if (typeof jobId !== 'string' || jobId === '') { writeJson(res, 400, { error: 'job_id is required' }); return }
        await daemonCall(res, (client) => client.callTool('watch', { action: 'remove', job_id: jobId }))
      },
    },
    // takeover switch
    {
      kind: 'exact',
      path: '/api/dsh-wigolo/takeover',
      handler: async (req, res) => {
        if (!guard(req, res)) return
        if (req.method !== 'PUT') { writeJson(res, 405, { error: 'method not allowed (PUT)' }); return }
        const body = await readJsonBody(req)
        const takeover = body?.takeover
        const err = validateTakeover(takeover)
        if (err !== undefined) { writeJson(res, 400, { error: err }); return }
        const takeoverBool = takeover as boolean
        const restartNeeded = syncManagedBlock(takeoverBool)
        store.update((current) => ({ ...current, takeover: takeoverBool }))
        writeJson(res, 200, {
          ok: true,
          takeover: takeoverBool,
          restartNeeded,
          message: restartNeeded ? 'cordis routing updated — restart dsh to apply' : 'routing already up to date',
        })
      },
    },
  ]
  return routes
}