# Context Pack Studio

## 中文介绍

### 这是什么

Context Pack Studio 是一个面向 AI 编程、Vibe Coding 和需求交接场景的本地优先工作台。它把零散的需求、会议纪要和灵感碎片整理成可执行的分层上下文包，帮助开发者在开工前先把目标、边界、模块和验收标准说清楚。

它不是一个简单的提示词输入框，而是一个完整的工作流产品：从需求录入、关键模块选择、约束整理，到 token 预算比较、版本快照、Markdown/JSON 导出，都在一个界面里完成。

### 创新点

- 把“需求澄清 + 文档分层 + token 预算”合并为一个连续工作流，而不是分散在多个文档和聊天窗口里。
- 提供 Lean / Balanced / Full 三种上下文包策略，方便在“速度、清晰度、token 成本”之间做取舍。
- 现在会从原始需求里自动提炼执行路线图、待澄清问题和交接通道，不再只是静态文档编辑器。
- 内置快照与对比能力，适合多轮迭代、多智能体协作和中途回滚。

### 灵感来源

- [LINUX DO: Vibe Coding 比较好的项目文档架构是怎样的？](https://linux.do/t/topic/2026168)
- [LINUX DO: vibe coding 遇到的一些问题讨论，以及求教大佬们一些使用技巧](https://linux.do/t/topic/2017973)
- [掘金: 前端 AI Coding 落地指南（一）架构篇](https://juejin.cn/post/7603347438013480995)
- [掘金: Tokenmaxxing：AI写了更多代码，但你的团队可能并没有更高效](https://juejin.cn/post/7630728828343812115)

这些当天的社区讨论都指向同一个痛点：需求文档越来越长、上下文越来越乱、token 成本越来越高，而真正能交给 AI 稳定执行的项目包却不够结构化。这个项目就是为了解决这个问题。

### 预览

![项目截图](./docs/screenshot.png)

![演示 GIF](./docs/demo.gif)

### 小白使用文档

- [详细小白使用文档（中英双语）](./docs/BEGINNER-GUIDE.md)

### 功能

- 多步骤需求录入：填写项目目标、人群、成功指标、原始需求、关键模块和约束条件。
- 分层上下文打包：自动生成使命简报、模块地图、验收清单、智能体交接说明、执行路线图和待澄清问题，并允许继续手动编辑。
- 策略比较与诊断：比较 Lean / Balanced / Full 三种上下文包的 token 估算、缺口和交付风险。
- 自动识别原始需求里的技术栈、文件路径和时间信号，帮助更快进入执行。
- 历史与导出：保存快照、对比历史版本、复制 Markdown、导出 JSON、导入旧包继续迭代。
- 中英文切换：界面内置可见的双语切换按钮。

### 使用方式

1. 点击右上角的“加载示例”或直接录入自己的项目需求。
2. 在 Step 1 补充目标、人群、关键模块和约束条件。
3. 进入 Step 2 生成上下文包，并根据需要编辑四个核心文档层。
4. 在 Step 3 比较不同 token 策略与风险。
5. 在 Step 4 保存快照并导出 Markdown 或 JSON。

### 本地运行

```bash
python -m http.server 4174
```

然后访问 `http://127.0.0.1:4174/`。

## English

### What It Is

Context Pack Studio is a local-first workspace for AI coding, vibe coding, and project handoff. It turns scattered ideas, meeting notes, and raw requests into structured execution packs before you hand the job to an agent or another teammate.

It is not a thin prompt box. It is a fuller workflow product that covers intake, module selection, constraints, token-pack comparison, snapshot history, and Markdown/JSON export in one place.

### Innovation

- It merges requirement clarification, layered documentation, and token budgeting into one continuous workflow.
- It offers Lean / Balanced / Full context-pack strategies so users can trade off speed, clarity, and token cost deliberately.
- It now extracts execution roadmaps, open questions, and handoff channels from the raw notes so the product is more actionable.
- It includes snapshot compare for iteration, rollback, and multi-agent collaboration.

### Inspiration Sources

- [LINUX DO: Vibe Coding 比较好的项目文档架构是怎样的？](https://linux.do/t/topic/2026168)
- [LINUX DO: vibe coding 遇到的一些问题讨论，以及求教大佬们一些使用技巧](https://linux.do/t/topic/2017973)
- [Juejin: Frontend AI Coding Implementation Guide, Architecture Part](https://juejin.cn/post/7603347438013480995)
- [Juejin: Tokenmaxxing and why more AI code does not always mean more team efficiency](https://juejin.cn/post/7630728828343812115)

These same-day discussions point to the same problem: specs get longer, context gets messier, token cost grows, and handoff quality drops. This project was built to address that gap.

### Preview

![Project screenshot](./docs/screenshot.png)

![Demo GIF](./docs/demo.gif)

### Beginner Guide

- [Detailed beginner guide in Chinese and English](./docs/BEGINNER-GUIDE.md)

### Features

- Multi-step intake for project goal, audience, success metric, raw notes, modules, and constraints.
- Layered context-pack generation for a mission brief, module map, QA checklist, agent handoff notes, execution roadmap, and open questions.
- Strategy compare for Lean / Balanced / Full packs with token estimates, missing-info checks, and risk visuals.
- Detects useful signals from raw notes such as stack hints, file paths, and timeline clues.
- History and export with snapshots, compare, Markdown copy, JSON export, and JSON import.
- Visible Chinese / English language toggle inside the product UI.

### How To Use

1. Click `Load sample` or start with your own project notes.
2. Fill Step 1 with goals, audience, modules, and constraints.
3. Move to Step 2 to generate and refine the layered pack.
4. Review Step 3 to compare token strategies and risks.
5. Use Step 4 to save snapshots and export Markdown or JSON.

### Run Locally

```bash
python -m http.server 4174
```

Then open `http://127.0.0.1:4174/`.
