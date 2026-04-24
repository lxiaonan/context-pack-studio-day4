# Beginner Guide | 小白使用文档

## 中文

### 这个项目适合谁

- 需求很乱，经常不知道该怎么把项目交给 AI 或同事的人
- 手里只有聊天记录、会议纪要、零散想法，却还没整理成可执行文档的人
- 想减少“来回解释需求”的重复沟通成本的人

### 先用一句话理解它

这个工具不是帮你直接写代码，而是先把“模糊需求”整理成“可执行上下文包”。如果你总觉得需求说不清、AI 老跑偏，这个工具就是先补这一步。

### 第一次上手最推荐的做法

1. 先点“加载示例”。
2. 跟着 Step 1 到 Step 4 走一遍，不要先写自己的项目。
3. 重点观察它怎样把原始碎片整理成使命简报、模块地图、验收清单、执行路线图和待澄清问题。

### 如果你要用自己的项目，需要准备什么

- 一个项目名称
- 这个项目要解决什么问题
- 给谁用
- 成功标准是什么
- 你现有的原始需求、聊天记录、会议纪要或灵感碎片
- 你已经知道的关键模块和限制条件

### 小白最稳的使用顺序

#### Step 1：先把脏乱信息都放进来

1. 把项目名、目标人群、项目类型、成功指标填进去。
2. “原始需求 / 会议纪要 / 灵感碎片”这一块可以直接粘长文本，不需要先自己整理得很完美。
3. 把你已经明确知道的关键模块写出来。
4. 把约束条件补进去，比如截止时间、技术限制、预算、团队人数。
5. 填完后再点“生成结构草稿”。

#### Step 2：检查分层上下文包

这里会生成几个层：

- 使命简报
- 模块地图
- 验收清单
- 智能体交接说明
- 执行路线图
- 待澄清问题

你不用一次把它们改到完美，但要确认没有明显跑偏。

#### Step 3：看策略比较，不要只顾着越长越好

1. Lean、Balanced、Full 不是越长越高级，而是适合不同交付场景。
2. 如果你只是想快速让 AI 写一个小功能，Lean 可能就够。
3. 如果你要做多人协作、长期迭代、复杂项目，Balanced 或 Full 更稳。
4. 同时看缺口诊断和风险矩阵，那里会告诉你还缺哪些关键信息。

#### Step 4：保存、对比、导出

1. 当你改出一版比较满意的上下文包后，先保存快照。
2. 之后可以继续改，再和旧版本对比。
3. 最后导出 Markdown 或 JSON，给 AI、同事、外包、未来的自己都可以。

### 一个很适合新手的实战例子

假设你想做一个“团队任务管理小工具”：

1. 项目名称写清楚。
2. 目标人群写“5 到 20 人的小团队”。
3. 把你在群里聊过的想法、要做的功能、抱怨点直接贴进原始需求区。
4. 关键模块先写“任务列表、负责人、状态、提醒”。
5. 生成草稿后，优先看“待澄清问题”。
6. 把这些问题补完，再导出给 AI。

### 新手最常见的问题

- 问题 1：我需求还不完整，能不能用？
  可以。这个工具就是帮你把不完整需求先压成结构化草稿。
- 问题 2：为什么生成了很多待澄清问题？
  这通常不是坏事，而是在提醒你目前信息还不够让执行更稳。
- 问题 3：该选 Lean 还是 Full？
  简单任务先 Lean，正式交付或多人协作优先 Balanced / Full。

### 数据和隐私

- 这是本地优先页面，核心整理流程在浏览器里完成。
- 默认不会要求你接模型 key 才能用。
- 快照和当前数据主要保留在本地浏览器环境里，重要成果请及时导出。

### 本地运行

```bash
python -m http.server 4174
```

然后访问 `http://127.0.0.1:4174/`。

## English

### Who This Is For

- People whose project requirements are messy and hard to hand off to AI or teammates
- Anyone with scattered chat logs, meeting notes, and ideas but no execution-ready spec
- People who want to reduce repeated back-and-forth requirement clarification

### The Simple Mental Model

This tool does not write the final product for you. It first turns a fuzzy request into an execution-ready context pack. If your AI runs off track because your inputs are messy, this is the missing preparation layer.

### Best First-Time Approach

1. Click `Load sample` first.
2. Walk through Step 1 to Step 4 before using your own project.
3. Watch how the app turns raw notes into a mission brief, module map, QA checklist, execution roadmap, and open questions.

### What To Prepare For Your Own Project

- A project name
- The problem you want to solve
- The target audience
- A success metric
- Raw notes, chat history, meeting notes, or idea fragments
- Any known modules or constraints

### Recommended Beginner Workflow

#### Step 1: Dump In The Messy Information First

1. Fill the project name, audience, type, and success metric.
2. Paste long raw notes into the intake area. They do not need to be perfectly organized.
3. Add the key modules you already know.
4. Add constraints such as deadline, stack limits, budget, or team size.
5. Then click `Generate structure draft`.

#### Step 2: Review The Layered Context Pack

The pack includes:

- mission brief
- module map
- QA checklist
- agent handoff notes
- execution roadmap
- open questions

You do not need to perfect every layer immediately, but you should check for obvious drift.

#### Step 3: Use Strategy Compare Properly

1. Lean, Balanced, and Full are not about “longer is always better”.
2. Lean may be enough for a small feature request.
3. Balanced or Full is usually safer for bigger delivery, collaboration, or long-running work.
4. Also review the gap diagnosis and risk matrix so you know what is still missing.

#### Step 4: Save, Compare, And Export

1. Save a snapshot once the pack looks solid.
2. Keep refining and compare new versions against older ones.
3. Export Markdown or JSON for AI agents, teammates, contractors, or future reuse.

### A Beginner-Friendly Example

Imagine you want to build a simple team task manager:

1. Enter a clear project name.
2. Set the audience to a small team.
3. Paste the rough ideas and pain points from chat.
4. List initial modules such as task list, owner, status, and reminders.
5. Generate the draft and read the open questions first.
6. Fill those gaps before exporting to AI.

### Common Beginner Questions

- Question 1: can I use it with incomplete requirements?
  Yes. The product is meant to turn incomplete notes into a structured draft.
- Question 2: why are there many open questions?
  That usually means the tool is honestly showing where execution would still be unstable.
- Question 3: should I choose Lean or Full?
  Start with Lean for small tasks, and prefer Balanced or Full for real delivery or team collaboration.

### Data And Privacy

- This is a local-first web app and the core workflow runs in the browser.
- It does not require a model key for the main version.
- Snapshots and current data mainly stay in local browser storage, so export important results.

### Run Locally

```bash
python -m http.server 4174
```

Then open `http://127.0.0.1:4174/`.
