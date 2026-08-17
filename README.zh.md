# dsh-wigolo

[DSH](https://github.com/deepseek-ai/dsh)（DeepSeek Harness）的 [wigolo](https://github.com/KnockOutEZ/wigolo) 完整集成：让 wigolo 元搜索 daemon 成为 agent 环境的一等公民——web 搜索 provider、七个 agent 工具、侧边栏配置面板。

```
dsh web GUI ── 侧边栏面板 ── /api/dsh-wigolo/* ──┐
                                                  │
agent 工具 (wigolo_search, …) ── MCP streamable-http ──► wigolo daemon
web seam (web_search / web_fetch) ────────────────┘   18+ 引擎 · RRF 融合 · 本地缓存
```

## 功能

- **接管可配置** —— 官方 `web_search` / `web_fetch` 是否走 wigolo（两者 / 仅搜索 / 关闭），GUI 一键切换并自动管理 cordis 路由。
- **七个 agent 工具** —— `wigolo_search`、`wigolo_crawl`、`wigolo_extract`、`wigolo_research`、`wigolo_find_similar`、`wigolo_cache`、`wigolo_watch`，每个都基于 daemon 真实 schema 裁剪出模型高频参数面。
- **侧边栏面板**（React）—— 连接配置与实时测试、接管开关、工具暴露开关、缓存统计/清理、watch 任务管理，全部回环栅栏保护。
- **旧版迁移** —— 首次运行自动导入 `dsh-web-search-wigolo` 的 `WIGOLO_HOST_IP` / `WIGOLO_PORT` 环境变量与既有 token 文件；provider id 保持 `wigolo`，既有 `searchProvider` 路由不受影响。
- **密钥安全** —— token 独立存于 0600 文件，永不进配置 JSON，永不回传浏览器。

## 前置条件

一个运行中的 [wigolo daemon](https://knockoutez.github.io/wigolo/docs/)（v0.2+），HTTP + Bearer token 可达。本机（`127.0.0.1:3333`）是默认值，零额外配置。

## 安装

```bash
# 在 dsh web profile 目录（如 ~/.dsh/profiles/web）
pnpm add dsh-wigolo
```

在 profile 的 `cordis.patch.yml` 中加入：

```yaml
- insert:
    - id: dsh-wigolo
      name: 'dsh-wigolo'
```

把 daemon token 写入 `~/.dsh/wigolo-token`（首行，权限 0600）：

```bash
echo "YOUR_TOKEN" > ~/.dsh/wigolo-token && chmod 600 ~/.dsh/wigolo-token
```

重启 dsh，打开侧边栏 **Wigolo** 入口，点 **Test connection** 验证。

## 配置

存于 `~/.dsh/wigolo.json`（v2，原子写入）：

```jsonc
{
  "version": 2,
  "connection": {
    "host": "127.0.0.1",       // daemon 地址
    "port": 3333,
    "hostHeader": "auto",       // auto | none | "<字面值>"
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

各工具的 `defaults` 合并在**模型显式参数之下**（模型始终优先）；`timeoutMs` 覆盖内置超时预算。

### 接管模式

| 模式 | `web_search` | `web_fetch` | 说明 |
|------|--------------|--------------|------|
| `both` | wigolo | wigolo | 完全替代 |
| `search` | wigolo | 官方 | 混合 |
| `none` | 官方 | 官方 | 仅 wigolo_* 工具 |

为什么要开关：当多个 provider 同时注册进 web seam 且无显式路由时，`web_search` 会以 `WEB_PROVIDER_AMBIGUOUS` 失败。`both`/`search` 模式因此会向 `~/.dsh/cordis.patch.yml` 写入自管理块（`searchProvider: wigolo`，dsh-skin 式托管标记）；`none` 模式移除该块且不注册 provider，与官方 provider 安全共存。路由变更需**重启 dsh**——面板会提示。

### Host 头技术说明

wigolo 的 DNS-rebinding 防护会对 `Host` 值做白名单：`localhost`、回环字面量、以及自身 bind host。两个推论：

- 绑定 `0.0.0.0` 的局域网 daemon 接受 `Host: 0.0.0.0` 的请求。
- `fetch()` 按规范禁止设置 `Host`，插件因此使用 `node:http`（允许自定义）。

`hostHeader: "auto"`（默认）对本地 daemon **不发送**自定义头，对远程 daemon 使用 bind-host 技巧。仅当你的部署确有需要时才设字面值。

## Agent 工具

| 工具 | wigolo 能力 | 亮点 |
|------|------------|------|
| `wigolo_search` | search | 分类 / 时间范围 / 域名过滤 / 深度档 / `"a \| b"` 多变体查询 |
| `wigolo_crawl` | crawl | 站点爬取（patterns / 策略 / 页数上限），每页入本地缓存 |
| `wigolo_extract` | extract | CSS 选择器或字段 schema 的结构化提取 |
| `wigolo_research` | research | 分解子查询、并行搜索、合成带引用的报告 |
| `wigolo_find_similar` | find_similar | 从 URL 或概念找相关内容（默认关） |
| `wigolo_cache` | cache | 触网**之前**先查本地缓存；stats / clear |
| `wigolo_watch` | watch | 持久 URL 变化监控；配合定时 agent 任务实现通知 |

超时预算：search 60s · crawl 300s · research 600s（各工具可配）。

## 从 dsh-web-search-wigolo 迁移

1. `pnpm remove dsh-web-search-wigolo && pnpm add dsh-wigolo`
2. cordis patch 条目改为 `dsh-wigolo`。
3. 完成——环境变量与 token 文件首次运行自动导入，provider id 保持 `wigolo`。

## 安全说明

- 面板路由**仅限回环**（远端地址 + Host + `sec-fetch-site` + origin 四重校验）——它们读写私有配置，绝不能暴露给 LAN 部署。
- token 存于 `~/.dsh/wigolo-token`（0600）；API 响应永不包含它。
- `wigolo_cache clear` 是破坏性操作；工具描述要求模型先确认。

## 开发

```bash
pnpm install
pnpm test          # vitest（35 个测试）
pnpm typecheck     # tsc --noEmit
pnpm build         # lib/index.mjs + lib/client.js + lib/style.css
node test/smoke-real-daemon.mjs   # 对真实 daemon 手动冒烟
```

## 许可

Apache-2.0
