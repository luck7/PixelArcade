# PixelArcade
像素街机

基于浏览器的像素风街机游戏合集：多个小型街机游戏 + 本地排行榜 + 统一设置。纯前端构建，开箱即玩。

**🎮 [在线试玩](https://luck7.github.io/PixelArcade/)** · **现已收录**：贪吃蛇 · 打砖块 · 陨石躲避（本地 Top 10 排行榜，支持键盘与触屏）

**技术栈**：Vite 8 · TypeScript 6 · Phaser 4 · Vitest 5 · ESLint 10

## 试玩

![陨石躲避试玩](docs/assets/gameplay.gif)

## 截图

| 大厅 | 贪吃蛇 | 打砖块 | 陨石躲避 |
| :---: | :---: | :---: | :---: |
| ![大厅](docs/assets/menu.png) | ![贪吃蛇](docs/assets/snake.png) | ![打砖块](docs/assets/brick.png) | ![陨石躲避](docs/assets/dodge.png) |

> 截图包含触屏虚拟按键；桌面端检测到无触摸时自动隐藏，使用键盘操作。

## 架构

```mermaid
flowchart LR
  subgraph 输入
    K[键盘] --> I
    T[触屏虚拟按键] --> I
    I[InputService<br/>统一动作意图]
  end
  I --> S[当前 GameScene<br/>Phaser 场景]
  S --> C["src/core/ 纯游戏逻辑<br/>状态机 · 碰撞 · 计分（可单测）"]
  C --> S
  S --> R[渲染 / 音效 / 震屏特效]
  S --> SC[ScoreService<br/>localStorage 版本化存档]
  B[BootScene] -->|动态 import 分包| S
  M[大厅 / 排行榜 / 设置] --> S
```

核心原则：**渲染与逻辑分离** —— `src/core/` 是与引擎无关的纯函数游戏逻辑（162 项单测覆盖），Phaser 场景只负责渲染、输入与音效；新增游戏只需一个条目 + 一个场景模块，不改框架核心（见 [DESIGN.md §9](docs/DESIGN.md)）。

## 快速开始

要求 [Node.js](https://nodejs.org/) ≥ 22.12（LTS）。

```bash
npm install        # 安装依赖
npm run dev        # 启动开发服务器 → http://localhost:5173
npm test           # 运行单元测试
npm run build      # 生产构建 → dist/
npm run preview    # 预览构建产物
```

完整工作流（测试策略、代码规范、资源规范）见 [DEVELOPMENT.md](docs/DEVELOPMENT.md)。

## 文档

- [DESIGN.md](docs/DESIGN.md) — 整体设计、架构和技术选型
- [DEVELOPMENT.md](docs/DEVELOPMENT.md) — 开发环境、启动和测试
- [ROADMAP.md](docs/ROADMAP.md) — 计划与开发进度

## 许可证

[GNU GPLv3](LICENSE)
