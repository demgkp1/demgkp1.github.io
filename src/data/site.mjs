export const SITE = {
  meta: {
    siteUrl: "https://demgkp1.github.io",
    author: "Deng Kangpu",
    handle: "demgkp1",
    email: "demgkp1@gmail.com",
    githubUrl: "https://github.com/demgkp1",
    reposUrl: "https://github.com/demgkp1?tab=repositories",
    verifiedDate: "2026-12-17",
    titleZh: "Deng Kangpu — 中山大学深圳校区 · 系统工程与开源",
    titleEn: "Deng Kangpu — Sun Yat-sen University (Shenzhen) · Systems & Open Source",
    descZh: "Deng Kangpu（demgkp1），中山大学深圳校区在读学生：AI Agent 工具链、Linux 桌面系统、嵌入式与具身智能。开放工程实习、开源共建与技术交流。",
    descEn: "Deng Kangpu (demgkp1), student at Sun Yat-sen University (Shenzhen): AI Agent tooling, Linux desktop systems, embedded & embodied AI. Open to engineering internships, open-source collaboration, and technical exchange."
  },

  nav: [
    { href: "#featured", zh: "精选", en: "Featured" },
    { href: "#gallery", zh: "画廊", en: "Gallery" },
    { href: "#notes", zh: "笔记", en: "Notes" },
    { href: "#projects", zh: "全部项目", en: "Projects" },
    { href: "#about", zh: "关于", en: "About" },
    { href: "#contact", zh: "联系", en: "Contact" }
  ],

  hero: {
    idBadgeZh: "中山大学深圳校区在读 · demgkp1",
    idBadgeEn: "Sun Yat-sen University, Shenzhen Campus · demgkp1",
    h1Line1Zh: "以系统工程，",
    h1Line1En: "Systems engineering that connects",
    h1Line2Zh: "连接智能体与物理世界。",
    h1Line2En: "agents with the physical world.",
    subZh: "从多智能体编排到 Linux 桌面终端，从具身智能真机闭环到鸿蒙嵌入式学习平台。开放工程实习、开源共建与技术交流。",
    subEn: "I build across multi-agent orchestration, native Linux desktop terminals, real-robot embodied AI, and an offline HarmonyOS embedded-learning platform. Open to engineering internships, open-source collaboration, and technical exchange.",
    ctaPrimaryZh: "浏览核心项目",
    ctaPrimaryEn: "Browse core projects",
    ctaSecondaryZh: "交流与实习合作",
    ctaSecondaryEn: "Internships & collaboration",
    lines: [
      { zh: "AI Agent 工具链", en: "AI Agent Tooling" },
      { zh: "原生桌面系统", en: "Native Desktop Systems" },
      { zh: "嵌入式与具身智能", en: "Embedded & Embodied AI" },
      { zh: "视觉架构研究", en: "Vision Architecture Research" }
    ],
    orch: {
      barTitle: "BatonHook — lifecycle hooks",
      projectId: "BatonHook",
      ctaZh: "代表作示意 · 查看详情",
      ctaEn: "Featured work · Details",
      flagship: {
        tagZh: "旗舰模型",
        tagEn: "FLAGSHIP MODEL",
        titleZh: "架构与基准实现",
        titleEn: "Architecture & reference code",
        descZh: "只做最需要判断力的部分：定架构、写基准、做裁决。",
        descEn: "Only the work that needs the most judgment: architecture, reference implementation, arbitration."
      },
      workers: [
        {
          tag: "WORKER",
          titleZh: "探索",
          titleEn: "Explore",
          descZh: "代码库侦察与方案比对",
          descEn: "Codebase reconnaissance and option comparison"
        },
        {
          tag: "WORKER",
          titleZh: "外围实现",
          titleEn: "Peripheral work",
          descZh: "样板、胶水与重复劳动",
          descEn: "Boilerplate, glue code, repetitive labor"
        },
        {
          tag: "WORKER",
          titleZh: "测试验证",
          titleEn: "Verify",
          descZh: "跑测试、查回归、给证据",
          descEn: "Run tests, hunt regressions, bring evidence"
        }
      ],
      foot: {
        ver: "v1.1.1",
        date: "2026-12-25",
        capZh: "7 后端外部 Agent 调度 · 本地大模型运行时 · 扇出硬顶 10",
        capEn: "7-backend external agent dispatch · local LLM runtime · fan-out cap 10",
        pkgZh: "5 个平台包",
        pkgEn: "5 platform packages"
      }
    }
  },

  stats: [
    {
      value: "8",
      zh: "公开开源仓库",
      en: "Public open-source repositories"
    },
    {
      value: "670+",
      zh: "自动化测试与校验（Pankin 459 · BatonHook 117 · EmbedLab 94）",
      en: "Automated tests & checks across projects"
    },
    {
      value: "4",
      zh: "已发版开源产品（GitHub Releases）",
      en: "Shipped products with GitHub Releases"
    },
    {
      value: "SYSU",
      zh: "中山大学 · 深圳校区",
      en: "Sun Yat-sen University · Shenzhen Campus"
    }
  ],

  about: {
    eyebrowZh: "关于我",
    eyebrowEn: "ABOUT",
    headingZh: "中山大学深圳校区在读学生，偏爱直面底层协议、在真实环境里稳定跑通的系统工程。",
    headingEn: "Student at Sun Yat-sen University (Shenzhen Campus) who prefers systems engineering that faces low-level protocols head-on and runs reliably in the real world.",
    openBadgeZh: "开放工程实习与合作",
    openBadgeEn: "Open to internships & collaboration",
    chips: [
      { zh: "中山大学 · 深圳校区", en: "Sun Yat-sen Univ. · Shenzhen" },
      { zh: "GitHub @demgkp1", en: "GitHub @demgkp1" },
      { zh: "AI Agent · Linux · Embodied AI", en: "AI Agent · Linux · Embodied AI" },
      { zh: "开源与系统工程", en: "Open source & systems" }
    ],
    paragraphs: [
      {
        zh: "为 AI 编程工作台构建零依赖生命周期编排引擎；在 Ubuntu Wayland 上打造原生效率终端与 GNOME 50 桌面外壳；在 AMD ROCm 上跑通工业机械臂 SmolVLA 真机抓取，也做 HarmonyOS NEXT 离线应用。我习惯用强类型约束、自动化测试与清晰边界，把想法做成能长期演进的开源软件。",
        en: "From a zero-dependency lifecycle orchestration engine for AI coding workbenches, to a native productivity terminal and GNOME 50 desktop shell on Ubuntu Wayland, to SmolVLA real-robot grasping on AMD ROCm and an offline HarmonyOS NEXT app — I build ideas into open-source software that can evolve for years, with strict invariants, automated tests, and clean boundaries."
      },
      {
        zh: "我重审美，也重工程纪律。审美落在 Pankin 的 <b>Graphite Glass</b> 设计系统与 AGY Guise 的 11 套主题里；纪律落在生命周期 hook 的物理守门、测试门禁与诚实标注的能力边界上。好看和可靠，在我这里可以兼得。",
        en: "I care about both aesthetics and engineering discipline. The aesthetics live in Pankin’s <b>Graphite Glass</b> design system and AGY Guise’s 11 themes; the discipline lives in hook-enforced guardrails, test gates, and honestly labeled capability boundaries. Beauty and reliability can coexist."
      }
    ],
    nowBadgeZh: "NOW · 正在推进",
    nowBadgeEn: "NOW · CURRENT FOCUS",
    nowDate: "2026.12",
    nowItems: [
      {
        zh: "持续演进 BatonHook（v1.1.1，原 pro-flash-orchestrator）：7 后端外部 Agent 调度与内置本地大模型运行时已落地；antigravity-guise（v0.2.2）同步打磨多 IDE 适配器与零依赖体验。",
        en: "Iterating on BatonHook (v1.1.1, formerly pro-flash-orchestrator): 7-backend external agent dispatch and a built-in local LLM runtime have landed; antigravity-guise (v0.2.2) keeps polishing multi-IDE adapters and the zero-dependency experience."
      },
      {
        zh: "维护 Pankin（v0.5.3）现代 Linux 桌面效率终端与 Ubuntu-Quickshell（v1.1.0）双后端桌面外壳。",
        en: "Maintaining Pankin (v0.5.3), the modern Linux desktop terminal, and Ubuntu-Quickshell (v1.1.0), the dual-backend desktop shell."
      },
      {
        zh: "筹备大创项目：高仙 / 普渡 / 有鹿服务机器人统一物模型与 Admin 调度中台。",
        en: "Preparing a university innovation project: a unified thing-model and Admin dispatch platform for Gaussian / Pudu / Youlu service robots."
      }
    ],
    locationZh: "中国 · 深圳",
    locationEn: "Shenzhen, China",
    nowNoteZh: "开放工程实习（AI Agent / 系统工具 / 嵌入式与具身方向）与开源交流",
    nowNoteEn: "Open to engineering internships (AI Agent, systems tooling, embedded & embodied AI) & open-source exchange"
  },

  updates: [
    {
      date: "2026-12-25",
      hot: true,
      tagZh: "v1.1.1",
      tagEn: "v1.1.1",
      titleZh: "BatonHook",
      titleEn: "BatonHook",
      descZh: "Antigravity 原生侧边栏重构并与主题插件实时联动，换用钴蓝/银矢量 Logo；内置零依赖 OpenAI 兼容本地大模型运行时（Ollama / LM Studio / vLLM / llama.cpp），外部 Agent 后端扩到 7 个并带离线自动回退。",
      descEn: "Native Antigravity sidebar rebuilt with live theme-plugin sync and a cobalt/silver vector logo; built-in zero-dependency OpenAI-compatible local LLM runtime (Ollama / LM Studio / vLLM / llama.cpp); external agent backends expanded to seven with automatic offline fallback.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/BatonHook", projectId: "BatonHook" }
      ]
    },
    {
      date: "2026-12-23",
      hot: true,
      tagZh: "v1.1.0",
      tagEn: "v1.1.0",
      titleZh: "BatonHook",
      titleEn: "BatonHook",
      descZh: "外部 Agent CLI 调度上线：Claude Code / CodeBuddy 经 AGY 侧边栏开关与 scope 控制，PreInvocation 热切换、guard-subagent 物理重定向，权限安全默认（allowBypass 默认关）；S1 状态文件保护扩到 8 个。",
      descEn: "External Agent CLI dispatch lands: Claude Code / CodeBuddy behind an AGY sidebar toggle with per-role scope, PreInvocation hot switching, physical redirection in guard-subagent, and safe permission defaults (allowBypass off by default); S1 state-file protection expanded to eight files.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/BatonHook", projectId: "BatonHook" }
      ]
    },
    {
      date: "2026-12-20",
      hot: true,
      tagZh: "v1.0.1",
      tagEn: "v1.0.1",
      titleZh: "BatonHook",
      titleEn: "BatonHook",
      descZh: "Gemini Helium 全档位识别与 1.0x 计费，research / worker 分角色模型路由，两级 PostToolUse 自愈回退；S1 状态文件保护扩到 7 个，CI 增至 22 道测试门禁。",
      descEn: "Gemini Helium recognized across all tiers at 1.0x pricing, per-role research / worker model routing, and two-level PostToolUse self-healing fallback; S1 state-file protection expanded to seven files and CI grew to 22 test gates.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/BatonHook", projectId: "BatonHook" }
      ]
    },
    {
      date: "2026-12-17",
      hot: true,
      tagZh: "v1.0.0",
      tagEn: "v1.0.0",
      titleZh: "BatonHook",
      titleEn: "BatonHook",
      descZh: "原 pro-flash-orchestrator 正式更名为 BatonHook 并发布 v1.0.0：统一 BATON_* 环境变量前缀（向下兼容 PRO_* / ARGON_*）、规范化 /baton 技能、跨平台自动迁移历史配置，并换用 1.96 KB 纯矢量 Logo。",
      descEn: "pro-flash-orchestrator is officially renamed to BatonHook with v1.0.0: unified BATON_* env prefix (backward-compatible with PRO_* / ARGON_*), canonical /baton skill, automatic legacy-config migration across platforms, and a 1.96 KB pure-vector logo.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/BatonHook", projectId: "BatonHook" }
      ]
    },
    {
      date: "2026-12-16",
      hot: true,
      tagZh: "v0.2.2",
      tagEn: "v0.2.2",
      titleZh: "AGY Guise",
      titleEn: "AGY Guise",
      descZh: "v0.2.0 → v0.2.2：11 套主题、5 款动态场景壁纸实机预览、41 项配置热更新、内置一键更新与侧边栏标题防重叠修复。",
      descEn: "v0.2.0 → v0.2.2: 11 themes, 5 dynamic scene wallpapers with live preview, 41 hot-reloadable options, built-in one-click update, and sidebar title anti-overlap fix.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/antigravity-guise", projectId: "antigravity-guise" }
      ]
    },
    {
      date: "2026-12-15",
      hot: true,
      tagZh: "v0.9.2",
      tagEn: "v0.9.2",
      titleZh: "Pro-Flash Orchestrator（现 BatonHook）",
      titleEn: "Pro-Flash Orchestrator (now BatonHook)",
      descZh: "模型自主并发扇出，安全硬顶 10（最高 16），侧边栏 #max-fanout 控件与 auto 升档。",
      descEn: "Model-driven concurrent fan-out with a safety hard cap of 10 (max 16), the #max-fanout sidebar control, and auto tier-up.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/BatonHook", projectId: "BatonHook" }
      ]
    },
    {
      date: "2026-12-15",
      hot: true,
      tagZh: "UI 2.0",
      tagEn: "UI 2.0",
      titleZh: "EmbedLab",
      titleEn: "EmbedLab",
      descZh: "界面整体重构：深浅双色零重启切换、Bento 仪表盘首页、浮空毛玻璃胶囊底栏与快速搜索，全套自研 Canvas 图表、零第三方 UI 库；170 道练习与 94 条单元测试一并交付。",
      descEn: "Full UI redesign: light/dark themes with zero-restart switching, a Bento dashboard home, a floating glass capsule tab bar with quick search, and hand-built Canvas charts — zero third-party UI libraries. 170 exercises and 94 unit tests landed with it.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/EmbedLab", projectId: "EmbedLab" }
      ]
    },
    {
      date: "2026-12-08",
      hot: false,
      tagZh: "v0.9.1 Release",
      tagEn: "v0.9.1 Release",
      titleZh: "Pro-Flash Orchestrator（现 BatonHook）",
      titleEn: "Pro-Flash Orchestrator (now BatonHook)",
      descZh: "原生 Orchestrator coexist、PostToolUse 自愈、ROI 面板，5 个平台包正式发布。",
      descEn: "Native Orchestrator coexistence, PostToolUse self-healing, ROI panel, and five platform packages formally released.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/BatonHook", projectId: "BatonHook" }
      ]
    },
    {
      date: "2026-12-06",
      hot: false,
      tagZh: "v0.5.3 · v0.1.0 首发",
      tagEn: "v0.5.3 · v0.1.0 debut",
      titleZh: "Pankin · AGY Guise",
      titleEn: "Pankin · AGY Guise",
      descZh: "Pankin 加上原生系统托盘与应用内更新器；同一天，AGY Guise 零依赖换肤插件首发。",
      descEn: "Pankin gained a native system tray and in-app updater; the same day, the zero-dependency AGY Guise theming plugin debuted.",
      links: [
        { labelZh: "Pankin", labelEn: "Pankin", url: "https://github.com/demgkp1/Pankin", projectId: "Pankin" },
        { labelZh: "AGY Guise", labelEn: "AGY Guise", url: "https://github.com/demgkp1/antigravity-guise", projectId: "antigravity-guise" }
      ]
    },
    {
      date: "2026-11-22",
      hot: false,
      tagZh: "v1.1.0",
      tagEn: "v1.1.0",
      titleZh: "Ubuntu-Quickshell",
      titleEn: "Ubuntu-Quickshell",
      descZh: "Niri / GNOME 双后端桌面 shell 正式发布：Ayatana 托盘桥接、中文 i18n、启动去重。",
      descEn: "Niri / GNOME dual-backend desktop shell formally released: Ayatana tray bridging, Chinese i18n, launch deduplication.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/Ubuntu-Quickshell", projectId: "Ubuntu-Quickshell" }
      ]
    },
    {
      date: "2026-11-21",
      hot: false,
      tagZh: "真机闭环",
      tagEn: "Real-robot loop",
      titleZh: "SmolVLA × HansRobot",
      titleEn: "SmolVLA × HansRobot",
      descZh: "遥操作示教、AMD RX 9070 GRE（ROCm）上 SmolVLA LoRA 微调、pickplace 训练 checkpoint 与安全守卫真机部署。",
      descEn: "Teleop teaching, SmolVLA LoRA fine-tuning on AMD RX 9070 GRE (ROCm), a trained pickplace checkpoint, and safety-gated real-robot deployment.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/smolvla-hansrobot", projectId: "smolvla-hansrobot" }
      ]
    },
    {
      date: "2026-11-19",
      hot: false,
      tagZh: "研究更新",
      tagEn: "Research update",
      titleZh: "ArchLab",
      titleEn: "ArchLab",
      descZh: "后 Transformer 视觉骨干基准与自研 FreqVSSDHybrid：5 模型 × 4 分辨率实测、ERF 解剖。",
      descEn: "Post-Transformer vision backbone benchmarks and the home-grown FreqVSSDHybrid: measured 5 models × 4 resolutions, ERF dissection.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/archlab", projectId: "archlab" }
      ]
    },
    {
      date: "2026-11-17",
      hot: false,
      tagZh: "Fork · Wayland 实验",
      tagEn: "Fork · Wayland experiment",
      titleZh: "ubuntu-niri",
      titleEn: "ubuntu-niri",
      descZh: "为 Ubuntu + Niri 滚动平铺定制的 Quickshell fork——双后端 Ubuntu-Quickshell 的源头实验。",
      descEn: "A Quickshell fork tailored for Ubuntu + Niri scrollable tiling — the experiment that fed into the dual-backend Ubuntu-Quickshell.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/ubuntu-niri", projectId: "ubuntu-niri" }
      ]
    },
    {
      date: "2026-09-30",
      hot: false,
      tagZh: "V1 交付",
      tagEn: "V1 delivered",
      titleZh: "EmbedLab",
      titleEn: "EmbedLab",
      descZh: "首版交付 34 章离线正文与本地进度，为后来的习题系统与 UI 2.0 打下内容地基。",
      descEn: "V1 shipped the 34 offline chapters with local progress — the content foundation the exercise system and UI 2.0 were later built on.",
      links: [
        { labelZh: "仓库", labelEn: "Repo", url: "https://github.com/demgkp1/EmbedLab", projectId: "EmbedLab" }
      ]
    }
  ],

  creed: [
    {
      num: "01",
      labelZh: "信条 01",
      labelEn: "Principle 01",
      titleZh: "物理约束胜过软提示",
      titleEn: "Physical constraints over soft prompts",
      descZh: "能交给机制的，绝不托付自觉。分工写在提示词里只是请求，写进 hook 里才是规则。",
      descEn: "What can be handed to a mechanism should never be entrusted to goodwill. Division of labor in a prompt is a request; in a hook, it is a rule.",
      proofZh: "证据：<a href=\"https://github.com/demgkp1/BatonHook\" target=\"_blank\" rel=\"noopener\">BatonHook</a> 用生命周期 hook 做物理守门——读写限额、文件互斥、熔断与扇出硬顶，不靠 prompt 自觉。",
      proofEn: "Evidence: <a href=\"https://github.com/demgkp1/BatonHook\" target=\"_blank\" rel=\"noopener\">BatonHook</a> guards physically via lifecycle hooks — read/write quotas, file mutexes, circuit breaking, and the fan-out hard cap, not prompt discipline."
    },
    {
      num: "02",
      labelZh: "信条 02",
      labelEn: "Principle 02",
      titleZh: "安全默认关闭",
      titleEn: "Safe by default, off by default",
      descZh: "涉及真实硬件时，危险动作必须显式开启，默认保持关闭。默认状态，永远选不会出事的那一个。",
      descEn: "With real hardware, dangerous actions stay off by default and must be explicitly enabled. The default is always chosen to be the state that cannot hurt anything.",
      proofZh: "证据：<a href=\"https://github.com/demgkp1/smolvla-hansrobot\" target=\"_blank\" rel=\"noopener\">SmolVLA × HansRobot</a> 真机默认 dry-run，执行需 <code>--execute --yes</code> 双重确认，异常无条件 GrpStop。",
      proofEn: "Evidence: <a href=\"https://github.com/demgkp1/smolvla-hansrobot\" target=\"_blank\" rel=\"noopener\">SmolVLA × HansRobot</a> defaults to dry-run on the real robot; execution needs <code>--execute --yes</code>, and any anomaly triggers an unconditional GrpStop."
    },
    {
      num: "03",
      labelZh: "信条 03",
      labelEn: "Principle 03",
      titleZh: "诚实标注边界",
      titleEn: "Label boundaries honestly",
      descZh: "没做完的就写没做完，受平台限制的就明说。不宣称未经验证的能力，是对用户最基本的尊重。",
      descEn: "Unfinished work is labeled unfinished; platform limits are stated plainly. Never claiming unverified capability is basic respect for users.",
      proofZh: "证据：<a href=\"https://github.com/demgkp1/Ubuntu-Quickshell\" target=\"_blank\" rel=\"noopener\">Ubuntu-Quickshell</a> 明示 GNOME 平台能力限制；<a href=\"https://github.com/demgkp1/archlab\" target=\"_blank\" rel=\"noopener\">ArchLab</a> 把 CPU smoke 合成数据与实测基准分开标注。",
      proofEn: "Evidence: <a href=\"https://github.com/demgkp1/Ubuntu-Quickshell\" target=\"_blank\" rel=\"noopener\">Ubuntu-Quickshell</a> states its GNOME platform limits; <a href=\"https://github.com/demgkp1/archlab\" target=\"_blank\" rel=\"noopener\">ArchLab</a> keeps CPU-smoke synthetic data separate from measured benchmarks."
    },
    {
      num: "04",
      labelZh: "信条 04",
      labelEn: "Principle 04",
      titleZh: "本地优先",
      titleEn: "Local-first",
      descZh: "数据和计算尽量留在用户手里。能离线跑的就不上云，能本地存的就不外传。",
      descEn: "Data and compute stay in the user’s hands where possible. If it can run offline, it does not go to the cloud; if it can be stored locally, it is not sent away.",
      proofZh: "证据：<a href=\"https://github.com/demgkp1/EmbedLab\" target=\"_blank\" rel=\"noopener\">EmbedLab</a> 全离线内容资产与本地进度；<a href=\"https://github.com/demgkp1/Pankin\" target=\"_blank\" rel=\"noopener\">Pankin</a> 本地 SQLite 剪贴板、低内存常驻，数据不出本机。",
      proofEn: "Evidence: <a href=\"https://github.com/demgkp1/EmbedLab\" target=\"_blank\" rel=\"noopener\">EmbedLab</a> is fully offline with local progress; <a href=\"https://github.com/demgkp1/Pankin\" target=\"_blank\" rel=\"noopener\">Pankin</a> keeps its clipboard in local SQLite with a low-memory resident process."
    }
  ],

  projects: [
    {
      id: "BatonHook",
      num: "01",
      name: "BatonHook",
      url: "https://github.com/demgkp1/BatonHook",
      cats: "agent",
      featured: true,
      featuredTheme: "wide",
      footerGroup: "featured",
      version: "v1.1.1",
      date: "2026-12-25",
      badgeZh: "01 · 旗舰",
      badgeEn: "01 · Flagship",
      categoryBadgeZh: "AI Agent 工具链",
      categoryBadgeEn: "AI Agent Tooling",
      featuredTitleZh: "BatonHook",
      featuredTitleEn: "BatonHook",
      featuredDescZh: "生命周期 hook 编排引擎：旗舰模型做架构与基准实现，轻量 worker 并发扇出做探索、外围与测试；v1.1.1 起 worker 还可调度到 7 个外部 Agent 后端与本地大模型运行时，并发度始终被安全硬顶锁住。",
      featuredDescEn: "A lifecycle-hook orchestration engine: the flagship model owns architecture and reference code while lightweight workers fan out for exploration, peripheral work, and tests; since v1.1.1 workers can also dispatch to seven external agent backends and a local LLM runtime, with concurrency always locked by a safety hard cap.",
      valueZh: "解决多智能体协作中的配额耗尽与上下文退化：把「并发多少」做成有硬顶、有控件、有审计上限的工程机制；v1.1.1 进一步把 worker 调度扩展到外部 Agent CLI 与本地模型，离线时自动回退原生云端 worker。",
      valueEn: "Tames quota exhaustion and context decay in multi-agent workflows by turning “how much concurrency” into an engineering mechanism with a hard cap, a control, and an audit ceiling; v1.1.1 extends worker dispatch to external Agent CLIs and local models, with automatic fallback to native cloud workers when offline.",
      featuredSpecs: [
        {
          zh: "模型自主并发扇出，默认安全硬顶 10、最高 16；侧边栏 #max-fanout 控件与 BATON_MAX_FANOUT 覆盖，auto 档位批次自动升档",
          en: "Model-driven fan-out, default safety hard cap 10, max 16; #max-fanout sidebar control with BATON_MAX_FANOUT override and auto tier-up"
        },
        {
          zh: "动态 auditCap（默认 20）；batchFileClaims 文件互斥、build.lock、BATON_THRASH_LIMIT=3 熔断与 S1 状态文件防护",
          en: "Dynamic auditCap (default 20); batchFileClaims file mutexes, build.lock, BATON_THRASH_LIMIT=3 breaker, S1 state-file guards"
        },
        {
          zh: "7 后端外部 Agent 调度（Claude Code / CodeBuddy / Codex CLI / Gemini CLI / Qwen Code / OpenCode / Local）：侧边栏开关与 scope、物理重定向、权限安全默认，离线自动回退原生 worker",
          en: "7-backend external agent dispatch (Claude Code / CodeBuddy / Codex CLI / Gemini CLI / Qwen Code / OpenCode / Local): sidebar toggle with per-role scope, physical redirection, safe permission defaults, automatic offline fallback to native workers"
        },
        {
          zh: "内置零依赖本地大模型运行时（OpenAI 兼容端点，GPU 并发上限）；Gemini Helium 全档位识别与分角色路由；Antigravity 原生侧边栏与主题插件实时联动",
          en: "Built-in zero-dependency local LLM runtime (OpenAI-compatible endpoints, GPU concurrency cap); Gemini Helium recognition with per-role routing; native Antigravity sidebar with live theme-plugin sync"
        }
      ],
      featuredTags: [
        { zh: "Agent 编排", en: "Agent orchestration" },
        { zh: "并发扇出", en: "Concurrent fan-out" },
        { zh: "Lifecycle Hooks", en: "Lifecycle Hooks" },
        { zh: "多宿主适配", en: "Multi-host adapters" },
        { zh: "配额治理", en: "Quota governance" }
      ],
      featuredCtaZh: "查看架构拆解",
      featuredCtaEn: "Architecture breakdown",
      platformMatrix: [
        { lv: "L2", nameZh: "Antigravity", nameEn: "Antigravity", descZh: "完整编排", descEn: "Full orchestration", hot: true },
        { lv: "L2", nameZh: "Codex / Claude Code", nameEn: "Codex / Claude Code", descZh: "完整编排", descEn: "Full orchestration", hot: true },
        { lv: "L1", nameZh: "Cursor", nameEn: "Cursor", descZh: "适配中", descEn: "Adapter in progress", hot: false },
        { lv: "L0", nameZh: "通用 Skill", nameEn: "Generic Skill", descZh: "任意宿主", descEn: "Any host", hot: false },
        { lv: "调度", lvEn: "Dispatch", nameZh: "7 外部后端 + 本地运行时", nameEn: "7 external backends + local runtime", descZh: "离线自动回退", descEn: "Offline auto-fallback", hot: true },
        { lv: "核心", lvEn: "Core", nameZh: "分工契约", nameEn: "Division contract", descZh: "扇出硬顶 10 · auditCap 20", descEn: "Fan-out cap 10 · auditCap 20", hot: false }
      ],
      indexDescZh: "生命周期 hook 编排引擎（原 pro-flash-orchestrator）：旗舰模型定架构，worker 自主并发扇出（硬顶 10、最高 16），并可调度到 7 个外部 Agent 后端与内置本地大模型运行时，离线自动回退；动态 auditCap 与 8 文件 S1 防护齐备。",
      indexDescEn: "Lifecycle-hook orchestration engine (formerly pro-flash-orchestrator): flagship sets architecture, workers fan out autonomously (cap 10, max 16) and can dispatch to seven external agent backends plus a built-in local LLM runtime with offline fallback; dynamic auditCap and 8-file S1 guards included.",
      indexTags: [
        { zh: "Antigravity / Codex / Claude Code L2", en: "Antigravity / Codex / Claude Code L2" },
        { zh: "Cursor L1", en: "Cursor L1" },
        { zh: "7 外部后端 + 本地运行时", en: "7 backends + local runtime" },
        { zh: "22 道 CI 测试门禁", en: "22 CI test gates" }
      ],
      sheet: {
        zh: {
          meta: "v1.1.1 · 2026-12-25 · AI Agent 工具链",
          summary: "生命周期 hook 编排引擎（原 pro-flash-orchestrator）：旗舰模型定架构与基准实现，轻量 worker 并发扇出，并发度被安全硬顶与审计上限锁住。v1.1.1 把 worker 调度扩展到 7 个外部 Agent 后端与内置本地大模型运行时，侧边栏重构为 Antigravity 原生设计并与主题插件实时联动。",
          points: [
            "四段生命周期钩子（SessionStart / PreInvocation / PreToolUse / PostToolUse）物理守门：batchFileClaims 文件互斥、build.lock 串行、读写配额与 BATON_THRASH_LIMIT=3 熔断",
            "模型自主扇出，默认安全硬顶 10、最高 16；#max-fanout 侧边栏控件（auto/5/8/10/12/16）、BATON_MAX_FANOUT 覆盖与 auto 升档",
            "动态 auditCap（默认 20）、8 文件 S1 状态保护、BATON_* > PRO_* > ARGON_* 环境变量兼容与 /baton 规范技能（保留 /flash-dev 别名）",
            "分层适配与自动迁移：Antigravity / Codex / Claude Code L2 完整编排，Cursor L1，通用 Skill L0；Gemini Helium 全档位识别、research / worker 分角色路由与两级 PostToolUse 自愈回退",
            "7 后端外部 Agent 调度（Claude Code / CodeBuddy / Codex CLI / Gemini CLI / Qwen Code / OpenCode / Local）：物理重定向、权限安全默认（allowBypass 默认关）、离线自动回退；内置零依赖本地大模型运行时支持 GPU 并发上限"
          ],
          stack: ["Node.js ESM", "Lifecycle Hooks", "多宿主适配器", "零第三方依赖"]
        },
        en: {
          meta: "v1.1.1 · 2026-12-25 · AI Agent Tooling",
          summary: "A lifecycle-hook orchestration engine (formerly pro-flash-orchestrator): the flagship model owns architecture and reference code while lightweight workers fan out concurrently, locked by a safety hard cap and audit ceiling. v1.1.1 extends worker dispatch to seven external agent backends and a built-in local LLM runtime, with the sidebar rebuilt on native Antigravity design and live theme-plugin sync.",
          points: [
            "Four lifecycle hooks (SessionStart / PreInvocation / PreToolUse / PostToolUse) enforce physically: batchFileClaims file mutexes, build.lock serialization, read/write quotas, and BATON_THRASH_LIMIT=3 circuit breaking",
            "Model-driven fan-out, default hard cap 10, max 16; #max-fanout sidebar control (auto/5/8/10/12/16), BATON_MAX_FANOUT override, auto tier-up",
            "Dynamic auditCap (default 20), 8-file S1 state protection, BATON_* > PRO_* > ARGON_* env precedence, and the canonical /baton skill (/flash-dev alias retained)",
            "Layered adapters & auto-migration: Antigravity / Codex / Claude Code at L2, Cursor at L1, generic Skill at L0; Gemini Helium recognition, per-role research / worker routing, and two-level PostToolUse self-healing fallback",
            "7-backend external agent dispatch (Claude Code / CodeBuddy / Codex CLI / Gemini CLI / Qwen Code / OpenCode / Local): physical redirection, safe permission defaults (allowBypass off by default), offline auto-fallback; built-in zero-dependency local LLM runtime with a GPU concurrency cap"
          ],
          stack: ["Node.js ESM", "Lifecycle Hooks", "Multi-host adapters", "Zero third-party deps"]
        }
      }
    },
    {
      id: "antigravity-guise",
      num: "02",
      name: "AGY Guise",
      url: "https://github.com/demgkp1/antigravity-guise",
      cats: "agent desktop",
      featured: true,
      featuredTheme: "light",
      footerGroup: "featured",
      version: "v0.2.2",
      date: "2026-12-16",
      badgeZh: "02 · 同线双产品",
      badgeEn: "02 · Same line, second product",
      categoryBadgeZh: "Agent 体验",
      categoryBadgeEn: "Agent Experience",
      featuredTitleZh: "AGY Guise",
      featuredTitleEn: "AGY Guise",
      featuredDescZh: "与 BatonHook 同属一条 Agent 工具链：一个管编排，一个管体验。面向 Antigravity 等 AI 编程工作台的零第三方依赖换肤插件，现支持 11 套主题、5 款动态场景壁纸实机预览与 41 项配置热更新。",
      featuredDescEn: "The other half of the same Agent tooling line: BatonHook runs orchestration, Guise runs experience. A zero-third-party-dependency theming plugin for Antigravity (AI coding workbench) — 11 themes, 5 dynamic scene wallpapers with live preview, and 41 hot-reloadable options.",
      featuredSpecs: [
        {
          zh: "自定义图片壁纸 + WCAG 自适应配色，原生侧边栏面板（含标题防重叠修复），41 项配置热更新",
          en: "Custom image wallpaper with WCAG-adaptive colors, native sidebar panel (with title anti-overlap fix), 41 hot-reloadable options"
        },
        {
          zh: "内置版本检测与面板 / 抽屉 / CLI 一键更新",
          en: "Built-in version checks with one-click updates from panel, drawer, or CLI"
        },
        {
          zh: "5 款动态场景壁纸实机预览、WebGL2 光影粒子与像素四宠，零第三方依赖",
          en: "5 dynamic scene wallpapers with live preview, WebGL2 light particles and pixel companions, zero third-party dependencies"
        }
      ],
      featuredTags: [
        { zh: "Node.js ESM", en: "Node.js ESM" },
        { zh: "WebGL2", en: "WebGL2" },
        { zh: "WCAG 自适应", en: "WCAG adaptive" },
        { zh: "热更新配置", en: "Hot-reload config" },
        { zh: "零第三方依赖", en: "Zero third-party deps" }
      ],
      featuredCtaZh: "查看详情",
      featuredCtaEn: "Details",
      indexDescZh: "与 BatonHook 同线双产品（编排 + 体验）：Antigravity 零依赖换肤，11 套主题、5 款动态壁纸实机预览、自定义图片壁纸 + WCAG 自适应配色、原生侧边栏面板（防重叠修复）与内置一键更新。",
      indexDescEn: "Second product on the same line (orchestration + experience): zero-dependency Antigravity theming — 11 themes, 5 dynamic wallpapers with live preview, custom wallpaper with WCAG-adaptive colors, native sidebar panel with anti-overlap fix, and built-in one-click updates.",
      indexTags: [
        { zh: "41 项配置", en: "41 config options" },
        { zh: "WebGL2 光影粒子", en: "WebGL2 particles" },
        { zh: "像素四宠", en: "Pixel companions" },
        { zh: "零第三方依赖", en: "Zero third-party deps" }
      ],
      sheet: {
        zh: {
          meta: "v0.2.2 · 2026-12-16 · Agent 体验",
          summary: "与 BatonHook 同线双产品：一个管编排，一个管体验。Antigravity 零第三方依赖换肤插件，纯 Node.js ESM 与原生浏览器能力，无臃肿打包链。",
          points: [
            "11 套主题、5 款动态场景壁纸实机预览（WebGL2 光影粒子、星座连线等）",
            "自定义图片壁纸 + WCAG 自适应配色，亮度感知自动调整前景对比度",
            "原生侧边栏面板与三分页设置抽屉，41 项配置热更新，修复侧边栏标题重叠问题",
            "内置版本检测与面板 / 抽屉 / CLI 一键更新",
            "像素四宠与角落摆件，零第三方依赖"
          ],
          stack: ["Node.js ESM", "CDP 注入", "WebGL2", "WCAG 自适应配色"]
        },
        en: {
          meta: "v0.2.2 · 2026-12-16 · Agent Experience",
          summary: "The second product on the same line: BatonHook runs orchestration, Guise runs experience. A zero-third-party-dependency theming plugin for Antigravity, pure Node.js ESM and native web APIs.",
          points: [
            "11 themes and 5 dynamic scene wallpapers with live preview (WebGL2 light particles, constellations, and more)",
            "Custom image wallpaper with WCAG-adaptive colors and luminance-aware contrast",
            "Native sidebar panel and three-tab settings drawer, 41 hot-reloadable options, sidebar title anti-overlap fix",
            "Built-in version checks with one-click updates from panel, drawer, or CLI",
            "Pixel companions and corner ornaments, zero third-party dependencies"
          ],
          stack: ["Node.js ESM", "CDP injection", "WebGL2", "WCAG-adaptive color"]
        }
      }
    },
    {
      id: "Pankin",
      num: "03",
      name: "Pankin",
      url: "https://github.com/demgkp1/Pankin",
      cats: "desktop",
      featured: true,
      featuredTheme: "light",
      footerGroup: "featured",
      version: "v0.5.3",
      date: "2026-12-06",
      badgeZh: "03",
      badgeEn: "03",
      categoryBadgeZh: "原生桌面系统",
      categoryBadgeEn: "Native Desktop",
      featuredTitleZh: "Pankin",
      featuredTitleEn: "Pankin",
      featuredDescZh: "Ubuntu / Wayland 原生桌面效率终端：启动器、剪贴板、划词 AI 超级面板、鼠标手势、FolderJump 与批量重命名，一体成型。",
      featuredDescEn: "A native Ubuntu / Wayland desktop productivity terminal: launcher, clipboard, selection AI panel, mouse gestures, FolderJump, and batch renaming in one piece.",
      valueZh: "完整度最高的桌面端作品——有测试、有打包，已经能装进日常工作流的原生软件。",
      valueEn: "My most complete desktop product — native software with tests, packaging, and a place in a daily workflow.",
      featuredSpecs: [
        {
          zh: "v0.5.3 新增原生 Linux 系统托盘、应用内更新器与 Wayland 快捷键修复",
          en: "v0.5.3 added a native Linux system tray, in-app updater, and Wayland shortcut fixes"
        },
        {
          zh: "v0.5.2 AppImage 子进程环境隔离、v0.5.1 桌面入口自动同步；手势识别有独立状态机与测试",
          en: "v0.5.2 AppImage subprocess environment isolation, v0.5.1 desktop-entry auto-sync; gesture recognition has its own state machine and tests"
        },
        {
          zh: ".NET 8/10 + Avalonia 11，379 + 80 项测试，可打包 .deb / AppImage",
          en: ".NET 8/10 + Avalonia 11, 379 + 80 tests, packaged as .deb / AppImage"
        }
      ],
      featuredTags: [
        { zh: ".NET", en: ".NET" },
        { zh: "Avalonia", en: "Avalonia" },
        { zh: "Wayland", en: "Wayland" },
        { zh: "鼠标手势", en: "Mouse gestures" },
        { zh: "桌面效率", en: "Desktop productivity" }
      ],
      featuredCtaZh: "查看详情",
      featuredCtaEn: "Details",
      indexDescZh: "Ubuntu / Wayland 原生桌面效率终端：启动器、剪贴板、划词 AI、鼠标手势、FolderJump、批量重命名；v0.5.3 加原生系统托盘与应用内更新器。完整度最高的桌面产品。",
      indexDescEn: "Native Ubuntu / Wayland productivity terminal: launcher, clipboard, selection AI, mouse gestures, FolderJump, batch renaming; v0.5.3 added a native tray and in-app updater. The most complete desktop product.",
      indexTags: [
        { zh: ".NET 8/10 + Avalonia 11", en: ".NET 8/10 + Avalonia 11" },
        { zh: "379 + 80 项测试", en: "379 + 80 tests" },
        { zh: ".deb / AppImage", en: ".deb / AppImage" }
      ],
      sheet: {
        zh: {
          meta: "v0.5.3 · 2026-12-06 · 原生桌面系统",
          summary: "Ubuntu / Wayland 原生桌面效率终端：拼音模糊启动器、SQLite 持久化剪贴板、划词流式 AI 超级面板、鼠标手势、FolderJump 与批量重命名，一体成型，Graphite Glass 设计系统。",
          points: [
            "v0.5.3 原生 Linux 系统托盘、应用内更新器与 Wayland 快捷键修复",
            "v0.5.2 AppImage 子进程环境隔离、v0.5.1 桌面入口自动同步",
            "鼠标手势独立状态机与测试；剪贴板分类筛选与 Alt+1~7 回贴，本地 SQLite 不出本机",
            "379 项核心单测 + 80 项 Linux 回归测试",
            ".deb / AppImage 打包，低内存常驻"
          ],
          stack: [".NET 8/10", "Avalonia 11", "Wayland / X11", "SQLite"]
        },
        en: {
          meta: "v0.5.3 · 2026-12-06 · Native Desktop",
          summary: "A native Ubuntu / Wayland productivity terminal: Pinyin fuzzy launcher, SQLite-persistent clipboard, streaming selection-AI panel, mouse gestures, FolderJump, and batch renaming — one piece, in the Graphite Glass design system.",
          points: [
            "v0.5.3 native Linux system tray, in-app updater, Wayland shortcut fixes",
            "v0.5.2 AppImage subprocess environment isolation, v0.5.1 desktop-entry auto-sync",
            "Gesture recognition with its own state machine and tests; clipboard categories with Alt+1~7 paste, local SQLite only",
            "379 core unit tests + 80 Linux regression tests",
            "Packaged as .deb / AppImage, low-memory resident process"
          ],
          stack: [".NET 8/10", "Avalonia 11", "Wayland / X11", "SQLite"]
        }
      }
    },
    {
      id: "EmbedLab",
      num: "04",
      name: "EmbedLab",
      url: "https://github.com/demgkp1/EmbedLab",
      cats: "embedded",
      featured: true,
      featuredTheme: "light",
      footerGroup: "featured",
      version: "UI 2.0",
      date: "2026-12-15",
      badgeZh: "04",
      badgeEn: "04",
      categoryBadgeZh: "HarmonyOS NEXT",
      categoryBadgeEn: "HarmonyOS NEXT",
      featuredTitleZh: "EmbedLab",
      featuredTitleEn: "EmbedLab",
      featuredDescZh: "HarmonyOS NEXT 原生 ArkUI / ArkTS 嵌入式系统离线学习平台，现代 Bento 风格：34 章精讲、170 道练习、28 张图解，纯本地、无账号、离线可用。",
      featuredDescEn: "A native HarmonyOS NEXT (ArkUI / ArkTS) offline learning platform for embedded systems, in a modern Bento style: 34 chapters, 170 exercises, 28 diagrams — fully local, no account, works offline.",
      valueZh: "12 月 15 日落地的 UI 2.0 是一次整体重构——深浅双色零重启切换、浮空液态毛玻璃底栏与全套自研 Canvas 图表，让内容、练习与进度在同一仪表盘内闭环。",
      valueEn: "UI 2.0 (Dec 15) is not a surface reskin — dual light/dark themes with zero-restart switching, a floating liquid-glass tab bar, and hand-built Canvas charts close the content, exercise, and progress loop in one dashboard.",
      featuredSpecs: [
        {
          zh: "双主题系统：base / dark 双套 38 组语义颜色资源，跟随系统 / 浅色 / 深色三联微缩预览，零重启切换",
          en: "Dual themes: base/dark sets of 38 semantic color resources, system/light/dark triple mini-previews, zero-restart switching"
        },
        {
          zh: "Bento 仪表盘首页、浮空毛玻璃 3-Tab 胶囊底栏与 bindSheet 纯内存检索，全套图表与动效均自研 Canvas（零第三方 UI 库）",
          en: "Bento dashboard home, floating glass 3-tab capsule bar, and bindSheet in-memory search — all charts and effects hand-built in Canvas with zero third-party UI libraries"
        },
        {
          zh: "34 章精讲、170 道即点即判练习与 28 张高清图解（支持 1.0–4.0x 缩放）；滚到底自动标记已学，进度本地持久化并带自愈",
          en: "34 chapters, 170 instant-graded exercises, and 28 high-res diagrams (1.0–4.0x zoom); scroll-to-bottom auto-marks learned with self-healing local persistence"
        }
      ],
      featuredTags: [
        { zh: "ArkTS", en: "ArkTS" },
        { zh: "ArkUI", en: "ArkUI" },
        { zh: "Bento UI", en: "Bento UI" },
        { zh: "深浅双主题", en: "Dual themes" },
        { zh: "自研 Canvas", en: "Hand-built Canvas" },
        { zh: "离线优先", en: "Offline-first" }
      ],
      featuredCtaZh: "查看详情",
      featuredCtaEn: "Details",
      indexDescZh: "HarmonyOS NEXT 原生 Bento 风格嵌入式离线学习平台：深浅双色零重启切换、浮空毛玻璃胶囊底栏、自研 Canvas 图表（零第三方 UI 库）；34 章精讲 + 170 道练习 + 28 张图解，纯本地无账号。",
      indexDescEn: "Native HarmonyOS NEXT Bento-style offline embedded-learning platform: dual light/dark themes with zero-restart switching, floating glass capsule tab bar, hand-built Canvas charts with zero third-party UI libraries; 34 chapters, 170 exercises, 28 diagrams, fully local with no account.",
      indexTags: [
        { zh: "ArkUI / ArkTS", en: "ArkUI / ArkTS" },
        { zh: "34 章 + 170 道练习", en: "34 chapters + 170 exercises" },
        { zh: "28 张图解", en: "28 diagrams" },
        { zh: "94 条单元测试", en: "94 unit tests" }
      ],
      sheet: {
        zh: {
          meta: "UI 2.0 · 2026-12-15 · HarmonyOS NEXT",
          summary: "HarmonyOS NEXT 原生 ArkUI / ArkTS 现代 Bento 风格嵌入式系统离线学习平台，纯本地离线、无账号。2026-12-15 的 UI 2.0 把双主题、仪表盘与自研图表整套落地，内容、练习与进度在同一界面闭环。",
          points: [
            "双主题系统：base / dark 双套 38 组语义颜色资源，跟随系统 / 浅色 / 深色三联微缩预览，零重启切换",
            "Bento 仪表盘首页（暖陶土 Hero + 2×2 瓦片）；浮空液态毛玻璃 3-Tab 胶囊底栏 + 独立圆形快速搜索钮，bindSheet 半模态纯内存检索 34 章",
            "自研 Canvas 可视化，零第三方 UI / 图表 / 图标库：票根缺口斜纹进度条、垂直胶囊柱状图（7 列阶段掌握）、圆角分段圆环图（难度占比）、Apple Wallet 式层叠阶段卡（10 组渐变）、灵动岛风格毛玻璃 Toast",
            "内容规模：34 章精讲、34 套 / 170 道练习（每章 4 选择 + 1 编程思维对照，即点即判）、28 张随包高清图解（全屏 1.0–4.0x 双指缩放）",
            "阅读闭环：5 种富文本块、Studio 终端风代码块无损复制、滚到底自动标记已学（1 秒防抖）、练习完成与答题记录本地持久化、进度自愈（completion self-heal）",
            "工程：ArkTS 零 any、四层单向架构 + 静态 DI、单根 Navigation、串行写队列先写盘后更新内存、版本号广播跨页刷新、A+B 双门禁脚本、8 个测试套件 94 条单元测试"
          ],
          stack: ["ArkTS", "ArkUI", "自研 Canvas 图表", "双主题语义色", "离线优先"]
        },
        en: {
          meta: "UI 2.0 · 2026-12-15 · HarmonyOS NEXT",
          summary: "A native HarmonyOS NEXT (ArkUI / ArkTS) Bento-style offline learning platform for embedded systems — fully local, no account. UI 2.0 (2026-12-15) landed dual themes, the dashboard, and hand-built charts as one system, closing the content → exercise → progress loop in a single interface.",
          points: [
            "Dual themes: base/dark sets of 38 semantic color resources, system/light/dark triple mini-previews, zero-restart switching",
            "Bento dashboard home (warm-terracotta hero + 2×2 tiles); floating liquid-glass 3-tab capsule bar plus a standalone round quick-search button, bindSheet half-modal with in-memory search across all 34 chapters",
            "Hand-built Canvas visualizations, zero third-party UI/chart/icon libraries: ticket-notch hatched progress bars, vertical capsule bar chart (7 stage-mastery columns), rounded segmented donut (difficulty share), Apple Wallet-style stacked stage cards (10 gradients), Dynamic Island-style glass toast",
            "Content scale: 34 chapters, 34 exercise sets / 170 questions (4 multiple-choice + 1 programming-thinking comparison per chapter, instant grading), 28 bundled high-resolution diagrams with 1.0–4.0x fullscreen pinch zoom",
            "Reading loop: 5 rich-text block types, Studio terminal-style code blocks with lossless copy, scroll-to-bottom auto-marks chapters learned (1s debounce), exercise completion and answer records persisted locally, progress self-heal",
            "Engineering: zero any in ArkTS, four-layer unidirectional architecture with static DI, single-root Navigation, serial write queue (disk first, then memory), version-number broadcast for cross-page refresh, A+B dual gate scripts, 8 test suites with 94 unit tests"
          ],
          stack: ["ArkTS", "ArkUI", "Hand-built Canvas charts", "Dual-theme semantic color", "Offline-first"]
        }
      }
    },
    {
      id: "Ubuntu-Quickshell",
      num: "05",
      name: "Ubuntu-Quickshell",
      url: "https://github.com/demgkp1/Ubuntu-Quickshell",
      cats: "desktop",
      featured: true,
      featuredTheme: "light",
      footerGroup: "more",
      version: "v1.1.0",
      date: "2026-11-22",
      badgeZh: "05 · 已发布",
      badgeEn: "05 · Released",
      categoryBadgeZh: "桌面 Shell",
      categoryBadgeEn: "Desktop Shell",
      featuredTitleZh: "Ubuntu-Quickshell",
      featuredTitleEn: "Ubuntu-Quickshell",
      featuredDescZh: "Niri / GNOME 双后端桌面 shell：Ayatana 托盘桥接、i18n 中文、启动去重，已正式发布 v1.1.0。",
      featuredDescEn: "A Niri / GNOME dual-backend desktop shell: Ayatana tray bridging, Chinese i18n, launch deduplication — formally released as v1.1.0.",
      featuredSpecs: [
        {
          zh: "Mutter X11 集成、Matugen 取色、QuickSettings / TopBar 视觉门禁",
          en: "Mutter X11 integration, Matugen color extraction, QuickSettings / TopBar visual gates"
        },
        {
          zh: "债务棘轮持续收紧：stub 47 → 27",
          en: "Debt ratchet kept tightening: stubs 47 → 27"
        },
        {
          zh: "诚实边界：GNOME 模糊等能力仍受平台限制",
          en: "Honest boundary: GNOME blur and similar capabilities remain platform-limited"
        }
      ],
      featuredTags: [
        { zh: "QML / Qt", en: "QML / Qt" },
        { zh: "Niri / GNOME", en: "Niri / GNOME" },
        { zh: "D-Bus 桥接", en: "D-Bus bridge" },
        { zh: "Nix", en: "Nix" },
        { zh: "视觉门禁", en: "Visual gates" }
      ],
      featuredCtaZh: "查看详情",
      featuredCtaEn: "Details",
      indexDescZh: "Niri / GNOME 双后端桌面 shell，已正式发布：Ayatana 托盘桥接、i18n 中文、启动去重、Matugen 取色与视觉门禁，债务棘轮 stub 47 → 27。GNOME 模糊等能力受平台限制。",
      indexDescEn: "Niri / GNOME dual-backend desktop shell, formally released: Ayatana tray bridging, Chinese i18n, launch dedup, Matugen colors, visual gates; debt ratchet stubs 47 → 27. GNOME blur remains platform-limited.",
      indexTags: [
        { zh: "QML / Qt / Nix", en: "QML / Qt / Nix" },
        { zh: "D-Bus 桥接", en: "D-Bus bridge" },
        { zh: "双后端", en: "Dual backend" }
      ],
      sheet: {
        zh: {
          meta: "v1.1.0 · 2026-11-22 · 桌面 Shell",
          summary: "Niri / GNOME 双后端桌面 shell，已正式发布。核心是把 Mutter 的真实窗口状态桥接进 Quickshell，界面之下跑的是真实状态。",
          points: [
            "clavis-bridge@local 扩展 + D-Bus NDJSON 伴生进程桥接窗口焦点、工作区与输出几何",
            "XCB / RandR 查询真实边界 + DPR 换算写入 _NET_WM_STRUT_PARTIAL，高分屏面板保留区精确",
            "Ayatana 托盘桥接、中文 i18n、启动去重、Matugen 取色",
            "无窗口 FBO 离屏预检（--check-graphics）与多 DPR 冒烟矩阵、视觉门禁",
            "债务棘轮 stub 47 → 27；GNOME 模糊等能力受平台限制，明示不宣称"
          ],
          stack: ["QML / Qt", "D-Bus", "XCB / RandR", "Nix"]
        },
        en: {
          meta: "v1.1.0 · 2026-11-22 · Desktop Shell",
          summary: "A Niri / GNOME dual-backend desktop shell, formally released. The core work is bridging Mutter’s real window state into Quickshell, not just drawing a pretty surface.",
          points: [
            "clavis-bridge@local extension + D-Bus NDJSON companion bridging focus, workspaces, and output geometry",
            "XCB/RandR real bounds + DPR scaling into _NET_WM_STRUT_PARTIAL for exact HiDPI panel reservations",
            "Ayatana tray bridging, Chinese i18n, launch dedup, Matugen colors",
            "Headless FBO preflight (--check-graphics), multi-DPR smoke matrix, visual gates",
            "Debt ratchet stubs 47 → 27; GNOME blur remains platform-limited and is labeled as such"
          ],
          stack: ["QML / Qt", "D-Bus", "XCB / RandR", "Nix"]
        }
      }
    },
    {
      id: "archlab",
      num: "06",
      name: "ArchLab",
      url: "https://github.com/demgkp1/archlab",
      cats: "research",
      featured: false,
      featuredTheme: "light",
      footerGroup: "more",
      version: "",
      date: "2026-11-19",
      badgeZh: "研究 · 含实测基准",
      badgeEn: "Research · measured benchmarks",
      indexDescZh: "后 Transformer 视觉骨干对比与黑盒解剖：5 模型 × 4 分辨率（224–640）GFLOPs / 延迟实测与 ERF 指标；自研 FreqVSSDHybrid 640 分辨率延迟比 4.56×（ViT-Small 9.99×），线性复杂度优势有数据支撑。训练摘要为 CPU smoke 合成数据，未冒充真实精度。",
      indexDescEn: "Post-Transformer vision backbone comparison and black-box dissection: measured GFLOPs/latency and ERF for 5 models × 4 resolutions (224–640); the home-grown FreqVSSDHybrid shows a 4.56× latency ratio at 640 (ViT-Small 9.99×). Training summaries are CPU-smoke synthetic data, never dressed up as real accuracy.",
      indexTags: [
        { zh: "FreqVSSDHybrid", en: "FreqVSSDHybrid" },
        { zh: "scaling / ERF 实测 CSV", en: "scaling / ERF measured CSV" },
        { zh: "文献综述", en: "Literature review" },
        { zh: "Gradio", en: "Gradio" }
      ],
      sheet: {
        zh: {
          meta: "研究 · 含实测基准",
          summary: "后 Transformer 视觉骨干对比与黑盒解剖：把 scaling 与有效感受野测清楚，再谈架构判断。实测与合成数据严格分开标注。",
          points: [
            "5 模型 × 4 分辨率（224–640）GFLOPs / 延迟实测与 ERF 指标，CSV 可核对",
            "自研 FreqVSSDHybrid：640 分辨率延迟比 4.56×（ViT-Small 9.99×），线性复杂度优势有数据支撑",
            "训练摘要为 CPU smoke 合成数据，未冒充真实精度",
            "文献综述与 Gradio 演示"
          ],
          stack: ["Python", "PyTorch", "scaling / ERF 实测", "Gradio"]
        },
        en: {
          meta: "Research · measured benchmarks",
          summary: "Post-Transformer vision backbone comparison and black-box dissection: measure scaling and effective receptive fields first, then argue architecture. Measured and synthetic data are kept strictly separate.",
          points: [
            "Measured GFLOPs/latency and ERF for 5 models × 4 resolutions (224–640), CSV-verifiable",
            "Home-grown FreqVSSDHybrid: 4.56× latency ratio at 640 (ViT-Small 9.99×), linear-complexity edge in the data",
            "Training summaries are CPU-smoke synthetic data, never dressed up as real accuracy",
            "Literature review and a Gradio demo"
          ],
          stack: ["Python", "PyTorch", "Measured scaling / ERF", "Gradio"]
        }
      }
    },
    {
      id: "smolvla-hansrobot",
      num: "07",
      name: "SmolVLA × HansRobot",
      url: "https://github.com/demgkp1/smolvla-hansrobot",
      cats: "embedded research",
      featured: false,
      featuredTheme: "light",
      footerGroup: "more",
      version: "",
      date: "2026-11-21",
      badgeZh: "已训 checkpoint · 部署就绪",
      badgeEn: "Checkpoint trained · deployment ready",
      indexDescZh: "任务「pick up the bottle and place it on the box」：已有 smolvla_pickplace_full 训练 checkpoint（002000–010000 多步 + last），deploy 真机闭环三模式（离线回放 / dry-run / --execute --yes），执行开关默认关。",
      indexDescEn: "Task: “pick up the bottle and place it on the box”. A trained smolvla_pickplace_full checkpoint (steps 002000–010000 + last) and a three-mode real-robot deploy loop (offline replay / dry-run / --execute --yes), execution off by default.",
      indexTags: [
        { zh: "RealSense D415 + Elfin E03 + CTM3F123", en: "RealSense D415 + Elfin E03 + CTM3F123" },
        { zh: "20Hz teleop 采集", en: "20Hz teleop capture" },
        { zh: "EMA 平滑 · 步幅限幅 · 异常 GrpStop", en: "EMA smoothing · step clamp · GrpStop on anomaly" }
      ],
      sheet: {
        zh: {
          meta: "已训 checkpoint · 部署就绪 · 具身智能",
          summary: "任务「pick up the bottle and place it on the box」的端到端真机闭环：采集、示教、微调、部署全链路在 AMD ROCm 上跑通，安全默认关闭。",
          points: [
            "RealSense D415 + Elfin E03 + CTM3F123 夹爪，20Hz 键盘 Servo 遥操作示教",
            "LeRobotDataset 构建与 SmolVLA LoRA 微调（AMD RX 9070 GRE / ROCm）",
            "已训 smolvla_pickplace_full checkpoint（002000–010000 多步 + last）",
            "deploy 三模式：离线回放 / dry-run / --execute --yes，执行开关默认关",
            "EMA 平滑、步幅限幅、异常无条件 GrpStop"
          ],
          stack: ["SmolVLA", "LeRobot", "PyTorch + ROCm", "HansRobot CPS SDK"]
        },
        en: {
          meta: "Checkpoint trained · deployment ready · Embodied AI",
          summary: "An end-to-end real-robot loop for “pick up the bottle and place it on the box”: capture, teleop, fine-tuning, and deployment all running on AMD ROCm, safe-off by default.",
          points: [
            "RealSense D415 + Elfin E03 + CTM3F123 gripper, 20Hz keyboard Servo teleoperation",
            "LeRobotDataset curation and SmolVLA LoRA fine-tuning (AMD RX 9070 GRE / ROCm)",
            "Trained smolvla_pickplace_full checkpoint (steps 002000–010000 + last)",
            "Three deploy modes: offline replay / dry-run / --execute --yes, execution off by default",
            "EMA smoothing, step clamping, unconditional GrpStop on anomaly"
          ],
          stack: ["SmolVLA", "LeRobot", "PyTorch + ROCm", "HansRobot CPS SDK"]
        }
      }
    },
    {
      id: "ubuntu-niri",
      num: "08",
      name: "ubuntu-niri",
      url: "https://github.com/demgkp1/ubuntu-niri",
      cats: "desktop",
      featured: false,
      featuredTheme: "light",
      footerGroup: "more",
      version: "",
      date: "2026-11-17",
      badgeZh: "Fork · 实验",
      badgeEn: "Fork · experiment",
      indexDescZh: "为 Ubuntu + Niri 滚动平铺定制的 Quickshell fork（QML，GPL v3.0，Wayland）。定位为实验性 fork——双后端 Ubuntu-Quickshell 正是从它长出来的。",
      indexDescEn: "A Quickshell fork (QML, GPL v3.0) tailored for Ubuntu + Niri scrollable tiling on Wayland. An experimental fork — the source the dual-backend Ubuntu-Quickshell grew from.",
      indexTags: [
        { zh: "QML", en: "QML" },
        { zh: "GPL v3.0", en: "GPL v3.0" },
        { zh: "Wayland / Niri", en: "Wayland / Niri" },
        { zh: "Fork 属性明示", en: "Fork, labeled as such" }
      ],
      sheet: {
        zh: {
          meta: "Fork · Wayland 实验 · GPL v3.0",
          summary: "为 Ubuntu + Niri 滚动平铺定制的 Quickshell fork（QML）。明示 fork 属性：定位为实验田——双后端 Ubuntu-Quickshell 正是从这里长出来的。",
          points: [
            "针对 Niri 滚动平铺工作流的 Quickshell 定制",
            "验证了 Wayland 下 shell 与合成器的状态桥接思路",
            "经验沉淀进 Ubuntu-Quickshell 的双后端架构"
          ],
          stack: ["QML", "Wayland / Niri", "GPL v3.0"]
        },
        en: {
          meta: "Fork · Wayland experiment · GPL v3.0",
          summary: "A Quickshell fork (QML) tailored for Ubuntu + Niri scrollable tiling. Labeled as a fork: an experiment, not an original flagship — the dual-backend Ubuntu-Quickshell grew out of it.",
          points: [
            "Quickshell tailored to the Niri scrollable-tiling workflow",
            "Validated shell↔compositor state bridging on Wayland",
            "Lessons folded into Ubuntu-Quickshell’s dual-backend architecture"
          ],
          stack: ["QML", "Wayland / Niri", "GPL v3.0"]
        }
      }
    }
  ],

  gallery: [
    {
      asset: "assets/gallery-0.webp",
      fit: "darkfit",
      zh: { t: "Pankin 极速启动器 · Ubuntu + Niri Wayland 实拍", d: "拼音模糊搜索框、最近使用与已固定应用网格，底部快捷键提示栏与 Graphite Glass 磨砂视觉。" },
      en: { t: "Pankin Fast Launcher · live on Ubuntu + Niri Wayland", d: "Pinyin fuzzy search, recent & pinned app grid, keyboard hints, and the Graphite Glass UI." }
    },
    {
      asset: "assets/gallery-1.webp",
      fit: "darkfit",
      zh: { t: "Pankin 持久化剪贴板历史 · SQLite 存储", d: "全部 / 文本 / 代码 / 链接 / 颜色 / 已固定分类筛选，Alt+1~Alt+7 一键回贴与置顶管理，数据不出本机。" },
      en: { t: "Pankin Persistent Clipboard · SQLite", d: "Category filters (text, code, links, colors, pinned) with Alt+1~Alt+7 instant paste; data never leaves the machine." }
    },
    {
      asset: "assets/gallery-7.webp",
      assets: ["assets/gallery-7.webp", "assets/gallery-8.webp"],
      fit: "phone",
      zh: { t: "EmbedLab UI 2.0 · 浅色 / 曜石暗色，零重启切换", d: "暖陶土 Hero、Bento 瓦片与阶段掌握柱状图、浮空毛玻璃胶囊底栏；base / dark 双套 38 组语义颜色资源，跟随系统 / 浅色 / 深色三档零重启切换。图表全部自研 Canvas，零第三方 UI 库。" },
      en: { t: "EmbedLab UI 2.0 · light / obsidian dark, zero-restart switch", d: "Warm-terracotta hero, Bento tiles, stage-mastery bars, and a floating glass capsule bar; base/dark sets of 38 semantic color resources with system/light/dark zero-restart switching. All charts hand-built Canvas, zero third-party UI libraries." }
    },
    {
      asset: "assets/gallery-10.webp",
      fit: "",
      zh: { t: "Ubuntu-Quickshell · 视觉基准（青绿主题）", d: "仓库内视觉基准图：TopBar / QuickSettings 的目标视觉，配合视觉门禁防回归。" },
      en: { t: "Ubuntu-Quickshell · visual benchmark (teal)", d: "In-repo visual benchmark for TopBar / QuickSettings, guarded by visual gates against regressions." }
    },
    {
      asset: "assets/gallery-3.webp",
      fit: "",
      zh: { t: "AGY Guise · 黑曜 Obsidian 主题 + 实时设置抽屉", d: "11 套主题之一：对话列表、像素四宠舞台与 Alt+Shift+G 外观设置抽屉同屏，41 项配置热更新。" },
      en: { t: "AGY Guise · Obsidian theme + live drawer", d: "One of 11 themes: conversation list, pixel companions, and the Alt+Shift+G drawer with 41 hot-reloadable options." }
    },
  ],
  notes: [
    {
      id: "note-hooks",
      repo: "BatonHook",
      date: "2026-12-17",
      zh: {
        tag: "AI AGENT ARCHITECTURE",
        read: "3 分钟阅读",
        title: "为什么用物理生命周期钩子替代纯 Prompt 约束？",
        excerpt: "在多智能体并发开发中，仅靠提示词约定「不要改同一个文件」经常在长上下文里失效。把约束下沉到钩子层才是确定性解法。",
        body: [
          "在早期探索旗舰模型（Pro）与轻量模型（Flash）协同时，最大的问题出在「上下文漂移」上：当并发派发 6 到 16 个子智能体时，纯 Prompt 规则无法保证它们不踩踏同一份源码或并发触发构建导致锁死。",
          "因此在 BatonHook（原 pro-flash-orchestrator）中，我将核心边界下沉到了确定性的生命周期钩子（SessionStart、PreInvocation、PreToolUse、PostToolUse）：由钩子维护 batchFileClaims 文件互斥锁、build.lock 构建串行锁，并对只读探索阶段实施硬性读写预算拦截。v1.0.0 进一步统一了 BATON_* 前缀与 /baton 技能并把并发度纳入约束——模型可自主决定扇出规模，但安全硬顶 10（最高 16）与动态 auditCap 由机制锁死。",
          "主模型由此只需专注于架构决策与基准实现（三明治工作流的中心层），而外围模块扩展与回归测试则安全地并行 Fan-out，既拉高了吞吐，又在零依赖侧边栏里实现了可量化的 ROI 节省账本。"
        ],
        callout: "核心结论：提示词负责表达意图与策略，物理钩子负责兜底不变量（文件互斥、配额、防递归与熔断）。"
      },
      en: {
        tag: "AI AGENT ARCHITECTURE",
        read: "3 min read",
        title: "Why physical lifecycle hooks beat prompt-only guardrails",
        excerpt: "When fanning out 6 to 16 concurrent coding agents, prompt-only rules inevitably drift. Enforcing invariants at the hook layer makes orchestration deterministic.",
        body: [
          "In multi-agent coding workflows pairing a flagship model (Pro) with lightweight workers (Flash), the hardest failure mode is context drift: prompt instructions alone cannot prevent two concurrent workers from editing the same file or colliding on build artifacts.",
          "In BatonHook (formerly pro-flash-orchestrator), invariants live in deterministic lifecycle hooks (SessionStart, PreInvocation, PreToolUse, PostToolUse), enforcing batchFileClaims file mutexes, build.lock serialization, and strict read/write quotas. v1.0.0 unifies the BATON_* prefix and /baton skill while extending the constraint to concurrency itself — the model chooses fan-out size, but a safety hard cap of 10 (max 16) and a dynamic auditCap are locked by mechanism.",
          "That lets the flagship model stay focused on architecture and reference code while peripheral modules and tests safely fan out in parallel, tracked transparently in a zero-dependency ROI ledger."
        ],
        callout: "Takeaway: let prompts express intent and strategy; let deterministic hooks enforce safety invariants."
      }
    },
    {
      id: "note-wayland",
      repo: "Ubuntu-Quickshell",
      date: "2026-11-22",
      zh: {
        tag: "LINUX DESKTOP SYSTEMS",
        read: "4 分钟阅读",
        title: "在 GNOME 50 Wayland 下实现高分屏 EWMH 面板保留区",
        excerpt: "把 Quickshell 桌面外壳无缝移植到 Ubuntu GNOME Shell 上，最棘手的一直是窗口几何、DPR 缩放与实时状态桥接，难度远超画界面本身。",
        body: [
          "许多 Linux 桌面美化方案依赖独立合成器会话，但日常生产中依然需要 GNOME Shell / Mutter 的稳定性。Ubuntu-Quickshell 的核心设计是通过 clavis-bridge@local 扩展配合 D-Bus（NDJSON 伴生进程），将真实窗口焦点、动态工作区与逻辑输出几何实时桥接给 Quickshell。",
          "在混合高分屏环境下，如果面板直接按逻辑像素写入保留区，最大化窗口会出现裁切或留白。Clavis.Runtime.PanelReservation 通过原生 XCB / RandR 查询真实输出边界，并结合屏幕 DPR 精确换算后写入 _NET_WM_STRUT_PARTIAL。",
          "配合无窗口 FBO 离屏预检（--check-graphics）以及 Xvfb / Openbox 多 DPR 矩阵冒烟测试，这套桌面外壳在 GNOME 50 与 Niri 双后端之间实现了稳定复现，v1.1.0 已正式发布。"
        ],
        callout: "核心结论：现代 Linux 桌面开发必须同时理解 Wayland 逻辑坐标、XWayland RandR 边界与 DPR 缩放矩阵。"
      },
      en: {
        tag: "LINUX DESKTOP SYSTEMS",
        read: "4 min read",
        title: "HiDPI EWMH panel reservations on GNOME 50 Wayland",
        excerpt: "Porting a Quickshell desktop shell onto Ubuntu GNOME Shell is less about QML styling and more about window geometry, DPR scaling, and D-Bus bridging.",
        body: [
          "Rather than forcing a separate compositor session, Ubuntu-Quickshell bridges live windows, focus, dynamic workspaces, and logical output geometry from Mutter via the clavis-bridge@local GNOME extension and a D-Bus NDJSON companion.",
          "On fractional and HiDPI displays, writing raw logical pixels into strut properties clips maximized windows. Clavis.Runtime.PanelReservation queries real XCB/RandR output bounds and scales _NET_WM_STRUT_PARTIAL accurately per monitor DPR.",
          "Backed by headless FBO graphics preflight (--check-graphics) and multi-DPR smoke tests, the shell runs cleanly across both GNOME 50 and Niri backends — released as v1.1.0."
        ],
        callout: "Takeaway: reliable Linux shells require bridging compositor state cleanly and testing geometry across DPR matrices."
      }
    },
    {
      id: "note-robotics",
      repo: "smolvla-hansrobot",
      date: "2026-11-21",
      zh: {
        tag: "EMBODIED AI SAFETY",
        read: "3 分钟阅读",
        title: "真机机械臂的 dry-run 安全防线与 AMD ROCm 落地实践",
        excerpt: "具身智能模型一旦接上工业机械臂，任何误触或默认执行参数都可能带来物理风险。安全设计必须从脚手架的第一行代码开始。",
        body: [
          "在 smolvla-hansrobot 中，整个链路横跨相机采集、键盘 Servo 遥操作示教、LeRobotDataset 构建、SmolVLA LoRA 微调与本地真机部署，现已有训练好的 pickplace checkpoint。相比纯仿真，工业机械臂在调试阶段最怕「顺手点了一下运行按钮就触发意外运动」。",
          "因此仓库中所有脚本与 VS Code 调试任务均强制默认为只读 dry-run 模式，严禁在配置里预设执行参数；只有在终端显式传入 --execute --yes 且开启对应安全开关时，机械臂才会真正执行下发指令，异常时无条件 GrpStop。",
          "算力层面，项目在 AMD RX 9070 GRE 上完成 PyTorch + ROCm 与 LeRobot 适配，验证了非 CUDA 环境下也能走通端到端 VLA 微调与真机推理闭环。"
        ],
        callout: "核心结论：物理世界没有 Ctrl+Z，真机控制软件必须把「默认只读、显式授权」做成硬性约束。"
      },
      en: {
        tag: "EMBODIED AI SAFETY",
        read: "3 min read",
        title: "Dry-run safety invariants for real-robot SmolVLA on AMD ROCm",
        excerpt: "Once a vision-language-action model drives an industrial arm, accidental execution becomes a physical hazard. Safety has to be built into the CLI defaults.",
        body: [
          "smolvla-hansrobot spans camera capture, keyboard Servo teleoperation, LeRobotDataset curation, SmolVLA LoRA fine-tuning, and real-robot inference on a HansRobot industrial arm — with a trained pickplace checkpoint in hand.",
          "To eliminate accidental arm motion during IDE debugging, every script and VS Code launch task defaults strictly to read-only dry-run mode — requiring explicit --execute --yes flags plus a safety gate before motion commands are sent, and an unconditional GrpStop on anomaly.",
          "On the compute side, adapting PyTorch + ROCm and LeRobot for the AMD RX 9070 GRE proved a complete end-to-end VLA training and deployment loop outside the CUDA ecosystem."
        ],
        callout: "Takeaway: there is no Ctrl+Z in physical robotics — default to read-only dry-run and require explicit opt-in."
      }
    }
  ],

  uses: {
    zh: [
      {
        title: "操作系统与窗口管理",
        rows: [
          ["Ubuntu 26.04 LTS", "主力开发系统，GNOME Wayland 与 Niri 滚动平铺双桌面切换"],
          ["Windows 11", "跨平台验证、硬件调试与日常协作双系统环境"],
          ["Pankin + Quickshell", "自研启动器、划词 AI 面板与 GNOME 50 原生状态栏外壳"]
        ]
      },
      {
        title: "开发与 AI 协同工作流",
        rows: [
          ["VS Code + Antigravity", "主力 IDE，搭配自研 BatonHook 钩子编排多智能体"],
          ["多模型协作栈", "Gemini / Codex / Claude Code / GitHub Copilot 按任务规模分层协同"],
          ["TeX Live 2025 & Obsidian", "LaTeX 学术论文与数学建模排版、Git 同步个人知识库"]
        ]
      },
      {
        title: "硬件算力与端侧平台",
        rows: [
          ["AMD RX 9070 GRE (ROCm)", "PyTorch + ROCm 异构算力微调与 VLA 推理"],
          ["HansRobot 工业机械臂", "机械臂 + 夹爪 + 相机真机遥操作与自主抓取实验平台"],
          ["HarmonyOS NEXT DevEco", "ArkTS / ArkUI 声明式原生端侧与嵌入式教学平台开发"]
        ]
      }
    ],
    en: [
      {
        title: "OS & Window Management",
        rows: [
          ["Ubuntu 26.04 LTS", "Primary dev OS running GNOME Wayland & Niri scrollable tiling"],
          ["Windows 11", "Dual-boot environment for cross-platform verification & hardware tools"],
          ["Pankin + Quickshell", "Self-built launcher, AI panel & GNOME 50 native shell"]
        ]
      },
      {
        title: "Dev & AI Agent Workflow",
        rows: [
          ["VS Code + Antigravity", "Core IDE enhanced with BatonHook lifecycle hooks"],
          ["Multi-Model Stack", "Gemini, Codex, Claude Code & Copilot tiered by task complexity"],
          ["TeX Live 2025 & Obsidian", "LaTeX academic & modeling typesetting with Git-synced notes"]
        ]
      },
      {
        title: "Hardware & Edge Compute",
        rows: [
          ["AMD RX 9070 GRE (ROCm)", "PyTorch + ROCm local LoRA fine-tuning & VLA inference"],
          ["HansRobot Industrial Arm", "Physical arm, gripper & camera rig for real-robot grasping"],
          ["HarmonyOS NEXT DevEco", "Native ArkTS / ArkUI engineering for offline embedded tools"]
        ]
      }
    ]
  },

  contact: {
    eyebrowZh: "联系",
    eyebrowEn: "CONTACT",
    headingZh: "有机会或想法，<br>直接写信给我。",
    headingEn: "An opportunity or an idea?<br>Write to me directly.",
    descZh: "开放工程实习、开源共建与技术交流——Agent 工具、桌面系统、嵌入式与机器人方向都聊。邮件是最快的入口，GitHub 上能看到全部公开项目。",
    descEn: "Open to engineering internships, open-source co-building, and technical exchange — Agent tooling, desktop systems, embedded and robotics all welcome. Email is the fastest way in; GitHub has every public project.",
    tags: [
      { zh: "工程实习机会", en: "Engineering internships" },
      { zh: "AI Agent 编排交流", en: "AI Agent orchestration" },
      { zh: "Linux Wayland 开源共建", en: "Linux Wayland open source" },
      { zh: "具身智能与嵌入式合作", en: "Embodied AI & embedded" }
    ],
    sendBtnZh: "发送邮件",
    sendBtnEn: "Send email",
    copyBtnZh: "复制邮箱",
    copyBtnEn: "Copy email",
    githubBtnZh: "GitHub 主页",
    githubBtnEn: "GitHub profile",
    printBtnZh: "打印 / 导出 PDF",
    printBtnEn: "Print / Save PDF"
  },

  ui: {
    zh: {
      readNote: "阅读全文",
      highlights: "架构拆解",
      stack: "技术栈",
      clone: "克隆命令",
      copy: "复制",
      copied: "已复制",
      openRepo: "打开仓库",
      close: "关闭",
      prev: "上一张",
      next: "下一张",
      enlarge: "放大查看当前图片",
      zoomImage: "放大查看",
      copyFail: "复制失败，请长按上方邮箱复制。",
      mailCopied: "邮箱已复制：",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
      title: "Deng Kangpu — 中山大学深圳校区 · 系统工程与开源"
    },
    en: {
      readNote: "Read the note",
      highlights: "Architecture breakdown",
      stack: "Tech stack",
      clone: "Clone",
      copy: "Copy",
      copied: "Copied",
      openRepo: "Open repository",
      close: "Close",
      prev: "Previous image",
      next: "Next image",
      enlarge: "Enlarge current image",
      zoomImage: "Enlarge",
      copyFail: "Copy failed — please long-press the email above.",
      mailCopied: "Email copied: ",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      title: "Deng Kangpu — Sun Yat-sen University (Shenzhen) · Systems & Open Source"
    }
  }
};
