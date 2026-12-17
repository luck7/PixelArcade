# PixelArcade 路线图与开发进度

> 版本：v0.1（初稿） · 更新日期：2026-12-17
> 配套文档：[DESIGN.md](./DESIGN.md)（整体设计与架构） · [DEVELOPMENT.md](./DEVELOPMENT.md)（开发环境与测试）
>
> **进度更新规则**：每个里程碑状态变更时更新本文件（状态徽章 + 日期 + 变更记录）；任务勾选以 PR 合并为准，不以本地完成为准。

## 1. 总览

| 里程碑 | 主题 | 状态 | 完成日期 |
|---|---|---|---|
| M0 | 仓库初始化 | ✅ 已完成 | 2026-12-17 |
| M1 | 工程脚手架与 CI | ✅ 已完成 | 2026-12-17 |
| M2 | 游戏框架核心（场景/输入/像素渲染） | ⬜ 未开始 | — |
| M3 | 首个可玩小游戏（垂直切片） | ⬜ 未开始 | — |
| M4 | 街机大厅、排行榜与设置 | ⬜ 未开始 | — |
| M5 | 多游戏扩展与体验打磨 | ⬜ 未开始 | — |
| M6 | 发布上线（GitHub Pages） | ⬜ 未开始 | — |

**当前重点：M2。** 详细技术方案见 [DESIGN.md](./DESIGN.md)。

## 2. 里程碑详情

### ✅ M0 · 仓库初始化 — 已完成（2026-12-17）

- [x] 创建仓库，README 写入项目名与简介（中英标题）
- [x] 引入 GPLv3 `LICENSE`
- [x] 引入 `.gitignore`（Node 模板，M1 中按实际栈精简）
- [x] 建立 `docs/` 文档（DESIGN / DEVELOPMENT / ROADMAP）

**验收标准**：仓库可访问、许可明确、文档骨架就位 —— 已达成。

### ✅ M1 · 工程脚手架与 CI — 已完成（2026-12-17）

- [x] `package.json` + 锁文件，固定依赖：Vite 8 / TypeScript 6.0 / Phaser 4.3 / Vitest 5 / ESLint 10
- [x] `vite.config.ts`、`tsconfig.json`（strict）、`eslint.config.js`、`index.html`
- [x] 目录结构落地：`src/`（main/config/core/scenes/games/services/ui）、`tests/`、`assets/`、`public/`
- [x] 基础命令可用：`dev` / `build` / `preview` / `test` / `typecheck` / `lint`
- [x] 一个空场景渲染出像素测试画面（验证 `pixelArt` 渲染配置）
- [x] CI：GitHub Actions 工作流（lint → typecheck → test → build）
- [x] 精简 `.gitignore`：补 `.DS_Store`、`Thumbs.db`、`.idea/`，删除与实际栈不符的条目
- [x] README 补全：项目简介、截图占位、快速开始、文档链接、License 说明

**验收标准**：`git clone` 后三条命令（`npm install && npm test && npm run build`）全绿；CI 在 PR 上强制通过。

> 备注：TypeScript 采用 6.0.3 而非 7.x —— `typescript-eslint@8` peer 上限 `<6.1.0`，待生态支持后升级（见 M5）。

### ⬜ M2 · 游戏框架核心 — 未开始

- [ ] 场景流水线：`BootScene → MenuScene → GameScene → GameOverScene`
- [ ] `InputService`：键盘 / 触屏虚拟按键 → 统一动作意图
- [ ] 像素渲染管线：基准分辨率 + 整数倍缩放 + 黑边策略
- [ ] `core/` 与渲染层的 ESLint import 边界规则
- [ ] `ScoreService` / `SettingsService`（版本化 localStorage schema）

**验收标准**：从大厅进入占位游戏再返回，分数可写入本地纪录；核心逻辑有单元测试。

### ⬜ M3 · 首个可玩小游戏（垂直切片） — 未开始

- [ ] 选定并实现第 1 个小游戏（候选：贪吃蛇 / 打砖块 / 躲避类，M3 启动时定稿）
- [ ] 该游戏核心规则 `core/` 实现 + 单元测试覆盖 ≥ 80%
- [ ] 完整闭环：开始 → 游玩 → 死亡 → 结算 → 重开/返回大厅
- [ ] 表现打磨：精灵动画、音效、屏幕震动等基础反馈

**验收标准**：新玩家无需说明即可完成一局并理解重开方式；核心规则测试全绿。

### ⬜ M4 · 街机大厅、排行榜与设置 — 未开始

- [ ] 游戏注册表 + 大厅菜单（游戏选择、缩略图）
- [ ] 本地排行榜（每游戏 Top 10，schema 迁移与损坏数据降级）
- [ ] 设置界面：音量 / 静音、语言切换（zh-CN 优先，预留 en）
- [ ] i18n 文案键值化，清理硬编码字符串

**验收标准**：排行榜与设置在刷新后保持；清空 localStorage 不崩溃。

### ⬜ M5 · 多游戏扩展与体验打磨 — 未开始

- [ ] 新增第 2、3 个小游戏（按 DESIGN.md §9 扩展指南，验证「不改框架核心」的可扩展性）
- [ ] 移动端触控体验走查与适配
- [ ] 性能基准：桌面 60 FPS / 中端手机 ≥ 30 FPS；包体预算核对（DESIGN.md §8）
- [ ] 按需启用动态 `import()` 游戏分包
- [ ] 评估升级 TypeScript 7（待 `typescript-eslint` peer 支持 `>=7`）

**验收标准**：≥ 3 个小游戏可稳定游玩；性能与包体达到 DESIGN.md §8 预算。

### ⬜ M6 · 发布上线 — 未开始

- [ ] 生产资源优化（图集合并、音频压缩、缓存策略）
- [ ] 部署 GitHub Pages（或等价静态托管），绑定自定义域名（可选）
- [ ] README 最终版：动图演示、在线试玩链接、架构图
- [ ] 打 tag 发布 v1.0（GitHub Release）

**验收标准**：线上可玩链接可分享；release 附带构建产物与变更说明。

## 3. 近期任务（M2 待办，按优先级）

1. 场景流水线：`BootScene → MenuScene → GameScene → GameOverScene`
2. `InputService`：键盘 / 触屏 → 统一动作意图
3. 像素渲染管线收尾：基准分辨率校验、整数倍缩放与黑边策略
4. `ScoreService` / `SettingsService`（版本化 localStorage schema）+ 单元测试
5. 游戏注册表接入 `MenuScene`（大厅菜单雏形）

## 4. 变更记录

| 日期 | 变更 |
|---|---|
| 2026-12-17 | M1 完成：Vite 8 + TypeScript 6.0.3 + Phaser 4.3 + Vitest 5 + ESLint 10 脚手架、CI 工作流、README/文档更新；TS 采用 6.0.3（typescript-eslint peer 上限），TS 7 升级移入 M5 |
| 2026-12-17 | 初版：确立 M0–M6 里程碑；M0 完成；技术基线确定为 Vite 8 + TypeScript + Phaser 4.3 + Vitest 5 |
