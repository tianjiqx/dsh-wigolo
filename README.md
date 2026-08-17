# dsh-wigolo

Full [wigolo](https://github.com/KnockOutEZ/wigolo) integration for [DSH](https://github.com/deepseek-ai/dsh) (DeepSeek Harness): the wigolo meta-search daemon becomes a first-class citizen of your agent environment — web-search providers, seven agent tools, and a sidebar config panel.

```
dsh web GUI ── sidebar panel ── /api/dsh-wigolo/* ──┐
                                                     │
agent tools (wigolo_search, …) ── MCP streamable-http ──► wigolo daemon
web seam (web_search / web_fetch) ───────────────────┘   18+ engines · RRF · local cache
```

## Features

- **Agent-first design** — seven tools (`wigolo_search`, `wigolo_crawl`, `wigolo_extract`, `wigolo_research`, `wigolo_find_similar`, `wigolo_cache`, `wigolo_watch`) expose trimmed, model-friendly parameter surfaces. The panel is config-only; cache browsing and watch management happen through the agent.
- **Provider takeover, configurable** — route the official `web_search` / `web_fetch` through wigolo (both / search-only / off), switched from the GUI with automatic cordis routing management.
- **Official settings integration** — `enabled`, `announceToAgent`, and `guidance` override live in the official DSH settings UI (dsh-ssh pattern). Hot-reload: change settings, no restart needed.
- **Sidebar panel** (React) — connection settings with live test + latency, takeover switch, tool exposure flags, all loopback-fenced. Token can be written directly from the panel (no terminal required).
- **Fail-loud config validation** — unknown config keys trigger warnings with "did you mean?" hints instead of being silently dropped.
- **Legacy migration** — imports `WIGOLO_HOST_IP` / `WIGOLO_PORT` env vars and the existing token file from `dsh-web-search-wigolo` automatically on first run. Provider ids stay `wigolo`, so existing `searchProvider` routing keeps working.
- **Secret-safe by construction** — the token lives in its own 0600 file, never in the config JSON, never returned to the browser.

## Prerequisites

A running [wigolo daemon](https://knockoutez.github.io/wigolo/docs/) (v0.2+), reachable over HTTP with a bearer token. Local (`127.0.0.1:3333`) is the default and needs zero extra setup.

## Install

```bash
# in your dsh web profile (e.g. ~/.dsh/profiles/web)
pnpm add dsh-wigolo
```

Add to the profile's `cordis.patch.yml`:

```yaml
- insert:
    - id: dsh-wigolo
      name: 'dsh-wigolo'
```

Put your daemon token into `~/.dsh/wigolo-token` (first line, 0600):

```bash
echo "YOUR_TOKEN" > ~/.dsh/wigolo-token && chmod 600 ~/.dsh/wigolo-token
```

Restart dsh, open the **Wigolo** entry in the sidebar, and hit **Test connection**.

## Configuration

Stored in `~/.dsh/wigolo.json` (v2, atomic writes):

```jsonc
{
  "version": 2,
  "connection": {
    "host": "127.0.0.1",       // daemon address
    "port": 3333,
    "hostHeader": "auto",       // auto | none | "<literal>"
    "tokenFile": ""             // "" = ~/.dsh/wigolo-token
  },
  "takeover": "none",           // both | search | none
  "tools": {
    "wigolo_search":  { "enabled": true,  "defaults": { "max_results": 10, "search_depth": "balanced" } },
    "wigolo_crawl":   { "enabled": true,  "defaults": { "max_pages": 50 }, "timeoutMs": 300000 },
    "wigolo_extract": { "enabled": true },
    "wigolo_research":{ "enabled": true,  "timeoutMs": 600000 },
    "wigolo_find_similar": { "enabled": false },
    "wigolo_cache":   { "enabled": true },
    "wigolo_watch":   { "enabled": true }
  },
  "announceToAgent": true
}
```

Per-tool `defaults` merge **under** the model's explicit arguments (the model always wins); `timeoutMs` overrides the built-in per-tool budget.

### Takeover modes

| Mode | `web_search` | `web_fetch` | Notes |
|------|--------------|--------------|-------|
| `both` | wigolo | wigolo | full replacement |
| `search` | wigolo | official | mixed |
| `none` | official | official | wigolo_* tools only |

Why a switch at all: when several providers register into the web seam and none is explicitly routed, `web_search` fails with `WEB_PROVIDER_AMBIGUOUS`. Modes `both`/`search` therefore also write a self-managed block into `~/.dsh/cordis.patch.yml` (`searchProvider: wigolo`, dsh-skin-style managed markers); mode `none` removes it and registers nothing, so it coexists safely with the official provider. Routing changes need a dsh **restart** — the panel tells you when.

### The Host header, explained

wigolo guards against DNS-rebinding by allowlisting `Host` values: `localhost`, the loopback literals, and its own bind host. Two consequences:

- A daemon bound to `0.0.0.0` on a LAN machine accepts requests whose `Host` header is `0.0.0.0`.
- `fetch()` refuses to set `Host` (Fetch spec), so the plugin uses `node:http`, which allows it.

`hostHeader: "auto"` (default) sends **no** custom header for local daemons and the bind-host trick for remote ones. Set a literal only if your deployment needs it.

## Agent tools

| Tool | Wigolo capability | Highlights |
|------|-------------------|-----------|
| `wigolo_search` | search | category / time_range / domain filters / depth tiers / `"a \| b"` multi-variant queries |
| `wigolo_crawl` | crawl | site crawl with patterns, strategy, page caps; every page lands in the cache |
| `wigolo_extract` | extract | CSS selector or field-schema structured extraction |
| `wigolo_research` | research | decomposes, searches in parallel, synthesizes a cited report |
| `wigolo_find_similar` | find_similar | related content from URL or concept (default off) |
| `wigolo_cache` | cache | search the local cache **before** hitting the network; stats / clear |
| `wigolo_watch` | watch | persistent URL change monitoring; pair with a scheduled agent task for notifications |

Timeout budgets: search 60s · crawl 300s · research 600s (configurable per tool).

## Migrating from dsh-web-search-wigolo

1. `pnpm remove dsh-web-search-wigolo && pnpm add dsh-wigolo`
2. Point the cordis patch entry at `dsh-wigolo`.
3. Done — env vars and the token file are imported on first run; provider ids stay `wigolo`.

## Security notes

- Panel routes are **loopback-only** (remote address + Host + `sec-fetch-site` + origin checks) — they read/write private config and must never be served to LAN-exposed deployments.
- The token sits in `~/.dsh/wigolo-token` (0600); API responses never include it.
- `wigolo_cache clear` is destructive; the tool description tells the model to confirm first.

## Development

```bash
pnpm install
pnpm test          # vitest (35 tests)
pnpm typecheck     # tsc --noEmit
pnpm build         # lib/index.mjs + lib/client.js + lib/style.css
node test/smoke-real-daemon.mjs   # manual smoke against a live daemon
```

## License

Apache-2.0
