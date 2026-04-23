const storageKey = "context-pack-studio-day4-state";

const i18n = {
  zh: {
    eyebrow: "Vibe Coding Context Studio",
    heroTitle: "把模糊需求压缩成可执行的上下文交付包",
    heroText:
      "面向 AI 编程和产品需求沟通的本地优先工作台。它会帮你整理输入、补齐缺口、比较 token 成本，并生成适合交给智能体的分层文档。",
    chipOne: "多步骤工作流",
    chipTwo: "分层上下文打包",
    chipThree: "历史与导出",
    sampleBtn: "加载示例",
    clearBtn: "清空当前",
    scoreLabel: "完整度",
    scoreHint: "还需要更多上下文",
    tokenLabel: "推荐 Token 包",
    tokenHint: "先补齐输入再生成",
    historyLabel: "已保存快照",
    historyHint: "用于对比与回滚",
    questionLabel: "待澄清问题",
    questionHint: "自动从风险和缺口中提炼",
    intakeKicker: "Step 1",
    intakeTitle: "需求录入与边界定义",
    toStructure: "生成结构草稿",
    titleLabel: "项目名称",
    audienceLabel: "目标人群",
    typeLabel: "项目类型",
    successLabel: "成功指标",
    goalLabel: "核心目标",
    notesLabel: "原始需求 / 会议纪要 / 灵感碎片",
    mustHaveLabel: "关键模块",
    urgencyLabel: "交付压力",
    riskLabel: "风险容忍度",
    constraintLabel: "约束条件",
    addConstraint: "添加约束",
    structureKicker: "Step 2",
    structureTitle: "分层上下文包",
    refreshPack: "从录入重新生成",
    toCompare: "查看策略比较",
    missionLayer: "使命简报",
    moduleLayer: "模块地图",
    qaLayer: "验收清单",
    agentLayer: "智能体交接说明",
    executionLayer: "执行路线图",
    questionLayer: "待澄清问题",
    compareKicker: "Step 3",
    compareTitle: "策略比较与缺口诊断",
    toHistory: "进入历史与导出",
    missingTitle: "待补信息",
    riskMatrixTitle: "交付风险矩阵",
    roadmapTitle: "自动执行路线图",
    channelTitle: "交接通道",
    historyKicker: "Step 4",
    historyTitle: "版本历史、对比与导出",
    saveSnapshot: "保存快照",
    copyPack: "复制 Markdown",
    exportMarkdown: "导出 Markdown",
    exportJson: "导出 JSON",
    importJson: "导入 JSON",
    historyListTitle: "已保存快照",
    compareSnapshotTitle: "快照对比",
    previewKicker: "Live Output",
    previewTitle: "交付包预览",
    signalTitle: "上下文信号",
    detectedTitle: "自动识别信号",
    insightTitle: "即时建议",
    steps: [
      { title: "录入", detail: "输入目标、约束和原始想法" },
      { title: "结构", detail: "生成可交给 AI 的分层包" },
      { title: "比较", detail: "权衡 token、风险和缺口" },
      { title: "导出", detail: "保存版本并输出文档" },
    ],
    types: [
      "网站产品",
      "浏览器插件",
      "内部工具",
      "自动化流程",
      "AI 辅助产品",
      "移动端体验",
    ],
    moduleOptions: [
      "数据录入",
      "历史记录",
      "对比视图",
      "导出交付包",
      "验收清单",
      "智能体交接",
      "可视化仪表盘",
      "多步骤流程",
    ],
    urgencyLabels: ["轻松", "可计划", "紧凑", "很急", "火线交付"],
    riskLabels: ["保守", "偏稳", "平衡", "敢试", "激进"],
    missingFallback: "当前信息比较完整，可以进入导出阶段。",
    insights: [
      "如果缺少目标人群和成功指标，AI 往往会生成看起来很完整但偏题的方案。",
      "模块过多时，优先把核心流程、历史记录和导出能力固定下来，再补锦上添花的能力。",
      "高交付压力适合 Lean 包，高风险容忍度适合保留更多实验说明。",
    ],
    compareEmpty: "保存至少一个快照后，这里会出现版本差异和 token 对比。",
    copySuccess: "已复制 Markdown 到剪贴板。",
    saveSuccess: "快照已保存。",
    importSuccess: "JSON 已导入。",
    deleteText: "删除",
    loadText: "载入",
    compareText: "对比",
    sourceBlockTitle: "为什么现在做",
    sourceLines: [
      "灵感来自今天社区里关于 AI 编程文档结构、token 成本和交接效率的讨论。",
      "这个工具把需求澄清、分层文档和 token 预算放进了一个界面里。",
    ],
    channelBuilder: "执行智能体",
    channelReviewer: "审查智能体",
    channelOperator: "交付负责人",
    noDetectedSignals: "原始需求里还没有明显信号，建议补充技术栈、文件范围或交付时间。",
  },
  en: {
    eyebrow: "Vibe Coding Context Studio",
    heroTitle: "Compress fuzzy ideas into shippable context packs",
    heroText:
      "A local-first workspace for AI coding and product handoff. It structures raw inputs, flags missing context, compares token cost, and generates layered handoff docs for agents.",
    chipOne: "Multi-step workflow",
    chipTwo: "Layered context packs",
    chipThree: "History and export",
    sampleBtn: "Load sample",
    clearBtn: "Clear current",
    scoreLabel: "Completeness",
    scoreHint: "More context is still needed",
    tokenLabel: "Recommended token pack",
    tokenHint: "Fill the intake first",
    historyLabel: "Saved snapshots",
    historyHint: "Useful for compare and rollback",
    questionLabel: "Open questions",
    questionHint: "Derived from risk and missing context",
    intakeKicker: "Step 1",
    intakeTitle: "Intake and boundary definition",
    toStructure: "Generate structure draft",
    titleLabel: "Project title",
    audienceLabel: "Audience",
    typeLabel: "Project type",
    successLabel: "Success metric",
    goalLabel: "Core outcome",
    notesLabel: "Raw request / meeting notes / idea fragments",
    mustHaveLabel: "Critical modules",
    urgencyLabel: "Delivery pressure",
    riskLabel: "Risk tolerance",
    constraintLabel: "Constraints",
    addConstraint: "Add constraint",
    structureKicker: "Step 2",
    structureTitle: "Layered context pack",
    refreshPack: "Regenerate from intake",
    toCompare: "Review strategy compare",
    missionLayer: "Mission brief",
    moduleLayer: "Module map",
    qaLayer: "Acceptance checklist",
    agentLayer: "Agent handoff notes",
    executionLayer: "Execution roadmap",
    questionLayer: "Open questions",
    compareKicker: "Step 3",
    compareTitle: "Strategy compare and gap diagnosis",
    toHistory: "Go to history and export",
    missingTitle: "Missing essentials",
    riskMatrixTitle: "Delivery risk matrix",
    roadmapTitle: "Auto-generated roadmap",
    channelTitle: "Handoff channels",
    historyKicker: "Step 4",
    historyTitle: "History, compare, and export",
    saveSnapshot: "Save snapshot",
    copyPack: "Copy Markdown",
    exportMarkdown: "Export Markdown",
    exportJson: "Export JSON",
    importJson: "Import JSON",
    historyListTitle: "Saved snapshots",
    compareSnapshotTitle: "Snapshot compare",
    previewKicker: "Live Output",
    previewTitle: "Pack preview",
    signalTitle: "Context signals",
    detectedTitle: "Detected signals",
    insightTitle: "Instant guidance",
    steps: [
      { title: "Intake", detail: "Capture goals, constraints, and raw notes" },
      { title: "Structure", detail: "Generate layered AI-ready docs" },
      { title: "Compare", detail: "Balance token cost, risk, and gaps" },
      { title: "Export", detail: "Save versions and ship the pack" },
    ],
    types: [
      "Website product",
      "Browser extension",
      "Internal tool",
      "Automation flow",
      "AI-assisted product",
      "Mobile experience",
    ],
    moduleOptions: [
      "Data intake",
      "History",
      "Compare view",
      "Export pack",
      "QA checklist",
      "Agent handoff",
      "Visualization board",
      "Multi-step flow",
    ],
    urgencyLabels: ["Relaxed", "Planned", "Tight", "Urgent", "Fire-drill"],
    riskLabels: ["Conservative", "Careful", "Balanced", "Experimental", "Aggressive"],
    missingFallback: "The intake looks healthy enough to move into export.",
    insights: [
      "Without audience and success metrics, AI often creates polished but misaligned output.",
      "When module count grows, lock the core workflow, history, and export path first.",
      "High delivery pressure favors Lean packs, while higher risk tolerance benefits from more exploratory notes.",
    ],
    compareEmpty: "Save at least one snapshot to see version deltas and token comparisons here.",
    copySuccess: "Markdown copied to clipboard.",
    saveSuccess: "Snapshot saved.",
    importSuccess: "JSON imported.",
    deleteText: "Delete",
    loadText: "Load",
    compareText: "Compare",
    sourceBlockTitle: "Why build this now",
    sourceLines: [
      "The idea comes from same-day community discussions about AI coding docs, token cost, and handoff quality.",
      "This tool combines requirement clarification, layered docs, and token budgeting in one workspace.",
    ],
    channelBuilder: "Builder agent",
    channelReviewer: "Reviewer agent",
    channelOperator: "Delivery owner",
    noDetectedSignals: "No strong signals are visible yet. Add stack, file scope, or delivery timing details.",
  },
};

const defaults = {
  lang: "zh",
  step: 0,
  selectedPreset: "balanced",
  compareId: null,
  draft: {
    title: "",
    audience: "",
    projectType: "网站产品",
    successMetric: "",
    goal: "",
    rawNotes: "",
    mustHaves: [],
    urgency: 3,
    riskTolerance: 3,
    constraints: [],
    overrides: {
      mission: "",
      modules: "",
      qa: "",
      agent: "",
      execution: "",
      questions: "",
    },
  },
  history: [],
};

const sampleDraft = {
  title: "Context Pack Studio",
  audience: "经常用 AI 编程的独立开发者和小团队",
  projectType: "网站产品",
  successMetric: "10 分钟内把模糊需求整理成可执行文档包",
  goal: "把聊天记录、需求碎片和临时想法转成可交付给智能体的上下文包，并且控制 token 成本。",
  rawNotes:
    "最近大家在讨论 Vibe Coding 时，常见问题是提示词越来越长、项目文档越来越乱、不同智能体接手时上下文断层严重。希望做一个本地优先的工具，让人可以先输入原始需求，再生成分层的 brief、模块地图、验收清单和 agent handoff。还要能比较 lean 和 full 两种包的 token 成本，保留历史版本，支持导出 markdown 和 json。",
  mustHaves: ["数据录入", "历史记录", "对比视图", "导出交付包", "验收清单", "智能体交接", "多步骤流程"],
  urgency: 4,
  riskTolerance: 3,
  constraints: ["本地优先", "中英双语", "GitHub Pages 可部署", "界面要有产品感"],
  overrides: {
    mission: "",
    modules: "",
    qa: "",
    agent: "",
    execution: "",
    questions: "",
  },
};

let state = loadState();

const els = {
  langToggle: document.querySelector("#langToggle"),
  sampleBtn: document.querySelector("#sampleBtn"),
  clearBtn: document.querySelector("#clearBtn"),
  stepper: document.querySelector("#stepper"),
  projectTitle: document.querySelector("#projectTitle"),
  audience: document.querySelector("#audience"),
  projectType: document.querySelector("#projectType"),
  successMetric: document.querySelector("#successMetric"),
  goal: document.querySelector("#goal"),
  rawNotes: document.querySelector("#rawNotes"),
  mustHaveOptions: document.querySelector("#mustHaveOptions"),
  urgency: document.querySelector("#urgency"),
  urgencyValue: document.querySelector("#urgencyValue"),
  riskTolerance: document.querySelector("#riskTolerance"),
  riskValue: document.querySelector("#riskValue"),
  constraintInput: document.querySelector("#constraintInput"),
  addConstraintBtn: document.querySelector("#addConstraintBtn"),
  constraintTags: document.querySelector("#constraintTags"),
  presetRow: document.querySelector("#presetRow"),
  missionLayer: document.querySelector("#missionLayer"),
  moduleLayer: document.querySelector("#moduleLayer"),
  qaLayer: document.querySelector("#qaLayer"),
  agentLayer: document.querySelector("#agentLayer"),
  executionLayer: document.querySelector("#executionLayer"),
  questionLayer: document.querySelector("#questionLayer"),
  scoreValue: document.querySelector("#scoreValue"),
  scoreHint: document.querySelector("#scoreHint"),
  tokenValue: document.querySelector("#tokenValue"),
  tokenHint: document.querySelector("#tokenHint"),
  historyValue: document.querySelector("#historyValue"),
  historyHint: document.querySelector("#historyHint"),
  questionValue: document.querySelector("#questionValue"),
  questionHint: document.querySelector("#questionHint"),
  packPreview: document.querySelector("#packPreview"),
  signalBars: document.querySelector("#signalBars"),
  detectedSignals: document.querySelector("#detectedSignals"),
  insightList: document.querySelector("#insightList"),
  missingList: document.querySelector("#missingList"),
  riskMatrix: document.querySelector("#riskMatrix"),
  presetCards: document.querySelector("#presetCards"),
  roadmapList: document.querySelector("#roadmapList"),
  channelList: document.querySelector("#channelList"),
  saveSnapshotBtn: document.querySelector("#saveSnapshotBtn"),
  copyPackBtn: document.querySelector("#copyPackBtn"),
  exportMarkdownBtn: document.querySelector("#exportMarkdownBtn"),
  exportJsonBtn: document.querySelector("#exportJsonBtn"),
  importJsonBtn: document.querySelector("#importJsonBtn"),
  importJsonInput: document.querySelector("#importJsonInput"),
  historyList: document.querySelector("#historyList"),
  snapshotCompare: document.querySelector("#snapshotCompare"),
  nextFromIntake: document.querySelector("#nextFromIntake"),
  nextToCompare: document.querySelector("#nextToCompare"),
  nextToHistory: document.querySelector("#nextToHistory"),
  refreshPackBtn: document.querySelector("#refreshPackBtn"),
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!saved) {
      return structuredClone(defaults);
    }
    return {
      ...structuredClone(defaults),
      ...saved,
      draft: {
        ...structuredClone(defaults.draft),
        ...saved.draft,
        overrides: {
          ...structuredClone(defaults.draft.overrides),
          ...(saved.draft?.overrides || {}),
        },
      },
      history: Array.isArray(saved.history) ? saved.history : [],
    };
  } catch (_error) {
    return structuredClone(defaults);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function t(key) {
  return i18n[state.lang][key];
}

function updateI18n() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = t(key);
  });
  els.langToggle.textContent = state.lang === "zh" ? "EN" : "中文";
}

function renderStepButtons() {
  els.stepper.innerHTML = "";
  t("steps").forEach((step, index) => {
    const button = document.createElement("button");
    button.className = `step-button${state.step === index ? " active" : ""}`;
    button.innerHTML = `<strong>${index + 1}. ${step.title}</strong><span>${step.detail}</span>`;
    button.addEventListener("click", () => {
      state.step = index;
      persistAndRender();
    });
    els.stepper.appendChild(button);
  });

  document.querySelectorAll("[data-step-panel]").forEach((panel) => {
    panel.classList.toggle("hidden", Number(panel.dataset.stepPanel) !== state.step);
  });
}

function renderTypeOptions() {
  const currentValue = state.draft.projectType;
  els.projectType.innerHTML = "";
  t("types").forEach((item, index) => {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    if (currentValue === item || (!currentValue && index === 0)) {
      option.selected = true;
    }
    els.projectType.appendChild(option);
  });
}

function renderInputs() {
  const { draft } = state;
  els.projectTitle.value = draft.title;
  els.audience.value = draft.audience;
  els.successMetric.value = draft.successMetric;
  els.goal.value = draft.goal;
  els.rawNotes.value = draft.rawNotes;
  els.urgency.value = draft.urgency;
  els.riskTolerance.value = draft.riskTolerance;
  renderTypeOptions();

  els.urgencyValue.textContent = t("urgencyLabels")[draft.urgency - 1];
  els.riskValue.textContent = t("riskLabels")[draft.riskTolerance - 1];

  const options = t("moduleOptions");
  const activeLabels = new Set(resolveMustHaveLabels());
  els.mustHaveOptions.innerHTML = "";
  options.forEach((label) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip${activeLabels.has(label) ? " active" : ""}`;
    chip.textContent = label;
    chip.addEventListener("click", () => toggleModule(label));
    els.mustHaveOptions.appendChild(chip);
  });

  els.constraintTags.innerHTML = "";
  draft.constraints.forEach((constraint, index) => {
    const tag = document.createElement("div");
    tag.className = "tag";
    tag.innerHTML = `<span>${constraint}</span><button type="button">×</button>`;
    tag.querySelector("button").addEventListener("click", () => {
      state.draft.constraints.splice(index, 1);
      persistAndRender();
    });
    els.constraintTags.appendChild(tag);
  });
}

function resolveMustHaveLabels() {
  const zhOptions = i18n.zh.moduleOptions;
  const enOptions = i18n.en.moduleOptions;
  return state.draft.mustHaves.map((item) => {
    const zhIndex = zhOptions.indexOf(item);
    if (zhIndex >= 0) {
      return state.lang === "zh" ? item : enOptions[zhIndex];
    }
    const enIndex = enOptions.indexOf(item);
    if (enIndex >= 0) {
      return state.lang === "zh" ? zhOptions[enIndex] : item;
    }
    return item;
  });
}

function toggleModule(label) {
  const zhOptions = i18n.zh.moduleOptions;
  const enOptions = i18n.en.moduleOptions;
  const normalized = state.lang === "zh" ? label : zhOptions[enOptions.indexOf(label)];
  const existing = state.draft.mustHaves.indexOf(normalized);
  if (existing >= 0) {
    state.draft.mustHaves.splice(existing, 1);
  } else {
    state.draft.mustHaves.push(normalized);
  }
  persistAndRender();
}

function uniqueStrings(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function extractDetectedSignals(draft) {
  const notes = [draft.rawNotes, draft.goal, draft.successMetric, draft.constraints.join(" ")].join(" ");
  const matches = [];
  const signalGroups = [
    [/react/gi, "React"],
    [/vue/gi, "Vue"],
    [/python|fastapi|django/gi, "Python"],
    [/java|spring/gi, "Java"],
    [/chrome extension|browser extension|插件/gi, state.lang === "zh" ? "浏览器插件" : "Browser extension"],
    [/api|后端|backend/gi, state.lang === "zh" ? "后端接口" : "Backend API"],
    [/dashboard|仪表盘/gi, state.lang === "zh" ? "仪表盘" : "Dashboard"],
    [/export|导出/gi, state.lang === "zh" ? "导出能力" : "Export workflow"],
    [/history|历史/gi, state.lang === "zh" ? "历史记录" : "History tracking"],
  ];

  signalGroups.forEach(([pattern, label]) => {
    if (pattern.test(notes)) {
      matches.push(label);
    }
  });

  const fileMatches = notes.match(/[\w./-]+\.(js|ts|tsx|jsx|py|java|md|json|vue|css|html)/gi) || [];
  fileMatches.slice(0, 4).forEach((item) => matches.push(item));

  const timelineMatches = notes.match(/\d+\s*(天|周|月|days?|weeks?|months?)/gi) || [];
  timelineMatches.slice(0, 3).forEach((item) => matches.push(item));

  return uniqueStrings(matches);
}

function buildExecutionRoadmap(draft) {
  const moduleList = draft.mustHaves.length ? draft.mustHaves : [state.lang === "zh" ? "补齐核心模块" : "Define core modules"];
  const firstWave = moduleList.slice(0, 2).join(" / ");
  const secondWave = moduleList.slice(2, 5).join(" / ") || (state.lang === "zh" ? "历史与导出" : "History and export");
  return state.lang === "zh"
    ? [
        {
          title: "阶段 1：锁边界",
          detail: `先确认目标人群、成功指标和约束，固定本次只做 ${firstWave}。`
        },
        {
          title: "阶段 2：主流程落地",
          detail: `围绕 ${firstWave} 做最短可用链路，避免先做边角功能。`
        },
        {
          title: "阶段 3：补协作能力",
          detail: `补上 ${secondWave}，让项目具备历史、比较或导出能力。`
        },
        {
          title: "阶段 4：交付与验收",
          detail: `按 ${draft.successMetric || "可衡量结果"} 回看，并输出 handoff 与验收说明。`
        }
      ]
    : [
        {
          title: "Phase 1: lock the boundary",
          detail: `Confirm audience, success metric, and constraints, then limit the scope to ${firstWave}.`
        },
        {
          title: "Phase 2: ship the core flow",
          detail: `Build the shortest usable path around ${firstWave} before polishing extras.`
        },
        {
          title: "Phase 3: add collaboration support",
          detail: `Add ${secondWave} so the project carries history, compare, or export strength.`
        },
        {
          title: "Phase 4: handoff and acceptance",
          detail: `Review against ${draft.successMetric || "a measurable outcome"} and output handoff plus QA notes.`
        }
      ];
}

function buildChannelCards(draft, analysis) {
  const missingLead = analysis.missing[0] || t("missingFallback");
  return state.lang === "zh"
    ? [
        {
          title: t("channelBuilder"),
          detail: `重点读取使命简报与模块地图，先完成 ${draft.mustHaves.slice(0, 3).join(" / ") || "主流程"}。`
        },
        {
          title: t("channelReviewer"),
          detail: `重点检查成功指标、交付风险和“${missingLead}”是否已经被补齐。`
        },
        {
          title: t("channelOperator"),
          detail: `负责导出 Markdown、保存快照，并把执行路线图同步给下一位协作者。`
        }
      ]
    : [
        {
          title: t("channelBuilder"),
          detail: `Read the mission brief and module map first, then build ${draft.mustHaves.slice(0, 3).join(" / ") || "the core flow"}.`
        },
        {
          title: t("channelReviewer"),
          detail: `Check the success metric, delivery risk, and whether "${missingLead}" has been resolved.`
        },
        {
          title: t("channelOperator"),
          detail: `Export Markdown, save a snapshot, and pass the roadmap to the next collaborator.`
        }
      ];
}

function analyzeDraft() {
  const { draft } = state;
  const filledFields = [
    draft.title,
    draft.audience,
    draft.goal,
    draft.rawNotes,
    draft.successMetric,
    draft.projectType,
  ].filter((value) => String(value).trim()).length;
  const modulesScore = Math.min(draft.mustHaves.length, 5);
  const constraintsScore = Math.min(draft.constraints.length, 4);
  const notesWords = draft.rawNotes.trim().split(/\s+/).filter(Boolean).length;
  const score = Math.min(
    100,
    Math.round((filledFields / 6) * 55 + (modulesScore / 5) * 25 + (constraintsScore / 4) * 10 + Math.min(notesWords, 80) / 8),
  );
  const missing = [];
  if (!draft.title.trim()) missing.push(state.lang === "zh" ? "项目名称还不清晰。" : "The project title is still unclear.");
  if (!draft.audience.trim()) missing.push(state.lang === "zh" ? "缺少明确目标人群。" : "The target audience is missing.");
  if (!draft.successMetric.trim()) missing.push(state.lang === "zh" ? "还没有成功指标。" : "There is no success metric yet.");
  if (draft.mustHaves.length < 3) missing.push(state.lang === "zh" ? "关键模块少于 3 个，工作流可能太薄。" : "Fewer than 3 key modules are selected, so the workflow may stay too thin.");
  if (draft.constraints.length === 0) missing.push(state.lang === "zh" ? "没有约束条件，容易让执行发散。" : "There are no constraints, which may let execution drift.");
  if (notesWords < 25) missing.push(state.lang === "zh" ? "原始需求太短，建议补上真实场景和限制。" : "The raw notes are too short. Add real scenarios and constraints.");

  const questions = [];
  if (!draft.audience.trim()) questions.push(state.lang === "zh" ? "目标人群是谁，最先服务哪类用户？" : "Who is the target audience and who should be served first?");
  if (!draft.successMetric.trim()) questions.push(state.lang === "zh" ? "这次交付成功的可衡量标准是什么？" : "What measurable outcome defines success for this delivery?");
  if (draft.mustHaves.length > 4) questions.push(state.lang === "zh" ? "如果时间不够，哪些模块可以延后？" : "If time gets tight, which modules can be delayed?");
  if (draft.constraints.length === 0) questions.push(state.lang === "zh" ? "有哪些不能碰的约束，例如技术、时间或部署边界？" : "Which hard constraints matter, such as stack, timeline, or deployment boundaries?");
  if (draft.urgency >= 4) questions.push(state.lang === "zh" ? "当前是否需要拆成里程碑交付，避免一次性做太满？" : "Should this be split into milestones to avoid overcommitting?");
  if (notesWords < 25) questions.push(state.lang === "zh" ? "能否补一段真实使用场景或失败案例？" : "Can you add a real usage scenario or failure case?");

  const baseTokens = Math.max(260, notesWords * 3 + draft.mustHaves.length * 70 + draft.constraints.length * 30);
  const presets = {
    lean: Math.round(baseTokens * 0.78),
    balanced: Math.round(baseTokens * 1.08),
    full: Math.round(baseTokens * 1.46),
  };
  const riskSeries = [
    {
      label: state.lang === "zh" ? "需求漂移" : "Scope drift",
      value: Math.min(96, 20 + (6 - draft.riskTolerance) * 10 + Math.max(0, 3 - draft.constraints.length) * 8),
    },
    {
      label: state.lang === "zh" ? "交接断层" : "Handoff gaps",
      value: Math.min(96, 28 + Math.max(0, 4 - draft.mustHaves.length) * 11),
    },
    {
      label: state.lang === "zh" ? "Token 失控" : "Token sprawl",
      value: Math.min(96, 24 + draft.urgency * 7 + Math.max(0, notesWords - 120) / 3),
    },
  ];
  const signals = [
    {
      label: state.lang === "zh" ? "目标清晰度" : "Goal clarity",
      value: Math.min(100, filledFields * 15 + (draft.successMetric ? 10 : 0)),
    },
    {
      label: state.lang === "zh" ? "工作流厚度" : "Workflow depth",
      value: Math.min(100, draft.mustHaves.length * 13),
    },
    {
      label: state.lang === "zh" ? "执行护栏" : "Execution guardrails",
      value: Math.min(100, draft.constraints.length * 18),
    },
  ];
  const detectedSignals = extractDetectedSignals(draft);
  const roadmap = buildExecutionRoadmap(draft);
  const channels = buildChannelCards(draft, { missing });
  return { score, missing, questions, presets, riskSeries, signals, detectedSignals, roadmap, channels };
}

function generatePack() {
  const { draft } = state;
  const analysis = analyzeDraft();
  const moduleList = draft.mustHaves.length ? draft.mustHaves : [state.lang === "zh" ? "补齐核心模块" : "Add core modules"];
  const constraints = draft.constraints.length ? draft.constraints.join(" / ") : state.lang === "zh" ? "待补充" : "TBD";
  const presetTitle = state.selectedPreset;
  const labels = {
    lean: state.lang === "zh" ? "精简包" : "Lean Pack",
    balanced: state.lang === "zh" ? "平衡包" : "Balanced Pack",
    full: state.lang === "zh" ? "完整包" : "Full Pack",
  };

  const generated = {
    mission:
      state.lang === "zh"
        ? `项目：${draft.title || "未命名项目"}\n目标人群：${draft.audience || "待补充"}\n项目类型：${draft.projectType}\n核心目标：${draft.goal || "待补充"}\n成功指标：${draft.successMetric || "待补充"}\n当前建议：优先使用 ${labels[presetTitle]}，预估上下文规模 ${analysis.presets[presetTitle]} tokens。`
        : `Project: ${draft.title || "Untitled project"}\nAudience: ${draft.audience || "TBD"}\nType: ${draft.projectType}\nOutcome: ${draft.goal || "TBD"}\nSuccess metric: ${draft.successMetric || "TBD"}\nRecommended path: start with the ${labels[presetTitle]} at roughly ${analysis.presets[presetTitle]} tokens.`,
    modules:
      state.lang === "zh"
        ? moduleList.map((item, index) => `${index + 1}. ${item}`).join("\n") +
          `\n\n约束条件：${constraints}\n交付压力：${t("urgencyLabels")[draft.urgency - 1]}\n风险容忍度：${t("riskLabels")[draft.riskTolerance - 1]}`
        : moduleList.map((item, index) => `${index + 1}. ${item}`).join("\n") +
          `\n\nConstraints: ${constraints}\nDelivery pressure: ${t("urgencyLabels")[draft.urgency - 1]}\nRisk tolerance: ${t("riskLabels")[draft.riskTolerance - 1]}`,
    qa:
      state.lang === "zh"
        ? [
            "- 是否存在清晰的主流程和次流程。",
            "- 是否能在 10 分钟内理解目标与边界。",
            "- 是否有历史、对比、导出或持久化能力。",
            "- 是否具备双语切换、视觉层次和足够交互。",
            `- 是否满足成功指标：${draft.successMetric || "待补充"}`,
          ].join("\n")
        : [
            "- Verify the primary and secondary workflows are explicit.",
            "- Confirm a new contributor can understand the goal and boundaries in under 10 minutes.",
            "- Ensure there is history, compare, export, or persistence support.",
            "- Validate bilingual switching, visual hierarchy, and interaction depth.",
            `- Check the success metric: ${draft.successMetric || "TBD"}`,
          ].join("\n"),
    agent:
      state.lang === "zh"
        ? `交接重点：\n- 先阅读使命简报，再锁定关键模块。\n- 不要新增超出目标的花哨功能。\n- 先完成主流程，再补边缘体验。\n- 若 token 预算紧张，优先保留 brief、模块地图、验收清单。\n\n原始需求摘要：\n${draft.rawNotes || "待补充原始需求"}`
        : `Handoff priorities:\n- Read the mission brief first, then lock the key modules.\n- Avoid feature creep beyond the stated outcome.\n- Finish the core flow before polishing edge cases.\n- If token budget is tight, keep the brief, module map, and QA list first.\n\nRaw request summary:\n${draft.rawNotes || "Add raw notes here."}`,
    execution:
      state.lang === "zh"
        ? analysis.roadmap.map((item) => `- ${item.title}：${item.detail}`).join("\n")
        : analysis.roadmap.map((item) => `- ${item.title}: ${item.detail}`).join("\n"),
    questions:
      state.lang === "zh"
        ? (analysis.questions.length ? analysis.questions : [t("missingFallback")]).map((item) => `- ${item}`).join("\n")
        : (analysis.questions.length ? analysis.questions : [t("missingFallback")]).map((item) => `- ${item}`).join("\n"),
  };

  return {
    mission: state.draft.overrides.mission || generated.mission,
    modules: state.draft.overrides.modules || generated.modules,
    qa: state.draft.overrides.qa || generated.qa,
    agent: state.draft.overrides.agent || generated.agent,
    execution: state.draft.overrides.execution || generated.execution,
    questions: state.draft.overrides.questions || generated.questions,
  };
}

function renderPresetRow(analysis) {
  const presetInfo = {
    lean: {
      name: state.lang === "zh" ? "精简包" : "Lean",
      desc: state.lang === "zh" ? "适合赶工或对齐方向" : "Best for quick alignment and rush delivery",
    },
    balanced: {
      name: state.lang === "zh" ? "平衡包" : "Balanced",
      desc: state.lang === "zh" ? "默认推荐，信息量与成本更均衡" : "Default recommendation with better detail/cost balance",
    },
    full: {
      name: state.lang === "zh" ? "完整包" : "Full",
      desc: state.lang === "zh" ? "适合复杂项目和多智能体协作" : "Best for complex builds and multi-agent handoff",
    },
  };
  els.presetRow.innerHTML = "";
  Object.entries(presetInfo).forEach(([key, value]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chip${state.selectedPreset === key ? " active" : ""}`;
    button.innerHTML = `<strong>${value.name}</strong><span>${value.desc}</span>`;
    button.addEventListener("click", () => {
      state.selectedPreset = key;
      persistAndRender();
    });
    els.presetRow.appendChild(button);
  });

  els.presetCards.innerHTML = "";
  Object.entries(presetInfo).forEach(([key, value]) => {
    const card = document.createElement("article");
    card.className = `strategy-card${state.selectedPreset === key ? " active" : ""}`;
    const recommendation =
      key === "balanced"
        ? state.lang === "zh"
          ? "适合大多数今天要开做的实用项目。"
          : "Fits most practical projects you want to start today."
        : key === "lean"
          ? state.lang === "zh"
            ? "更适合先做方向验证，再补深度。"
            : "Better when speed matters more than completeness."
          : state.lang === "zh"
            ? "适合高复杂度、多模块、多角色协作。"
            : "Best for high complexity, many modules, and multi-role collaboration.";
    card.innerHTML = `
      <header>
        <strong>${value.name}</strong>
        <span>${value.desc}</span>
      </header>
      <span class="token-number">${analysis.presets[key]}</span>
      <div>${state.lang === "zh" ? "预计 tokens" : "estimated tokens"}</div>
      <p>${recommendation}</p>
    `;
    card.addEventListener("click", () => {
      state.selectedPreset = key;
      persistAndRender();
    });
    els.presetCards.appendChild(card);
  });
}

function renderPack() {
  const analysis = analyzeDraft();
  const pack = generatePack();
  els.missionLayer.value = pack.mission;
  els.moduleLayer.value = pack.modules;
  els.qaLayer.value = pack.qa;
  els.agentLayer.value = pack.agent;
  els.executionLayer.value = pack.execution;
  els.questionLayer.value = pack.questions;

  els.scoreValue.textContent = `${analysis.score}%`;
  els.scoreHint.textContent =
    analysis.score >= 82
      ? state.lang === "zh"
        ? "已经具备较强的执行信息密度"
        : "The draft is dense enough to execute confidently"
      : state.lang === "zh"
        ? "还建议继续补充输入"
        : "More inputs would still improve execution";

  els.tokenValue.textContent = analysis.presets[state.selectedPreset];
  els.tokenHint.textContent =
    state.selectedPreset === "lean"
      ? state.lang === "zh"
        ? "适合今天先落地 MVP"
        : "Good for shipping an MVP today"
      : state.selectedPreset === "balanced"
        ? state.lang === "zh"
          ? "默认建议，兼顾清晰与成本"
          : "Recommended default with better clarity/cost balance"
        : state.lang === "zh"
          ? "适合复杂交接与多人协作"
          : "Best for complex handoff and multi-role collaboration";
  els.historyValue.textContent = String(state.history.length);
  els.questionValue.textContent = String(analysis.questions.length);

  renderPresetRow(analysis);

  const missingItems = analysis.missing.length ? analysis.missing : [t("missingFallback")];
  els.missingList.innerHTML = missingItems.map((item) => `<li>${item}</li>`).join("");
  els.insightList.innerHTML = t("insights").map((item) => `<li>${item}</li>`).join("");

  els.riskMatrix.innerHTML = "";
  analysis.riskSeries.forEach((risk) => {
    const row = document.createElement("article");
    row.className = "risk-item";
    row.innerHTML = `
      <header><strong>${risk.label}</strong><span>${Math.round(risk.value)}%</span></header>
      <div class="risk-bar"><div class="risk-fill" style="width:${risk.value}%"></div></div>
    `;
    els.riskMatrix.appendChild(row);
  });

  els.signalBars.innerHTML = "";
  analysis.signals.forEach((signal) => {
    const row = document.createElement("article");
    row.className = "signal-item";
    row.innerHTML = `
      <header><strong>${signal.label}</strong><span>${Math.round(signal.value)}%</span></header>
      <div class="signal-track"><div class="signal-fill" style="width:${signal.value}%"></div></div>
    `;
    els.signalBars.appendChild(row);
  });

  els.detectedSignals.innerHTML = "";
  const detectedSignals = analysis.detectedSignals.length ? analysis.detectedSignals : [t("noDetectedSignals")];
  detectedSignals.forEach((item) => {
    const row = document.createElement("article");
    row.innerHTML = `<strong>${item}</strong>`;
    els.detectedSignals.appendChild(row);
  });

  els.roadmapList.innerHTML = "";
  analysis.roadmap.forEach((item) => {
    const row = document.createElement("article");
    row.innerHTML = `
      <header><strong>${item.title}</strong></header>
      <p>${item.detail}</p>
    `;
    els.roadmapList.appendChild(row);
  });

  els.channelList.innerHTML = "";
  analysis.channels.forEach((item) => {
    const row = document.createElement("article");
    row.innerHTML = `
      <header><strong>${item.title}</strong></header>
      <p>${item.detail}</p>
    `;
    els.channelList.appendChild(row);
  });

  els.packPreview.textContent = buildMarkdown(pack, analysis);
}

function buildMarkdown(pack, analysis) {
  const { draft } = state;
  const presetLabel =
    state.selectedPreset === "lean"
      ? state.lang === "zh"
        ? "精简包"
        : "Lean Pack"
      : state.selectedPreset === "balanced"
        ? state.lang === "zh"
          ? "平衡包"
          : "Balanced Pack"
        : state.lang === "zh"
          ? "完整包"
          : "Full Pack";
  const sources = t("sourceLines").map((line) => `- ${line}`).join("\n");
  return `# ${draft.title || (state.lang === "zh" ? "未命名项目" : "Untitled project")}

## ${state.lang === "zh" ? "推荐方案" : "Recommended Pack"}
- ${presetLabel}
- ${state.lang === "zh" ? "预估 Token" : "Estimated tokens"}: ${analysis.presets[state.selectedPreset]}
- ${state.lang === "zh" ? "完整度" : "Completeness"}: ${analysis.score}%

## ${state.lang === "zh" ? "使命简报" : "Mission Brief"}
${pack.mission}

## ${state.lang === "zh" ? "模块地图" : "Module Map"}
${pack.modules}

## ${state.lang === "zh" ? "验收清单" : "Acceptance Checklist"}
${pack.qa}

## ${state.lang === "zh" ? "智能体交接" : "Agent Handoff"}
${pack.agent}

## ${state.lang === "zh" ? "执行路线图" : "Execution Roadmap"}
${pack.execution}

## ${state.lang === "zh" ? "待澄清问题" : "Open Questions"}
${pack.questions}

## ${t("sourceBlockTitle")}
${sources}
`;
}

function renderHistory() {
  els.historyList.innerHTML = "";
  if (!state.history.length) {
    els.historyList.innerHTML = `<div class="history-item"><p>${t("compareEmpty")}</p></div>`;
  }
  state.history
    .slice()
    .reverse()
    .forEach((entry) => {
      const item = document.createElement("article");
      item.className = "history-item";
      item.innerHTML = `
        <header>
          <div>
            <strong>${entry.draft.title || (state.lang === "zh" ? "未命名快照" : "Untitled snapshot")}</strong>
            <div>${new Date(entry.savedAt).toLocaleString()}</div>
          </div>
          <span>${entry.selectedPreset}</span>
        </header>
        <div>${entry.draft.goal || ""}</div>
        <div class="history-actions">
          <button type="button" class="button ghost history-load">${t("loadText")}</button>
          <button type="button" class="button ghost history-compare">${t("compareText")}</button>
          <button type="button" class="button ghost history-delete">${t("deleteText")}</button>
        </div>
      `;
      item.querySelector(".history-load").addEventListener("click", () => {
        state.draft = structuredClone(entry.draft);
        state.selectedPreset = entry.selectedPreset;
        state.step = 1;
        persistAndRender();
      });
      item.querySelector(".history-compare").addEventListener("click", () => {
        state.compareId = entry.id;
        persistAndRender();
      });
      item.querySelector(".history-delete").addEventListener("click", () => {
        state.history = state.history.filter((historyEntry) => historyEntry.id !== entry.id);
        if (state.compareId === entry.id) {
          state.compareId = null;
        }
        persistAndRender();
      });
      els.historyList.appendChild(item);
    });

  const compareEntry = state.history.find((item) => item.id === state.compareId);
  if (!compareEntry) {
    els.snapshotCompare.innerHTML = `<p>${t("compareEmpty")}</p>`;
    return;
  }

  const currentAnalysis = analyzeDraft();
  const compareTitle = compareEntry.draft.title || (state.lang === "zh" ? "未命名快照" : "Untitled snapshot");
  const tokenDelta = currentAnalysis.presets[state.selectedPreset] - compareEntry.analysis.presets[compareEntry.selectedPreset];
  const scoreDelta = currentAnalysis.score - compareEntry.analysis.score;
  els.snapshotCompare.innerHTML = `
    <strong>${compareTitle}</strong>
    <p>${state.lang === "zh" ? "当前版本与该快照相比：" : "Compared with this snapshot:"}</p>
    <ul class="bullet-list">
      <li>${state.lang === "zh" ? "完整度变化" : "Completeness delta"}: ${scoreDelta >= 0 ? "+" : ""}${scoreDelta}%</li>
      <li>${state.lang === "zh" ? "Token 变化" : "Token delta"}: ${tokenDelta >= 0 ? "+" : ""}${tokenDelta}</li>
      <li>${state.lang === "zh" ? "模块数量变化" : "Module count delta"}: ${state.draft.mustHaves.length - compareEntry.draft.mustHaves.length}</li>
      <li>${state.lang === "zh" ? "约束数量变化" : "Constraint delta"}: ${state.draft.constraints.length - compareEntry.draft.constraints.length}</li>
    </ul>
  `;
}

function persistAndRender() {
  saveState();
  render();
}

function render() {
  updateI18n();
  renderStepButtons();
  renderInputs();
  renderPack();
  renderHistory();
}

function attachListeners() {
  els.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    persistAndRender();
  });

  els.sampleBtn.addEventListener("click", () => {
    state.draft = structuredClone(sampleDraft);
    state.selectedPreset = "balanced";
    state.step = 1;
    persistAndRender();
  });

  els.clearBtn.addEventListener("click", () => {
    state.draft = structuredClone(defaults.draft);
    state.compareId = null;
    state.step = 0;
    persistAndRender();
  });

  [
    ["projectTitle", "title"],
    ["audience", "audience"],
    ["successMetric", "successMetric"],
    ["goal", "goal"],
    ["rawNotes", "rawNotes"],
  ].forEach(([elementKey, field]) => {
    els[elementKey].addEventListener("input", (event) => {
      state.draft[field] = event.target.value;
      persistAndRender();
    });
  });

  els.projectType.addEventListener("change", (event) => {
    state.draft.projectType = event.target.value;
    persistAndRender();
  });

  els.urgency.addEventListener("input", (event) => {
    state.draft.urgency = Number(event.target.value);
    persistAndRender();
  });

  els.riskTolerance.addEventListener("input", (event) => {
    state.draft.riskTolerance = Number(event.target.value);
    persistAndRender();
  });

  els.addConstraintBtn.addEventListener("click", () => {
    const value = els.constraintInput.value.trim();
    if (!value) return;
    state.draft.constraints.push(value);
    els.constraintInput.value = "";
    persistAndRender();
  });

  els.constraintInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      els.addConstraintBtn.click();
    }
  });

  [
    ["missionLayer", "mission"],
    ["moduleLayer", "modules"],
    ["qaLayer", "qa"],
    ["agentLayer", "agent"],
    ["executionLayer", "execution"],
    ["questionLayer", "questions"],
  ].forEach(([elementKey, field]) => {
    els[elementKey].addEventListener("input", (event) => {
      state.draft.overrides[field] = event.target.value;
      saveState();
      els.packPreview.textContent = buildMarkdown(generatePack(), analyzeDraft());
    });
  });

  els.refreshPackBtn.addEventListener("click", () => {
    state.draft.overrides = structuredClone(defaults.draft.overrides);
    persistAndRender();
  });

  els.nextFromIntake.addEventListener("click", () => {
    state.step = 1;
    persistAndRender();
  });

  els.nextToCompare.addEventListener("click", () => {
    state.step = 2;
    persistAndRender();
  });

  els.nextToHistory.addEventListener("click", () => {
    state.step = 3;
    persistAndRender();
  });

  els.saveSnapshotBtn.addEventListener("click", () => {
    const analysis = analyzeDraft();
    state.history.push({
      id: crypto.randomUUID(),
      savedAt: new Date().toISOString(),
      selectedPreset: state.selectedPreset,
      draft: structuredClone(state.draft),
      analysis,
    });
    persistAndRender();
    window.alert(t("saveSuccess"));
  });

  els.copyPackBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(els.packPreview.textContent);
    window.alert(t("copySuccess"));
  });

  els.exportMarkdownBtn.addEventListener("click", () => {
    downloadBlob(`${slugify(state.draft.title || "context-pack")}.md`, els.packPreview.textContent, "text/markdown;charset=utf-8");
  });

  els.exportJsonBtn.addEventListener("click", () => {
    downloadBlob(
      `${slugify(state.draft.title || "context-pack")}.json`,
      JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2),
      "application/json;charset=utf-8",
    );
  });

  els.importJsonBtn.addEventListener("click", () => {
    els.importJsonInput.click();
  });

  els.importJsonInput.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = JSON.parse(text);
    state = {
      ...state,
      ...parsed,
      history: Array.isArray(parsed.history) ? parsed.history : [],
      draft: {
        ...structuredClone(defaults.draft),
        ...(parsed.draft || {}),
        overrides: {
          ...structuredClone(defaults.draft.overrides),
          ...(parsed.draft?.overrides || {}),
        },
      },
    };
    persistAndRender();
    window.alert(t("importSuccess"));
  });
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function downloadBlob(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function hydrateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("demo") === "sample") {
    state.draft = structuredClone(sampleDraft);
    state.selectedPreset = params.get("preset") || "balanced";
    state.step = Number(params.get("step") || 1);
    if (params.get("history") === "1") {
      const snapshotDraft = structuredClone(sampleDraft);
      snapshotDraft.goal = "先做一个更轻量的上下文整理器，再扩展为完整交付包工作台。";
      snapshotDraft.mustHaves = ["数据录入", "导出交付包", "多步骤流程"];
      snapshotDraft.constraints = ["本地优先", "先做 MVP"];
      const previousState = state;
      state = {
        ...state,
        draft: snapshotDraft,
        selectedPreset: "lean",
      };
      const snapshotAnalysis = analyzeDraft();
      state = {
        ...previousState,
        draft: structuredClone(sampleDraft),
        selectedPreset: params.get("preset") || "balanced",
        history: [
          {
            id: "demo-history-1",
            savedAt: new Date("2026-04-22T09:15:00+08:00").toISOString(),
            selectedPreset: "lean",
            draft: snapshotDraft,
            analysis: snapshotAnalysis,
          },
        ],
        compareId: "demo-history-1",
      };
    }
  }
  if (params.get("lang") === "en") {
    state.lang = "en";
  }
}

hydrateFromUrl();
attachListeners();
render();
