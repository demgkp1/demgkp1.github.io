# demgkp1.github.io

Personal homepage for **Deng Kangpu (`demgkp1`)** — Sun Yat-sen University (Shenzhen Campus).

[中文说明](#中文说明) · [English](#english)

---

## 中文说明

### 架构与单一事实来源（SSOT）

站点采用 **单一事实来源（Single Source of Truth）** 架构，零第三方构建依赖（仅需 Node.js ≥ 18）：

- **`src/data/site.mjs`**：唯一数据源，集中维护中英双语个人简介、最近动态、8 个项目详情、13 张真机画廊、3 篇架构笔记、`/uses` 工具箱与 UI 文案。
- **`src/styles.css`**：Apple 极简黑白分段设计系统与打印 / 无障碍样式。
- **`src/app.js`**：交互逻辑（中英切换、画廊与三联手机惯性拖拽、Lightbox、Sheet 弹窗、项目筛选、焦点陷阱 `inert` 与 DOM 复用）。
- **`src/template.mjs`**：模板渲染器，支持两种输出形态：
  - `pages`（GitHub Pages 静态部署）：外链 `./styles.css`、`./app.js` 与 `assets/*` 独立图片，带 SEO / JSON-LD / OG 元数据。
  - `standalone`（单文件离线分享版）：CSS、JS、Base64 媒体全部内联进 `standalone/index.html`，头像与画廊图片各仅内联 1 份，运行时共享引用，零重复。
- **`scripts/build.mjs`**：执行完整性断言校验并同时构建 GitHub Pages 产物与单文件离线版。

### 构建命令

```bash
node scripts/build.mjs
```

如需同时同步一份单文件离线版到 `d:\download\个人网页-v2.html`（不覆盖原文件）：

```bash
node scripts/build.mjs --export-download
```

### 目录结构

```text
.
├── .github/workflows/pages.yml   # GitHub Pages 自动构建与部署工作流
├── .nojekyll                     # 禁用 Jekyll 处理
├── assets/                       # 独立静态图片资源（avatar.jpg, og-cover.jpg, gallery-0..12.webp）
├── scripts/
│   ├── build.mjs                 # 零依赖 Node.js ESM 构建与校验脚本
│   └── extract-assets.py         # 从单文件 HTML 提取优化图片资源的辅助脚本
├── src/
│   ├── data/site.mjs             # SSOT 双语数据
│   ├── app.js                    # 前端交互逻辑
│   ├── styles.css                # 样式表
│   └── template.mjs              # HTML 模板引擎（pages / standalone）
├── standalone/
│   └── index.html                # 单文件离线版产物
├── index.html                    # GitHub Pages 入口
├── styles.css                    # GitHub Pages 样式产物
├── app.js                        # GitHub Pages 脚本产物
└── README.md
```

---

## English

### Single Source of Truth (SSOT) Architecture

Zero third-party build dependencies (Node.js ≥ 18 only):

- **`src/data/site.mjs`**: Single source of truth for bilingual copy, release timeline, 8 project breakdowns, 13 gallery items, 3 architecture notes, `/uses` toolbox, and UI strings.
- **`src/styles.css` & `src/app.js`**: Design system, interactive stage/phone carousel, modal sheet, lightbox, and `inert`-based focus trapping.
- **`src/template.mjs`**: Renders both:
  - **`pages` mode** (`index.html` + `styles.css` + `app.js` + `assets/*`) for fast, cacheable GitHub Pages hosting with canonical/OG/JSON-LD metadata.
  - **`standalone` mode** (`standalone/index.html`) with CSS, JS, and deduplicated Base64 assets inlined into a single portable offline HTML file.
- **`scripts/build.mjs`**: Runs structural integrity assertions and outputs both builds in one command:

```bash
node scripts/build.mjs
```
