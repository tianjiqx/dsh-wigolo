# 设计文档

本目录包含 dsh-wigolo 的设计文档。

## 文档列表

- **[ARCHITECTURE.zh.md](./ARCHITECTURE.zh.md)** — 系统架构、设计原则、组件关系
- **[CONFIGURATION.zh.md](./CONFIGURATION.zh.md)** — 三层配置系统（设置界面 / 配置文件 / token 文件）
- **[PROVIDERS.zh.md](./PROVIDERS.zh.md)** — Web seam provider 接管机制与 AMBIGUOUS 陷阱
- **[TOOLS.zh.md](./TOOLS.zh.md)** — 七个 agent 工具与参数裁剪哲学
- **[SECURITY.zh.md](./SECURITY.zh.md)** — 安全模型（回环栅栏、token 处理、fail-loud 校验）
- **[CLIENT.zh.md](./CLIENT.zh.md)** — 客户端架构（侧边栏入口、面板、跨面板互斥）

## 关键设计决策

### Agent 优先（已修订）

插件的核心价值是七个 agent 工具。写操作（搜索/爬取/缓存清除/监控创建与删除）仍归 agent。只读浏览——缓存快照库与监控状态——由默认关闭的「Wigolo 缓存」tab（可选启用）承载（见 docs/CACHE-TAB.md）。

### 配置分层

三层配置，各自有明确的重启语义：
1. **设置界面**（热更新）：enabled、announceToAgent、guidance
2. **配置文件**（需重启）：连接、工具、接管开关
3. **Token 文件**（密钥）：bearer token

### 失败即告警（Fail-Loud）

未知配置键触发警告并附带"你是不是想说……"提示，而不是被静默丢弃。

### 无外部 UI 依赖

插件不依赖 better-sidebar 等社区插件。所有 UI 自包含（侧边栏入口 + 面板）。

## 版本历史

完整版本历史见 [CHANGELOG.md](../CHANGELOG.md)。

### v1.1.0（当前）

- Agent 优先定位（面板仅用于配置）
- 面板内写入 token（无需终端）
- 官方设置集成（热更新）
- 失败即告警的配置校验
- 面板精简为 3 个 Tab

### v1.0.0

- 初始发布
- 七个 agent 工具
- Provider 接管（布尔开关）
- 4 个 Tab 的侧边栏面板
- 支持 hostHeader 解析的 MCP 客户端
