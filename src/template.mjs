/**
 * HTML template renderer for demgkp1.github.io
 * Aligned 1:1 with src/data/site.mjs (SITE) and src/styles.css.
 * Supports two output modes:
 *  - "pages": GitHub Pages static site (external ./styles.css, ./app.js, assets/*)
 *  - "standalone": Single-file portable HTML (inlined CSS/JS & deduplicated Base64)
 */

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeJson(obj) {
  return JSON.stringify(obj).replace(/<\//g, "<\\/");
}

function normalizeBlankRel(html) {
  return String(html ?? "").replace(
    /<a\b([^>]*\btarget=["']_blank["'][^>]*)>/gi,
    (full, attrs) => {
      if (/\brel=["'][^"']*["']/i.test(attrs)) {
        return `<a${attrs.replace(/\brel=["'][^"']*["']/i, 'rel="noopener noreferrer"')}>`;
      }
      return `<a${attrs} rel="noopener noreferrer">`;
    }
  );
}

function buildProjectsMap(projectsList) {
  const map = {};
  for (const p of projectsList || []) {
    if (!p?.id) continue;
    map[p.id] = {
      name: p.name,
      url: p.url,
      zh: p.sheet.zh,
      en: p.sheet.en,
    };
  }
  return map;
}

function renderFeaturedCard(p) {
  const verStr = p.version ? `${p.version} · ${p.date}` : p.date;
  const specsHtml = (p.featuredSpecs || [])
    .map((s) => `          <li data-en="${esc(s.en)}">${esc(s.zh)}</li>`)
    .join("\n");

  const tagsHtml = (p.featuredTags || []).length
    ? `\n        <div class="tags">${p.featuredTags
        .map((t) =>
          t.en === t.zh
            ? `<span>${esc(t.zh)}</span>`
            : `<span data-en="${esc(t.en)}">${esc(t.zh)}</span>`
        )
        .join("")}</div>`
    : "";

  const valueHtml = p.valueZh
    ? `\n        <p class="value" data-en="${esc(p.valueEn)}">${p.valueZh}</p>`
    : "";

  const isWide = p.featuredTheme === "wide";
  const innerHtml = `        <div class="kicker"><span class="rank" data-en="${esc(p.badgeEn)}">${esc(p.badgeZh)}</span><span class="ver">${esc(verStr)}</span><span class="ver" data-en="${esc(p.categoryBadgeEn)}">${esc(p.categoryBadgeZh)}</span></div>
        <h3 data-en="${esc(p.featuredTitleEn)}">${esc(p.featuredTitleZh)}</h3>
        <p class="lead" data-en="${esc(p.featuredDescEn)}">${esc(p.featuredDescZh)}</p>${valueHtml}
        <ul class="evidence">
${specsHtml}
        </ul>${tagsHtml}${isWide ? "" : '\n        <div class="spacer"></div>'}
        <div class="card-cta">
          <button type="button" class="btn" data-open-project="${esc(p.id)}" data-en="${esc(p.featuredCtaEn)}">${esc(p.featuredCtaZh)}</button>
          <a class="more" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span data-en="Repository">查看仓库</span><span class="chev"></span></a>
        </div>`;

  if (isWide) {
    const layersHtml = (p.platformMatrix || [])
      .map((l) => {
        const lvAttr = l.lvEn && l.lvEn !== l.lv ? ` data-en="${esc(l.lvEn)}"` : "";
        const nameAttr = l.nameEn !== l.nameZh ? ` data-en="${esc(l.nameEn)}"` : "";
        const descAttr = l.descEn !== l.descZh ? ` data-en="${esc(l.descEn)}"` : "";
        return `        <div class="layer${l.hot ? " hot" : ""}"><span class="lv"${lvAttr}>${esc(l.lv)}</span><b${nameAttr}>${esc(l.nameZh)}</b><span${descAttr}>${esc(l.descZh)}</span></div>`;
      })
      .join("\n");

    return `    <article class="flag">
      <div>
${innerHtml}
      </div>
      <div class="layers" aria-label="适配层级示意" data-en-aria="Adapter tiers">
${layersHtml}
      </div>
    </article>`;
  }

  return `      <article class="card">
${innerHtml}
      </article>`;
}

export function renderHtml({ site, css, js, mode, assets }) {
  const isStandalone = mode === "standalone";
  const meta = site.meta;
  const siteUrl = meta.siteUrl.replace(/\/$/, "");
  const canonicalUrl = `${siteUrl}/`;
  const ogCoverUrl = assets.ogCoverUrl || `${siteUrl}/assets/og-cover.jpg`;
  const avatarUrl = `${siteUrl}/assets/avatar.jpg`;

  const avatarImg = (alt, lazy = false, extraAttrs = "") => {
    const hasDims = /\bwidth=/.test(extraAttrs) && /\bheight=/.test(extraAttrs);
    const dimsAttr = hasDims ? "" : ' width="403" height="403"';
    if (isStandalone) {
      return `<img data-avatar alt="${esc(alt)}"${dimsAttr}${extraAttrs ? " " + extraAttrs : ""}>`;
    }
    return `<img src="assets/avatar.jpg" data-avatar alt="${esc(alt)}"${lazy ? ' loading="lazy" decoding="async"' : ""}${dimsAttr}${extraAttrs ? " " + extraAttrs : ""}>`;
  };

  const firstGallery = site.gallery[0];
  const stageImgAttr = isStandalone ? 'loading="lazy" decoding="async"' : `src="${esc(firstGallery.asset)}" loading="lazy" decoding="async"`;
  const lbImgAttr = isStandalone ? 'decoding="async"' : `src="${esc(firstGallery.asset)}" decoding="async"`;

  const projectsList = site.projects;
  const projectsMap = buildProjectsMap(projectsList);
  const featuredList = projectsList.filter((p) => p.featured);
  const footerFeatured = projectsList.filter((p) => p.footerGroup === "featured");
  const footerMore = projectsList.filter((p) => p.footerGroup === "more");

  const hero = site.hero;
  const orch = hero.orch;
  const about = site.about;
  const contact = site.contact;
  const uiZh = site.ui.zh;
  const uiEn = site.ui.en;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: meta.author,
    alternateName: meta.handle,
    url: canonicalUrl,
    image: avatarUrl,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Sun Yat-sen University, Shenzhen Campus",
    },
    sameAs: [meta.githubUrl],
    knowsAbout: [
      "AI Agent Orchestration",
      "Linux Desktop Systems",
      "Wayland",
      "HarmonyOS NEXT",
      "Embodied AI",
      "Computer Vision",
    ],
  };

  const headIconHtml = isStandalone
    ? `<link rel="icon" type="image/jpeg" href="${esc(assets.avatar)}">`
    : `<link rel="icon" type="image/jpeg" href="assets/avatar.jpg">\n<link rel="apple-touch-icon" href="assets/avatar.jpg">`;

  const headMetaSeo = isStandalone
    ? ""
    : `\n<link rel="canonical" href="${esc(canonicalUrl)}">\n<meta property="og:url" content="${esc(canonicalUrl)}">`;

  const headJsonLd = isStandalone
    ? ""
    : `\n<script type="application/ld+json">${safeJson(jsonLd)}</script>`;

  const styleBlock = isStandalone
    ? `<style>\n${css}\n</style>`
    : `<link rel="stylesheet" href="./styles.css">`;

  const pickRuntimeUi = (u = {}) => ({
    readNote: u.readNote,
    highlights: u.highlights,
    stack: u.stack,
    clone: u.clone,
    copy: u.copy,
    copied: u.copied,
    openRepo: u.openRepo,
    close: u.close,
    copyFail: u.copyFail,
    mailCopied: u.mailCopied,
    openMenu: u.openMenu,
    closeMenu: u.closeMenu,
    title: u.title,
  });

  const runtime = {
    GALLERY: site.gallery.map((g) => ({
      src: isStandalone ? assets.byName[g.asset] : g.asset,
      fit: g.fit || "",
      zh: g.zh,
      en: g.en,
    })),
    NOTES: site.notes,
    USES: site.uses,
    PROJECTS: projectsMap,
    UI: {
      zh: pickRuntimeUi(site.ui?.zh),
      en: pickRuntimeUi(site.ui?.en),
    },
    STANDALONE: isStandalone,
  };

  const scriptBlock = isStandalone
    ? `<script>window.__SITE_RUNTIME__=${safeJson(runtime)};</script>\n<script>\n${js}\n</script>`
    : `<script>window.__SITE_RUNTIME__=${safeJson(runtime)};</script>\n<script src="./app.js"></script>`;

  const featuredHtmlParts = [];
  if (featuredList[0]) {
    featuredHtmlParts.push(renderFeaturedCard(featuredList[0]));
  }
  for (let i = 1; i < featuredList.length; i += 2) {
    const pair = featuredList.slice(i, i + 2);
    featuredHtmlParts.push(
      `    <div class="duo">\n${pair.map(renderFeaturedCard).join("\n")}\n    </div>`
    );
  }

  const updatesHtml = site.updates
    .map((u, idx) => {
      const tagAttr = u.tagEn !== u.tagZh ? ` data-en="${esc(u.tagEn)}"` : "";
      const titleAttr = u.titleEn !== u.titleZh ? ` data-en="${esc(u.titleEn)}"` : "";
      const itemClasses = [];
      if (u.hot) itemClasses.push("hot");
      if (idx >= 5) itemClasses.push("tl-extra");
      const classAttr = itemClasses.length ? ` class="${itemClasses.join(" ")}"` : "";
      const linksHtml =
        u.links.length > 1
          ? `        <span>\n${u.links
              .map(
                (l) =>
                  `          <a class="go" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${
                    l.labelEn !== l.labelZh
                      ? `<span data-en="${esc(l.labelEn)}">${esc(l.labelZh)}</span>`
                      : esc(l.labelZh)
                  }<span class="chev"></span></a>`
              )
              .join("\n")}\n        </span>`
          : `        <a class="go" href="${esc(u.links[0].url)}" target="_blank" rel="noopener noreferrer"><span data-en="${esc(u.links[0].labelEn)}">${esc(u.links[0].labelZh)}</span><span class="chev"></span></a>`;

      return `      <li${classAttr}>
        <time datetime="${esc(u.date)}">${esc(u.date)}</time>
        <div>
          <h3><span${titleAttr}>${esc(u.titleZh)}</span> <span class="status${u.hot ? "" : " gray"}"${tagAttr}>${esc(u.tagZh)}</span></h3>
          <p data-en="${esc(u.descEn)}">${esc(u.descZh)}</p>
        </div>
${linksHtml}
      </li>`;
    })
    .join("\n");

  const creedHtml = site.creed
    .map(
      (c) => `      <div class="principle rv">
        <span class="num" data-en="${esc(c.labelEn)}">${esc(c.labelZh)}</span>
        <h3 data-en="${esc(c.titleEn)}">${esc(c.titleZh)}</h3>
        <p data-en="${esc(c.descEn)}">${esc(c.descZh)}</p>
        <p class="proof" data-en="${esc(normalizeBlankRel(c.proofEn))}">${normalizeBlankRel(c.proofZh)}</p>
      </div>`
    )
    .join("\n");

  const projectIndexHtml = projectsList
    .map((p, idx) => {
      const statusZh = p.version ? `${p.version} · ${p.date}` : p.badgeZh;
      const statusEn = p.version ? `${p.version} · ${p.date}` : p.badgeEn;
      const statusAttr = statusEn !== statusZh ? ` data-en="${esc(statusEn)}"` : "";
      const isGray = idx >= 4 && p.id !== "smolvla-hansrobot";
      return `      <article class="proj" data-cat="${esc(p.cats)}">
        <span class="no">${esc(p.num)}</span>
        <div>
          <h3>${esc(p.name)} <span class="status${isGray ? " gray" : ""}"${statusAttr}>${esc(statusZh)}</span></h3>
          <p data-en="${esc(p.indexDescEn)}">${esc(p.indexDescZh)}</p>
          <div class="meta">${(p.indexTags || [])
            .map((t) =>
              t.en === t.zh
                ? `<span>${esc(t.zh)}</span>`
                : `<span data-en="${esc(t.en)}">${esc(t.zh)}</span>`
            )
            .join("")}</div>
        </div>
        <div class="actions">
          <button type="button" class="more" data-open-project="${esc(p.id)}"><span data-en="Details">详情</span><span class="chev"></span></button>
          <a class="go" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span data-en="Repo">仓库</span><span class="chev"></span></a>
        </div>
      </article>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#000000">
<meta name="description" content="${esc(meta.descZh)}">${headMetaSeo}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(meta.titleZh)}">
<meta property="og:description" content="${esc(meta.descZh)}">
<meta property="og:image" content="${esc(ogCoverUrl)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(meta.titleZh)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(meta.titleZh)}">
<meta name="twitter:description" content="${esc(meta.descZh)}">
<meta name="twitter:image" content="${esc(ogCoverUrl)}">
${headIconHtml}
<title>${esc(meta.titleZh)}</title>${headJsonLd}
${styleBlock}
</head>
<body>
<a class="skip-link" href="#main-content" data-en="Skip to main content">跳至主要内容</a>

<nav aria-label="主导航" data-en-aria="Main navigation">
  <div class="nav-in">
    <a class="brand" href="#top">${avatarImg("", false)}${esc(meta.author)}</a>
    <div class="nav-links">
${site.nav.map((n) => `      <a href="${esc(n.href)}" data-en="${esc(n.en)}">${esc(n.zh)}</a>`).join("\n")}
    </div>
    <div class="nav-right">
      <button type="button" class="lang-btn" data-lang-toggle aria-label="Switch to English">EN</button>
      <a class="nav-gh" href="${esc(meta.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
      <button type="button" class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mobileMenu" aria-label="打开菜单" data-en-aria="Open menu"><span></span></button>
    </div>
  </div>
</nav>
<div class="mobile-menu" id="mobileMenu" aria-label="移动端菜单" data-en-aria="Mobile menu">
${site.nav
  .map((n) => {
    const mobileEn = n.href === "#projects" ? "All projects" : n.en;
    return `  <a href="${esc(n.href)}"><span data-en="${esc(mobileEn)}">${esc(n.zh)}</span><span class="chev"></span></a>`;
  })
  .join("\n")}
  <a href="${esc(meta.githubUrl)}" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span class="chev"></span></a>
</div>

<header class="hero" id="top">
  <div class="wrap hero-in">
    <div class="hero-id">${avatarImg(`${meta.author} 的 GitHub 头像`, false)}<span><b>${esc(meta.author)}</b> · <span data-en="${esc(hero.idBadgeEn)}">${esc(hero.idBadgeZh)}</span></span></div>
    <h1><span class="line" data-en="${esc(hero.h1Line1En)}">${esc(hero.h1Line1Zh)}</span><span class="line dim" data-en="${esc(hero.h1Line2En)}">${esc(hero.h1Line2Zh)}</span></h1>
    <p class="hero-sub" data-en="${esc(hero.subEn)}">${esc(hero.subZh)}</p>
    <div class="hero-cta">
      <a class="btn btn-lg" href="#featured" data-en="${esc(hero.ctaPrimaryEn)}">${esc(hero.ctaPrimaryZh)}</a>
      <a class="btn btn-lg btn-ghost" href="#contact"><span data-en="${esc(hero.ctaSecondaryEn)}">${esc(hero.ctaSecondaryZh)}</span><span class="chev"></span></a>
    </div>
    <div class="hero-lines" aria-label="四条能力线" data-en-aria="Four capability lines">
${hero.lines.map((l) => `      <span data-en="${esc(l.en)}">${esc(l.zh)}</span>`).join("")}
    </div>

    <div class="orch" aria-label="Pro-Flash Orchestrator 编排示意" data-en-aria="Pro-Flash Orchestrator diagram">
      <div class="orch-bar"><i></i><i></i><i></i><span>${esc(orch.barTitle)}</span></div>
      <div class="orch-flow">
        <div class="node"><small data-en="${esc(orch.flagship.tagEn)}">${esc(orch.flagship.tagZh)}</small><b data-en="${esc(orch.flagship.titleEn)}">${esc(orch.flagship.titleZh)}</b><p data-en="${esc(orch.flagship.descEn)}">${esc(orch.flagship.descZh)}</p></div>
        <div class="flow-arrow" aria-hidden="true">→</div>
        <div class="workers">
${orch.workers
  .map(
    (w) =>
      `          <div class="node"><small>${esc(w.tag)}</small><b data-en="${esc(w.titleEn)}">${esc(w.titleZh)}</b><p data-en="${esc(w.descEn)}">${esc(w.descZh)}</p></div>`
  )
  .join("\n")}
        </div>
      </div>
      <div class="orch-foot"><span><b>${esc(orch.foot.ver)}</b> · ${esc(orch.foot.date)}</span><span data-en="${esc(orch.foot.capEn)}">${esc(orch.foot.capZh)}</span><span data-en="${esc(orch.foot.pkgEn)}">${esc(orch.foot.pkgZh)}</span><button type="button" class="orch-link" data-open-project="${esc(orch.projectId)}"><span data-en="${esc(orch.ctaEn)}">${esc(orch.ctaZh)}</span><span class="chev"></span></button></div>
    </div>
  </div>
</header>

<div class="stats" aria-label="关键指标" data-en-aria="Key numbers">
  <div class="wrap stats-in">
${site.stats
  .map(
    (s) =>
      `    <div class="stat"><b>${esc(s.value)}</b><span data-en="${esc(s.en)}">${esc(s.zh)}</span></div>`
  )
  .join("\n")}
  </div>
</div>

<main id="main-content">
<!-- 关于我 -->
<section class="sec about-sec" id="about">
  <div class="wrap">
    <div class="about-grid">
      <div class="about-id rv">
        ${avatarImg(`${meta.author} 的 GitHub 头像`, true, 'width="403" height="403"')}
        <div>
          <h2>${esc(meta.author)}</h2>
          <p class="handle">GitHub · ${esc(meta.handle)}</p>
        </div>
        <span class="open"><i aria-hidden="true"></i><span data-en="${esc(about.openBadgeEn)}">${esc(about.openBadgeZh)}</span></span>
      </div>
      <div class="about-body rv">
        <p class="eyebrow" data-en="${esc(about.eyebrowEn)}">${esc(about.eyebrowZh)}</p>
        <p class="positioning" data-en="${esc(about.headingEn)}">${esc(about.headingZh)}</p>
${about.paragraphs.map((p) => `        <p data-en="${esc(p.en)}">${p.zh}</p>`).join("\n")}
        <div class="chips">
${about.chips
  .map((c) =>
    c.en === c.zh
      ? `          <span>${esc(c.zh)}</span>`
      : `          <span data-en="${esc(c.en)}">${esc(c.zh)}</span>`
  )
  .join("")}
        </div>
        <div class="now">
          <div class="now-head"><span class="now-badge" data-en="${esc(about.nowBadgeEn)}">${esc(about.nowBadgeZh)}</span><span class="now-date">${esc(about.nowDate)}</span></div>
          <ul>
${about.nowItems.map((item) => `            <li data-en="${esc(item.en)}">${esc(item.zh)}</li>`).join("\n")}
            <!-- TODO: 请填写真实信息 -->
            <li data-en="Grade &amp; Major: [TBD, e.g. Class of 202x · Computer Science / Engineering]">年级与专业方向：[待填写，如 202x 届本科 / 硕士 · 计算机相关专业]</li>
            <!-- TODO: 请填写真实信息 -->
            <li data-en="Internship Availability: [TBD, e.g. From Month 202x · x months · Shenzhen / Remote]">可实习时间与地点：[待填写，如 202x 年 x 月起 · 可实习 x 个月 · 深圳 / 远程]</li>
          </ul>
          <div class="now-foot"><span data-en="${esc(about.locationEn)}">${esc(about.locationZh)}</span><b data-en="${esc(about.nowNoteEn)}">${esc(about.nowNoteZh)}</b></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 精选 -->
<section class="sec" id="featured">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" data-en="FEATURED PROJECTS">精选项目</p>
        <h2 data-en="Start with these five.">先看这五件。</h2>
        <p data-en="Five representative projects spanning AI Agent orchestration and experience, Linux desktop tooling, a native HarmonyOS NEXT app, and a desktop shell. Open any card for the architecture breakdown and clone command.">覆盖 AI Agent 编排与体验、Linux 桌面终端、HarmonyOS NEXT 原生应用与桌面 Shell 五个方向。点开任意卡片可看架构拆解与克隆命令。</p>
      </div>
      <a class="more" href="#projects"><span data-en="All 8 projects">全部 8 个项目</span><span class="chev"></span></a>
    </div>

${featuredHtmlParts.join("\n\n")}
  </div>
</section>

<!-- 真机画廊（舞台式） -->
<section class="sec gallery-sec" id="gallery">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" data-en="REAL-DEVICE GALLERY">真机画廊</p>
        <h2 data-en="This is what it looks like. Not concept art.">长这样，不是概念图。</h2>
        <p data-en="Real screenshots and measured figures from the repositories: Pankin modules, Guise themes, EmbedLab UI 2.0 in both themes, Quickshell visual benchmarks, ArchLab curves. Click the stage to enlarge.">全部取自各仓库的真实界面截图与实测图：Pankin 各模块、Guise 主题、EmbedLab UI 2.0 双主题界面、Quickshell 视觉基准、ArchLab 曲线。点击舞台可放大。</p>
      </div>
    </div>
    <div class="stage-shell rv">
    <div class="stage">
      <div class="stage-view" id="stageView">
        <img id="stageImg" ${stageImgAttr} alt="">
        <div class="phone-trio" id="phoneTrio"></div>
        <div class="phone-hint" aria-hidden="true"><span data-en="Swipe sideways for all three screens">横向滑动查看三张界面</span><span class="phone-progress"><i id="phoneProgressThumb"></i></span></div>
        <button type="button" class="stage-zoom-btn" id="stageZoomBtn" aria-label="${esc(uiZh.enlarge)}" data-en-aria="${esc(uiEn.enlarge)}"><span data-en="${esc(uiEn.zoomImage)}">${esc(uiZh.zoomImage)}</span></button>
      </div>
      <div class="stage-cap">
        <div>
          <h3 id="stageTitle">${esc(firstGallery.zh.t)}</h3>
          <p id="stageDesc">${esc(firstGallery.zh.d)}</p>
        </div>
        <div class="stage-nav">
          <span class="stage-count" id="stageCount" aria-live="polite">1 / ${site.gallery.length}</span>
          <button type="button" class="round-btn prev" id="stagePrev" aria-label="${esc(uiZh.prev)}" data-en-aria="${esc(uiEn.prev)}"><span class="chev"></span></button>
          <button type="button" class="round-btn" id="stageNext" aria-label="${esc(uiZh.next)}" data-en-aria="${esc(uiEn.next)}"><span class="chev"></span></button>
        </div>
      </div>
    </div>
    <div class="thumbs" id="stageThumbs" aria-label="画廊缩略图" data-en-aria="Gallery thumbnails"></div>
    </div>
  </div>
</section>

<!-- 最近在做 -->
<section class="sec timeline-sec" id="updates">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" data-en="RECENT WORK">最近在做</p>
        <h2 data-en="Shipping, continuously.">持续出货中。</h2>
        <p data-en="Release history from the last three months — every version number comes with a real mechanism change behind it.">近三个月的发布记录，版本号后面都有真实的机制变化。</p>
      </div>
      <a class="more" href="#notes"><span data-en="Read architecture notes">看架构笔记</span><span class="chev"></span></a>
    </div>
    <ol class="tl" id="updatesTimeline">
${updatesHtml}
    </ol>
    <div class="tl-toggle-wrap" id="tlToggleWrap" hidden>
      <button type="button" class="tl-toggle" id="tlToggle" aria-expanded="false" aria-controls="updatesTimeline"></button>
    </div>
  </div>
</section>

<!-- 工程信条 -->
<section class="sec banner" id="method">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" data-en="ENGINEERING CREED">工程信条</p>
        <h2 data-en="Four principles, each with shipping evidence.">四条信条，都有出厂证据。</h2>
        <p data-en="Not slogans on a wall — each one maps to a mechanism already running, verifiable in the repository.">不是挂在墙上的口号——每一条都对应一个已经在跑的机制，点开仓库就能核对。</p>
      </div>
    </div>
    <div class="principles">
${creedHtml}
    </div>
  </div>
</section>

<!-- 架构笔记 -->
<section class="sec notes-sec" id="notes">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" data-en="ARCHITECTURE NOTES">架构笔记</p>
        <h2 data-en="Decisions, written down.">把取舍写下来。</h2>
        <p data-en="Three engineering retrospectives from real projects — why hooks instead of prompts, how HiDPI struts work on GNOME 50, and the dry-run safety line for a real robot arm.">三篇来自真实项目的工程复盘——为什么用钩子替代提示词、GNOME 50 高分屏保留区怎么做、真机机械臂的安全防线如何落地。点开即可阅读全文。</p>
      </div>
    </div>
    <div class="notes" id="notesGrid"></div>
  </div>
</section>

<!-- 全部项目 -->
<section class="sec" id="projects">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" data-en="ALL PROJECTS">全部项目</p>
        <h2 data-en="Eight projects, one main line.">八个项目，一条主线。</h2>
        <p data-en="From the orchestration engine to the real-robot loop, ranked by value; versions and dates follow the code and releases. Filter by capability line, or open a project for its breakdown.">从编排引擎到机械臂真机闭环，按价值排序，版本与日期以代码和 Release 为准。点筛选按能力线查看，点详情看架构拆解。</p>
      </div>
      <a class="more" href="${esc(meta.reposUrl)}" target="_blank" rel="noopener noreferrer"><span data-en="All GitHub repositories">GitHub 全部仓库</span><span class="chev"></span></a>
    </div>

    <div class="filters" role="group" aria-label="按能力线筛选项目" data-en-aria="Filter projects by capability">
      <button type="button" data-filter="all" aria-pressed="true" data-en="All">全部</button>
      <button type="button" data-filter="agent" aria-pressed="false">Agent</button>
      <button type="button" data-filter="desktop" aria-pressed="false" data-en="Desktop">桌面</button>
      <button type="button" data-filter="embedded" aria-pressed="false" data-en="Embedded &amp; Robotics">嵌入式与机器人</button>
      <button type="button" data-filter="research" aria-pressed="false" data-en="Research">研究</button>
    </div>

    <div class="index" id="projectIndex">
${projectIndexHtml}

      <p class="empty" id="emptyState" data-en="No projects in this category yet.">这个分类下暂时没有项目。</p>
    </div>
  </div>
</section>

<!-- 工具箱 /uses -->
<section class="sec uses-sec" id="uses">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow">/USES</p>
        <h2 data-en="The toolbox behind the work.">工具箱。</h2>
        <p data-en="Operating systems, the AI-collaboration workflow, and the hardware these projects are actually built and run on.">操作系统与窗口管理、开发与 AI 协同工作流、硬件算力与端侧平台——这些项目真实的构建与运行环境。</p>
      </div>
    </div>
    <div class="uses" id="usesGrid"></div>
  </div>
</section>

<!-- 联系 -->
<section class="sec contact-sec" id="contact">
  <div class="wrap">
    <div class="contact-in rv">
      <p class="eyebrow" data-en="${esc(contact.eyebrowEn)}">${esc(contact.eyebrowZh)}</p>
      <h2 data-en="${esc(contact.headingEn)}">${contact.headingZh}</h2>
      <p data-en="${esc(contact.descEn)}">${esc(contact.descZh)}</p>
      <div class="connect-tags">
${contact.tags.map((t) => `        <span data-en="${esc(t.en)}">${esc(t.zh)}</span>`).join("")}
      </div>
      <p class="contact-mail"><a href="mailto:${esc(meta.email)}">${esc(meta.email)}</a></p>
      <div class="contact-actions">
        <a class="btn btn-lg" href="mailto:${esc(meta.email)}" data-en="${esc(contact.sendBtnEn)}">${esc(contact.sendBtnZh)}</a>
        <button type="button" class="btn btn-lg btn-light" id="copyEmail" data-email="${esc(meta.email)}" data-en="${esc(contact.copyBtnEn)}">${esc(contact.copyBtnZh)}</button>
        <a class="btn btn-lg btn-ghost" href="${esc(meta.githubUrl)}" target="_blank" rel="noopener noreferrer"><span data-en="${esc(contact.githubBtnEn)}">${esc(contact.githubBtnZh)}</span><span class="chev"></span></a>
        <button type="button" class="btn btn-lg btn-ghost" id="printResumeBtn" data-en="${esc(contact.printBtnEn)}">${esc(contact.printBtnZh)}</button>${isStandalone ? "" : '\n        <!-- TODO: 放入 assets/resume.pdf 后取消下方注释即可启用下载一页式简历按钮 -->\n        <!-- <a class="btn btn-lg btn-ghost" href="assets/resume.pdf" download data-en="Download 1-page Resume (PDF)">下载一页式简历 (PDF)</a> -->'}
      </div>
      <p class="copy-note" id="copyNote" aria-live="polite"></p>
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <p class="foot-note" data-en="Versions and metrics are synced from each repository’s latest code and releases (updated ${esc(meta.verifiedDate)}). In-progress work and platform limits are noted as such.">项目版本与数据同步自各仓库最新代码与 Release（更新于 ${esc(meta.verifiedDate)}）。进行中项目与受平台限制的边界已在文中如实标注。</p>
    <div class="foot-cols">
      <div>
        <div class="foot-brand">${avatarImg("", true)}${esc(meta.author)}</div>
        <p data-en="Student at Sun Yat-sen University, Shenzhen Campus. Systems engineering that connects agents with the physical world.">中山大学深圳校区在读。以系统工程，连接智能体与物理世界。</p>
        <p style="margin-top:10px"><a href="mailto:${esc(meta.email)}">${esc(meta.email)}</a></p>
      </div>
      <div>
        <h4 data-en="Featured">精选</h4>
        <ul>
${footerFeatured.map((p) => `          <li><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`).join("\n")}
        </ul>
      </div>
      <div>
        <h4 data-en="More projects">更多项目</h4>
        <ul>
${footerMore.map((p) => `          <li><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`).join("\n")}
        </ul>
      </div>
      <div>
        <h4 data-en="Links">链接</h4>
        <ul>
          <li><a href="#about" data-en="About">关于我</a></li>
          <li><a href="#notes" data-en="Architecture notes">架构笔记</a></li>
          <li><a href="#uses" data-en="Uses">工具箱</a></li>
          <li><a href="#contact" data-en="Contact">联系</a></li>
          <li><a href="${esc(meta.reposUrl)}" target="_blank" rel="noopener noreferrer" data-en="All repositories">全部仓库</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-base">
      <span>${esc(meta.author)} · ${esc(meta.handle)} · <span data-en="${esc(about.locationEn)}">${esc(about.locationZh)}</span></span>
      <button type="button" class="foot-lang" data-lang-toggle aria-label="Switch to English">EN / 中文</button>
      <a href="#top" data-en="Back to top">回到顶部</a>
    </div>
  </div>
</footer>

<!-- 项目 / 笔记弹窗 -->
<div class="overlay" id="sheetOverlay" role="dialog" aria-modal="true" aria-labelledby="sheetTitle" hidden>
  <div class="sheet" id="sheetBox">
    <button type="button" class="close" id="sheetClose" aria-label="${esc(uiZh.close)}" data-en-aria="${esc(uiEn.close)}">✕</button>
    <div id="sheetContent"></div>
  </div>
</div>

<!-- Lightbox -->
<div class="overlay lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="图片放大查看" data-en-aria="Enlarged image view" hidden>
  <button type="button" class="lb-close" id="lbClose" aria-label="${esc(uiZh.close)}" data-en-aria="${esc(uiEn.close)}">✕</button>
  <div class="lb-view" id="lbView"><img id="lbImg" ${lbImgAttr} alt=""></div>
  <div class="lb-cap"><b id="lbTitle"></b><p id="lbDesc"></p></div>
  <div class="lb-bar">
    <button type="button" class="round-btn prev" id="lbPrev" aria-label="${esc(uiZh.prev)}" data-en-aria="${esc(uiEn.prev)}"><span class="chev"></span></button>
    <span class="lb-count" id="lbCount"></span>
    <button type="button" class="round-btn" id="lbNext" aria-label="${esc(uiZh.next)}" data-en-aria="${esc(uiEn.next)}"><span class="chev"></span></button>
  </div>
</div>

${scriptBlock}
</body>
</html>
`;
}
