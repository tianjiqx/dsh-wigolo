/**
 * dsh-wigolo — host half. Mounts the config store, the /api/dsh-wigolo
 * route family, the web seam providers (per takeover mode), the wigolo_*
 * agent tools (per tool exposure), and a system-prompt announcement.
 * The browser half (./client) renders the sidebar panel.
 *
 * Takeover semantics (see cordis-managed.ts): 'both'/'search' register the
 * wigolo providers AND require searchProvider(:fetchProvider): wigolo in
 * the home cordis patch — without that routing, coexisting providers would
 * trip the seam's WEB_PROVIDER_AMBIGUOUS error. 'none' registers nothing
 * into the seam; the wigolo_* tools still work standalone.
 */

import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-host-webserver'
import type {} from '@deepseek-ai/dsh-system-prompt'
import type {} from '@deepseek-ai/dsh-tools'
import type {} from '@deepseek-ai/dsh-web'
import { ConfigStore } from './store.ts'
import { makeRoutes } from './routes.ts'
import { clientFromConfig } from './mcp-client.ts'
import { WigoloFetchProvider, WigoloSearchProvider } from './providers.ts'
import { buildAllTools } from './tools.ts'
import { ANNOUNCE_ORDER, PLUGIN_NAME } from './invariant.ts'

/** Stable cordis plugin name. */
export const name = PLUGIN_NAME

/** Services required before the wigolo surfaces can mount. */
export const inject = ['webServer', 'web', 'tools', 'systemPrompt']

/** Plugin entry config (subset; the rich config lives in ~/.dsh/wigolo.json). */
export interface Config {
  /** Master switch for the plugin (routes, providers, tools, prompt). */
  enabled?: boolean
}

/** Model-facing announcement: capabilities, takeover note, and limits. */
export const WIGOLO_GUIDANCE =
  '本机已安装 dsh-wigolo 插件（wigolo 搜索集成）：侧边栏「Wigolo」面板配置连接/接管/缓存。' +
  '能力：wigolo_search 高级搜索（category/time_range/域名过滤/多变体/深度档）；wigolo_crawl 站点爬取（入本地缓存）；' +
  'wigolo_extract 结构化提取（CSS 选择器/字段 schema）；wigolo_research 多轮研究（分解子查询+引用报告）；' +
  'wigolo_find_similar 相似内容；wigolo_cache 本地缓存检索（搜索前先查缓存，秒回）；wigolo_watch URL 变化监控（daemon 侧持久任务）。' +
  'web_search/web_fetch 是否由 wigolo 驱动取决于面板的接管设置（both/search/none）。' +
  '限制：需 wigolo daemon 在线（面板可测试连接）；research/crawl 耗时较长；watch 的 interval 不低于 600s；' +
  'cache clear 为破坏性操作先确认。用户提到「wigolo / 深度搜索 / 爬取 / 研究 / 监控页面变化」时即指本插件。'

/**
 * Mount every surface: store, routes, providers (takeover-gated), tools,
 * and the announcement.
 * @param ctx - host plugin context.
 * @param config - resolved plugin entry config.
 */
export function apply(ctx: Context, config?: Config): void {
  const enabled = config?.enabled ?? true
  if (!enabled) return

  const store = new ConfigStore()

  // Routes (panel API) — always mounted while the plugin is enabled.
  const routes = makeRoutes({ store })
  ctx.effect(() => {
    const disposers = routes.map(route => ctx.webServer.register(route))
    return () => { for (const dispose of disposers) dispose() }
  }, 'dsh-wigolo: routes')

  // Snapshot the config ONCE at startup: providers/tools/prompt are rebuilt
  // on dsh restart (the panel's restart hints say so). Routes re-read the
  // store per request, so panel edits apply immediately there.
  const boot = store.load()
  const token = store.readToken()
  const tokenPresent = token !== ''
  const client = clientFromConfig(boot.connection, token)

  if (tokenPresent) {
    // Web seam providers — only under takeover. When 'none', do NOT register
    // (an unavailable registration would break environments that configured
    // wigolo as the provider; no registration is cleanly ignored).
    if (boot.takeover === 'both' || boot.takeover === 'search') {
      ctx.effect(() => ctx.web.registerSearchProvider(new WigoloSearchProvider(client, tokenPresent)), 'dsh-wigolo: search provider')
      if (boot.takeover === 'both') {
        ctx.effect(() => ctx.web.registerFetchProvider(new WigoloFetchProvider(client, tokenPresent)), 'dsh-wigolo: fetch provider')
      }
    }

    // Agent tools — per-tool exposure flags.
    const tools = buildAllTools(client, boot.tools)
      .filter((tool) => {
        const key = tool.name
        const entry = boot.tools[key]
        return entry?.enabled !== false
      })
    ctx.effect(() => {
      const disposers = tools.map(tool => ctx.tools.register(tool))
      return () => { for (const dispose of disposers) dispose() }
    }, 'dsh-wigolo: tools')
  } else {
    ctx.logger?.warn?.('dsh-wigolo: no token configured (~/.dsh/wigolo-token or WIGOLO_TOKEN) — providers/tools stay unregistered; configure via the panel')
  }

  // System-prompt announcement.
  if (boot.announceToAgent) {
    ctx.effect(() => ctx.systemPrompt.section({
      name: 'plugin:dsh-wigolo',
      order: ANNOUNCE_ORDER,
      text: WIGOLO_GUIDANCE,
    }), 'dsh-wigolo: prompt section')
  }
}
