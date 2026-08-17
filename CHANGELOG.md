# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-08-18

### Added

- **Provider takeover** — configurable routing of `web_search` / `web_fetch` through
  the wigolo daemon (`both` / `search` / `none`), switched from the sidebar panel with
  automatic cordis managed-block handling (`~/.dsh/cordis.patch.yml`).
- **Web seam providers** — `WebSearchProvider` + `WebFetchProvider` (id `wigolo`),
  same contract mapping as the legacy `dsh-web-search-wigolo` plugin.
- **Seven agent tools** — `wigolo_search`, `wigolo_crawl`, `wigolo_extract`,
  `wigolo_research`, `wigolo_find_similar`, `wigolo_cache`, `wigolo_watch`, built on
  the official `defineTool` DSL with per-tool parameter surfaces trimmed from the
  daemon's real MCP schemas.
- **Sidebar panel** (React 18, CSS Modules) — four tabs: Connection (host/port/
  hostHeader/token file + live test with latency & daemon version), Takeover & Tools
  (three-state segmented switch + per-tool exposure), Cache & Watch (stats, clear,
  watch-job list/remove), About (Host-header note, migration guide).
- **Config store** — `~/.dsh/wigolo.json` (v2) with atomic writes (tmp + rename);
  the token lives in its own 0600 file (`~/.dsh/wigolo-token`) and never in the config.
- **Legacy migration** — imports `WIGOLO_HOST_IP` / `WIGOLO_PORT` env vars and the
  existing token file from `dsh-web-search-wigolo` on first run.
- **Panel API** — `/api/dsh-wigolo/*` route family behind a loopback-only trust
  fence (remote address + Host + `sec-fetch-site` + origin), secret-free responses.
- **MCP client** — streamable-http with lazy session establishment, stale-session
  recovery, and `hostHeader` resolution (`auto` sends no custom header for local
  daemons, the bind-host trick for remote ones).
- **Tests** — 35 unit tests (store, migration, host-header resolution, cordis managed
  block, tool parameter mapping, provider contracts) plus manual smoke scripts
  against a live daemon.

### Replaces

- `dsh-web-search-wigolo` — this plugin is its strict superset; see README
  "Migrating from dsh-web-search-wigolo".
